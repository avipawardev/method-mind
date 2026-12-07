import { code, links } from "./sheetUtil";

const lc = (slug: string) => `https://leetcode.com/problems/${slug}/`;

export const patternArray = [
  code({
    id: "three-sum",
    topicId: "two-pointers",
    title: "3Sum",
    difficulty: "medium",
    sheetOrder: 2,
    links: links("3Sum", lc("3sum")),
    blurb: "Three values that add to zero, without repeating the same trio.",
    prompt:
      "Return every unique trio of values from nums that adds to 0. Each trio should be listed in increasing order, and the list of trios in increasing order too. The same value may be used only as many times as it appears.\n\nTwo trios that contain the same three numbers are the same answer even if you found them at different indexes. An array with no such trio returns an empty list.",
    examples: [
      { input: "solve([-1, 0, 1, 2, -1, -4])", output: "[[-1, -1, 2], [-1, 0, 1]]", note: "Those are the only distinct trios." },
      { input: "solve([0, 1, 1])", output: "[]" },
      { input: "solve([0, 0, 0])", output: "[[0, 0, 0]]" },
    ],
    constraints: ["3 ≤ nums.length ≤ 300.", "Values are between -1000 and 1000."],
    hints: ["Sort first, so duplicates sit together.", "Fix one number, then walk the remainder from both ends."],
    approach: "After sorting, fix nums[i] and scan the rest with two pointers. Skip a value that matches the one you just finished, or you will record the same trio again.",
    starter: "function solve(nums) {\n  \n}\n",
    solution:
      "function solve(nums) {\n  const a = [...nums].sort((x, y) => x - y);\n  const out = [];\n  for (let i = 0; i < a.length; i++) {\n    if (i > 0 && a[i] === a[i - 1]) continue;\n    let l = i + 1;\n    let r = a.length - 1;\n    while (l < r) {\n      const sum = a[i] + a[l] + a[r];\n      if (sum === 0) {\n        out.push([a[i], a[l], a[r]]);\n        l += 1;\n        r -= 1;\n        while (l < r && a[l] === a[l - 1]) l += 1;\n        while (l < r && a[r] === a[r + 1]) r -= 1;\n      } else if (sum < 0) l += 1;\n      else r -= 1;\n    }\n  }\n  return out;\n}\n",
    tests: [
      { args: [[-1, 0, 1, 2, -1, -4]], expected: [[-1, -1, 2], [-1, 0, 1]] },
      { args: [[0, 1, 1]], expected: [] },
      { args: [[0, 0, 0]], expected: [[0, 0, 0]] },
    ],
  }),
  code({
    id: "sort-colors",
    topicId: "two-pointers",
    title: "Sort colors",
    difficulty: "medium",
    sheetOrder: 3,
    links: links("Sort colors", lc("sort-colors")),
    blurb: "Group 0, then 1, then 2, in one walk.",
    prompt:
      "nums contains only 0, 1, and 2, meaning three colors. Return a new array with every 0 first, then every 1, then every 2. The count of each color must stay the same.\n\nYou do not need a general sort. Three indexes are enough: one for the next 0, one for the unknown middle, and one for the next 2.",
    examples: [
      { input: "solve([2, 0, 2, 1, 1, 0])", output: "[0, 0, 1, 1, 2, 2]" },
      { input: "solve([2, 0, 1])", output: "[0, 1, 2]" },
    ],
    constraints: ["1 ≤ nums.length ≤ 300.", "Each value is 0, 1, or 2."],
    hints: ["Swap 0s toward the left and 2s toward the right.", "A swapped 2 needs another look, because it came from the unknown side."],
    approach: "Dutch national flag: low and mid start at the left, high at the right. A 0 swaps with low, a 2 swaps with high, and a 1 only advances mid.",
    starter: "function solve(nums) {\n  \n}\n",
    solution:
      "function solve(nums) {\n  const a = [...nums];\n  let lo = 0;\n  let mid = 0;\n  let hi = a.length - 1;\n  while (mid <= hi) {\n    if (a[mid] === 0) {\n      [a[lo], a[mid]] = [a[mid], a[lo]];\n      lo += 1;\n      mid += 1;\n    } else if (a[mid] === 1) mid += 1;\n    else {\n      [a[mid], a[hi]] = [a[hi], a[mid]];\n      hi -= 1;\n    }\n  }\n  return a;\n}\n",
    tests: [
      { args: [[2, 0, 2, 1, 1, 0]], expected: [0, 0, 1, 1, 2, 2] },
      { args: [[2, 0, 1]], expected: [0, 1, 2] },
      { args: [[0]], expected: [0] },
    ],
  }),
  code({
    id: "move-zeroes-pattern",
    topicId: "two-pointers",
    title: "Move zeroes",
    difficulty: "easy",
    sheetOrder: 4,
    links: links("Move zeroes", lc("move-zeroes")),
    blurb: "Keep every other number in the same order.",
    prompt:
      "Return a new array where every non-zero value keeps the order it had, and the zeroes sit at the end. Do not drop or add values.\n\nExample: 0, 1, 0, 3, 12 becomes 1, 3, 12, 0, 0. The 1 still comes before the 3.",
    examples: [
      { input: "solve([0, 1, 0, 3, 12])", output: "[1, 3, 12, 0, 0]" },
      { input: "solve([0])", output: "[0]" },
    ],
    constraints: ["1 ≤ nums.length ≤ 1000."],
    hints: ["Write the non-zero values into a new list first.", "Append as many zeroes as you skipped."],
    approach: "A stable partition: copy every non-zero in the order you see it, count the zeroes, then append that many zeroes.",
    starter: "function solve(nums) {\n  \n}\n",
    solution:
      "function solve(nums) {\n  const result = [];\n  let zeros = 0;\n  for (const n of nums) {\n    if (n === 0) zeros += 1;\n    else result.push(n);\n  }\n  while (zeros > 0) {\n    result.push(0);\n    zeros -= 1;\n  }\n  return result;\n}\n",
    tests: [
      { args: [[0, 1, 0, 3, 12]], expected: [1, 3, 12, 0, 0] },
      { args: [[0]], expected: [0] },
      { args: [[1, 2]], expected: [1, 2] },
    ],
  }),
  code({
    id: "trap-rain",
    topicId: "two-pointers",
    title: "Trapping rain water",
    difficulty: "hard",
    sheetOrder: 6,
    links: links("Trapping rain water", lc("trapping-rain-water")),
    blurb: "How much water the bars can hold.",
    prompt:
      "height[i] is the height of a bar at position i. Water settles above a bar up to the shorter of the tallest bar on its left and the tallest bar on its right. Return how many units of water the whole map holds. A bar itself does not count as water.\n\nWater cannot leak off the ends. If either side has no taller bar, that position holds nothing.",
    examples: [
      { input: "solve([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1])", output: "6" },
      { input: "solve([4, 2, 0, 3, 2, 5])", output: "9" },
    ],
    constraints: ["1 ≤ height.length ≤ 1000.", "Each height is between 0 and 1000."],
    hints: ["The water level at i is min(leftMax, rightMax) - height[i].", "You can walk from both ends and keep the max you have seen on each side."],
    approach: "The shorter side is the one that decides the water. Advance that side, add leftMax - height or rightMax - height, and raise the max when the bar is taller.",
    starter: "function solve(height) {\n  \n}\n",
    solution:
      "function solve(height) {\n  let left = 0;\n  let right = height.length - 1;\n  let leftMax = 0;\n  let rightMax = 0;\n  let water = 0;\n  while (left < right) {\n    if (height[left] < height[right]) {\n      leftMax = Math.max(leftMax, height[left]);\n      water += leftMax - height[left];\n      left += 1;\n    } else {\n      rightMax = Math.max(rightMax, height[right]);\n      water += rightMax - height[right];\n      right -= 1;\n    }\n  }\n  return water;\n}\n",
    tests: [
      { args: [[0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]], expected: 6 },
      { args: [[4, 2, 0, 3, 2, 5]], expected: 9 },
      { args: [[1, 2]], expected: 0 },
    ],
  }),
  code({
    id: "max-consecutive-ones",
    topicId: "sliding-window",
    title: "Max consecutive ones",
    difficulty: "easy",
    sheetOrder: 2,
    links: links("Max consecutive ones", lc("max-consecutive-ones")),
    blurb: "The longest run of 1s with no break.",
    prompt:
      "nums is a row of 0s and 1s. Return the length of the longest contiguous run of 1s. A 0 ends the run. If there is no 1, return 0.",
    examples: [
      { input: "solve([1, 1, 0, 1, 1, 1])", output: "3" },
      { input: "solve([1, 0, 1, 1, 0, 1])", output: "2" },
    ],
    constraints: ["1 ≤ nums.length ≤ 1000.", "Each value is 0 or 1."],
    hints: ["Keep a counter of the current run.", "Reset it when you see a 0, and remember the largest counter."],
    approach: "One walk. The current streak grows on 1 and drops to 0 on 0. The answer is the biggest streak.",
    starter: "function solve(nums) {\n  \n}\n",
    solution:
      "function solve(nums) {\n  let best = 0;\n  let run = 0;\n  for (const n of nums) {\n    run = n === 1 ? run + 1 : 0;\n    if (run > best) best = run;\n  }\n  return best;\n}\n",
    tests: [
      { args: [[1, 1, 0, 1, 1, 1]], expected: 3 },
      { args: [[1, 0, 1, 1, 0, 1]], expected: 2 },
      { args: [[0, 0]], expected: 0 },
    ],
  }),
  code({
    id: "max-consecutive-ones-iii",
    topicId: "sliding-window",
    title: "Max consecutive ones III",
    difficulty: "medium",
    sheetOrder: 3,
    links: links("Max consecutive ones III", lc("max-consecutive-ones-iii")),
    blurb: "The longest run of 1s if you may flip k zeroes.",
    prompt:
      "nums is a row of 0s and 1s. You may flip at most k zeroes into ones. Return the longest contiguous stretch you can make all ones.\n\nFlips only count inside the stretch you choose. You do not have to use every flip.",
    examples: [
      { input: "solve([1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0], 2)", output: "6", note: "Flip the two zeroes before the four ones, or another window of length 6." },
      { input: "solve([0, 0, 1, 1, 1, 0, 0], 0)", output: "3" },
    ],
    constraints: ["1 ≤ nums.length ≤ 1000.", "0 ≤ k ≤ nums.length."],
    hints: ["A window is valid while it contains at most k zeroes.", "When it has too many, move the left end."],
    approach: "Grow the right end. Count zeroes inside the window. While that count exceeds k, shrink from the left. The largest valid window is the answer.",
    starter: "function solve(nums, k) {\n  \n}\n",
    solution:
      "function solve(nums, k) {\n  let left = 0;\n  let zeros = 0;\n  let best = 0;\n  for (let right = 0; right < nums.length; right++) {\n    if (nums[right] === 0) zeros += 1;\n    while (zeros > k) {\n      if (nums[left] === 0) zeros -= 1;\n      left += 1;\n    }\n    best = Math.max(best, right - left + 1);\n  }\n  return best;\n}\n",
    tests: [
      { args: [[1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0], 2], expected: 6 },
      { args: [[0, 0, 1, 1, 1, 0, 0], 0], expected: 3 },
      { args: [[0, 0, 0], 2], expected: 2 },
    ],
  }),
  code({
    id: "subarray-product-lt-k",
    topicId: "sliding-window",
    title: "Subarray product less than k",
    difficulty: "medium",
    sheetOrder: 4,
    links: links("Subarray product less than k", lc("subarray-product-less-than-k")),
    blurb: "How many contiguous slices have a product below k.",
    prompt:
      "nums holds positive integers. Return how many contiguous subarrays have a product strictly less than k.\n\nA single number counts when it is already below k. If k is 0 or 1, no positive product can be smaller, so the answer is 0.",
    examples: [
      { input: "solve([10, 5, 2, 6], 100)", output: "8" },
      { input: "solve([1, 2, 3], 0)", output: "0" },
    ],
    constraints: ["1 ≤ nums.length ≤ 1000.", "Every value is at least 1.", "0 ≤ k ≤ 10000."],
    hints: ["Keep a window whose product is still below k.", "When the right end is valid, every subarray ending there and starting inside the window counts."],
    approach: "Multiply the new value into the window. Divide out the left end while the product is too big. Then add right - left + 1 to the count.",
    starter: "function solve(nums, k) {\n  \n}\n",
    solution:
      "function solve(nums, k) {\n  if (k <= 1) return 0;\n  let left = 0;\n  let prod = 1;\n  let count = 0;\n  for (let right = 0; right < nums.length; right++) {\n    prod *= nums[right];\n    while (prod >= k) {\n      prod /= nums[left];\n      left += 1;\n    }\n    count += right - left + 1;\n  }\n  return count;\n}\n",
    tests: [
      { args: [[10, 5, 2, 6], 100], expected: 8 },
      { args: [[1, 2, 3], 0], expected: 0 },
      { args: [[1, 1, 1], 2], expected: 6 },
    ],
  }),
  code({
    id: "sliding-window-max",
    topicId: "sliding-window",
    title: "Sliding window maximum",
    difficulty: "hard",
    sheetOrder: 5,
    links: links("Sliding window maximum", lc("sliding-window-maximum")),
    blurb: "The largest value inside every window of length k.",
    prompt:
      "Return an array of the maximum value in every contiguous window of length k. The first answer is the max of indexes 0 through k - 1, the next is the max of indexes 1 through k, and so on until the window reaches the end.\n\nThere are nums.length - k + 1 windows.",
    examples: [
      { input: "solve([1, 3, -1, -3, 5, 3, 6, 7], 3)", output: "[3, 3, 5, 5, 6, 7]" },
      { input: "solve([1], 1)", output: "[1]" },
    ],
    constraints: ["1 ≤ k ≤ nums.length ≤ 1000."],
    hints: ["A deque of indexes can stay sorted from largest to smaller.", "Drop an index once it falls out of the window."],
    approach: "Keep indexes in decreasing order of value. The front is the max of the current window. Pop the back while the new value is larger, and pop the front when it slides out of range.",
    starter: "function solve(nums, k) {\n  \n}\n",
    solution:
      "function solve(nums, k) {\n  const dq = [];\n  const out = [];\n  for (let i = 0; i < nums.length; i++) {\n    while (dq.length && dq[0] <= i - k) dq.shift();\n    while (dq.length && nums[dq[dq.length - 1]] <= nums[i]) dq.pop();\n    dq.push(i);\n    if (i >= k - 1) out.push(nums[dq[0]]);\n  }\n  return out;\n}\n",
    tests: [
      { args: [[1, 3, -1, -3, 5, 3, 6, 7], 3], expected: [3, 3, 5, 5, 6, 7] },
      { args: [[1], 1], expected: [1] },
      { args: [[9, 8, 7], 2], expected: [9, 8] },
    ],
  }),
  code({
    id: "subarrays-k-distinct",
    topicId: "sliding-window",
    title: "Subarrays with k distinct integers",
    difficulty: "hard",
    sheetOrder: 6,
    links: links("Subarrays with k different integers", lc("subarrays-with-k-different-integers")),
    blurb: "Count the windows that contain exactly k different values.",
    prompt:
      "Return the number of contiguous subarrays that contain exactly k different integers.\n\nA subarray of one value counts only when k is 1. Order inside the window does not matter, and the same value repeated still counts as one distinct integer.",
    examples: [
      { input: "solve([1, 2, 1, 2, 3], 2)", output: "7" },
      { input: "solve([1, 2, 1, 3, 4], 3)", output: "3" },
    ],
    constraints: ["1 ≤ nums.length ≤ 1000.", "1 ≤ k ≤ nums.length."],
    hints: ["Exactly k is “at most k” minus “at most k - 1”.", "Count how many windows ending at the right index are still valid."],
    approach: "A window that allows at most k distinct values can be counted by adding its length each time the right end grows. Subtract the same count for k - 1.",
    starter: "function solve(nums, k) {\n  \n}\n",
    solution:
      "function solve(nums, k) {\n  const atMost = (limit) => {\n    const count = new Map();\n    let left = 0;\n    let distinct = 0;\n    let total = 0;\n    for (let right = 0; right < nums.length; right++) {\n      count.set(nums[right], (count.get(nums[right]) || 0) + 1);\n      if (count.get(nums[right]) === 1) distinct += 1;\n      while (distinct > limit) {\n        count.set(nums[left], count.get(nums[left]) - 1);\n        if (count.get(nums[left]) === 0) distinct -= 1;\n        left += 1;\n      }\n      total += right - left + 1;\n    }\n    return total;\n  };\n  return atMost(k) - atMost(k - 1);\n}\n",
    tests: [
      { args: [[1, 2, 1, 2, 3], 2], expected: 7 },
      { args: [[1, 2, 1, 3, 4], 3], expected: 3 },
      { args: [[1, 1, 1], 1], expected: 6 },
    ],
  }),
  code({
    id: "fruit-baskets",
    topicId: "sliding-window",
    title: "Fruit into baskets",
    difficulty: "medium",
    sheetOrder: 7,
    links: links("Fruit into baskets", lc("fruit-into-baskets")),
    blurb: "The longest row you can pick with only two fruit types.",
    prompt:
      "fruits[i] is the type of fruit on tree i. You have two baskets, and each basket holds only one type. You must pick a contiguous row of trees. Return the most trees you can pick.\n\nThe row may use one type or two. It may not use a third.",
    examples: [
      { input: "solve([1, 2, 1])", output: "3" },
      { input: "solve([0, 1, 2, 2])", output: "3" },
      { input: "solve([1, 2, 3, 2, 2])", output: "4" },
    ],
    constraints: ["1 ≤ fruits.length ≤ 1000."],
    hints: ["This is the longest subarray with at most two distinct values.", "Shrink the left end when a third type appears."],
    approach: "Count frequencies in the window. While more than two types are present, move the left end and drop a type whose count hits zero. Track the longest window.",
    starter: "function solve(fruits) {\n  \n}\n",
    solution:
      "function solve(fruits) {\n  const count = new Map();\n  let left = 0;\n  let best = 0;\n  for (let right = 0; right < fruits.length; right++) {\n    count.set(fruits[right], (count.get(fruits[right]) || 0) + 1);\n    while (count.size > 2) {\n      count.set(fruits[left], count.get(fruits[left]) - 1);\n      if (count.get(fruits[left]) === 0) count.delete(fruits[left]);\n      left += 1;\n    }\n    best = Math.max(best, right - left + 1);\n  }\n  return best;\n}\n",
    tests: [
      { args: [[1, 2, 1]], expected: 3 },
      { args: [[0, 1, 2, 2]], expected: 3 },
      { args: [[1, 2, 3, 2, 2]], expected: 4 },
    ],
  }),
  code({
    id: "min-size-subarray",
    topicId: "sliding-window",
    title: "Minimum size subarray sum",
    difficulty: "medium",
    sheetOrder: 8,
    links: links("Minimum size subarray sum", lc("minimum-size-subarray-sum")),
    blurb: "The shortest contiguous slice whose sum reaches the target.",
    prompt:
      "nums holds positive integers. Return the length of the shortest contiguous subarray whose sum is at least target. If no such subarray exists, return 0.\n\nA single element counts when it is already large enough.",
    examples: [
      { input: "solve(7, [2, 3, 1, 2, 4, 3])", output: "2", note: "4 + 3 is the shortest slice that reaches 7." },
      { input: "solve(4, [1, 4, 4])", output: "1" },
      { input: "solve(11, [1, 1, 1, 1, 1])", output: "0" },
    ],
    constraints: ["1 ≤ nums.length ≤ 1000.", "Every value is positive.", "target ≥ 1."],
    hints: ["Grow the window until the sum is large enough.", "Then shrink the left end while the sum still qualifies."],
    approach: "Because every value is positive, moving the left end only decreases the sum. Each index enters and leaves once.",
    starter: "function solve(target, nums) {\n  \n}\n",
    solution:
      "function solve(target, nums) {\n  let left = 0;\n  let sum = 0;\n  let best = Infinity;\n  for (let right = 0; right < nums.length; right++) {\n    sum += nums[right];\n    while (sum >= target) {\n      best = Math.min(best, right - left + 1);\n      sum -= nums[left];\n      left += 1;\n    }\n  }\n  return best === Infinity ? 0 : best;\n}\n",
    tests: [
      { args: [7, [2, 3, 1, 2, 4, 3]], expected: 2 },
      { args: [4, [1, 4, 4]], expected: 1 },
      { args: [11, [1, 1, 1, 1, 1]], expected: 0 },
    ],
  }),
  code({
    id: "subarray-sum-k",
    topicId: "prefix-sums",
    title: "Subarray sum equals k",
    difficulty: "medium",
    sheetOrder: 1,
    links: links("Subarray sum equals k", lc("subarray-sum-equals-k")),
    blurb: "How many contiguous slices add up to k.",
    prompt:
      "Return the number of contiguous subarrays whose values add up to k. The array may contain negatives and zeroes, so a growing window is not enough.\n\nOverlapping slices count separately. If nums is 1, 1, 1 and k is 2, both [1, 1] pairs count.",
    examples: [
      { input: "solve([1, 1, 1], 2)", output: "2" },
      { input: "solve([1, 2, 3], 3)", output: "2", note: "[1, 2] and [3]." },
    ],
    constraints: ["1 ≤ nums.length ≤ 1000."],
    hints: ["If prefix[j] - prefix[i] = k, the slice between them sums to k.", "A map can count how often each prefix has been seen."],
    approach: "Walk a running sum. Each time sum - k was seen before, those earlier prefixes are slices ending here. Store the empty prefix 0 once, so a slice from the start is included.",
    starter: "function solve(nums, k) {\n  \n}\n",
    solution:
      "function solve(nums, k) {\n  const seen = new Map([[0, 1]]);\n  let sum = 0;\n  let ans = 0;\n  for (const n of nums) {\n    sum += n;\n    ans += seen.get(sum - k) || 0;\n    seen.set(sum, (seen.get(sum) || 0) + 1);\n  }\n  return ans;\n}\n",
    tests: [
      { args: [[1, 1, 1], 2], expected: 2 },
      { args: [[1, 2, 3], 3], expected: 2 },
      { args: [[1, -1, 0], 0], expected: 3 },
    ],
  }),
  code({
    id: "matrix-block-sum",
    topicId: "prefix-sums",
    title: "Matrix block sum",
    difficulty: "medium",
    sheetOrder: 2,
    links: links("Matrix block sum", lc("matrix-block-sum")),
    blurb: "Each cell becomes the sum of the square around it.",
    prompt:
      "mat is a grid of integers. For each cell (i, j), the answer is the sum of every cell whose row is between i - k and i + k and whose column is between j - k and j + k. Cells outside the grid are skipped, not wrapped.\n\nReturn a grid of the same size.",
    examples: [
      {
        input: "solve([[1, 2, 3], [4, 5, 6], [7, 8, 9]], 1)",
        output: "[[12, 21, 16], [27, 45, 33], [24, 39, 28]]",
      },
    ],
    constraints: ["1 ≤ rows, columns ≤ 20.", "0 ≤ k ≤ 10."],
    hints: ["For a small grid, adding the cells in range is enough.", "A 2D prefix would answer each block in constant time."],
    approach: "For every answer cell, add the rectangle of neighbors that still lie inside the grid. The bounds are clamped with max(0, i - k) and min(last, i + k).",
    starter: "function solve(mat, k) {\n  \n}\n",
    solution:
      "function solve(mat, k) {\n  const m = mat.length;\n  const n = mat[0].length;\n  const out = Array.from({ length: m }, () => Array(n).fill(0));\n  for (let i = 0; i < m; i++) {\n    for (let j = 0; j < n; j++) {\n      let sum = 0;\n      for (let r = Math.max(0, i - k); r <= Math.min(m - 1, i + k); r++) {\n        for (let c = Math.max(0, j - k); c <= Math.min(n - 1, j + k); c++) sum += mat[r][c];\n      }\n      out[i][j] = sum;\n    }\n  }\n  return out;\n}\n",
    tests: [
      {
        args: [[[1, 2, 3], [4, 5, 6], [7, 8, 9]], 1],
        expected: [[12, 21, 16], [27, 45, 33], [24, 39, 28]],
      },
      { args: [[[1]], 5], expected: [[1]] },
    ],
  }),
  code({
    id: "product-except-self",
    topicId: "prefix-sums",
    title: "Product of array except self",
    difficulty: "medium",
    sheetOrder: 3,
    links: links("Product of array except self", lc("product-of-array-except-self")),
    blurb: "Each answer is the product of every other number.",
    prompt:
      "Return an array answer where answer[i] is the product of every value in nums except nums[i]. Do this without using division.\n\nThe product of no numbers, if the array has length 1, is 1. Zeroes are allowed: a single zero makes every other answer 0, and that index becomes the product of the rest.",
    examples: [
      { input: "solve([1, 2, 3, 4])", output: "[24, 12, 8, 6]" },
      { input: "solve([-1, 1, 0, -3, 3])", output: "[0, 0, 9, 0, 0]" },
    ],
    constraints: ["2 ≤ nums.length ≤ 1000."],
    hints: ["answer[i] is the product of everything on the left times everything on the right.", "Two walks can fill those products without an extra division."],
    approach: "First write the running product of values to the left. Then walk from the right and multiply in the running product of values to the right.",
    starter: "function solve(nums) {\n  \n}\n",
    solution:
      "function solve(nums) {\n  const out = Array(nums.length).fill(1);\n  let left = 1;\n  for (let i = 0; i < nums.length; i++) {\n    out[i] = left;\n    left *= nums[i];\n  }\n  let right = 1;\n  for (let i = nums.length - 1; i >= 0; i--) {\n    out[i] *= right;\n    right *= nums[i];\n  }\n  return out;\n}\n",
    tests: [
      { args: [[1, 2, 3, 4]], expected: [24, 12, 8, 6] },
      { args: [[-1, 1, 0, -3, 3]], expected: [0, 0, 9, 0, 0] },
    ],
  }),
  code({
    id: "continuous-subarray-sum",
    topicId: "prefix-sums",
    title: "Continuous subarray sum",
    difficulty: "medium",
    sheetOrder: 4,
    links: links("Continuous subarray sum", lc("continuous-subarray-sum")),
    blurb: "A slice of length at least 2 whose sum is a multiple of k.",
    prompt:
      "Return true when some contiguous subarray of length at least 2 has a sum divisible by k. A sum of 0 counts as divisible by any k. Return false when no such slice exists.\n\nk is at least 1. Negatives are allowed, and the remainder should be treated as a value from 0 to k - 1.",
    examples: [
      { input: "solve([23, 2, 4, 6, 7], 6)", output: "true", note: "2 + 4 is 6." },
      { input: "solve([23, 2, 6, 4, 7], 13)", output: "false" },
    ],
    constraints: ["1 ≤ nums.length ≤ 1000.", "1 ≤ k ≤ 1000."],
    hints: ["Two prefixes with the same remainder differ by a multiple of k.", "The earlier prefix has to be at least two indexes behind."],
    approach: "Store the first index of each running remainder, starting with remainder 0 at index -1. A repeat at least two steps later is a valid slice.",
    starter: "function solve(nums, k) {\n  \n}\n",
    solution:
      "function solve(nums, k) {\n  const seen = new Map([[0, -1]]);\n  let sum = 0;\n  for (let i = 0; i < nums.length; i++) {\n    sum += nums[i];\n    const mod = ((sum % k) + k) % k;\n    if (seen.has(mod)) {\n      if (i - seen.get(mod) >= 2) return true;\n    } else seen.set(mod, i);\n  }\n  return false;\n}\n",
    tests: [
      { args: [[23, 2, 4, 6, 7], 6], expected: true },
      { args: [[23, 2, 6, 4, 7], 6], expected: true },
      { args: [[23, 2, 6, 4, 7], 13], expected: false },
    ],
  }),
  code({
    id: "subarray-sum-divisible",
    topicId: "prefix-sums",
    title: "Subarray sums divisible by k",
    difficulty: "medium",
    sheetOrder: 5,
    links: links("Subarray sums divisible by k", lc("subarray-sums-divisible-by-k")),
    blurb: "How many slices have a sum divisible by k.",
    prompt:
      "Return the number of contiguous subarrays whose sum is divisible by k. Length 1 counts when that single value is divisible by k.\n\nNegative sums still have a remainder. Use a non-negative remainder: ((sum % k) + k) % k.",
    examples: [
      { input: "solve([4, 5, 0, -2, -3, 1], 5)", output: "7" },
      { input: "solve([5], 9)", output: "0" },
    ],
    constraints: ["1 ≤ nums.length ≤ 1000.", "1 ≤ k ≤ 1000."],
    hints: ["Equal remainders mean the slice between them is divisible by k.", "Count every earlier copy, not only the first."],
    approach: "A map counts how many times each remainder has appeared, with 0 starting at one. Add the count of the current remainder before storing this prefix.",
    starter: "function solve(nums, k) {\n  \n}\n",
    solution:
      "function solve(nums, k) {\n  const count = new Map([[0, 1]]);\n  let sum = 0;\n  let ans = 0;\n  for (const n of nums) {\n    sum += n;\n    const mod = ((sum % k) + k) % k;\n    ans += count.get(mod) || 0;\n    count.set(mod, (count.get(mod) || 0) + 1);\n  }\n  return ans;\n}\n",
    tests: [
      { args: [[4, 5, 0, -2, -3, 1], 5], expected: 7 },
      { args: [[5], 9], expected: 0 },
      { args: [[0, 0], 2], expected: 3 },
    ],
  }),
  code({
    id: "pivot-index",
    topicId: "prefix-sums",
    title: "Find pivot index",
    difficulty: "easy",
    sheetOrder: 6,
    links: links("Find pivot index", lc("find-pivot-index")),
    blurb: "The index where the left sum equals the right sum.",
    prompt:
      "The pivot index is the index where the sum of values strictly to the left equals the sum of values strictly to the right. Return the leftmost pivot. If none exists, return -1.\n\nThe side that has no values sums to 0, so the first or last index can be a pivot.",
    examples: [
      { input: "solve([1, 7, 3, 6, 5, 6])", output: "3", note: "Left of 6 is 11, and right of 6 is 11." },
      { input: "solve([1, 2, 3])", output: "-1" },
      { input: "solve([2, 1, -1])", output: "0" },
    ],
    constraints: ["1 ≤ nums.length ≤ 1000."],
    hints: ["The total sum is fixed.", "Left sum equals total - left sum - nums[i] at a pivot."],
    approach: "Compute the total once. Walk left to right, and at each index compare the sum so far with total - sum so far - nums[i]. Then add nums[i] into the left sum.",
    starter: "function solve(nums) {\n  \n}\n",
    solution:
      "function solve(nums) {\n  const total = nums.reduce((sum, n) => sum + n, 0);\n  let left = 0;\n  for (let i = 0; i < nums.length; i++) {\n    if (left === total - left - nums[i]) return i;\n    left += nums[i];\n  }\n  return -1;\n}\n",
    tests: [
      { args: [[1, 7, 3, 6, 5, 6]], expected: 3 },
      { args: [[1, 2, 3]], expected: -1 },
      { args: [[2, 1, -1]], expected: 0 },
    ],
  }),
  code({
    id: "max-product-subarray",
    topicId: "kadane",
    title: "Maximum product subarray",
    difficulty: "medium",
    sheetOrder: 2,
    links: links("Maximum product subarray", lc("maximum-product-subarray")),
    blurb: "The contiguous slice with the largest product.",
    prompt:
      "Return the largest product of any non-empty contiguous subarray. A negative times a negative can become the best product, so the smallest product ending here matters as much as the largest.\n\nA single negative number is allowed to be the answer when nothing better exists.",
    examples: [
      { input: "solve([2, 3, -2, 4])", output: "6", note: "2 × 3." },
      { input: "solve([-2, 0, -1])", output: "0" },
    ],
    constraints: ["1 ≤ nums.length ≤ 1000."],
    hints: ["Track both the max and the min product ending at this index.", "A new negative swaps their roles."],
    approach: "The best product ending here is the current number, or that number times the previous max, or that number times the previous min. Keep the global maximum of those choices.",
    starter: "function solve(nums) {\n  \n}\n",
    solution:
      "function solve(nums) {\n  let best = nums[0];\n  let max = nums[0];\n  let min = nums[0];\n  for (let i = 1; i < nums.length; i++) {\n    const n = nums[i];\n    const nextMax = Math.max(n, max * n, min * n);\n    const nextMin = Math.min(n, max * n, min * n);\n    max = nextMax;\n    min = nextMin;\n    best = Math.max(best, max);\n  }\n  return best;\n}\n",
    tests: [
      { args: [[2, 3, -2, 4]], expected: 6 },
      { args: [[-2, 0, -1]], expected: 0 },
      { args: [[-2, 3, -4]], expected: 24 },
    ],
  }),
  code({
    id: "max-circular-subarray",
    topicId: "kadane",
    title: "Maximum sum circular subarray",
    difficulty: "medium",
    sheetOrder: 3,
    links: links("Maximum sum circular subarray", lc("maximum-sum-circular-subarray")),
    blurb: "The best slice, which may wrap from the end back to the start.",
    prompt:
      "Return the largest sum of a non-empty contiguous slice. The slice may wrap around: it can take a suffix of the array plus a prefix.\n\nThe whole array is allowed. If every number is negative, the answer is the largest single number, not an empty wrap.",
    examples: [
      { input: "solve([1, -2, 3, -2])", output: "3" },
      { input: "solve([5, -3, 5])", output: "10", note: "5 at the end plus 5 at the start." },
      { input: "solve([-3, -2, -3])", output: "-2" },
    ],
    constraints: ["1 ≤ nums.length ≤ 1000."],
    hints: ["The best wrap is total sum minus the smallest ordinary subarray.", "If that would erase the whole array, fall back to the ordinary maximum."],
    approach: "Kadane gives the best non-wrapping slice. The best wrapping slice is the total minus the minimum subarray sum. If the maximum is negative, every wrap is worse, so return the maximum.",
    starter: "function solve(nums) {\n  \n}\n",
    solution:
      "function solve(nums) {\n  let maxRun = nums[0];\n  let minRun = nums[0];\n  let maxBest = nums[0];\n  let minBest = nums[0];\n  let total = nums[0];\n  for (let i = 1; i < nums.length; i++) {\n    const n = nums[i];\n    maxRun = Math.max(n, maxRun + n);\n    minRun = Math.min(n, minRun + n);\n    maxBest = Math.max(maxBest, maxRun);\n    minBest = Math.min(minBest, minRun);\n    total += n;\n  }\n  if (maxBest < 0) return maxBest;\n  return Math.max(maxBest, total - minBest);\n}\n",
    tests: [
      { args: [[1, -2, 3, -2]], expected: 3 },
      { args: [[5, -3, 5]], expected: 10 },
      { args: [[-3, -2, -3]], expected: -2 },
    ],
  }),
  code({
    id: "max-absolute-sum",
    topicId: "kadane",
    title: "Maximum absolute sum of any subarray",
    difficulty: "medium",
    sheetOrder: 4,
    links: links("Maximum absolute sum of any subarray", lc("maximum-absolute-sum-of-any-subarray")),
    blurb: "The contiguous slice whose sum is farthest from zero.",
    prompt:
      "Return the maximum absolute value of any non-empty contiguous subarray sum. That is the larger of the best positive sum and the absolute value of the most negative sum.\n\nYou want the slice that swings the farthest, in either direction.",
    examples: [
      { input: "solve([1, -3, 2, 3, -4])", output: "5", note: "2 + 3, or 1 + -3 + 2 + 3 + -4 which is -1. The farthest is 5." },
      { input: "solve([2, -5, 1, -4, 3, -2])", output: "8" },
    ],
    constraints: ["1 ≤ nums.length ≤ 1000."],
    hints: ["A subarray sum is the difference of two prefixes.", "The biggest gap is the highest prefix minus the lowest prefix."],
    approach: "Walk the prefix sum, including the starting 0. The answer is the maximum prefix seen minus the minimum prefix seen.",
    starter: "function solve(nums) {\n  \n}\n",
    solution:
      "function solve(nums) {\n  let sum = 0;\n  let minP = 0;\n  let maxP = 0;\n  for (const n of nums) {\n    sum += n;\n    minP = Math.min(minP, sum);\n    maxP = Math.max(maxP, sum);\n  }\n  return maxP - minP;\n}\n",
    tests: [
      { args: [[1, -3, 2, 3, -4]], expected: 5 },
      { args: [[2, -5, 1, -4, 3, -2]], expected: 8 },
      { args: [[1]], expected: 1 },
    ],
  }),
];
