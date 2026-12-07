import type { RunResult } from "./runner";

type Pyodide = {
  globals: { set: (name: string, value: string) => void };
  runPythonAsync: (code: string) => Promise<unknown>;
};

declare global {
  interface Window {
    loadPyodide?: (options: { indexURL: string }) => Promise<Pyodide>;
  }
}

const INDEX = "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/";
const SCRIPT = `${INDEX}pyodide.js`;

const driver = `
import io, json, sys
student = STUDENT_CODE
mode = RUN_MODE
tests = json.loads(TESTS_JSON)
logs = io.StringIO()
previous_out = sys.stdout
sys.stdout = logs
results = []
error = None

def tracer(frame, event, arg):
    tracer.n += 1
    if tracer.n > 250000:
        raise RuntimeError("Stopped: too many steps. Look for a loop that never ends.")
    return tracer

def show(value):
    try:
        json.dumps(value)
        return value
    except TypeError:
        return repr(value)

namespace = {"__name__": "student"}
try:
    tracer.n = 0
    sys.settrace(tracer)
    exec(compile(student, "student.py", "exec"), namespace)
    if mode == "solve":
        solve = namespace.get("solve")
        if not callable(solve):
            raise RuntimeError("Define a function named solve. The checker calls solve with each test.")
        for test in tests:
            tracer.n = 0
            try:
                got = solve(*test["args"])
                results.append({
                    "ok": got == test["expected"],
                    "got": show(got),
                    "expected": test["expected"],
                })
            except Exception as exc:
                results.append({
                    "ok": False,
                    "error": type(exc).__name__ + ": " + str(exc),
                    "expected": test["expected"],
                })
except Exception as exc:
    error = type(exc).__name__ + ": " + str(exc)
finally:
    sys.settrace(None)
    sys.stdout = previous_out

json.dumps({"logs": logs.getvalue().splitlines(), "results": results, "error": error})
`;

let loading: Promise<Pyodide> | null = null;

function inject(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (window.loadPyodide) {
      resolve();
      return;
    }
    const script = document.createElement("script");
    script.src = SCRIPT;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Could not download Python. Check the connection and run again."));
    document.head.appendChild(script);
  });
}

function loadPython(): Promise<Pyodide> {
  if (!loading) {
    loading = (async () => {
      await inject();
      if (!window.loadPyodide) throw new Error("Python loaded, but the interpreter did not start.");
      return window.loadPyodide({ indexURL: INDEX });
    })();
  }
  return loading;
}

export async function runPython(
  code: string,
  tests: { args: unknown[]; expected: unknown }[],
  mode: "solve" | "script",
): Promise<RunResult> {
  let pyodide: Pyodide;
  try {
    pyodide = await loadPython();
  } catch (error) {
    loading = null;
    return {
      logs: [],
      results: [],
      error: error instanceof Error ? error.message : "Python failed to start.",
    };
  }
  try {
    pyodide.globals.set("STUDENT_CODE", code);
    pyodide.globals.set("TESTS_JSON", JSON.stringify(tests));
    pyodide.globals.set("RUN_MODE", mode);
    const raw = await pyodide.runPythonAsync(driver);
    const text = typeof raw === "string" ? raw : String(raw);
    const parsed = JSON.parse(text) as {
      logs?: string[];
      results?: RunResult["results"];
      error?: string | null;
    };
    return {
      logs: parsed.logs ?? [],
      results: parsed.results ?? [],
      error: parsed.error ?? undefined,
    };
  } catch (error) {
    return {
      logs: [],
      results: [],
      error: error instanceof Error ? error.message : "Python failed to run.",
    };
  }
}
