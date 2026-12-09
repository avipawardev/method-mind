import { readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { runInNewContext } from "node:vm";
import { createServer } from "vite";

const TARGET = 8;

const vite = await createServer({ server: { middlewareMode: true }, appType: "custom", logLevel: "error" });
try {
  const data = await vite.ssrLoadModule("/src/data/index.ts");
  const py = await vite.ssrLoadModule("/src/data/python.ts");
  const js = await vite.ssrLoadModule("/src/data/javascript.ts");
  const more = {};
  const short = [];

  const sheet = data.problems.filter((problem) => problem.kind === "code");
  fillGroup("sheet", sheet, more, short, runJs);
  fillGroup(
    "js",
    js.javascriptProblems.filter((problem) => problem.kind === "function"),
    more,
    short,
    runJs,
  );
  fillGroup("py", py.pythonProblems, more, short, runPython);

  const file = new URL("../src/data/moreTests.json", import.meta.url);
  const existing = JSON.parse(readFileSync(file, "utf8"));
  for (const [key, rows] of Object.entries(more)) {
    const have = new Set((existing[key] ?? []).map((test) => JSON.stringify(test.args)));
    const add = rows.filter((row) => !have.has(JSON.stringify(row.args)));
    if (add.length) existing[key] = [...(existing[key] ?? []), ...add];
  }
  writeFileSync(file, JSON.stringify(existing));
  const added = Object.values(more).reduce((sum, rows) => sum + rows.length, 0);
  console.log(`added ${added} cases across ${Object.keys(more).length} problems`);
  const below = short.filter((row) => row.n < 6);
  console.log(`still under 6: ${below.length}  under 8: ${short.length}`);
  for (const row of below) console.log(`  ${row.n} ${row.key}`);
} finally {
  await vite.close();
}

function fillGroup(prefix, problems, more, short, run) {
  for (const problem of problems) {
    const goal = prefix === "py" ? 6 : TARGET;
    if (!problem.tests) continue;
    if (problem.tests.length >= goal) continue;
    const seen = new Set(problem.tests.map((test) => JSON.stringify(test.args)));
    const extra = [];
    const started = Date.now();
    for (let salt = 1; extra.length + problem.tests.length < goal && salt <= 40 && Date.now() - started < 300; salt += 1) {
      const base = problem.tests[(salt - 1) % problem.tests.length].args;
      const args = base.map((value, index) => (index === salt % base.length ? mutate(value, salt) : value));
      const signature = JSON.stringify(args);
      if (seen.has(signature)) continue;
      const expected = run(problem.solution, args);
      if (!expected) continue;
      seen.add(signature);
      extra.push({ args, expected: expected.value });
    }
    if (extra.length > 0) more[`${prefix}:${problem.id}`] = extra;
    const total = problem.tests.length + extra.length;
    if (total < goal) short.push({ key: `${prefix}:${problem.id}`, n: total });
  }
}

function mutate(value, salt) {
  if (typeof value === "number" && Number.isFinite(value)) {
    const step = (salt % 5) + 1;
    const options = [value + step, value - step, 0, value + step * 2, value === 0 ? 1 : -value];
    return options[salt % options.length];
  }
  if (typeof value === "boolean") return salt % 2 === 0 ? value : !value;
  if (typeof value === "string") {
    if (/\d\[[a-z]+\]/.test(value)) return value.replace(/\d+/g, String((salt % 3) + 1));
    if (value.length > 24) return value;
    const alphabet = [...new Set(value)].join("") || "ab";
    const ch = alphabet[salt % alphabet.length];
    if (salt % 3 === 0 && value.length > 1) return value.slice(0, -1);
    if (salt % 3 === 1) return value + ch;
    return ch + value;
  }
  if (Array.isArray(value)) {
    if (value.length === 0) return value;
    if (value.every((row) => Array.isArray(row) && row.length > 0 && row.every((cell) => cell === "0" || cell === "1"))) {
      const copy = value.map((row) => row.slice());
      const r = salt % copy.length;
      const c = (salt * 3) % copy[0].length;
      copy[r][c] = copy[r][c] === "1" ? "0" : "1";
      return copy;
    }
    if (value.every((item) => typeof item === "string")) {
      const ops = new Set(["+", "-", "*", "/"]);
      if (value.some((item) => ops.has(item))) {
        return value.map((item, index) => (ops.has(item) ? item : String(((salt + index) % 8) + 1)));
      }
      return value;
    }
    const copy = value.map((item, index) => mutate(item, salt + index + 1));
    const numbers = value.every((item) => typeof item === "number" && Number.isFinite(item));
    const sorted = numbers && value.every((item, index) => index === 0 || value[index - 1] <= item);
    if (sorted) copy.sort((a, b) => a - b);
    if (numbers && salt % 4 === 0 && value.length < 8) {
      const grown = [...copy, (copy[copy.length - 1] ?? 0) + (salt % 3) + 1];
      if (sorted) grown.sort((a, b) => a - b);
      return grown;
    }
    return copy;
  }
  if (value && typeof value === "object") {
    const copy = { ...value };
    const keys = Object.keys(copy);
    if (keys.length === 0) return copy;
    const key = keys[salt % keys.length];
    copy[key] = mutate(copy[key], salt + 2);
    return copy;
  }
  return value;
}

function pack(value) {
  if (!plain(value)) return null;
  return { value: JSON.parse(JSON.stringify(value)) };
}

function plain(value) {
  if (value === null || typeof value === "string" || typeof value === "boolean") return true;
  if (typeof value === "number") return Number.isFinite(value);
  if (Array.isArray(value)) return value.every(plain);
  if (typeof value === "object") return Object.values(value).every(plain);
  return false;
}

function runJs(solution, args) {
  try {
    const value = runInNewContext(`${solution}\nsolve(...args)`, { args: structuredClone(args) }, { timeout: 40 });
    return pack(value);
  } catch {
    return null;
  }
}

function runPython(solution, args) {
  if (!solution.includes("def solve")) return runJs(solution, args);
  const script = `import json\n${solution}\nprint(json.dumps(solve(*json.loads(${JSON.stringify(JSON.stringify(args))}))))\n`;
  const result = spawnSync("python3", ["-c", script], { timeout: 200, encoding: "utf8" });
  if (result.status !== 0 || !result.stdout) return null;
  try {
    return pack(JSON.parse(result.stdout));
  } catch {
    return null;
  }
}
