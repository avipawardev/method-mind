export type CaseResult = {
  ok: boolean;
  expected: unknown;
  got?: unknown;
  error?: string;
  printed?: string;
  ms?: number;
};

export type RunResult = {
  results: CaseResult[];
  logs: string[];
  error?: string;
  timedOut?: boolean;
};

const workerSource = `
self.onmessage = (event) => {
  const { code, tests, mode } = event.data;
  const logs = [];
  const format = (value) => {
    if (typeof value === "string") return value;
    try { return JSON.stringify(value); }
    catch { return String(value); }
  };
  const consoleApi = { log: (...args) => logs.push(args.map(format).join(" ")) };
  if (mode === "script") {
    try {
      const fn = new Function("console", '"use strict";\\n' + code);
      fn(consoleApi);
      self.postMessage({ logs, results: [] });
    } catch (error) {
      self.postMessage({ error: String(error && error.message ? error.message : error), logs, results: [] });
    }
    return;
  }
  let solve;
  try {
    const fn = new Function(
      "console",
      '"use strict";\\n' + code + '\\n; return typeof solve === "function" ? solve : null;'
    );
    solve = fn(consoleApi);
    if (!solve) throw new Error("Add a function named solve. The checker calls solve with the inputs for each test.");
  } catch (error) {
    self.postMessage({
      error: String(error && error.message ? error.message : error),
      logs,
      results: []
    });
    return;
  }
  const results = [];
  for (const test of tests) {
    const started = Date.now();
    try {
      const got = solve(...test.args);
      results.push({
        ok: JSON.stringify(got) === JSON.stringify(test.expected),
        got,
        expected: test.expected,
        ms: Date.now() - started
      });
    } catch (error) {
      results.push({
        ok: false,
        error: String(error && error.message ? error.message : error),
        expected: test.expected,
        ms: Date.now() - started
      });
    }
  }
  self.postMessage({ results, logs });
};
`;

export function runUserCode(
  code: string,
  tests: { args: unknown[]; expected: unknown }[],
  mode: "solve" | "script",
): Promise<RunResult> {
  return new Promise((resolve) => {
    const blob = new Blob([workerSource], { type: "text/javascript" });
    const url = URL.createObjectURL(blob);
    const worker = new Worker(url);
    const timer = window.setTimeout(() => {
      worker.terminate();
      URL.revokeObjectURL(url);
      resolve({
        results: [],
        logs: [],
        timedOut: true,
        error: "That run took too long. Look for a loop that never finishes.",
      });
    }, 2000);
    worker.onmessage = (event: MessageEvent<RunResult>) => {
      window.clearTimeout(timer);
      worker.terminate();
      URL.revokeObjectURL(url);
      resolve({
        results: event.data.results ?? [],
        logs: event.data.logs ?? [],
        error: event.data.error,
      });
    };
    worker.onerror = () => {
      window.clearTimeout(timer);
      worker.terminate();
      URL.revokeObjectURL(url);
      resolve({ results: [], logs: [], error: "The practice runner failed to start." });
    };
    worker.postMessage({ code, tests, mode });
  });
}

export async function runOnServer(
  language: string,
  code: string,
  tests: { args: unknown[]; expected: unknown }[],
): Promise<RunResult> {
  try {
    const response = await fetch("/api/run", {
      method: "POST",
      credentials: "same-origin",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ language, code, tests }),
    });
    const body = (await response.json()) as Partial<RunResult>;
    return {
      results: body.results ?? [],
      logs: body.logs ?? [],
      error: body.error ?? (response.ok ? undefined : "The runner could not start."),
    };
  } catch {
    return {
      results: [],
      logs: [],
      error: "The runner is not available. Try again in a moment.",
    };
  }
}

export function showValue(value: unknown): string {
  if (typeof value === "undefined") return "undefined";
  if (typeof value === "string") return JSON.stringify(value);
  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
}
