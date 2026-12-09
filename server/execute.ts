import { spawn, type ChildProcess } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

export type RunCase = { args: unknown[]; expected: unknown };
export type CaseResult = { ok: boolean; expected: unknown; got?: unknown; error?: string; printed?: string };

export type RunResponse = {
  results: CaseResult[];
  logs: string[];
  error?: string;
};

const LANGS = new Set(["python", "javascript", "typescript", "java", "cpp", "c"]);
const MAX_RUNS = 2;
const prlimit = process.platform === "linux" && existsSync("/usr/bin/prlimit");

let running = 0;
const waiting: Array<() => void> = [];

function acquireRunner(): Promise<boolean> {
  if (running < MAX_RUNS) {
    running += 1;
    return Promise.resolve(true);
  }
  return new Promise((resolve) => {
    const timer = setTimeout(() => {
      const index = waiting.indexOf(start);
      if (index >= 0) waiting.splice(index, 1);
      resolve(false);
    }, 12_000);
    const start = () => {
      clearTimeout(timer);
      running += 1;
      resolve(true);
    };
    waiting.push(start);
  });
}

function releaseRunner() {
  running -= 1;
  waiting.shift()?.();
}

export async function executeStudent(language: string, code: string, tests: RunCase[]): Promise<RunResponse> {
  if (!LANGS.has(language)) return { results: [], logs: [], error: "Choose a language from the list." };
  if (code.length > 60_000) return { results: [], logs: [], error: "That solution is too long." };
  if (tests.length > 80) return { results: [], logs: [], error: "Too many tests." };
  const slot = await acquireRunner();
  if (!slot) return { results: [], logs: [], error: "The runner is busy. Wait a moment and run it again." };
  const dir = await mkdtemp(join(tmpdir(), "keystone-"));
  try {
    await writeFile(join(dir, "tests.json"), JSON.stringify(tests));
    if (language === "python") return await runPython(dir, code);
    if (language === "javascript") return await runNode(dir, code, "solution.js");
    if (language === "typescript") return await runNode(dir, code, "solution.ts");
    if (language === "java") return await runJava(dir, code, tests);
    if (language === "cpp") return await runCpp(dir, code, tests);
    return await runC(dir, code, tests);
  } finally {
    await rm(dir, { recursive: true, force: true });
    releaseRunner();
  }
}

async function runPython(dir: string, code: string): Promise<RunResponse> {
  await writeFile(join(dir, "student.py"), code);
  await writeFile(
    join(dir, "grade.py"),
    `import contextlib, io, json, resource, sys
def _limit():
    caps = (
        ("RLIMIT_AS", (256 * 1024 * 1024, 256 * 1024 * 1024)),
        ("RLIMIT_CPU", (3, 4)),
        ("RLIMIT_FSIZE", (1000000, 1000000)),
    )
    for name, pair in caps:
        try:
            resource.setrlimit(getattr(resource, name), pair)
        except (ValueError, OSError, AttributeError):
            pass
    if sys.platform.startswith("linux"):
        try:
            resource.setrlimit(resource.RLIMIT_NPROC, (64, 64))
        except (ValueError, OSError, AttributeError):
            pass
_limit()
sys.path.insert(0, ".")
import student
tests = json.load(open("tests.json"))
logs = []
results = []
for index, test in enumerate(tests):
    printed_buf = io.StringIO()
    try:
        with contextlib.redirect_stdout(printed_buf):
            got = student.solve(*test["args"])
        printed = printed_buf.getvalue().rstrip("\\n")
        ok = got == test["expected"]
        try:
            json.dumps(got)
            shown = got
        except TypeError:
            shown = repr(got)
            ok = False
        entry = {"ok": ok, "got": shown, "expected": test["expected"]}
        if printed:
            entry["printed"] = printed
            logs.append("Case " + str(index + 1) + "\\n" + printed)
        results.append(entry)
    except Exception as exc:
        printed = printed_buf.getvalue().rstrip("\\n")
        entry = {"ok": False, "error": type(exc).__name__ + ": " + str(exc), "expected": test["expected"]}
        if printed:
            entry["printed"] = printed
        results.append(entry)
print("@@LOGS@@" + json.dumps(logs))
print("@@RESULT@@" + json.dumps(results))
`,
  );
  const out = await run(dir, "python3", ["-I", "grade.py"], 4000, true);
  return parse(out);
}

async function runNode(dir: string, code: string, file: string): Promise<RunResponse> {
  const testsPath = JSON.stringify(join(dir, "tests.json"));
  const harness = `
const fs = require("fs");
const tests = JSON.parse(fs.readFileSync(${testsPath}, "utf8"));
const logs = [];
const rawLog = console.log;
console.log = (...args) => logs.push(args.map((item) => {
  try { return typeof item === "string" ? item : JSON.stringify(item); }
  catch { return String(item); }
}).join(" "));
const results = [];
for (const test of tests) {
  try {
    const got = solve(...test.args);
    let shown = got;
    try { JSON.stringify(got); }
    catch { shown = String(got); }
    results.push({ ok: JSON.stringify(got) === JSON.stringify(test.expected), got: shown, expected: test.expected });
  } catch (error) {
    results.push({ ok: false, error: String(error && error.message ? error.message : error), expected: test.expected });
  }
}
console.log = rawLog;
rawLog("@@LOGS@@" + JSON.stringify(logs));
rawLog("@@RESULT@@" + JSON.stringify(results));
`;
  await writeFile(join(dir, file), `${code}\n${harness}`);
  const args = [
    "--permission",
    `--allow-fs-read=${dir}`,
    `--allow-fs-write=${dir}`,
    "--max-old-space-size=128",
    ...(file.endsWith(".ts") ? ["--experimental-strip-types"] : []),
    file,
  ];
  return parse(await run(dir, "node", args, 4000, true));
}

async function runJava(dir: string, code: string, tests: RunCase[]): Promise<RunResponse> {
  await writeFile(join(dir, "Solution.java"), code);
  const calls = tests
    .map((test, index) => `    report(${index}, Solution.solve(${callArgs(test.args, javaLiteral)}));`)
    .join("\n");
  await writeFile(
    join(dir, "Main.java"),
    `import java.util.*;
public class Main {
  public static void main(String[] args) {
${calls}
  }
  static void report(int index, Object got) {
    System.out.println("@@CASE@@" + index + "@@" + json(got));
  }
  static List<Object> list(Object... xs) { return Arrays.asList(xs); }
  static Map<String, Object> map(Object... kv) {
    Map<String, Object> out = new LinkedHashMap<>();
    for (int i = 0; i < kv.length; i += 2) out.put(String.valueOf(kv[i]), kv[i + 1]);
    return out;
  }
  static String json(Object value) {
    if (value == null) return "null";
    if (value instanceof String text) return "\\"" + esc(text) + "\\"";
    if (value instanceof Boolean || value instanceof Integer || value instanceof Long) return value.toString();
    if (value instanceof Double || value instanceof Float) {
      double n = ((Number) value).doubleValue();
      if (n == Math.rint(n) && !Double.isInfinite(n)) return Long.toString((long) n);
      return Double.toString(n);
    }
    if (value instanceof Number number) return number.toString();
    if (value instanceof List<?> list) {
      StringBuilder out = new StringBuilder("[");
      for (int i = 0; i < list.size(); i++) {
        if (i > 0) out.append(",");
        out.append(json(list.get(i)));
      }
      return out.append("]").toString();
    }
    if (value instanceof Map<?, ?> map) {
      StringBuilder out = new StringBuilder("{");
      boolean first = true;
      for (Map.Entry<?, ?> entry : map.entrySet()) {
        if (!first) out.append(",");
        first = false;
        out.append(json(String.valueOf(entry.getKey()))).append(":").append(json(entry.getValue()));
      }
      return out.append("}").toString();
    }
    return "\\"" + esc(String.valueOf(value)) + "\\"";
  }
  static String esc(String text) {
    return text.replace("\\\\", "\\\\\\\\").replace("\\"", "\\\\\\"").replace("\\n", "\\\\n").replace("\\r", "\\\\r");
  }
}
`,
  );
  const compiled = await run(dir, "javac", ["Solution.java", "Main.java"], 8000);
  if (compiled.code !== 0) {
    return { results: [], logs: [], error: trim(compiled.stderr || compiled.stdout || "Java did not compile.") };
  }
  return casesFrom(await run(dir, "java", ["-Xmx128m", "-Xss512k", "Main"], 4000, true), tests);
}

async function runCpp(dir: string, code: string, tests: RunCase[]): Promise<RunResponse> {
  await writeFile(join(dir, "solution.cpp"), code);
  const calls = tests.map((test, index) => `  report(${index}, solve(${callArgs(test.args, cppLiteral)}));`).join("\n");
  await writeFile(
    join(dir, "main.cpp"),
    `#include <iostream>
#include <sstream>
#include <string>
#include <vector>
#include <map>
#include "solution.cpp"
static std::string esc(const std::string& text) {
  std::string out;
  for (char ch : text) {
    if (ch == '\\\\' || ch == '"') out.push_back('\\\\');
    if (ch == '\\n') { out += "\\\\n"; continue; }
    out.push_back(ch);
  }
  return out;
}
template <typename T>
std::string json(const T& value);
template <typename T>
std::string json(const std::vector<T>& value) {
  std::string out = "[";
  for (size_t i = 0; i < value.size(); i++) { if (i) out += ","; out += json(value[i]); }
  return out + "]";
}
static std::string json(const std::string& value) { return "\\"" + esc(value) + "\\""; }
static std::string json(const char* value) { return json(std::string(value)); }
static std::string json(int value) { return std::to_string(value); }
static std::string json(long value) { return std::to_string(value); }
static std::string json(long long value) { return std::to_string(value); }
static std::string json(bool value) { return value ? "true" : "false"; }
static std::string json(double value) { return std::to_string(value); }
template <typename T>
std::string json(const T& value) { std::ostringstream out; out << value; return "\\"" + esc(out.str()) + "\\""; }
template <typename T>
void report(int index, const T& value) { std::cout << "@@CASE@@" << index << "@@" << json(value) << "\\n"; }
int main() {
${calls}
}
`,
  );
  const compiled = await run(dir, "g++", ["-std=c++17", "-O0", "-o", "prog", "main.cpp"], 8000);
  if (compiled.code !== 0) {
    return { results: [], logs: [], error: trim(compiled.stderr || compiled.stdout || "C++ did not compile.") };
  }
  return casesFrom(await run(dir, "./prog", [], 4000, true), tests);
}

async function runC(dir: string, code: string, tests: RunCase[]): Promise<RunResponse> {
  await writeFile(join(dir, "solution.c"), code);
  const calls = tests
    .map((test, index) => {
      const returnsString = typeof test.expected === "string" || test.args.some((arg) => typeof arg === "string");
      const printer = returnsString ? "report_text" : "report_num";
      return `  ${printer}(${index}, solve(${callArgs(test.args, cLiteral)}));`;
    })
    .join("\n");
  await writeFile(
    join(dir, "main.c"),
    `#include <stdio.h>
#include "solution.c"
static void report_num(int index, long long value) { printf("@@CASE@@%d@@%lld\\n", index, value); }
static void report_text(int index, const char* value) {
  printf("@@CASE@@%d@@\\"", index);
  for (const char* p = value ? value : ""; *p; p++) {
    if (*p == '\\\\' || *p == '"') putchar('\\\\');
    if (*p == '\\n') { printf("\\\\n"); continue; }
    putchar(*p);
  }
  printf("\\"\\n");
}
int main(void) {
${calls}
  return 0;
}
`,
  );
  const compiled = await run(dir, "gcc", ["-std=c11", "-O0", "-o", "prog", "main.c"], 8000);
  if (compiled.code !== 0) {
    return { results: [], logs: [], error: trim(compiled.stderr || compiled.stdout || "C did not compile.") };
  }
  return casesFrom(await run(dir, "./prog", [], 4000, true), tests);
}

function callArgs(args: unknown[], literal: (value: unknown) => string): string {
  return args.map((arg) => literal(arg)).join(", ");
}

function javaLiteral(value: unknown): string {
  if (value === null) return "null";
  if (typeof value === "string") return javaString(value);
  if (typeof value === "boolean") return value ? "true" : "false";
  if (typeof value === "number") return Number.isInteger(value) ? String(value) : String(value);
  if (Array.isArray(value)) return `list(${value.map((item) => javaLiteral(item)).join(", ")})`;
  if (typeof value === "object") {
    const parts = Object.entries(value as Record<string, unknown>).flatMap(([key, item]) => [javaString(key), javaLiteral(item)]);
    return `map(${parts.join(", ")})`;
  }
  return "null";
}

function javaString(value: string): string {
  return `"${value.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\n/g, "\\n")}"`;
}

function cppLiteral(value: unknown): string {
  if (typeof value === "string") return `std::string(${javaString(value)})`;
  if (typeof value === "boolean") return value ? "true" : "false";
  if (typeof value === "number") return Number.isInteger(value) ? String(value) : String(value);
  if (Array.isArray(value)) {
    const inner = value.map((item) => cppLiteral(item)).join(", ");
    return `std::vector<int>{${inner}}`;
  }
  return "0";
}

function cLiteral(value: unknown): string {
  if (typeof value === "string") return javaString(value);
  if (typeof value === "number") return String(value);
  if (typeof value === "boolean") return value ? "1" : "0";
  return "0";
}

type Output = { code: number; stdout: string; stderr: string; timedOut?: boolean };

function bounded(command: string, args: string[], limit: boolean): { command: string; args: string[] } {
  if (!limit || !prlimit) return { command, args };
  return {
    command: "prlimit",
    args: ["--as=268435456", "--cpu=8", "--fsize=1048576", "--nofile=64", "--nproc=64", "--", command, ...args],
  };
}

function killGroup(child: ChildProcess) {
  const pid = child.pid;
  if (pid === undefined) return;
  try {
    process.kill(-pid, "SIGKILL");
  } catch {
    try {
      child.kill("SIGKILL");
    } catch {
      /* the process has already exited */
    }
  }
}

function run(cwd: string, command: string, args: string[], timeoutMs: number, limit = false): Promise<Output> {
  const launched = bounded(command, args, limit);
  return new Promise((resolve) => {
    const child = spawn(launched.command, launched.args, {
      cwd,
      detached: true,
      stdio: ["ignore", "pipe", "pipe"],
      env: {
        PATH: process.env.PATH ?? "",
        HOME: cwd,
        TMPDIR: cwd,
        LANG: "C.UTF-8",
        PYTHONNOUSERSITE: "1",
        PYTHONDONTWRITEBYTECODE: "1",
      },
    });
    let stdout = "";
    let stderr = "";
    let settled = false;
    const finish = (result: Output) => {
      if (settled) return;
      settled = true;
      resolve(result);
    };
    const timer = setTimeout(() => {
      killGroup(child);
      finish({ code: 124, stdout, stderr, timedOut: true });
    }, timeoutMs);
    child.stdout?.on("data", (chunk: Buffer) => {
      stdout += chunk.toString();
      if (stdout.length > 200_000) killGroup(child);
    });
    child.stderr?.on("data", (chunk: Buffer) => {
      stderr += chunk.toString();
      if (stderr.length > 200_000) killGroup(child);
    });
    child.on("error", (error) => {
      clearTimeout(timer);
      finish({ code: 127, stdout, stderr: error.message });
    });
    child.on("close", (code) => {
      clearTimeout(timer);
      finish({ code: code ?? 1, stdout, stderr });
    });
  });
}

function parse(output: Output): RunResponse {
  if (output.timedOut) return { results: [], logs: [], error: "That run took too long. Look for a loop that never ends." };
  const logs: string[] = [];
  let payload = "";
  for (const line of output.stdout.split("\n")) {
    if (line.startsWith("@@LOGS@@")) {
      try {
        const parsed = JSON.parse(line.slice(8)) as string[];
        logs.push(...parsed);
      } catch {
        logs.push(line.slice(8));
      }
    } else if (line.startsWith("@@RESULT@@")) payload = line.slice(10);
    else if (line.trim()) logs.push(line);
  }
  if (output.code !== 0 && !payload) {
    return { results: [], logs, error: trim(output.stderr || output.stdout || "The program stopped.") };
  }
  if (!payload) return { results: [], logs, error: trim(output.stderr || "The checker did not return a result. Define solve and return the answer.") };
  try {
    const results = JSON.parse(payload) as CaseResult[];
    return { results, logs, error: output.stderr.trim() ? trim(output.stderr) : undefined };
  } catch {
    return { results: [], logs, error: "Could not read the checker result." };
  }
}

function casesFrom(output: Output, tests: RunCase[]): RunResponse {
  if (output.timedOut) return { results: [], logs: [], error: "That run took too long. Look for a loop that never ends." };
  if (output.code !== 0 && !output.stdout.includes("@@CASE@@")) {
    return { results: [], logs: [], error: trim(output.stderr || output.stdout || "The program stopped.") };
  }
  const got = new Map<number, unknown>();
  const logs: string[] = [];
  for (const line of output.stdout.split("\n")) {
    if (!line.startsWith("@@CASE@@")) {
      if (line.trim()) logs.push(line);
      continue;
    }
    const match = line.match(/^@@CASE@@(\d+)@@(.*)$/);
    if (!match) continue;
    try {
      got.set(Number(match[1]), JSON.parse(match[2]));
    } catch {
      got.set(Number(match[1]), match[2]);
    }
  }
  const results = tests.map((test, index) => {
    if (!got.has(index)) return { ok: false, expected: test.expected, error: "No result for this case." };
    const value = got.get(index);
    return { ok: JSON.stringify(value) === JSON.stringify(test.expected), got: value, expected: test.expected };
  });
  return { results, logs };
}

function trim(text: string): string {
  return text.trim().slice(0, 1200);
}
