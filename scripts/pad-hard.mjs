import { createServer } from "vite";
import vm from "node:vm";
import fs from "node:fs";

const vite = await createServer({ server: { middlewareMode: true }, appType: "custom", logLevel: "error" });
const data = await vite.ssrLoadModule("/src/data/index.ts");
await vite.close();

function plain(value) {
  if (value === undefined || typeof value === "function") return false;
  if (typeof value === "number" && !Number.isFinite(value)) return false;
  if (Array.isArray(value)) return value.every(plain);
  if (value && typeof value === "object") return Object.values(value).every(plain);
  return true;
}

function run(solution, args) {
  const sandbox = { args, result: undefined };
  vm.runInNewContext(`${solution}\nresult = solve(...args);`, sandbox, { timeout: 80 });
  return sandbox.result;
}

function node(v, left = null, right = null) {
  return { v, left, right };
}
function walks(root) {
  const pre = [];
  const ino = [];
  const post = [];
  const visit = (current) => {
    if (!current) return;
    pre.push(current.v);
    visit(current.left);
    ino.push(current.v);
    visit(current.right);
    post.push(current.v);
  };
  visit(root);
  return { pre, ino, post };
}
const trees = [
  node(1, node(2)),
  node(1, null, node(2)),
  node(1, node(2, node(3))),
  node(1, null, node(2, null, node(3))),
  node(2, node(1), node(3)),
  node(1, node(2), node(3, node(4))),
  node(4, node(2, node(1), node(3)), node(6, node(5), node(7))),
].map(walks);

const solved = [
  ["5", "3", "4", "6", "7", "8", "9", "1", "2"],
  ["6", "7", "2", "1", "9", "5", "3", "4", "8"],
  ["1", "9", "8", "3", "4", "2", "5", "6", "7"],
  ["8", "5", "9", "7", "6", "1", "4", "2", "3"],
  ["4", "2", "6", "8", "5", "3", "7", "9", "1"],
  ["7", "1", "3", "9", "2", "4", "8", "5", "6"],
  ["9", "6", "1", "5", "3", "7", "2", "8", "4"],
  ["2", "8", "7", "4", "1", "9", "6", "3", "5"],
  ["3", "4", "5", "2", "8", "6", "1", "7", "9"],
];
function blank(row, col) {
  const board = solved.map((line) => line.slice());
  board[row][col] = ".";
  return board;
}

const extraArgs = {
  "score-parentheses": [["()"], ["(())"], ["()()"], ["(()())"], ["((()))"], ["()(())"], ["(())()"], ["()()()"]],
  "insert-bottom": [[[4, 5], 1], [[9], 2], [[1, 2, 3, 4], 7], [[0], 0], [[2, 2], 3], [[8, 1, 4], 6], [[1, 2], 9], [[6, 7, 8], 4]],
  "build-pre-in": trees.map((tree) => [tree.pre, tree.ino]),
  "build-in-post": trees.map((tree) => [tree.ino, tree.post]),
  "build-pre-post": trees.map((tree) => [tree.pre, tree.post]),
  "shortest-all-nodes": [
    [[[1], [0]]],
    [[[1, 2], [0], [0]]],
    [[[1], [0, 2], [1]]],
    [[[1, 2], [0, 3], [0], [1]]],
    [[[1], [0, 2], [1, 3], [2]]],
    [[[1, 3], [0, 2], [1], [0]]],
  ],
  "all-paths-source-target": [
    [[[1], []]],
    [[[1, 2], [2], []]],
    [[[1], [2], [3], []]],
    [[[2], [2], []]],
    [[[1, 2], [3], [3], []]],
    [[[1], [2, 3], [3], []]],
  ],
  "surrounded-regions": [
    [[["X", "X"], ["X", "O"]]],
    [[["O", "O"], ["O", "O"]]],
    [[["X", "O", "X"], ["X", "O", "X"], ["X", "X", "X"]]],
    [[["X", "X", "X"], ["X", "O", "X"], ["X", "X", "X"]]],
    [[["O"]]],
    [[["X"]]],
    [[["X", "X", "X"], ["X", "O", "X"], ["X", "O", "X"]]],
  ],
  "articulation-points": [
    [4, [[0, 1], [1, 2], [2, 3]]],
    [4, [[0, 1], [1, 2], [2, 0], [0, 3]]],
    [1, []],
    [6, [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5]]],
    [3, []],
    [4, [[0, 1], [0, 2], [0, 3]]],
    [5, [[0, 1], [1, 2], [2, 3], [3, 4], [1, 4]]],
  ],
  "critical-bridges": [
    [4, [[0, 1], [1, 2], [2, 3]]],
    [3, [[0, 1], [1, 2], [2, 0]]],
    [2, [[0, 1]]],
    [1, []],
    [5, [[0, 1], [1, 2], [2, 0], [1, 3], [3, 4]]],
    [4, [[0, 1], [0, 2], [0, 3]]],
  ],
  "safe-states": [
    [[[]]],
    [[[1], []]],
    [[[1, 2], [], []]],
    [[[0], [0]]],
    [[[1], [], [0]]],
    [[[1, 2], [3], [3], []]],
    [[[2], [2], []]],
  ],
  "recipes-from-supplies": [
    [["bread"], [["yeast", "flour"]], ["yeast", "flour"]],
    [["cake", "icing"], [["flour", "egg"], ["cake", "sugar"]], ["flour", "egg", "sugar"]],
    [["soup"], [["water"]], []],
    [["a", "b"], [["x"], ["a"]], ["x"]],
    [["toast", "jam"], [["bread"], ["toast", "berry"]], ["bread", "berry"]],
    [["tea"], [["leaf", "water"]], ["water", "leaf"]],
  ],
  "alien-dictionary": [
    [["ba", "bc"]],
    [["abc", "abd"]],
    [["z", "x"]],
    [["abc", "ab"]],
    [["a", "b", "c"]],
    [["wrt", "wrf"]],
    [["abc", "abx", "abz"]],
  ],
  "accounts-merge": [
    [[["Gabe", "gabe@m.com"], ["Gabe", "gabe2@m.com"]]],
    [[["A", "a@x.com", "b@x.com"], ["B", "b@x.com"]]],
    [[["Mary", "mary@m.com"]]],
    [[["Ann", "a@x.com"], ["Ann", "b@x.com"], ["Ann", "a@x.com", "c@x.com"]]],
    [[["Bo", "bo@x.com"], ["Li", "li@x.com"]]],
  ],
  "floyd-negative": [
    [3, [[0, 1, 1], [1, 2, 1], [2, 0, 1]]],
    [2, [[0, 1, -1], [1, 0, -1]]],
    [1, []],
    [3, [[0, 1, -2], [1, 2, 3]]],
    [4, [[0, 1, 1], [1, 2, -3], [2, 1, 1]]],
    [3, [[0, 1, 4], [1, 2, -2], [2, 0, -3]]],
  ],
  "palindrome-partition": [["aa"], ["aba"], ["abc"], ["aaa"], ["ab"], ["aabaa"], ["bb"]],
  "sudoku-solver": [[solved], [blank(0, 0)], [blank(0, 2)], [blank(4, 4)], [blank(8, 8)], [blank(2, 5)], [blank(5, 3)]],
  "word-search-ii": [
    [[["a", "b"], ["c", "d"]], ["ab", "cd", "ac", "bad", "x"]],
    [[["a"]], ["a", "b"]],
    [[["c", "a", "t"], ["r", "a", "t"]], ["cat", "rat", "car", "at"]],
    [[["o", "a"], ["e", "t"]], ["oat", "eat", "at", "to"]],
    [[["h", "i"]], ["hi", "ih", "h"]],
    [[["a", "b", "c"]], ["abc", "cba", "ab", "bc", "z"]],
  ],
  "letter-combinations": [["2"], ["7"], ["9"], ["234"], ["8"], ["46"], ["5"]],
  "task-scheduler-greedy": [
    [["A", "A", "A"], 2],
    [["A", "B", "A"], 2],
    [["A"], 1],
    [["A", "A", "B", "B"], 2],
    [["A", "A", "A", "B", "C"], 2],
    [["A", "B", "C"], 1],
    [["A", "A", "A", "A"], 3],
  ],
  "stack-from-queues": [
    [[[0, 1], [1], [2]]],
    [[[0, 3], [0, 1], [2], [2]]],
    [[[0, 5], [0, 6], [1], [1], [2]]],
    [[[0, 2], [2]]],
    [[[0, 8], [0, 9], [0, 1], [2], [1], [2]]],
    [[[0, 4], [1], [0, 7], [2], [1]]],
  ],
};

const file = new URL("../src/data/moreTests.json", import.meta.url);
const extras = JSON.parse(fs.readFileSync(file, "utf8"));
let added = 0;
for (const problem of data.problems) {
  if (problem.kind !== "code" || !extraArgs[problem.id]) continue;
  const key = `sheet:${problem.id}`;
  const have = new Set(problem.tests.map((test) => JSON.stringify(test.args)));
  const bucket = extras[key] ?? [];
  let grown = 0;
  for (const args of extraArgs[problem.id]) {
    if (problem.tests.length + grown >= 8) break;
    const signature = JSON.stringify(args);
    if (have.has(signature)) continue;
    try {
      const expected = run(problem.solution, args);
      if (!plain(expected)) continue;
      bucket.push({ args, expected });
      have.add(signature);
      grown += 1;
      added += 1;
    } catch {
      // skip inputs the reference solution rejects
    }
  }
  if (bucket.length) extras[key] = bucket;
}
fs.writeFileSync(file, JSON.stringify(extras));
console.log("added", added);

const short = data.problems.filter((problem) => problem.kind === "code" && data.onSheet(problem) && problem.tests.length < 6);
console.log("still short before this file is reloaded", short.map((problem) => `${problem.id}:${problem.tests.length}`).join(", "));
