import { code, links } from "./sheetUtil";

const lc = (slug: string) => `https://leetcode.com/problems/${slug}/`;

export const patternQueue = [
  code({
    id: "circular-queue-design",
    topicId: "circular-queue",
    title: "Design a circular queue",
    difficulty: "medium",
    sheetOrder: 1,
    links: links("Design circular queue", lc("design-circular-queue")),
    blurb: "A fixed-capacity queue whose ends wrap around an array.",
    prompt:
      "Simulate a circular queue. The first call is \"MyCircularQueue\" with the capacity. Later calls are \"enQueue\" and \"deQueue\", plus \"Front\", \"Rear\", \"isEmpty\", and \"isFull\".\n\nenQueue adds at the rear and returns false when the queue is full. deQueue removes the front and returns false when it is empty. Front and Rear return the value, or -1 when the queue is empty. The constructor contributes null. Every other call contributes its boolean or number.",
    examples: [
      {
        input: "solve([\"MyCircularQueue\", \"enQueue\", \"enQueue\", \"enQueue\", \"enQueue\", \"Rear\", \"isFull\", \"deQueue\", \"enQueue\", \"Rear\"], [[3], [1], [2], [3], [4], [], [], [], [4], []])",
        output: "[null, true, true, true, false, 3, true, true, true, 4]",
      },
    ],
    constraints: ["Capacity is at least 1.", "At most 300 calls."],
    hints: ["Store a head index and a size, not only two pointers.", "The next rear slot is (head + size) modulo the capacity."],
    approach: "An array of the given length, a head, and a size. Full means size equals capacity. Empty means size is 0. Moving the head or the size wraps with modulo.",
    starter: "function solve(ops, args) {\n  \n}\n",
    solution:
      "function solve(ops, args) {\n  let data = [];\n  let cap = 0;\n  let head = 0;\n  let size = 0;\n  const out = [];\n  for (let i = 0; i < ops.length; i++) {\n    const op = ops[i];\n    if (op === \"MyCircularQueue\") {\n      cap = args[i][0];\n      data = Array(cap);\n      head = 0;\n      size = 0;\n      out.push(null);\n    } else if (op === \"enQueue\") {\n      if (size === cap) out.push(false);\n      else {\n        data[(head + size) % cap] = args[i][0];\n        size += 1;\n        out.push(true);\n      }\n    } else if (op === \"deQueue\") {\n      if (size === 0) out.push(false);\n      else {\n        head = (head + 1) % cap;\n        size -= 1;\n        out.push(true);\n      }\n    } else if (op === \"Front\") out.push(size ? data[head] : -1);\n    else if (op === \"Rear\") out.push(size ? data[(head + size - 1) % cap] : -1);\n    else if (op === \"isEmpty\") out.push(size === 0);\n    else out.push(size === cap);\n  }\n  return out;\n}\n",
    tests: [
      {
        args: [["MyCircularQueue", "enQueue", "enQueue", "enQueue", "enQueue", "Rear", "isFull", "deQueue", "enQueue", "Rear"], [[3], [1], [2], [3], [4], [], [], [], [4], []]],
        expected: [null, true, true, true, false, 3, true, true, true, 4],
      },
    ],
  }),
  code({
    id: "circular-deque",
    topicId: "circular-queue",
    title: "Design a circular deque",
    difficulty: "medium",
    sheetOrder: 2,
    links: links("Design circular deque", lc("design-circular-deque")),
    blurb: "A fixed ring that inserts and deletes at either end.",
    prompt:
      "Simulate a circular double-ended queue. The first call is \"MyCircularDeque\" with the capacity. Later calls are \"insertFront\", \"insertLast\", \"deleteFront\", \"deleteLast\", \"getFront\", \"getRear\", \"isEmpty\", and \"isFull\".\n\nAn insert returns false when the deque is full. A delete returns false when it is empty. getFront and getRear return -1 when it is empty. The constructor contributes null.",
    examples: [
      {
        input: "solve([\"MyCircularDeque\", \"insertLast\", \"insertLast\", \"insertFront\", \"insertFront\", \"getRear\", \"isFull\", \"deleteLast\", \"insertFront\", \"getFront\"], [[3], [1], [2], [3], [4], [], [], [], [4], []])",
        output: "[null, true, true, true, false, 2, true, true, true, 4]",
      },
    ],
    constraints: ["Capacity is at least 1.", "At most 300 calls."],
    hints: ["insertFront steps the head backward, wrapping with modulo.", "The rear is (head + size - 1) modulo the capacity."],
    approach: "The same ring as a circular queue. insertFront moves the head one slot backward before writing. deleteLast only shrinks the size.",
    starter: "function solve(ops, args) {\n  \n}\n",
    solution:
      "function solve(ops, args) {\n  let data = [];\n  let cap = 0;\n  let head = 0;\n  let size = 0;\n  const out = [];\n  for (let i = 0; i < ops.length; i++) {\n    const op = ops[i];\n    if (op === \"MyCircularDeque\") {\n      cap = args[i][0];\n      data = Array(cap);\n      head = 0;\n      size = 0;\n      out.push(null);\n    } else if (op === \"insertFront\") {\n      if (size === cap) out.push(false);\n      else {\n        head = (head - 1 + cap) % cap;\n        data[head] = args[i][0];\n        size += 1;\n        out.push(true);\n      }\n    } else if (op === \"insertLast\") {\n      if (size === cap) out.push(false);\n      else {\n        data[(head + size) % cap] = args[i][0];\n        size += 1;\n        out.push(true);\n      }\n    } else if (op === \"deleteFront\") {\n      if (size === 0) out.push(false);\n      else {\n        head = (head + 1) % cap;\n        size -= 1;\n        out.push(true);\n      }\n    } else if (op === \"deleteLast\") {\n      if (size === 0) out.push(false);\n      else {\n        size -= 1;\n        out.push(true);\n      }\n    } else if (op === \"getFront\") out.push(size ? data[head] : -1);\n    else if (op === \"getRear\") out.push(size ? data[(head + size - 1) % cap] : -1);\n    else if (op === \"isEmpty\") out.push(size === 0);\n    else out.push(size === cap);\n  }\n  return out;\n}\n",
    tests: [
      {
        args: [["MyCircularDeque", "insertLast", "insertLast", "insertFront", "insertFront", "getRear", "isFull", "deleteLast", "insertFront", "getFront"], [[3], [1], [2], [3], [4], [], [], [], [4], []]],
        expected: [null, true, true, true, false, 2, true, true, true, 4],
      },
    ],
  }),
  code({
    id: "array-queue",
    topicId: "circular-queue",
    title: "Queue using an array",
    difficulty: "medium",
    sheetOrder: 3,
    links: links("Implement queue using array"),
    blurb: "Enqueue at the end, dequeue from the front, without shifting every element.",
    prompt:
      "Simulate a queue stored in an array. The first call is \"ArrayQueue\". Later calls are \"enqueue\" with one number, \"dequeue\", \"front\", and \"isEmpty\".\n\nenqueue contributes null. dequeue and front return the front value, or -1 when the queue is empty. isEmpty returns true or false.\n\nA correct array queue remembers where the front is, so a dequeue does not slide every later value down by one.",
    examples: [
      {
        input: "solve([\"ArrayQueue\", \"enqueue\", \"enqueue\", \"front\", \"dequeue\", \"dequeue\", \"isEmpty\"], [[], [1], [2], [], [], [], []])",
        output: "[null, null, null, 1, 1, 2, true]",
      },
    ],
    constraints: ["At most 300 calls."],
    hints: ["Push new values at the end of the array.", "A head index walks forward on dequeue. Do not splice the array."],
    approach: "The array grows only at the back. head is the index of the current front. dequeue returns that value and advances head. Empty means head has caught the length.",
    starter: "function solve(ops, args) {\n  \n}\n",
    solution:
      "function solve(ops, args) {\n  const data = [];\n  let head = 0;\n  const out = [];\n  for (let i = 0; i < ops.length; i++) {\n    const op = ops[i];\n    if (op === \"ArrayQueue\") out.push(null);\n    else if (op === \"enqueue\") {\n      data.push(args[i][0]);\n      out.push(null);\n    } else if (op === \"dequeue\") out.push(head < data.length ? data[head++] : -1);\n    else if (op === \"front\") out.push(head < data.length ? data[head] : -1);\n    else out.push(head === data.length);\n  }\n  return out;\n}\n",
    tests: [
      {
        args: [["ArrayQueue", "enqueue", "enqueue", "front", "dequeue", "dequeue", "isEmpty"], [[], [1], [2], [], [], [], []]],
        expected: [null, null, null, 1, 1, 2, true],
      },
      {
        args: [["ArrayQueue", "dequeue", "isEmpty"], [[], [], []]],
        expected: [null, -1, true],
      },
    ],
  }),
  code({
    id: "circular-game",
    topicId: "queues",
    title: "Winner of the circular game",
    difficulty: "medium",
    sheetOrder: 2,
    links: links("Find the winner of the circular game", lc("find-the-winner-of-the-circular-game")),
    blurb: "Friends stand in a circle and every kth friend leaves.",
    prompt:
      "n friends stand in a circle, numbered 1 through n. Counting starts at 1 and moves clockwise. The kth friend still in the circle leaves, and the next count starts at the next remaining friend. Return the number of the last friend left.\n\nFor 5 friends and a count of 2, the friends leave in the order 2, 4, 1, 5, and 3 wins.",
    examples: [
      { input: "solve(5, 2)", output: "3" },
      { input: "solve(6, 5)", output: "1" },
    ],
    constraints: ["1 ≤ k ≤ n ≤ 500."],
    hints: ["A queue can rotate: take the front and put it at the back, k - 1 times, then drop the next front.", "The circle shrinks by one friend each round."],
    approach: "Keep the remaining friends in order. Each round moves k - 1 friends from the front to the back, then removes the front. The last remaining number is the winner.",
    starter: "function solve(n, k) {\n  \n}\n",
    solution:
      "function solve(n, k) {\n  const circle = [];\n  for (let i = 1; i <= n; i++) circle.push(i);\n  let index = 0;\n  while (circle.length > 1) {\n    index = (index + k - 1) % circle.length;\n    circle.splice(index, 1);\n  }\n  return circle[0];\n}\n",
    tests: [
      { args: [5, 2], expected: 3 },
      { args: [6, 5], expected: 1 },
      { args: [1, 1], expected: 1 },
    ],
  }),
  code({
    id: "josephus",
    topicId: "queues",
    title: "Josephus problem",
    difficulty: "medium",
    sheetOrder: 3,
    links: links("Josephus problem"),
    blurb: "Every kth person in a circle is eliminated until one remains.",
    prompt:
      "n people stand in a circle, numbered 1 through n. Starting at person 1, count k people among those still standing, and the person on whom the count lands leaves. Continue from the next person. Return the number of the last person remaining.\n\nPeople are numbered from 1. A count of k includes the person where the new count begins.",
    examples: [
      { input: "solve(5, 2)", output: "3" },
      { input: "solve(7, 3)", output: "4" },
    ],
    constraints: ["1 ≤ k ≤ n ≤ 500."],
    hints: ["This is the same circle as the winner game.", "A list of the people still standing, plus an index that wraps, is enough."],
    approach: "Start with 1 through n. Repeatedly jump k - 1 steps ahead in the remaining list and remove that person. The index stays where the next count begins.",
    starter: "function solve(n, k) {\n  \n}\n",
    solution:
      "function solve(n, k) {\n  const people = [];\n  for (let i = 1; i <= n; i++) people.push(i);\n  let index = 0;\n  while (people.length > 1) {\n    index = (index + k - 1) % people.length;\n    people.splice(index, 1);\n  }\n  return people[0];\n}\n",
    tests: [
      { args: [5, 2], expected: 3 },
      { args: [7, 3], expected: 4 },
      { args: [1, 1], expected: 1 },
    ],
  }),
];
