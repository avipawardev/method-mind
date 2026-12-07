import { code, links } from "./sheetUtil";

export const twoPointerWarmups = [
  code({
    id: "pair-ends",
    topicId: "two-pointers",
    title: "Pair the ends",
    difficulty: "easy",
    confidence: true,
    confidenceOrder: 1,
    links: links("Pair elements from both ends"),
    blurb: "Add the first value to the last, then step inward.",
    prompt:
      "Return the sums of the pairs that meet from the outside of arr. The first pair is arr[0] + the last value. The next pair is arr[1] + the second-to-last value. Keep going until the two indexes meet.\n\nA middle value in an odd-length array has no partner, so leave it out. [9, 38, 13, 7, 19, 32, 49, 44, 27, 46] becomes [55, 65, 57, 56, 51].",
    examples: [
      { input: "solve([9, 38, 13, 7, 19, 32, 49, 44, 27, 46])", output: "[55, 65, 57, 56, 51]" },
      { input: "solve([1, 2, 3, 4, 5])", output: "[6, 6]" },
    ],
    constraints: ["2 ≤ arr.length ≤ 1000.", "Each value fits in a normal integer."],
    hints: ["One index starts at the left and one at the right.", "After you record the sum, move both indexes inward by one."],
    approach: "While the left index is still left of the right index, append arr[left] + arr[right] and step both ends toward the middle.",
    starter: "function solve(arr) {\n  \n}\n",
    solution:
      "function solve(arr) {\n  const out = [];\n  let left = 0;\n  let right = arr.length - 1;\n  while (left < right) {\n    out.push(arr[left] + arr[right]);\n    left += 1;\n    right -= 1;\n  }\n  return out;\n}\n",
    tests: [
      { args: [[9, 38, 13, 7, 19, 32, 49, 44, 27, 46]], expected: [55, 65, 57, 56, 51] },
      { args: [[1, 2, 3, 4, 5]], expected: [6, 6] },
      { args: [[4, 9]], expected: [13] },
    ],
  }),
  code({
    id: "pair-two-rows",
    topicId: "two-pointers",
    title: "Pair two rows from the ends",
    difficulty: "easy",
    confidence: true,
    confidenceOrder: 2,
    links: links("Sum of pairs from two arrays"),
    blurb: "The first value of one row meets the last value of the other.",
    prompt:
      "left and right have the same length. Pair left[0] with the last value of right, left[1] with the second-to-last value of right, and so on. Return those sums in that order.\n\nleft [15, 21, 2] and right [8, 4, 10] becomes [25, 25, 10], because 15+10, 21+4, and 2+8.",
    examples: [
      {
        input: "solve([15, 21, 2, 13, 44, 48, 33, 6, 15, 44], [21, 36, 1, 45, 42, 25, 45, 48, 45, 32])",
        output: "[47, 66, 50, 58, 69, 90, 78, 7, 51, 65]",
      },
      { input: "solve([15, 21, 2], [8, 4, 10])", output: "[25, 25, 10]" },
    ],
    constraints: ["Both rows have the same length, from 2 to 1000."],
    hints: ["The partner of index i in the left row is index length - 1 - i in the right row.", "You still only need one pass."],
    approach: "Walk i from the start of left. Add left[i] to right[right.length - 1 - i].",
    starter: "function solve(left, right) {\n  \n}\n",
    solution:
      "function solve(left, right) {\n  const out = [];\n  for (let i = 0; i < left.length; i++) out.push(left[i] + right[right.length - 1 - i]);\n  return out;\n}\n",
    tests: [
      {
        args: [
          [15, 21, 2, 13, 44, 48, 33, 6, 15, 44],
          [21, 36, 1, 45, 42, 25, 45, 48, 45, 32],
        ],
        expected: [47, 66, 50, 58, 69, 90, 78, 7, 51, 65],
      },
      { args: [[15, 21, 2], [8, 4, 10]], expected: [25, 25, 10] },
      { args: [[1, 2], [3, 4]], expected: [5, 5] },
    ],
  }),
  code({
    id: "sorted-pair-yes",
    topicId: "two-pointers",
    title: "Two numbers that add to K",
    difficulty: "easy",
    confidence: true,
    confidenceOrder: 3,
    links: links("Two sum on a sorted array"),
    blurb: "The row is already in increasing order. Say whether a pair hits K.",
    prompt:
      "nums is strictly increasing. Return \"Yes\" when two different values add to k, and \"No\" when no such pair exists.\n\n[10, 11, 13, 17, 21] with k = 31 is \"Yes\", because 10 + 21 = 31. The same row with k = 44 is \"No\".",
    examples: [
      { input: "solve([10, 11, 13, 17, 21], 31)", output: "\"Yes\"" },
      { input: "solve([10, 11, 13, 17, 21], 44)", output: "\"No\"" },
    ],
    constraints: ["2 ≤ nums.length ≤ 1000.", "The row is strictly increasing."],
    hints: ["Start at the two ends.", "A sum that is too small means the left value must grow. A sum that is too big means the right value must shrink."],
    approach: "Move the left end right when the sum is under k, and the right end left when the sum is over k. A match returns \"Yes\". If the ends cross, return \"No\".",
    starter: "function solve(nums, k) {\n  \n}\n",
    solution:
      "function solve(nums, k) {\n  let left = 0;\n  let right = nums.length - 1;\n  while (left < right) {\n    const sum = nums[left] + nums[right];\n    if (sum === k) return \"Yes\";\n    if (sum < k) left += 1;\n    else right -= 1;\n  }\n  return \"No\";\n}\n",
    tests: [
      { args: [[10, 11, 13, 17, 21], 31], expected: "Yes" },
      { args: [[10, 11, 13, 17, 21], 44], expected: "No" },
      { args: [[1, 4, 6], 5], expected: "Yes" },
    ],
  }),
  code({
    id: "sorted-pair-possible",
    topicId: "two-pointers",
    title: "Two values that mix to K",
    difficulty: "easy",
    confidence: true,
    confidenceOrder: 4,
    links: links("Check if a pair sums to K"),
    blurb: "Same sorted search. The answer words are Possible and Impossible.",
    prompt:
      "nums is strictly increasing. Return \"Possible\" when two different values add to k, and \"Impossible\" otherwise.\n\n[1, 2, 3, 4, 5] with k = 7 is \"Possible\", because 2 + 5 = 7. The same row with k = 12 is \"Impossible\", because the largest pair is 4 + 5 = 9.",
    examples: [
      { input: "solve([1, 2, 3, 4, 5], 7)", output: "\"Possible\"" },
      { input: "solve([1, 2, 3, 4, 5], 12)", output: "\"Impossible\"" },
    ],
    constraints: ["2 ≤ nums.length ≤ 1000.", "The row is strictly increasing."],
    hints: ["This is the same end-to-end walk as the Yes or No question.", "Only the words you return are different."],
    approach: "Walk from both ends. Return \"Possible\" on an exact sum. Return \"Impossible\" when the ends meet.",
    starter: "function solve(nums, k) {\n  \n}\n",
    solution:
      "function solve(nums, k) {\n  let left = 0;\n  let right = nums.length - 1;\n  while (left < right) {\n    const sum = nums[left] + nums[right];\n    if (sum === k) return \"Possible\";\n    if (sum < k) left += 1;\n    else right -= 1;\n  }\n  return \"Impossible\";\n}\n",
    tests: [
      { args: [[1, 2, 3, 4, 5], 7], expected: "Possible" },
      { args: [[1, 2, 3, 4, 5], 12], expected: "Impossible" },
      { args: [[2, 8], 10], expected: "Possible" },
    ],
  }),
  code({
    id: "pair-exists",
    topicId: "two-pointers",
    title: "Does a pair add to K",
    difficulty: "easy",
    confidence: true,
    confidenceOrder: 5,
    links: links("Pair with given sum"),
    blurb: "The row may be unsorted. Return 1 when a pair hits K, otherwise -1.",
    prompt:
      "Return 1 when two different values in nums add to k. Return -1 when they do not. The row is not sorted.\n\n[3, 4, 0, 2, 7] with k = 2 is 1, because 0 + 2 = 2. [1, 5, 3] with k = 10 is -1.",
    examples: [
      { input: "solve([3, 4, 0, 2, 7], 2)", output: "1" },
      { input: "solve([1, 5, 3], 10)", output: "-1" },
    ],
    constraints: ["2 ≤ nums.length ≤ 1000.", "Values may be negative."],
    hints: ["Sort a copy, then the two ends work again.", "Sorting is allowed because you only need to know whether a pair exists."],
    approach: "Sort a copy. Move the left end when the sum is too small and the right end when it is too large. Return 1 on a match and -1 if the ends cross.",
    starter: "function solve(nums, k) {\n  \n}\n",
    solution:
      "function solve(nums, k) {\n  const a = [...nums].sort((x, y) => x - y);\n  let left = 0;\n  let right = a.length - 1;\n  while (left < right) {\n    const sum = a[left] + a[right];\n    if (sum === k) return 1;\n    if (sum < k) left += 1;\n    else right -= 1;\n  }\n  return -1;\n}\n",
    tests: [
      { args: [[3, 4, 0, 2, 7], 2], expected: 1 },
      { args: [[1, 5, 3], 10], expected: -1 },
      { args: [[-2, 9, 4], 2], expected: 1 },
    ],
  }),
  code({
    id: "pair-under",
    topicId: "two-pointers",
    title: "Largest pair under K",
    difficulty: "easy",
    confidence: true,
    confidenceOrder: 6,
    links: links("Maximum pair sum less than K"),
    blurb: "The biggest sum of two values that is still strictly under K.",
    prompt:
      "Return the largest sum of two different values that is strictly less than k. If every pair is k or larger, return -1.\n\n[1, 2, 3, 4, 5] with k = 7 returns 6, from 1 + 5 or 2 + 4. [30, 10, 20] with k = 15 returns -1, because the smallest pair is 10 + 20 = 30.",
    examples: [
      { input: "solve([1, 2, 3, 4, 5], 7)", output: "6" },
      { input: "solve([30, 10, 20], 15)", output: "-1" },
    ],
    constraints: ["2 ≤ nums.length ≤ 1000.", "k and the values are positive."],
    hints: ["Sort, then start at the ends.", "A sum under k might still grow if you move the left end. A sum of k or more must move the right end."],
    approach: "Sort a copy. When the sum is under k, remember it if it is the best so far and move the left end, hoping for a larger legal sum. Otherwise move the right end.",
    starter: "function solve(nums, k) {\n  \n}\n",
    solution:
      "function solve(nums, k) {\n  const a = [...nums].sort((x, y) => x - y);\n  let left = 0;\n  let right = a.length - 1;\n  let best = -1;\n  while (left < right) {\n    const sum = a[left] + a[right];\n    if (sum < k) {\n      if (sum > best) best = sum;\n      left += 1;\n    } else right -= 1;\n  }\n  return best;\n}\n",
    tests: [
      { args: [[1, 2, 3, 4, 5], 7], expected: 6 },
      { args: [[30, 10, 20], 15], expected: -1 },
      { args: [[1, 2, 3], 4], expected: 3 },
    ],
  }),
  code({
    id: "equal-bags",
    topicId: "two-pointers",
    title: "Equal bags from the ends",
    difficulty: "easy",
    confidence: true,
    confidenceOrder: 7,
    links: links("Equal sum from two ends"),
    blurb: "One person takes a prefix, the other a suffix, and the totals match.",
    prompt:
      "boxes[i] is the number of stones in box i. Ram starts at the left and may take a prefix of the row. Shyam starts at the right and may take a suffix. Their stretches cannot overlap, so the number of boxes they take together is at most the length of the row. Either person may take no boxes.\n\nReturn the largest total they can both hold at the same time. If the only matching total is 0, return 0.\n\n[100, 8, 97, 2, 1] returns 100: Ram takes the first box, and Shyam takes the last three (97 + 2 + 1). [100, 9, 96, 2, 1] returns 0.",
    examples: [
      { input: "solve([100, 8, 97, 2, 1])", output: "100" },
      { input: "solve([100, 9, 96, 2, 1])", output: "0" },
    ],
    constraints: ["1 ≤ boxes.length ≤ 1000.", "Each box holds between 0 and 1000 stones."],
    hints: ["A prefix sum and a suffix sum turn each choice into one number.", "Two stretches are legal when their lengths add up to at most the row length."],
    approach: "Build the prefix totals and the suffix totals. Compare every pair of lengths that do not overlap, and keep the largest total that appears on both sides.",
    starter: "function solve(boxes) {\n  \n}\n",
    solution:
      "function solve(boxes) {\n  const n = boxes.length;\n  const prefix = [0];\n  for (const stones of boxes) prefix.push(prefix[prefix.length - 1] + stones);\n  const suffix = [0];\n  for (let i = n - 1; i >= 0; i--) suffix.push(suffix[suffix.length - 1] + boxes[i]);\n  let best = 0;\n  for (let left = 0; left <= n; left++) {\n    for (let right = 0; right <= n - left; right++) {\n      if (prefix[left] === suffix[right]) best = Math.max(best, prefix[left]);\n    }\n  }\n  return best;\n}\n",
    tests: [
      { args: [[100, 8, 97, 2, 1]], expected: 100 },
      { args: [[100, 9, 96, 2, 1]], expected: 0 },
      { args: [[1, 2, 3]], expected: 3 },
    ],
  }),
  code({
    id: "widest-trough",
    topicId: "two-pointers",
    title: "Widest trough",
    difficulty: "easy",
    confidence: true,
    confidenceOrder: 8,
    links: links("Container with most water"),
    blurb: "Two walls and the distance between them. The shorter wall sets the depth.",
    prompt:
      "height[i] is the height of a wall at position i. Two walls hold water in a trough whose depth is the shorter wall and whose width is the distance between them. Return the largest area, shorter * (right - left). You may not tilt the trough.\n\n[1, 8, 6, 12, 5, 4, 8, 9, 13] returns 60. The walls of height 12 and 13 are 5 positions apart, and 12 * 5 = 60.",
    examples: [
      { input: "solve([1, 8, 6, 12, 5, 4, 8, 9, 13])", output: "60" },
      { input: "solve([1, 2])", output: "1" },
    ],
    constraints: ["2 ≤ height.length ≤ 1000.", "Each height is between 0 and 1000."],
    hints: ["Start with the leftmost and rightmost walls, the widest trough.", "Move the shorter wall inward. The taller one might still pair with a better neighbor."],
    approach: "Keep the best area while the ends move inward. Each step discards the shorter end, because any narrower trough that still uses that short wall is worse.",
    starter: "function solve(height) {\n  \n}\n",
    solution:
      "function solve(height) {\n  let left = 0;\n  let right = height.length - 1;\n  let best = 0;\n  while (left < right) {\n    const area = Math.min(height[left], height[right]) * (right - left);\n    if (area > best) best = area;\n    if (height[left] < height[right]) left += 1;\n    else right -= 1;\n  }\n  return best;\n}\n",
    tests: [
      { args: [[1, 8, 6, 12, 5, 4, 8, 9, 13]], expected: 60 },
      { args: [[1, 2]], expected: 1 },
      { args: [[3, 1, 2, 4]], expected: 9 },
    ],
  }),
  code({
    id: "reverse-prefix",
    topicId: "two-pointers",
    title: "Reverse the opening stretch",
    difficulty: "easy",
    confidence: true,
    confidenceOrder: 9,
    links: links("Reverse an array in place"),
    blurb: "Swap the ends of the stretch from index 0 through k.",
    prompt:
      "Return a copy of nums after reversing the stretch from index 0 through index k. Every later value stays where it is. Do the reversal by swapping the two ends of that stretch.\n\nk is included. [1, 2, 3, 4, 5, 6] with k = 3 becomes [4, 3, 2, 1, 5, 6].",
    examples: [
      { input: "solve([1, 2, 3, 4, 5, 6], 3)", output: "[4, 3, 2, 1, 5, 6]" },
      { input: "solve([1, 2, 3, 4, 5, 6], 0)", output: "[1, 2, 3, 4, 5, 6]" },
    ],
    constraints: ["1 ≤ nums.length ≤ 100.", "0 ≤ k < nums.length."],
    hints: ["One index starts at 0 and the other starts at k.", "Swap, then move both indexes toward each other, and stop when they meet."],
    approach: "Copy the array. Swap index left with index right while left is less than right, starting at 0 and k.",
    starter: "function solve(nums, k) {\n  \n}\n",
    solution:
      "function solve(nums, k) {\n  const a = [...nums];\n  let left = 0;\n  let right = k;\n  while (left < right) {\n    const saved = a[left];\n    a[left] = a[right];\n    a[right] = saved;\n    left += 1;\n    right -= 1;\n  }\n  return a;\n}\n",
    tests: [
      { args: [[1, 2, 3, 4, 5, 6], 3], expected: [4, 3, 2, 1, 5, 6] },
      { args: [[1, 2, 3, 4, 5, 6], 0], expected: [1, 2, 3, 4, 5, 6] },
      { args: [[1, 2, 3, 4, 5, 6], 5], expected: [6, 5, 4, 3, 2, 1] },
    ],
  }),
  code({
    id: "reverse-suffix",
    topicId: "two-pointers",
    title: "Reverse the closing stretch",
    difficulty: "easy",
    confidence: true,
    confidenceOrder: 10,
    links: links("Reverse a part of an array"),
    blurb: "Swap the ends of the stretch from index k through the last index.",
    prompt:
      "Return a copy of nums after reversing the stretch from index k through the last index. Values before k stay put. Swap the two ends of that stretch.\n\n[1, 2, 3, 4, 5, 6] with k = 2 becomes [1, 2, 6, 5, 4, 3].",
    examples: [
      { input: "solve([1, 2, 3, 4, 5, 6], 2)", output: "[1, 2, 6, 5, 4, 3]" },
      { input: "solve([1, 2, 3, 4, 5, 6], 5)", output: "[1, 2, 3, 4, 5, 6]" },
    ],
    constraints: ["1 ≤ nums.length ≤ 100.", "0 ≤ k < nums.length."],
    hints: ["The left index of the stretch is k, and the right index is the last position.", "The same swap loop you used on the opening stretch works here."],
    approach: "Copy the array. Swap from k and the last index inward until the indexes meet.",
    starter: "function solve(nums, k) {\n  \n}\n",
    solution:
      "function solve(nums, k) {\n  const a = [...nums];\n  let left = k;\n  let right = a.length - 1;\n  while (left < right) {\n    const saved = a[left];\n    a[left] = a[right];\n    a[right] = saved;\n    left += 1;\n    right -= 1;\n  }\n  return a;\n}\n",
    tests: [
      { args: [[1, 2, 3, 4, 5, 6], 2], expected: [1, 2, 6, 5, 4, 3] },
      { args: [[1, 2, 3, 4, 5, 6], 5], expected: [1, 2, 3, 4, 5, 6] },
      { args: [[1, 2, 3, 4, 5, 6], 0], expected: [6, 5, 4, 3, 2, 1] },
    ],
  }),
];
