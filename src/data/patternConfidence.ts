import { code, links } from "./sheetUtil";

export const patternConfidence = [
  code({
    id: "ticket-queue-time",
    topicId: "queues",
    title: "Seconds until one person finishes",
    difficulty: "easy",
    sheetOrder: 40,
    links: links("Time needed to buy tickets"),
    blurb: "The front buys one ticket, then steps to the back if they still want more.",
    prompt:
      "tickets[i] is how many tickets the person at position i still wants. Every second the person at the front buys one ticket. If they still want more, they move to the back. Return the second on which person k buys their last ticket.\n\nPerson k is finished on the second their remaining count hits zero. People with zero tickets are skipped.",
    examples: [
      { input: "solve([2, 3, 2], 2)", output: "6" },
      { input: "solve([5, 1, 1, 1], 0)", output: "8" },
    ],
    constraints: ["1 ≤ tickets.length ≤ 100.", "Each person wants between 1 and 100 tickets."],
    hints: ["A full round in which everyone still waiting buys one ticket costs one second per person.", "Stop on the second person k reaches zero."],
    approach: "Walk the line again and again. Decrement a positive count, add one second, and return when index k hits zero.",
    starter: "function solve(tickets, k) {\n  \n}\n",
    solution:
      "function solve(tickets, k) {\n  const a = tickets.slice();\n  let seconds = 0;\n  while (a[k] > 0) {\n    for (let i = 0; i < a.length; i++) {\n      if (a[i] === 0) continue;\n      a[i] -= 1;\n      seconds += 1;\n      if (i === k && a[k] === 0) return seconds;\n    }\n  }\n  return seconds;\n}\n",
    tests: [
      { args: [[2, 3, 2], 2], expected: 6 },
      { args: [[5, 1, 1, 1], 0], expected: 8 },
      { args: [[1], 0], expected: 1 },
    ],
  }),
  code({
    id: "lunch-queue",
    topicId: "queues",
    title: "Students who never reach a sandwich",
    difficulty: "medium",
    sheetOrder: 41,
    links: links("Number of students unable to eat lunch"),
    blurb: "The front student eats the front sandwich or walks to the back.",
    prompt:
      "students[i] and sandwiches[j] are 0 or 1, the preference and the sandwich type. The queue's front student eats the front sandwich when they match, and that sandwich leaves. Otherwise the student moves to the back. Return how many students are still waiting when nobody left in the queue wants the front sandwich.",
    examples: [
      { input: "solve([1, 1, 0, 0], [0, 1, 0, 1])", output: "0" },
      { input: "solve([1, 1, 1, 0, 0, 1], [1, 0, 0, 0, 1, 1])", output: "3" },
    ],
    constraints: ["The two arrays have the same length, from 1 to 100.", "Every value is 0 or 1."],
    hints: ["If a full pass moves every student and nobody eats, the queue is stuck.", "A match resets that stuck counter."],
    approach: "Rotate the front student to the back on a mismatch. Stop when the number of consecutive mismatches equals the number of students still waiting.",
    starter: "function solve(students, sandwiches) {\n  \n}\n",
    solution:
      "function solve(students, sandwiches) {\n  const q = students.slice();\n  let i = 0;\n  let stall = 0;\n  while (q.length && stall < q.length) {\n    if (q[0] === sandwiches[i]) {\n      q.shift();\n      i += 1;\n      stall = 0;\n    } else {\n      q.push(q.shift());\n      stall += 1;\n    }\n  }\n  return q.length;\n}\n",
    tests: [
      { args: [[1, 1, 0, 0], [0, 1, 0, 1]], expected: 0 },
      { args: [[1, 1, 1, 0, 0, 1], [1, 0, 0, 0, 1, 1]], expected: 3 },
    ],
  }),
  code({
    id: "first-unique-stream",
    topicId: "queues",
    title: "First unique value so far",
    difficulty: "easy",
    sheetOrder: 42,
    links: links("First unique number in a stream"),
    blurb: "A queue remembers candidates in arrival order. A count knocks out repeats.",
    prompt:
      "Read nums from left to right. After each value, return the first value that has appeared once so far. If every value so far has a duplicate, return -1 for that step. The answer is an array with one entry per input value.",
    examples: [
      { input: "solve([1, 2, 1])", output: "[1, 1, 2]" },
      { input: "solve([1, 1])", output: "[1, -1]" },
    ],
    constraints: ["1 ≤ nums.length ≤ 1000."],
    hints: ["Push every value into a queue when you see it.", "Pop the front while its count is greater than one."],
    approach: "A map stores counts. The queue holds values in arrival order. The front of the queue is the first unique value once repeats have been popped.",
    starter: "function solve(nums) {\n  \n}\n",
    solution:
      "function solve(nums) {\n  const count = new Map();\n  const q = [];\n  const out = [];\n  for (const n of nums) {\n    count.set(n, (count.get(n) || 0) + 1);\n    q.push(n);\n    while (q.length && count.get(q[0]) > 1) q.shift();\n    out.push(q.length ? q[0] : -1);\n  }\n  return out;\n}\n",
    tests: [
      { args: [[1, 2, 1]], expected: [1, 1, 2] },
      { args: [[1, 1]], expected: [1, -1] },
      { args: [[7]], expected: [7] },
    ],
  }),
  code({
    id: "ring-ops",
    topicId: "circular-queue",
    title: "Run a ring of slots",
    difficulty: "easy",
    sheetOrder: 40,
    links: links("Design circular queue"),
    blurb: "Enqueue writes the next free slot. Dequeue advances the front. Both wrap.",
    prompt:
      "A ring holds at most capacity values. ops is a list of commands. [1, x] enqueues x. [0] dequeues the front. Return the values still in the ring, front first, after every command. If an enqueue finds the ring full, return \"full\". If a dequeue finds it empty, return \"empty\".",
    examples: [
      { input: "solve(3, [[1, 4], [1, 5], [0], [1, 6]])", output: "[5, 6]" },
      { input: "solve(2, [[1, 1], [1, 2], [1, 3]])", output: "\"full\"" },
    ],
    constraints: ["1 ≤ capacity ≤ 100.", "At most 200 commands."],
    hints: ["Store the front index and the number of filled slots.", "The write index is (front + size) mod capacity."],
    approach: "An array is the ring. Enqueue writes at the rear and grows size. Dequeue moves the front forward and shrinks size. Either command can fail when size is capacity or zero.",
    starter: "function solve(capacity, ops) {\n  \n}\n",
    solution:
      "function solve(capacity, ops) {\n  const buf = Array(capacity).fill(null);\n  let head = 0;\n  let size = 0;\n  for (const op of ops) {\n    if (op[0] === 1) {\n      if (size === capacity) return \"full\";\n      buf[(head + size) % capacity] = op[1];\n      size += 1;\n    } else {\n      if (size === 0) return \"empty\";\n      head = (head + 1) % capacity;\n      size -= 1;\n    }\n  }\n  const out = [];\n  for (let i = 0; i < size; i++) out.push(buf[(head + i) % capacity]);\n  return out;\n}\n",
    tests: [
      { args: [3, [[1, 4], [1, 5], [0], [1, 6]]], expected: [5, 6] },
      { args: [2, [[1, 1], [1, 2], [1, 3]]], expected: "full" },
      { args: [2, [[0]]], expected: "empty" },
    ],
  }),
  code({
    id: "recent-pings",
    topicId: "circular-queue",
    title: "How many calls are still recent",
    difficulty: "easy",
    sheetOrder: 41,
    links: links("Number of recent calls"),
    blurb: "Drop timestamps that have fallen behind the current time by more than the gap.",
    prompt:
      "times is a growing list of call timestamps, already sorted. gap is how far back a call still counts. After each new timestamp t, drop every earlier call strictly older than t - gap, then record how many calls remain. Return that count after every timestamp.",
    examples: [
      { input: "solve([1, 100, 3001, 3002], 3000)", output: "[1, 2, 3, 3]" },
      { input: "solve([1, 2, 3], 0)", output: "[1, 1, 1]", note: "A gap of 0 keeps only the timestamp just added." },
    ],
    constraints: ["times is sorted ascending.", "1 ≤ times.length ≤ 1000."],
    hints: ["A queue stores the timestamps that are still inside the window.", "The front is the oldest call. Pop it while it is too old."],
    approach: "Push the new time, then pop the front while it is strictly less than t - gap. The queue length is the answer for that step.",
    starter: "function solve(times, gap) {\n  \n}\n",
    solution:
      "function solve(times, gap) {\n  const q = [];\n  const out = [];\n  for (const t of times) {\n    q.push(t);\n    while (q[0] < t - gap) q.shift();\n    out.push(q.length);\n  }\n  return out;\n}\n",
    tests: [
      { args: [[1, 100, 3001, 3002], 3000], expected: [1, 2, 3, 3] },
      { args: [[1, 2, 3], 0], expected: [1, 1, 1] },
    ],
  }),
  code({
    id: "majority-count",
    topicId: "hash-frequency",
    title: "Value that owns more than half the row",
    difficulty: "easy",
    sheetOrder: 40,
    links: links("Majority element"),
    blurb: "Count each value. The answer, if it exists, appears more than n / 2 times.",
    prompt:
      "Return the value that appears more than nums.length / 2 times. If no value does, return -1.",
    examples: [
      { input: "solve([3, 2, 3])", output: "3" },
      { input: "solve([1, 2, 3])", output: "-1" },
    ],
    constraints: ["1 ≤ nums.length ≤ 1000."],
    hints: ["A map from value to count is enough.", "Compare the best count with length / 2 after the walk."],
    approach: "One pass fills the counts and remembers the value with the highest count. Return it only when that count is strictly greater than half the length.",
    starter: "function solve(nums) {\n  \n}\n",
    solution:
      "function solve(nums) {\n  const count = new Map();\n  let best = nums[0];\n  let seen = 0;\n  for (const n of nums) {\n    const c = (count.get(n) || 0) + 1;\n    count.set(n, c);\n    if (c > seen) { seen = c; best = n; }\n  }\n  return seen > nums.length / 2 ? best : -1;\n}\n",
    tests: [
      { args: [[3, 2, 3]], expected: 3 },
      { args: [[1, 2, 3]], expected: -1 },
      { args: [[8, 8, 8, 1]], expected: 8 },
    ],
  }),
  code({
    id: "first-unique-index",
    topicId: "hash-frequency",
    title: "Index of the first character that appears once",
    difficulty: "easy",
    sheetOrder: 41,
    links: links("First unique character"),
    blurb: "Count the characters, then walk the string again for the first count of one.",
    prompt:
      "Return the index of the first character in text that appears exactly once. If every character repeats, return -1.",
    examples: [
      { input: 'solve("leetcode")', output: "0", note: "l appears once and is first." },
      { input: 'solve("aabb")', output: "-1" },
    ],
    constraints: ["1 ≤ text.length ≤ 1000.", "text is lowercase letters."],
    hints: ["The first pass only counts.", "The second pass must go left to right so the earliest index wins."],
    approach: "A map stores how often each character appears. The second walk returns the first index whose count is 1.",
    starter: "function solve(text) {\n  \n}\n",
    solution:
      "function solve(text) {\n  const count = new Map();\n  for (const ch of text) count.set(ch, (count.get(ch) || 0) + 1);\n  for (let i = 0; i < text.length; i++) if (count.get(text[i]) === 1) return i;\n  return -1;\n}\n",
    tests: [
      { args: ["leetcode"], expected: 0 },
      { args: ["aabb"], expected: -1 },
      { args: ["z"], expected: 0 },
    ],
  }),
  code({
    id: "array-intersect",
    topicId: "hash-frequency",
    title: "Shared values, counted with their smaller multiplicity",
    difficulty: "easy",
    sheetOrder: 42,
    links: links("Intersection of two arrays"),
    blurb: "A value can be shared only as many times as it appears in both rows.",
    prompt:
      "Return the values that appear in both a and b. If a value appears twice in both, it appears twice in the answer. Sort the answer ascending.",
    examples: [
      { input: "solve([1, 2, 2, 1], [2, 2])", output: "[2, 2]" },
      { input: "solve([4, 9, 5], [9, 4, 9, 8, 4])", output: "[4, 9]" },
    ],
    constraints: ["Each array has length at most 1000."],
    hints: ["Count the first array.", "Walk the second array and take a value only while its remaining count is positive."],
    approach: "The map is the stock of the first array. Each take from the second array spends one unit of stock. Sort at the end.",
    starter: "function solve(a, b) {\n  \n}\n",
    solution:
      "function solve(a, b) {\n  const count = new Map();\n  for (const n of a) count.set(n, (count.get(n) || 0) + 1);\n  const out = [];\n  for (const n of b) {\n    if ((count.get(n) || 0) > 0) {\n      out.push(n);\n      count.set(n, count.get(n) - 1);\n    }\n  }\n  return out.sort((x, y) => x - y);\n}\n",
    tests: [
      { args: [[1, 2, 2, 1], [2, 2]], expected: [2, 2] },
      { args: [[4, 9, 5], [9, 4, 9, 8, 4]], expected: [4, 9] },
    ],
  }),
  code({
    id: "nearby-duplicate",
    topicId: "hash-prefix",
    title: "A repeat inside a window of indexes",
    difficulty: "easy",
    sheetOrder: 40,
    links: links("Contains duplicate II"),
    blurb: "Remember the last index of each value. The gap to the new index is the test.",
    prompt:
      "Return true when some value appears at two indexes i and j with i ≠ j and j - i ≤ k. Otherwise return false.",
    examples: [
      { input: "solve([1, 2, 3, 1], 3)", output: "true", note: "The two 1s are three apart." },
      { input: "solve([1, 2, 3, 1, 2, 3], 2)", output: "false" },
    ],
    constraints: ["0 ≤ k ≤ nums.length.", "nums.length ≤ 1000."],
    hints: ["A map from value to the latest index is enough.", "Update the index after the comparison, so the previous sighting is the one you measure."],
    approach: "Store the last index of each value. When the value appears again, compare the distance with k before overwriting the index.",
    starter: "function solve(nums, k) {\n  \n}\n",
    solution:
      "function solve(nums, k) {\n  const last = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    if (last.has(nums[i]) && i - last.get(nums[i]) <= k) return true;\n    last.set(nums[i], i);\n  }\n  return false;\n}\n",
    tests: [
      { args: [[1, 2, 3, 1], 3], expected: true },
      { args: [[1, 0, 1, 1], 1], expected: true },
      { args: [[1, 2, 3, 1, 2, 3], 2], expected: false },
    ],
  }),
  code({
    id: "subarray-sum-count",
    topicId: "hash-prefix",
    title: "How many slices add to the target",
    difficulty: "medium",
    sheetOrder: 41,
    links: links("Subarray sum equals K"),
    blurb: "The map remembers how many times each prefix total has already appeared.",
    prompt:
      "Return the number of contiguous slices of nums whose values add to k. A slice may be a single element. Overlapping slices both count.",
    examples: [
      { input: "solve([1, 1, 1], 2)", output: "2" },
      { input: "solve([1, 2, 3], 3)", output: "2", note: "[1, 2] and [3]." },
    ],
    constraints: ["1 ≤ nums.length ≤ 1000."],
    hints: ["A prefix sum of 0 has been seen once before the array starts.", "At sum S, every earlier prefix of S - k closes one slice."],
    approach: "Walk once, keeping the running sum. Add the number of times sum - k was seen, then record the new sum.",
    starter: "function solve(nums, k) {\n  \n}\n",
    solution:
      "function solve(nums, k) {\n  const seen = new Map([[0, 1]]);\n  let sum = 0;\n  let total = 0;\n  for (const n of nums) {\n    sum += n;\n    total += seen.get(sum - k) || 0;\n    seen.set(sum, (seen.get(sum) || 0) + 1);\n  }\n  return total;\n}\n",
    tests: [
      { args: [[1, 1, 1], 2], expected: 2 },
      { args: [[1, 2, 3], 3], expected: 2 },
      { args: [[1], 0], expected: 0 },
    ],
  }),
  code({
    id: "shortest-degree-span",
    topicId: "hash-frequency",
    title: "Shortest slice that still holds the most frequent value",
    difficulty: "medium",
    sheetOrder: 43,
    links: links("Degree of an array"),
    blurb: "The degree is the highest frequency. Among values with that frequency, take the tightest first-to-last span.",
    prompt:
      "The degree of nums is the highest number of times any value appears. Return the length of the shortest contiguous slice that has that same degree.",
    examples: [
      { input: "solve([1, 2, 2, 3, 1])", output: "2", note: "The two 2s sit next to each other. The two 1s are farther apart." },
      { input: "solve([1, 2, 2, 3, 1, 4, 2])", output: "6" },
    ],
    constraints: ["1 ≤ nums.length ≤ 1000."],
    hints: ["Remember the first index of each value.", "When a count ties the best frequency, keep the smaller span."],
    approach: "One pass stores the first index and the count. A candidate span is last index minus first index plus one. Keep the shortest span among values that share the highest count.",
    starter: "function solve(nums) {\n  \n}\n",
    solution:
      "function solve(nums) {\n  const count = new Map();\n  const first = new Map();\n  let best = 0;\n  let width = nums.length;\n  for (let i = 0; i < nums.length; i++) {\n    if (!first.has(nums[i])) first.set(nums[i], i);\n    const c = (count.get(nums[i]) || 0) + 1;\n    count.set(nums[i], c);\n    const span = i - first.get(nums[i]) + 1;\n    if (c > best || (c === best && span < width)) {\n      best = c;\n      width = span;\n    }\n  }\n  return width;\n}\n",
    tests: [
      { args: [[1, 2, 2, 3, 1]], expected: 2 },
      { args: [[1, 2, 2, 3, 1, 4, 2]], expected: 6 },
    ],
  }),
  code({
    id: "rotate-chain",
    topicId: "dll-reorder",
    title: "Rotate the chain to the right",
    difficulty: "medium",
    sheetOrder: 40,
    links: links("Rotate list"),
    blurb: "The tail's back-link finds the new head without walking from the front every time.",
    prompt:
      "nums is the chain from head to tail. Rotate it to the right by k places: the last value becomes the new head, and you repeat that k times. k may be larger than the length. Return the values in the new head-to-tail order. An empty chain stays empty.",
    examples: [
      { input: "solve([1, 2, 3, 4, 5], 2)", output: "[4, 5, 1, 2, 3]" },
      { input: "solve([1, 2], 3)", output: "[2, 1]", note: "Three steps on a chain of two is the same as one step." },
    ],
    constraints: ["0 ≤ nums.length ≤ 500.", "k ≥ 0."],
    hints: ["k mod length is the only part that moves anything.", "The new head is length - (k mod length) steps from the front."],
    approach: "Reduce k with the length. The suffix of that many nodes moves to the front. With back-links you could walk from the tail, but the values in order are enough to cut the same suffix.",
    starter: "function solve(nums, k) {\n  \n}\n",
    solution:
      "function solve(nums, k) {\n  if (!nums.length) return [];\n  const n = nums.length;\n  const shift = ((k % n) + n) % n;\n  return nums.slice(n - shift).concat(nums.slice(0, n - shift));\n}\n",
    tests: [
      { args: [[1, 2, 3, 4, 5], 2], expected: [4, 5, 1, 2, 3] },
      { args: [[1, 2], 3], expected: [2, 1] },
      { args: [[9], 0], expected: [9] },
    ],
  }),
];
