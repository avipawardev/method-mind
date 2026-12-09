import extraTests from "./moreTests.json" with { type: "json" };

type Test = { args: unknown[]; expected: unknown };

const extras = extraTests as Record<string, Test[]>;

export function withMoreTests<T extends { id: string; tests: Test[]; starter?: string }>(prefix: string, problem: T): T {
  const more = extras[`${prefix}:${problem.id}`];
  if (!more?.length) return problem;
  const arity = paramArity(problem.starter);
  const seen = new Set(problem.tests.map((test) => JSON.stringify(test.args)));
  const add = more.filter((test) => {
    if (seen.has(JSON.stringify(test.args))) return false;
    if (arity === null) return true;
    if (test.args.length === arity) return true;
    // Defaulted parameters may omit trailing args, including solve().
    return test.args.length < arity && hasDefaultParams(problem.starter);
  });
  if (add.length === 0) return problem;
  return { ...problem, tests: [...problem.tests, ...add] };
}

function paramArity(starter: string | undefined): number | null {
  if (!starter) return null;
  const body = starter.match(/(?:def|function)\s+solve\s*\(([^)]*)\)/)?.[1];
  if (body === undefined) return null;
  return body
    .split(",")
    .map((name) => name.trim())
    .filter(Boolean).length;
}

function hasDefaultParams(starter: string | undefined): boolean {
  if (!starter) return false;
  const body = starter.match(/(?:def|function)\s+solve\s*\(([^)]*)\)/)?.[1] ?? "";
  return body.includes("=");
}
