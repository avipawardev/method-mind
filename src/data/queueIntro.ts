import { code, links } from "./sheetUtil";

export const queueIntro = [
  code({
    id: "line-from-a-list",
    topicId: "queue-intro",
    title: "Enqueue and dequeue",
    difficulty: "easy",
    confidence: true,
    confidenceOrder: 1,
    links: links("Implement queue using a list"),
    blurb: "Add at the back. The take always comes from the front.",
    prompt:
      "ops is a list of line operations, starting from an empty line. [\"E\", x] adds x at the back. [\"D\"] takes the front and records it. A take on an empty line records \"Empty\".\n\n[[\"E\", 2], [\"E\", 3], [\"D\"], [\"D\"]] records [2, 3].",
    examples: [
      { input: "solve([[\"E\", 2], [\"E\", 3], [\"D\"], [\"D\"]])", output: "[2, 3]" },
      { input: "solve([[\"D\"], [\"E\", 4], [\"D\"]])", output: "[\"Empty\", 4]" },
    ],
    constraints: ["1 ≤ ops.length < 1000.", "A value added to the line is an integer."],
    hints: ["The end of one list is the back. The front is the other end.", "Record a take only. An add changes the line and records nothing."],
    approach: "Walk the operations. An add appends. A take reads and removes the front, or records that the line is empty.",
    starter: "function solve(ops) {\n  \n}\n",
    solution:
      "function solve(ops) {\n  const line = [];\n  const out = [];\n  for (const op of ops) {\n    if (op[0] === \"E\") line.push(op[1]);\n    else out.push(line.length ? line.shift() : \"Empty\");\n  }\n  return out;\n}\n",
    tests: [
      { args: [[["E", 2], ["E", 3], ["D"], ["D"]]], expected: [2, 3] },
      { args: [[["D"], ["E", 4], ["D"]]], expected: ["Empty", 4] },
      { args: [[["E", 5], ["D"], ["D"]]], expected: [5, "Empty"] },
    ],
  }),
  code({
    id: "line-with-a-limit",
    topicId: "queue-intro",
    title: "Line with a limit",
    difficulty: "easy",
    confidence: true,
    confidenceOrder: 2,
    links: links("Queue with fixed capacity"),
    blurb: "A person joins only while the line has room. Serving removes the front.",
    prompt:
      "limit is how many people the line can hold. Each query is a small list. [1, x] means person x tries to join the back. If there is room, they join and you record x. If the line is full, you record -1 and they do not join. [2] serves the person at the front: record their number and remove them. Serving an empty line records -1.\n\nlimit 2 and [[1, 1], [1, 2], [1, 3], [2], [2], [2]] records [1, 2, -1, 1, 2, -1]. Person 3 finds a full line. The last serve finds nobody left.",
    examples: [
      { input: "solve(2, [[1, 1], [1, 2], [1, 3], [2], [2], [2]])", output: "[1, 2, -1, 1, 2, -1]" },
      { input: "solve(1, [[1, 4], [1, 5], [2]])", output: "[4, -1, 4]" },
    ],
    constraints: ["1 ≤ limit < 1000.", "1 ≤ queries.length < 1000.", "A person's number is a positive integer."],
    hints: ["Compare the line's length with the limit before a person joins.", "A serve removes the front. It does not let a new person in."],
    approach: "Keep the people in arrival order. A join appends only when the length is below the limit. A serve shifts the front.",
    starter: "function solve(limit, queries) {\n  \n}\n",
    solution:
      "function solve(limit, queries) {\n  const line = [];\n  const out = [];\n  for (const query of queries) {\n    if (query[0] === 1) {\n      if (line.length < limit) {\n        line.push(query[1]);\n        out.push(query[1]);\n      } else out.push(-1);\n    } else out.push(line.length ? line.shift() : -1);\n  }\n  return out;\n}\n",
    tests: [
      { args: [2, [[1, 1], [1, 2], [1, 3], [2], [2], [2]]], expected: [1, 2, -1, 1, 2, -1] },
      { args: [1, [[1, 4], [1, 5], [2]]], expected: [4, -1, 4] },
      { args: [2, [[2], [1, 9]]], expected: [-1, 9] },
    ],
  }),
  code({
    id: "line-and-pile",
    topicId: "queue-intro",
    title: "Line and a pile",
    difficulty: "easy",
    confidence: true,
    confidenceOrder: 3,
    links: links("Queue and stack operations"),
    blurb: "One counter is a line. The other is a pile. The front of the line can move onto the pile.",
    prompt:
      "Two counters start empty. [1, x] adds x at the back of the line. [2, x] puts x on top of the pile. [3] records the front of the line, or -1 when the line is empty. It does not remove anyone. [4] records the top of the pile, or -1 when the pile is empty. [5] takes the front of the line and puts that person on the pile. An empty line makes [5] do nothing.\n\n[[1, 4], [2, 3], [1, 2], [3], [4], [5], [4]] records [4, 3, 4]. The line is 4 then 2, and the pile holds 3. The front report is 4 and the top report is 3. Then 4 moves onto the pile, and the next top report is 4.",
    examples: [
      { input: "solve([[1, 4], [2, 3], [1, 2], [3], [4], [5], [4]])", output: "[4, 3, 4]" },
      { input: "solve([[3], [4]])", output: "[-1, -1]" },
    ],
    constraints: ["1 ≤ ops.length < 1000.", "A person's number is an integer."],
    hints: ["[3] and [4] only read. [5] is the operation that moves someone.", "After [5], the person who was at the front is the new top of the pile."],
    approach: "Keep a line and a pile. Reports read an end. The move shifts the line and pushes that value onto the pile.",
    starter: "function solve(ops) {\n  \n}\n",
    solution:
      "function solve(ops) {\n  const line = [];\n  const pile = [];\n  const out = [];\n  for (const op of ops) {\n    if (op[0] === 1) line.push(op[1]);\n    else if (op[0] === 2) pile.push(op[1]);\n    else if (op[0] === 3) out.push(line.length ? line[0] : -1);\n    else if (op[0] === 4) out.push(pile.length ? pile[pile.length - 1] : -1);\n    else if (line.length) pile.push(line.shift());\n  }\n  return out;\n}\n",
    tests: [
      { args: [[[1, 4], [2, 3], [1, 2], [3], [4], [5], [4]]], expected: [4, 3, 4] },
      { args: [[[3], [4]]], expected: [-1, -1] },
      { args: [[[1, 8], [5], [4], [3]]], expected: [8, -1] },
    ],
  }),
  code({
    id: "first-unique-gift",
    topicId: "queue-intro",
    title: "First unique in line",
    difficulty: "easy",
    confidence: true,
    confidenceOrder: 4,
    links: links("First unique character in a stream"),
    blurb: "After each new letter, record the first one that is still unique.",
    prompt:
      "s is a stream of lowercase letters. After each letter arrives, record the first letter that has appeared once so far. When every letter seen so far has a twin, record \"#\". Return one string of those records.\n\n\"abadbc\" becomes \"aabbdd\". The first a stays unique until the second a, and then b is the first unique letter until the second b. \"abcabc\" becomes \"aaabc#\".",
    examples: [
      { input: "solve(\"abadbc\")", output: "\"aabbdd\"" },
      { input: "solve(\"abcabc\")", output: "\"aaabc#\"" },
    ],
    constraints: ["1 ≤ s.length ≤ 20.", "s is lowercase letters."],
    hints: ["Count each letter, and keep a line of letters in arrival order.", "Drop the front while its count is greater than 1. The new front is the record, or # when the line is empty."],
    approach: "One pass. Push each letter, then pop the front while that letter is no longer unique. Append the front, or #.",
    starter: "function solve(s) {\n  \n}\n",
    solution:
      "function solve(s) {\n  const count = {};\n  const line = [];\n  let out = \"\";\n  for (const ch of s) {\n    count[ch] = (count[ch] || 0) + 1;\n    line.push(ch);\n    while (line.length && count[line[0]] > 1) line.shift();\n    out += line.length ? line[0] : \"#\";\n  }\n  return out;\n}\n",
    tests: [
      { args: ["abadbc"], expected: "aabbdd" },
      { args: ["abcabc"], expected: "aaabc#" },
      { args: ["a"], expected: "a" },
      { args: ["aa"], expected: "a#" },
    ],
  }),
  code({
    id: "where-to-start",
    topicId: "queue-intro",
    title: "Where to start the loop",
    difficulty: "easy",
    confidence: true,
    confidenceOrder: 5,
    links: links("Circular tour gas station"),
    blurb: "Pick the stop where the energy is enough to finish the circle.",
    prompt:
      "stops[i] is [energy, distance]. energy is what you gain at stop i. distance is how far it is to the next stop, and one unit of energy covers one unit of distance. The stops form a loop, so the last stop leads back to the first, and your start is also the end. Return the earliest index where you can finish the whole loop. Indexes start at 0. When no stop works, return \"No starting points\".\n\n[[1, 5], [10, 3], [3, 4]] returns 1. Starting at 0, energy 1 cannot cover distance 5. Starting at 1, energy 10 covers 3 and leaves 7. The next stop adds 3, which covers 4, and the remaining energy covers the last gap back to the start.",
    examples: [
      { input: "solve([[1, 5], [10, 3], [3, 4]])", output: "1" },
      { input: "solve([[1, 2], [1, 2]])", output: "\"No starting points\"" },
    ],
    constraints: ["1 ≤ stops.length < 1000.", "Energy and distance are non-negative integers."],
    hints: ["If the tank goes negative, every stop in that stretch fails. The next stop is the new candidate.", "The candidate works only when the total energy is at least the total distance."],
    approach: "One pass tracks the tank and the total. A negative tank moves the start to the next stop and clears the tank. If the total is negative, no start finishes the loop.",
    starter: "function solve(stops) {\n  \n}\n",
    solution:
      "function solve(stops) {\n  let total = 0;\n  let tank = 0;\n  let start = 0;\n  for (let i = 0; i < stops.length; i++) {\n    const gain = stops[i][0] - stops[i][1];\n    total += gain;\n    tank += gain;\n    if (tank < 0) {\n      start = i + 1;\n      tank = 0;\n    }\n  }\n  return total < 0 ? \"No starting points\" : start;\n}\n",
    tests: [
      { args: [[[1, 5], [10, 3], [3, 4]]], expected: 1 },
      { args: [[[1, 2], [1, 2]]], expected: "No starting points" },
      { args: [[[5, 1], [1, 5]]], expected: 0 },
      { args: [[[1, 2], [1, 2], [5, 1]]], expected: 2 },
    ],
  }),
];
