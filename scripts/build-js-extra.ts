import { writeFileSync } from "node:fs";
import { problems } from "../src/data/jsProblems.ts";
import { rows } from "./jsRows.ts";

const extraArgs: Record<string, unknown[][]> = {
  "js-welcome-new-p1": [[], [], [], []],
  "js-welcome-p1": [[0], [-1], [100]],
  "js-engines-p1": [[""], ["Browser"], ["browser "]],
  "js-es-p1": [[2014], [2016], [2026]],
  "js-variables-p1": [[true], [null], [undefined]],
  "js-operators-p1": [[100, 50], [80, 25], [0, 10]],
  "js-precedence-p1": [[0, 0, 5], [5, 2, 2], [10, 0, 3]],
  "js-conditionals-p1": [[0], [21], [100]],
  "js-login-p1": [["no", "tea"], ["Ada", "tea"], ["ada", "TEA"]],
  "js-ternary-p1": [[0], [100], [61]],
  "js-switch-p1": [["member"], ["Admin"], [""]],
  "js-coercion-p1": [[undefined, 5], ["", 5], [false, 5]],
  "js-functions-p1": [["Lin"], ["Sam"], [""]],
  "js-fn-value-p1": [["guest"], ["Admin"], [""]],
  "js-context-p1": [["a"], ["js"], ["Hello"]],
  "js-hoisting-p1": [[1], [-2], [11]],
  "js-scope-p1": [[0], [9], [-3]],
  "js-this-p1": [["Lin"], ["Sam"], [""]],
  "js-arrays-p1": [[[1, 2]], [[5, 5, 5, 9]], [[true, false]]],
  "js-callbacks-p1": [[[0]], [[2, 2]], [[-1, 4]]],
  "js-filter-p1": [[[2]], [[0, 1, 2]], [[]]],
  "js-slice-p1": [[[1, 2]], [[]], [[9, 8, 7]]],
  "js-objects-p1": [[{}, "city"], [{ n: 1 }, "n"], [{ city: "Pune", name: "Ada" }, "name"]],
  "js-methods-p1": [["Sam"], [""], ["Jo"]],
  "js-for-p1": [[0], [2], [10]],
  "js-while-p1": [[1], [2], [4]],
  "js-foreach-p1": [[[5]], [[1, -1]], [[10, 10]]],
  "js-forof-p1": [[["a"]], [["x", "y", "z"]], [[1, 2]]],
  "js-this-method-p1": [["Lin"], ["Sam"], [""]],
  "js-new-p1": [["Sam"], [""], ["Jo"]],
  "js-proto-p1": [[], [], [], []],
  "js-chain-p1": [["member"], ["owner"], ["x"]],
  "js-mdn-p1": [[""], ["a"], ["AbC"]],
  "js-iife-p1": [[1], [3], [-4]],
  "js-lexical-p1": [[0], [1], [10]],
  "js-closure-p1": [[0], [2], [8]],
  "js-bind-p1": [["Sam"], [""], ["Jo"]],
  "js-loop-scope-p1": [[], [], [], []],
  "js-templates-p1": [["", 0], ["A", 1], ["Lin", -1]],
  "js-maps-p1": [[[["Ada", 0]]], [[[]]], [[["Ada", 10], ["Ada", 2]]]],
  "js-destructure-p1": [[{ city: "" }], [{ city: "Pune", name: "A" }], [{ name: "Ada" }]],
  "js-spread-p1": [[[1, 2], []], [[], []], [["a"], ["b", "c"]]],
  "js-classes-p1": [["Sam"], [""], ["Jo"]],
  "js-getters-p1": [[-40], [10], [37]],
  "js-inheritance-p1": [["Sam"], [""], ["Jo"]],
  "js-event-loop-p1": [[], [], [], []],
  "js-2021-p1": [[undefined, 8], [false, 8], ["", 8]],
  "js-iife-interview-p1": [[0], [1], [-3]],
  "js-quirks-p1": [[""], [1]],
};

function solveOf(source: string): (...args: unknown[]) => unknown {
  return new Function(`${source}\nreturn solve;`)() as (...args: unknown[]) => unknown;
}

function lit(value: unknown): string {
  if (value === undefined) return "undefined";
  if (typeof value === "number" && !Number.isFinite(value)) return String(value);
  if (Array.isArray(value)) return `[${value.map((item) => lit(item)).join(", ")}]`;
  if (value && typeof value === "object") {
    const proto = Object.getPrototypeOf(value);
    if (proto === Object.prototype || proto === null) {
      return `{ ${Object.entries(value).map(([key, item]) => `${JSON.stringify(key)}: ${lit(item)}`).join(", ")} }`;
    }
  }
  return JSON.stringify(value);
}

const extraTests: Record<string, { args: unknown[]; expected: unknown }[]> = {};
for (const problem of problems) {
  if (problem.kind !== "function") continue;
  const more = extraArgs[problem.id];
  if (!more) throw new Error(`Missing extra inputs for ${problem.id}`);
  const solve = solveOf(problem.solution);
  extraTests[problem.id] = more.map((args) => ({ args, expected: solve(...args) }));
  const total = problem.tests.length + more.length;
  if (total < 5) throw new Error(`${problem.id} has ${total} tests`);
}

type Row = [string, string, "easy" | "medium" | "hard", string, string, string, string, string, unknown[][]];

const built = rows.map((row, index) => {
  const [conceptId, title, difficulty, prompt, hint, approach, params, body, cases] = row;
  if (cases.length !== 5) throw new Error(`${conceptId} ${title} needs 5 cases`);
  const solution = body.trim().startsWith("function")
    ? body.endsWith("\n") ? body : `${body}\n`
    : `function solve(${params}) {\n  return ${body};\n}\n`;
  const solve = solveOf(solution);
  const tests = cases.map((args) => ({ args, expected: solve(...args) }));
  const starter = `function solve(${params}) {\n  \n}\n`;
  const first = tests[0];
  if (!first) throw new Error(title);
  const input = `solve(${first.args.map((item) => lit(item)).join(", ")})`;
  return {
    n: index,
    conceptId,
    title,
    difficulty,
    prompt,
    hint,
    approach,
    starter,
    solution,
    tests,
    input,
    output: lit(first.expected),
  };
});

const pageConcepts = new Set(problems.filter((problem) => problem.kind === "page").map((problem) => problem.conceptId));
const added = new Map<string, number>();
for (const row of built) added.set(row.conceptId, (added.get(row.conceptId) ?? 0) + 1);
for (const problem of problems) {
  if (problem.kind !== "function") continue;
  const count = 1 + (added.get(problem.conceptId) ?? 0);
  if (count < 5) throw new Error(`${problem.conceptId} has ${count} function problems`);
}
for (const id of added.keys()) {
  if (pageConcepts.has(id)) throw new Error(`${id} is a page lesson; add its problems in jsPageExtra.ts`);
}

const seen = new Map<string, number>();
const blocks = built.map((problem) => {
  const n = (seen.get(problem.conceptId) ?? 1) + 1;
  seen.set(problem.conceptId, n);
  return `  {
    id: ${lit(`${problem.conceptId}-p${n}`)},
    conceptId: ${lit(problem.conceptId)},
    kind: "function" as const,
    title: ${lit(problem.title)},
    difficulty: ${lit(problem.difficulty)},
    prompt: ${lit(problem.prompt)},
    examples: [{ input: ${lit(problem.input)}, output: ${JSON.stringify(problem.output)} }],
    constraints: [${lit(problem.hint)}],
    hints: [${lit(problem.hint)}],
    approach: ${lit(problem.approach)},
    starter: ${lit(problem.starter)},
    solution: ${lit(problem.solution)},
    tests: [${problem.tests.map((test) => `{ args: ${lit(test.args)}, expected: ${lit(test.expected)} }`).join(", ")}]
  }`;
});

const testBlock = Object.entries(extraTests)
  .map(([id, tests]) => `  ${JSON.stringify(id)}: [${tests.map((test) => `{ args: ${lit(test.args)}, expected: ${lit(test.expected)} }`).join(", ")}]`)
  .join(",\n");

const source = `// Generated by scripts/build-js-extra.ts. Edit the rows, then run the script again.
export const extraTests: Record<string, { args: unknown[]; expected: unknown }[]> = {
${testBlock}
};

export const extraProblems = [
${blocks.join(",\n")}
];
`;

writeFileSync(new URL("../src/data/jsExtraProblems.ts", import.meta.url), source);
console.log(`extra problems ${built.length}, extended tests ${Object.keys(extraTests).length}`);
