import extraTests from "./moreTests.json" with { type: "json" };

type Test = { args: unknown[]; expected: unknown };

const extras = extraTests as Record<string, Test[]>;

export function withMoreTests<T extends { id: string; tests: Test[] }>(prefix: string, problem: T): T {
  const more = extras[`${prefix}:${problem.id}`];
  if (!more?.length) return problem;
  const seen = new Set(problem.tests.map((test) => JSON.stringify(test.args)));
  const add = more.filter((test) => !seen.has(JSON.stringify(test.args)));
  if (add.length === 0) return problem;
  return { ...problem, tests: [...problem.tests, ...add] };
}
