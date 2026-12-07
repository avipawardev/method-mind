import { code, links } from "./sheetUtil";

export const queueTwo = [
  code({
    id: "queue-from-stacks",
    topicId: "queues-ii",
    title: "A line from two piles",
    difficulty: "easy",
    confidence: true,
    confidenceOrder: 1,
    links: links("Implement queue using stacks"),
    blurb: "Push onto one pile, pour onto the other, and the oldest value sits on top.",
    prompt:
      "Build a line using two piles. ops starts from empty piles. [0, x] pushes x into the line. [2] removes the front and records nothing. [1] records the front. The samples never peek or remove an empty line.\n\n[[0, 1], [0, 2], [0, 3], [1], [2], [1]] pushes 1, then 2, then 3, records the front 1, removes it, and records the new front 2.",
    examples: [
      { input: "solve([[0, 1], [0, 2], [0, 3], [1], [2], [1]])", output: "[1, 2]" },
      { input: "solve([[0, 7], [1], [2], [0, 8], [1]])", output: "[7, 8]" },
    ],
    constraints: ["1 ≤ ops.length < 1000.", "A pushed value is an integer."],
    hints: ["A push can cost a full pour. A peek and a pop should only touch the top of the pile that holds the front.", "After each push, the oldest value needs to be the one a peek would read."],
    approach: "On a push, pour the ready pile back, place the new value, and pour again so the front is on top. A peek reads that top. A pop removes it.",
    starter: "function solve(ops) {\n  \n}\n",
    solution:
      "function solve(ops) {\n  const inbox = [];\n  const outbox = [];\n  const out = [];\n  for (const op of ops) {\n    if (op[0] === 0) {\n      while (outbox.length) inbox.push(outbox.pop());\n      inbox.push(op[1]);\n      while (inbox.length) outbox.push(inbox.pop());\n    } else if (op[0] === 1) out.push(outbox[outbox.length - 1]);\n    else outbox.pop();\n  }\n  return out;\n}\n",
    tests: [
      { args: [[[0, 1], [0, 2], [0, 3], [1], [2], [1]]], expected: [1, 2] },
      { args: [[[0, 7], [1], [2], [0, 8], [1]]], expected: [7, 8] },
      { args: [[[0, 4], [0, 5], [2], [1]]], expected: [5] },
    ],
  }),
  code({
    id: "stack-from-queues",
    topicId: "queues-ii",
    title: "A pile from two lines",
    difficulty: "easy",
    confidence: true,
    confidenceOrder: 2,
    links: links("Implement stack using queues"),
    blurb: "A new value goes to the front of the line. Peek and pop both report that front.",
    prompt:
      "Build a pile using two lines. ops starts from empty lines. [0, x] pushes x onto the pile. [1] records the top and leaves it there. [2] records the top and removes it. The samples never peek or pop an empty pile.\n\n[[0, 1], [0, 2], [0, 3], [1], [2], [1]] pushes 1, then 2, then 3. The top is 3, the pop records 3, and the next top is 2. The recorded lines are [3, 3, 2].",
    examples: [
      { input: "solve([[0, 1], [0, 2], [0, 3], [1], [2], [1]])", output: "[3, 3, 2]" },
      { input: "solve([[0, 9], [2]])", output: "[9]" },
    ],
    constraints: ["1 ≤ ops.length < 1000.", "A pushed value is an integer."],
    hints: ["On a push, the new value has to end up at the front, with the older values behind it.", "Both a peek and a pop read that front. Only the pop removes it."],
    approach: "A push enqueues the new value on a fresh line, then moves every older value behind it. A peek reads the front. A pop records the front and removes it.",
    starter: "function solve(ops) {\n  \n}\n",
    solution:
      "function solve(ops) {\n  let line = [];\n  const out = [];\n  for (const op of ops) {\n    if (op[0] === 0) {\n      const next = [op[1]];\n      while (line.length) next.push(line.shift());\n      line = next;\n    } else if (op[0] === 1) out.push(line[0]);\n    else out.push(line.shift());\n  }\n  return out;\n}\n",
    tests: [
      { args: [[[0, 1], [0, 2], [0, 3], [1], [2], [1]]], expected: [3, 3, 2] },
      { args: [[[0, 9], [2]]], expected: [9] },
      { args: [[[0, 4], [0, 6], [1], [2], [1]]], expected: [6, 6, 4] },
    ],
  }),
  code({
    id: "delete-mixed-pair",
    topicId: "queues-ii",
    title: "Delete a mixed pair",
    difficulty: "easy",
    confidence: true,
    confidenceOrder: 3,
    links: links("Delete adjacent 01 or 10"),
    blurb: "Two players delete an adjacent 01 or 10. The first player starts.",
    prompt:
      "s contains only 0 and 1. A move deletes two adjacent characters that are different, so the pair is 01 or 10. Two players alternate, and the first player starts. Both play as well as possible. A player who cannot move loses. Return \"YES\" when the first player wins, and \"NO\" otherwise.\n\n\"01\" is \"YES\": the first player deletes the only pair. \"1111\" is \"NO\": there is no mixed pair. \"0011\" is \"NO\": the first delete leaves \"01\", and the second player takes it.",
    examples: [
      { input: "solve(\"01\")", output: "\"YES\"" },
      { input: "solve(\"1111\")", output: "\"NO\"" },
      { input: "solve(\"0011\")", output: "\"NO\"" },
    ],
    constraints: ["1 ≤ s.length ≤ 100.", "s contains only 0 and 1."],
    hints: ["Every move removes one 0 and one 1.", "The game lasts as many moves as the smaller of the two counts. An odd count means the first player takes the last move."],
    approach: "Count the zeros and the ones. The first player wins when the smaller count is odd.",
    starter: "function solve(s) {\n  \n}\n",
    solution:
      "function solve(s) {\n  let zeros = 0;\n  for (const ch of s) if (ch === \"0\") zeros += 1;\n  const moves = Math.min(zeros, s.length - zeros);\n  return moves % 2 === 1 ? \"YES\" : \"NO\";\n}\n",
    tests: [
      { args: ["01"], expected: "YES" },
      { args: ["1111"], expected: "NO" },
      { args: ["0011"], expected: "NO" },
      { args: ["010"], expected: "YES" },
      { args: ["000"], expected: "NO" },
    ],
  }),
  code({
    id: "taller-prefix-rounds",
    topicId: "queues-ii",
    title: "Taller prefix rounds",
    difficulty: "easy",
    confidence: true,
    confidenceOrder: 4,
    links: links("Minimum rounds strictly increasing queue"),
    blurb: "Each round boards a strictly taller prefix. Everyone else keeps their place.",
    prompt:
      "heights lists people from the front of the line to the back. In one round, people board from the front while each one is strictly taller than the person who boarded just before them. The first person of a round always boards. Anyone who is not strictly taller stays in the line, in the same order, for a later round. Return how many rounds it takes until the line is empty.\n\n[1, 3, 2, 4, 4, 5, 3, 6] takes 4 rounds. The rounds board [1, 3], then [2, 4], then [4, 5], then [3, 6].",
    examples: [
      { input: "solve([1, 3, 2, 4, 4, 5, 3, 6])", output: "4" },
      { input: "solve([1, 2, 3])", output: "1" },
    ],
    constraints: ["1 ≤ heights.length < 1000.", "Heights are positive integers."],
    hints: ["Take from the front, and stop at the first person who is not strictly taller than the last one who boarded.", "Everyone from that person to the back stays, in the same order."],
    approach: "Each round removes a strictly increasing prefix and counts as one. The first person who breaks the increase, and everyone behind them, form the line for the next round.",
    starter: "function solve(heights) {\n  \n}\n",
    solution:
      "function solve(heights) {\n  const line = [...heights];\n  let rounds = 0;\n  while (line.length) {\n    rounds += 1;\n    let last = line.shift();\n    while (line.length && line[0] > last) last = line.shift();\n  }\n  return rounds;\n}\n",
    tests: [
      { args: [[1, 3, 2, 4, 4, 5, 3, 6]], expected: 4 },
      { args: [[1, 2, 3]], expected: 1 },
      { args: [[3, 2, 1]], expected: 3 },
      { args: [[4, 4]], expected: 2 },
    ],
  }),
  code({
    id: "ticket-seconds",
    topicId: "queues-ii",
    title: "Seconds at the ticket line",
    difficulty: "easy",
    confidence: true,
    confidenceOrder: 5,
    links: links("Time needed to buy tickets"),
    blurb: "The front person buys one ticket, then goes to the back if they still need more.",
    prompt:
      "tickets[i] is how many tickets the person at position i + 1 still wants. Each second, the person at the front buys one ticket. If they still want more, they join the back immediately. k starts at 1. Return the second when person k buys their last ticket.\n\n[5, 1, 1, 1] and k = 1 returns 8. Person 1 wants 5 tickets. The three people behind each buy 1 ticket before that person is finished, so the time is 5 + 1 + 1 + 1.",
    examples: [
      { input: "solve([5, 1, 1, 1], 1)", output: "8" },
      { input: "solve([5, 1, 1, 1], 2)", output: "2" },
    ],
    constraints: ["1 ≤ tickets.length < 1000.", "1 ≤ k ≤ tickets.length.", "1 ≤ tickets[i] ≤ 100."],
    hints: ["Person k's own tickets all count.", "A person in front buys at most tickets[k] tickets. A person behind buys at most one fewer, because k's last purchase ends the count."],
    approach: "Turn k into a 0-based index. Add the chosen person's tickets, at most that many from each person in front, and at most one fewer from each person behind.",
    starter: "function solve(tickets, k) {\n  \n}\n",
    solution:
      "function solve(tickets, k) {\n  const at = k - 1;\n  let time = 0;\n  for (let i = 0; i < tickets.length; i++) {\n    if (i <= at) time += Math.min(tickets[i], tickets[at]);\n    else time += Math.min(tickets[i], tickets[at] - 1);\n  }\n  return time;\n}\n",
    tests: [
      { args: [[5, 1, 1, 1], 1], expected: 8 },
      { args: [[5, 1, 1, 1], 2], expected: 2 },
      { args: [[2, 3, 2], 3], expected: 6 },
    ],
  }),
];
