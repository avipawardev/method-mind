import { problems } from "../src/data/problems.ts";

let failed = 0;
for (const problem of problems) {
  if (problem.kind !== "code") continue;
  let solve: (...args: unknown[]) => unknown;
  try {
    const factory = new Function(`${problem.solution}\nreturn solve;`) as () => (...args: unknown[]) => unknown;
    solve = factory();
  } catch (error) {
    console.error(problem.id, "compile", error);
    failed += 1;
    continue;
  }
  for (const test of problem.tests) {
    try {
      const got = solve(...test.args);
      if (JSON.stringify(got) !== JSON.stringify(test.expected)) {
        console.error(problem.id, "expected", test.expected, "got", got, "args", test.args);
        failed += 1;
      }
    } catch (error) {
      console.error(problem.id, "throw", error);
      failed += 1;
    }
  }
}
if (failed > 0) {
  console.error(`${failed} failures`);
  process.exit(1);
}
const codeCount = problems.filter((problem) => problem.kind === "code").length;
console.log(`passed ${codeCount} code problems`);
