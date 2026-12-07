import { code, links } from "./sheetUtil";

export const slidingWindowWarmups = [
  code({
    id: "window-max-sum",
    topicId: "sliding-window",
    title: "Biggest window of size k",
    difficulty: "easy",
    confidence: true,
    confidenceOrder: 1,
    links: links("Maximum sum of a subarray of size k"),
    blurb: "Slide a window of exactly k values and keep the largest sum.",
    prompt:
      "Return the largest sum of any contiguous stretch of exactly k values.\n\n[-1, -1, -2, 1, -2, 4, 1, 9, 3, 9] with k = 3 returns 21, from 9 + 3 + 9.",
    examples: [
      { input: "solve([-1, -1, -2, 1, -2, 4, 1, 9, 3, 9], 3)", output: "21" },
      { input: "solve([2, 1, 5], 2)", output: "6" },
    ],
    constraints: ["1 ≤ k ≤ nums.length ≤ 1000.", "Values may be negative."],
    hints: ["Add the first k values, then remember that sum.", "Each step adds the new end and subtracts the value that just fell out."],
    approach: "Keep one running sum of the current window. When the window slides, add the incoming value and subtract the outgoing one. The answer is the largest sum you saw.",
    starter: "function solve(nums, k) {\n  \n}\n",
    solution:
      "function solve(nums, k) {\n  let sum = 0;\n  for (let i = 0; i < k; i++) sum += nums[i];\n  let best = sum;\n  for (let i = k; i < nums.length; i++) {\n    sum += nums[i] - nums[i - k];\n    if (sum > best) best = sum;\n  }\n  return best;\n}\n",
    tests: [
      { args: [[-1, -1, -2, 1, -2, 4, 1, 9, 3, 9], 3], expected: 21 },
      { args: [[2, 1, 5], 2], expected: 6 },
      { args: [[-4, -2, -8], 2], expected: -6 },
    ],
  }),
  code({
    id: "window-sum-exact",
    topicId: "sliding-window",
    title: "A stretch that adds to K",
    difficulty: "easy",
    confidence: true,
    confidenceOrder: 2,
    links: links("Subarray with given sum"),
    blurb: "Positive values only. Grow the window, then shrink it while the sum is too big.",
    prompt:
      "Every value in nums is positive. Return \"Yes\" when some contiguous stretch adds to exactly k, and \"No\" when none does.\n\n[1, 2, 1, 3, 4] with k = 3 is \"Yes\", because 1 + 2 and 2 + 1 and 3 all work. [1, 2, 1, 3] with k = 5 is \"No\".",
    examples: [
      { input: "solve([1, 2, 1, 3, 4], 3)", output: "\"Yes\"" },
      { input: "solve([1, 2, 1, 3], 5)", output: "\"No\"" },
    ],
    constraints: ["1 ≤ nums.length ≤ 1000.", "Every value is positive."],
    hints: ["Add values on the right until the sum reaches k or passes it.", "While the sum is larger than k, drop values from the left. Positive numbers are what make that safe."],
    approach: "Grow the right end. While the sum is above k, move the left end forward. If the sum lands on k, return \"Yes\". If the right end finishes the row without a hit, return \"No\".",
    starter: "function solve(nums, k) {\n  \n}\n",
    solution:
      "function solve(nums, k) {\n  let left = 0;\n  let sum = 0;\n  for (let right = 0; right < nums.length; right++) {\n    sum += nums[right];\n    while (sum > k && left <= right) {\n      sum -= nums[left];\n      left += 1;\n    }\n    if (sum === k) return \"Yes\";\n  }\n  return \"No\";\n}\n",
    tests: [
      { args: [[1, 2, 1, 3, 4], 3], expected: "Yes" },
      { args: [[1, 2, 1, 3], 5], expected: "No" },
      { args: [[1, 1], 2], expected: "Yes" },
    ],
  }),
  code({
    id: "income-span",
    topicId: "sliding-window",
    title: "Widest income span",
    difficulty: "easy",
    confidence: true,
    confidenceOrder: 3,
    links: links("Longest subarray with absolute difference less than or equal to limit"),
    blurb: "After sorting, the widest window whose ends differ by at most k.",
    prompt:
      "incomes[i] is one family's income. Return the most families you can keep together when every pair in the chosen group differs by at most k.\n\n[13, 1, 17, 12, 2, 15] with k = 5 returns 4, from 12, 13, 15, and 17. [1, 10, 20] with k = 7 returns 1, because every pair differs by more than 7.",
    examples: [
      { input: "solve([13, 1, 17, 12, 2, 15], 5)", output: "4" },
      { input: "solve([1, 10, 20], 7)", output: "1" },
    ],
    constraints: ["1 ≤ incomes.length ≤ 1000.", "0 ≤ k.", "Incomes are non-negative."],
    hints: ["Sort first. In a sorted row, the widest gap inside a window is the last value minus the first.", "Grow the right end. While that gap is over k, move the left end."],
    approach: "Sort a copy. Slide a window across it. While the newest income minus the oldest income in the window is over k, drop the left end. The answer is the longest window you kept.",
    starter: "function solve(incomes, k) {\n  \n}\n",
    solution:
      "function solve(incomes, k) {\n  const a = [...incomes].sort((x, y) => x - y);\n  let left = 0;\n  let best = 0;\n  for (let right = 0; right < a.length; right++) {\n    while (a[right] - a[left] > k) left += 1;\n    const width = right - left + 1;\n    if (width > best) best = width;\n  }\n  return best;\n}\n",
    tests: [
      { args: [[13, 1, 17, 12, 2, 15], 5], expected: 4 },
      { args: [[1, 10, 20], 7], expected: 1 },
      { args: [[5, 5, 5], 0], expected: 3 },
    ],
  }),
  code({
    id: "windows-under",
    topicId: "sliding-window",
    title: "Stretches under M",
    difficulty: "easy",
    confidence: true,
    confidenceOrder: 4,
    links: links("Number of subarrays with sum less than M"),
    blurb: "Positive values. Count every contiguous stretch whose sum is strictly under M.",
    prompt:
      "Every value in nums is positive. Return how many contiguous stretches add to a sum strictly less than m.\n\n[1, 5, 1, 3, 2] with m = 5 returns 5. The stretches are [1], [1], [1, 3], [3], and [2]. A sum of exactly 5 does not count.",
    examples: [
      { input: "solve([1, 5, 1, 3, 2], 5)", output: "5" },
      { input: "solve([1, 1, 1], 2)", output: "3" },
    ],
    constraints: ["1 ≤ nums.length ≤ 1000.", "Every value is positive.", "m is positive."],
    hints: ["Grow the right end and add its value.", "While the window sum is m or more, drop the left end. Every start between the new left end and the right end is a valid stretch."],
    approach: "Keep a window whose sum is under m. After each new right end, the number of new valid stretches is the number of starts still inside the window.",
    starter: "function solve(nums, m) {\n  \n}\n",
    solution:
      "function solve(nums, m) {\n  let left = 0;\n  let sum = 0;\n  let count = 0;\n  for (let right = 0; right < nums.length; right++) {\n    sum += nums[right];\n    while (left <= right && sum >= m) {\n      sum -= nums[left];\n      left += 1;\n    }\n    count += right - left + 1;\n  }\n  return count;\n}\n",
    tests: [
      { args: [[1, 5, 1, 3, 2], 5], expected: 5 },
      { args: [[1, 1, 1], 2], expected: 3 },
      { args: [[4], 4], expected: 0 },
    ],
  }),
  code({
    id: "window-min-sum",
    topicId: "sliding-window",
    title: "Smallest window of size k",
    difficulty: "easy",
    confidence: true,
    confidenceOrder: 5,
    links: links("Minimum sum of k consecutive elements"),
    blurb: "The same sliding sum, keeping the smallest one.",
    prompt:
      "Return the smallest sum of any contiguous stretch of exactly k values.\n\n[9, 9, -5, 9, 5] with k = 3 returns 9, from -5 + 9 + 5. The other windows sum to 13 and 13. [2, 7, 6, 2, -5] with k = 4 returns 10, from 7 + 6 + 2 + -5.",
    examples: [
      { input: "solve([9, 9, -5, 9, 5], 3)", output: "9" },
      { input: "solve([2, 7, 6, 2, -5], 4)", output: "10" },
    ],
    constraints: ["1 ≤ k ≤ nums.length ≤ 1000.", "Values may be negative."],
    hints: ["This is the largest-window problem with the comparison turned around.", "Subtract the value that leaves and add the value that enters."],
    approach: "Sum the first k values. Slide one step at a time, and keep the smaller of the running sum and the best so far.",
    starter: "function solve(nums, k) {\n  \n}\n",
    solution:
      "function solve(nums, k) {\n  let sum = 0;\n  for (let i = 0; i < k; i++) sum += nums[i];\n  let best = sum;\n  for (let i = k; i < nums.length; i++) {\n    sum += nums[i] - nums[i - k];\n    if (sum < best) best = sum;\n  }\n  return best;\n}\n",
    tests: [
      { args: [[9, 9, -5, 9, 5], 3], expected: 9 },
      { args: [[2, 7, 6, 2, -5], 4], expected: 10 },
      { args: [[4, 1], 1], expected: 1 },
    ],
  }),
  code({
    id: "even-sum-spans",
    topicId: "sliding-window",
    title: "Even stretches",
    difficulty: "easy",
    confidence: true,
    confidenceOrder: 6,
    links: links("Count subarrays with even sum"),
    blurb: "A stretch has an even sum when its two prefix sums have the same parity.",
    prompt:
      "Return how many contiguous stretches of nums have an even sum. A single even value counts. An empty stretch does not.\n\n[2, 5, 4, 4, 4] returns 7: [2], [4], [4], [4], [4, 4], [4, 4], and [4, 4, 4].",
    examples: [
      { input: "solve([2, 5, 4, 4, 4])", output: "7" },
      { input: "solve([1, 1])", output: "1" },
    ],
    constraints: ["1 ≤ nums.length ≤ 1000.", "Values are non-negative integers."],
    hints: ["Track the running sum's parity, even or odd.", "A new stretch ending here is even when an earlier prefix had this same parity. Count the empty prefix as even."],
    approach: "Walk once with a running sum. Keep how many earlier prefixes were even and how many were odd, including the empty prefix. Each time you arrive at a parity, every earlier prefix of that parity closes an even stretch.",
    starter: "function solve(nums) {\n  \n}\n",
    solution:
      "function solve(nums) {\n  let even = 1;\n  let odd = 0;\n  let sum = 0;\n  let count = 0;\n  for (const value of nums) {\n    sum += value;\n    if (sum % 2 === 0) {\n      count += even;\n      even += 1;\n    } else {\n      count += odd;\n      odd += 1;\n    }\n  }\n  return count;\n}\n",
    tests: [
      { args: [[2, 5, 4, 4, 4]], expected: 7 },
      { args: [[1, 1]], expected: 1 },
      { args: [[2]], expected: 1 },
    ],
  }),
  code({
    id: "repeat-at-least",
    topicId: "sliding-window",
    title: "Longest stretch where every letter repeats",
    difficulty: "easy",
    confidence: true,
    confidenceOrder: 7,
    links: links("Longest substring with at least k repeating characters"),
    blurb: "Every letter inside the stretch appears at least k times.",
    prompt:
      "s is a lowercase word. Return the length of the longest contiguous stretch in which every letter that appears does so at least k times. If no stretch qualifies, return 0.\n\n\"aaabb\" with k = 3 returns 3, from \"aaa\". \"ababbc\" with k = 2 returns 5, from \"ababb\": a appears twice and b appears three times.",
    examples: [
      { input: "solve(\"aaabb\", 3)", output: "3" },
      { input: "solve(\"ababbc\", 2)", output: "5" },
    ],
    constraints: ["1 ≤ s.length ≤ 1000.", "s is lowercase letters.", "1 ≤ k."],
    hints: ["Decide how many different letters the stretch is allowed to use, from 1 up to 26.", "For a fixed count, slide a window that holds exactly that many letters, and accept it only when each of them has reached k."],
    approach: "Try each target number of distinct letters. Slide a window that never holds more than that many letters. When it holds exactly that many and each of them appears at least k times, keep the window length if it is the best.",
    starter: "function solve(s, k) {\n  \n}\n",
    solution:
      "function solve(s, k) {\n  let best = 0;\n  const limit = Math.min(26, s.length);\n  for (let target = 1; target <= limit; target++) {\n    const count = new Map();\n    let left = 0;\n    let unique = 0;\n    let ready = 0;\n    for (let right = 0; right < s.length; right++) {\n      const add = s[right];\n      count.set(add, (count.get(add) || 0) + 1);\n      if (count.get(add) === 1) unique += 1;\n      if (count.get(add) === k) ready += 1;\n      while (unique > target) {\n        const drop = s[left];\n        if (count.get(drop) === k) ready -= 1;\n        count.set(drop, count.get(drop) - 1);\n        if (count.get(drop) === 0) unique -= 1;\n        left += 1;\n      }\n      if (unique === target && ready === unique) best = Math.max(best, right - left + 1);\n    }\n  }\n  return best;\n}\n",
    tests: [
      { args: ["aaabb", 3], expected: 3 },
      { args: ["ababbc", 2], expected: 5 },
      { args: ["abc", 2], expected: 0 },
    ],
  }),
];
