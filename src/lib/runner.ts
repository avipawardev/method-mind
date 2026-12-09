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

export function runUserCode(
  code: string,
  tests: { args: unknown[]; expected: unknown }[],
  mode: "solve" | "script",
): Promise<RunResult> {
  return new Promise((resolve) => {
    let worker: Worker;
    try {
      // Same-origin module worker + dynamic import of a blob module.
      // Avoids new Function / eval so CSP does not need 'unsafe-eval'.
      worker = new Worker("/js-runner-worker.js", { type: "module" });
    } catch {
      resolve({ results: [], logs: [], error: "The practice runner failed to start." });
      return;
    }
    const timer = window.setTimeout(() => {
      worker.terminate();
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
      resolve({
        results: event.data.results ?? [],
        logs: event.data.logs ?? [],
        error: event.data.error,
      });
    };
    worker.onerror = () => {
      window.clearTimeout(timer);
      worker.terminate();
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
