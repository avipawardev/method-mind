import { code, links } from "./sheetUtil";

export const sortWarmups = [
  code({
    id: "selection-sort-row",
    topicId: "bubble-selection",
    title: "Selection sort",
    difficulty: "easy",
    confidence: true,
    confidenceOrder: 1,
    links: links("Selection sort"),
    blurb: "Park the next minimum at the front of the unsorted stretch.",
    prompt:
      "Return nums in increasing order by selection sort. For each position, scan the unsorted stretch to its right, find the smallest value, and swap that value into the position. Write the swaps yourself.\n\n[3, 5, 0, 9, 8] becomes [0, 3, 5, 8, 9].",
    examples: [
      { input: "solve([3, 5, 0, 9, 8])", output: "[0, 3, 5, 8, 9]" },
      { input: "solve([2, 2, 1])", output: "[1, 2, 2]" },
    ],
    constraints: ["1 ≤ nums.length < 500.", "Values may be negative."],
    hints: ["The outer loop is the position you are filling.", "The inner loop remembers the index of the smallest value, then one swap writes it into place."],
    approach: "For index i, scan j from i + 1 to the end and keep the index of the minimum. Swap nums[i] with that index. Then i moves forward.",
    starter: "function solve(nums) {\n  \n}\n",
    solution:
      "function solve(nums) {\n  const a = [...nums];\n  for (let i = 0; i < a.length; i++) {\n    let minAt = i;\n    for (let j = i + 1; j < a.length; j++) {\n      if (a[j] < a[minAt]) minAt = j;\n    }\n    const saved = a[i];\n    a[i] = a[minAt];\n    a[minAt] = saved;\n  }\n  return a;\n}\n",
    tests: [
      { args: [[3, 5, 0, 9, 8]], expected: [0, 3, 5, 8, 9] },
      { args: [[2, 2, 1]], expected: [1, 2, 2] },
      { args: [[4]], expected: [4] },
    ],
  }),
  code({
    id: "bubble-sort-row",
    topicId: "bubble-selection",
    title: "Bubble sort",
    difficulty: "easy",
    confidence: true,
    confidenceOrder: 2,
    links: links("Bubble sort"),
    blurb: "Swap a larger neighbor with the one on its left until the row is ordered.",
    prompt:
      "Return nums in increasing order by bubble sort. Walk the row and swap any neighbor pair that is out of order. Repeat until a pass makes no swaps, or until you have made enough passes for the largest values to reach the end. Write the swaps yourself.\n\n[3, 5, 0, 9, 8] becomes [0, 3, 5, 8, 9].",
    examples: [
      { input: "solve([3, 5, 0, 9, 8])", output: "[0, 3, 5, 8, 9]" },
      { input: "solve([1, 3, 2])", output: "[1, 2, 3]" },
    ],
    constraints: ["1 ≤ nums.length < 500.", "Values may be negative."],
    hints: ["Compare index i with index i + 1.", "After one pass the largest value in the unsorted stretch sits at the end, so the next pass can be shorter."],
    approach: "For each pass, walk adjacent pairs and swap when the left value is larger. Each pass fixes one more value at the end.",
    starter: "function solve(nums) {\n  \n}\n",
    solution:
      "function solve(nums) {\n  const a = [...nums];\n  for (let pass = 0; pass < a.length; pass++) {\n    for (let i = 0; i < a.length - 1 - pass; i++) {\n      if (a[i] > a[i + 1]) {\n        const saved = a[i];\n        a[i] = a[i + 1];\n        a[i + 1] = saved;\n      }\n    }\n  }\n  return a;\n}\n",
    tests: [
      { args: [[3, 5, 0, 9, 8]], expected: [0, 3, 5, 8, 9] },
      { args: [[1, 3, 2]], expected: [1, 2, 3] },
      { args: [[-1, -3, 2]], expected: [-3, -1, 2] },
    ],
  }),
  code({
    id: "sort-by-square",
    topicId: "bubble-selection",
    title: "Sort by square",
    difficulty: "easy",
    confidence: true,
    confidenceOrder: 3,
    links: links("Sort array by square of elements"),
    blurb: "Order the values by x * x. A tie keeps the earlier input first.",
    prompt:
      "Return the values of nums ordered by their squares, smallest square first. The square of x is x * x. When two squares are equal, the value that appears earlier in nums stays earlier.\n\n[-2, 3, 1, -4, 6] has squares 4, 9, 1, 16, 36, so the result is [1, -2, 3, -4, 6].",
    examples: [
      { input: "solve([-2, 3, 1, -4, 6])", output: "[1, -2, 3, -4, 6]" },
      { input: "solve([-2, 2])", output: "[-2, 2]" },
    ],
    constraints: ["1 ≤ nums.length ≤ 1000.", "Each value is between -1000 and 1000."],
    hints: ["Compare the squares, not the raw values. -4 is smaller than 1, and its square is larger.", "Carry the original index so a tie can prefer the earlier value."],
    approach: "Sort by square, and break a tie by the original index. The result is the values in that order.",
    starter: "function solve(nums) {\n  \n}\n",
    solution:
      "function solve(nums) {\n  return nums\n    .map((value, index) => ({ value, index }))\n    .sort((a, b) => {\n      const diff = a.value * a.value - b.value * b.value;\n      if (diff !== 0) return diff;\n      return a.index - b.index;\n    })\n    .map((item) => item.value);\n}\n",
    tests: [
      { args: [[-2, 3, 1, -4, 6]], expected: [1, -2, 3, -4, 6] },
      { args: [[-2, 2]], expected: [-2, 2] },
      { args: [[3, -3, 1]], expected: [1, 3, -3] },
    ],
  }),
  code({
    id: "sort-by-remainder",
    topicId: "bubble-selection",
    title: "Sort by remainder",
    difficulty: "easy",
    confidence: true,
    confidenceOrder: 4,
    links: links("Sort array by modulo"),
    blurb: "Order the values by value % k. A tie keeps the earlier input first.",
    prompt:
      "Return nums ordered by the remainder when each value is divided by k, smallest remainder first. When two remainders are equal, the value that appears earlier in nums stays earlier. Every value is non-negative, and k is at least 1.\n\n[12, 18, 17, 65, 46] with k = 6 has remainders 0, 0, 5, 5, 4, so the result is [12, 18, 46, 17, 65]. 12 stays ahead of 18 because both leave remainder 0 and 12 came first.",
    examples: [
      { input: "solve([12, 18, 17, 65, 46], 6)", output: "[12, 18, 46, 17, 65]" },
      { input: "solve([8, 3, 5], 4)", output: "[8, 5, 3]" },
    ],
    constraints: ["1 ≤ nums.length ≤ 1000.", "1 ≤ k.", "Values are non-negative."],
    hints: ["The sort key is value % k.", "A stable sort, or a tie broken by the original index, keeps 12 ahead of 18."],
    approach: "Sort by the remainder, and break a tie by the original index.",
    starter: "function solve(nums, k) {\n  \n}\n",
    solution:
      "function solve(nums, k) {\n  return nums\n    .map((value, index) => ({ value, index }))\n    .sort((a, b) => {\n      const diff = (a.value % k) - (b.value % k);\n      if (diff !== 0) return diff;\n      return a.index - b.index;\n    })\n    .map((item) => item.value);\n}\n",
    tests: [
      { args: [[12, 18, 17, 65, 46], 6], expected: [12, 18, 46, 17, 65] },
      { args: [[8, 3, 5], 4], expected: [8, 5, 3] },
      { args: [[4, 1, 2], 3], expected: [4, 1, 2] },
    ],
  }),
  code({
    id: "drop-to-increase",
    topicId: "bubble-selection",
    title: "Drop what breaks the rise",
    difficulty: "easy",
    confidence: true,
    confidenceOrder: 5,
    links: links("Remove elements to make array sorted"),
    blurb: "Walk once. Keep a value only when it continues the rising row.",
    prompt:
      "Return the values you can keep, in their original order, so the kept row never decreases. Walk from left to right. Keep a value when the kept row is empty or the value is greater than or equal to the last kept value. Drop a value that is smaller than the last kept value.\n\n[1, 2, 4, 3, 5, 7, 8, 6, 9, 10] drops 3 and 6, so the result is [1, 2, 4, 5, 7, 8, 9, 10].",
    examples: [
      { input: "solve([1, 2, 4, 3, 5, 7, 8, 6, 9, 10])", output: "[1, 2, 4, 5, 7, 8, 9, 10]" },
      { input: "solve([5, 1, 2, 6])", output: "[5, 6]" },
    ],
    constraints: ["1 ≤ nums.length ≤ 1000.", "Values may be negative."],
    hints: ["You only compare a value with the last one you kept, not with every earlier value.", "An equal value continues the row, so keep it."],
    approach: "Push the first value. For each later value, push it when it is at least the last pushed value. Otherwise skip it.",
    starter: "function solve(nums) {\n  \n}\n",
    solution:
      "function solve(nums) {\n  const kept = [];\n  for (const value of nums) {\n    if (kept.length === 0 || value >= kept[kept.length - 1]) kept.push(value);\n  }\n  return kept;\n}\n",
    tests: [
      { args: [[1, 2, 4, 3, 5, 7, 8, 6, 9, 10]], expected: [1, 2, 4, 5, 7, 8, 9, 10] },
      { args: [[5, 1, 2, 6]], expected: [5, 6] },
      { args: [[1, 2, 2]], expected: [1, 2, 2] },
    ],
  }),
];
