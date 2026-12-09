/* MethodMind practice runner — ES module worker (no eval / new Function). */
self.onmessage = async (event) => {
  const { code, tests, mode } = event.data;
  const logs = [];
  const format = (value) => {
    if (typeof value === "string") return value;
    try {
      return JSON.stringify(value);
    } catch {
      return String(value);
    }
  };
  const consoleApi = {
    log: (...args) => logs.push(args.map(format).join(" ")),
  };
  globalThis.__mm_console = consoleApi;

  let moduleUrl = "";
  try {
    const source =
      mode === "script"
        ? `const console = globalThis.__mm_console;\n${code}\n`
        : `const console = globalThis.__mm_console;\n${code}\n;const __mm_solve = typeof solve === "function" ? solve : null;\nexport default __mm_solve;\n`;
    moduleUrl = URL.createObjectURL(new Blob([source], { type: "text/javascript" }));
    const mod = await import(moduleUrl);

    if (mode === "script") {
      self.postMessage({ logs, results: [] });
      return;
    }

    const solve = mod.default;
    if (typeof solve !== "function") {
      throw new Error("Add a function named solve. The checker calls solve with the inputs for each test.");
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
          ms: Date.now() - started,
        });
      } catch (error) {
        results.push({
          ok: false,
          error: String(error && error.message ? error.message : error),
          expected: test.expected,
          ms: Date.now() - started,
        });
      }
    }
    self.postMessage({ results, logs });
  } catch (error) {
    self.postMessage({
      error: String(error && error.message ? error.message : error),
      logs,
      results: [],
    });
  } finally {
    if (moduleUrl) URL.revokeObjectURL(moduleUrl);
  }
};
