import { code, links } from "./sheetUtil";

const lc = (slug: string) => `https://leetcode.com/problems/${slug}/`;

export const patternRecursion = [
  code({
    id: "print-one-to-n",
    topicId: "recursion",
    title: "Print 1 to n and n to 1",
    difficulty: "easy",
    sheetOrder: 2,
    links: links("Print 1 to n and n to 1 using recursion"),
    blurb: "One walk down prints the climb. The walk back prints the descent.",
    prompt:
      "Return two arrays. The first is 1, 2, …, n. The second is n, …, 2, 1.\n\nBuild both from one recursive function. Before the recursive call, record the current number in the increasing list. After the call returns, record it in the decreasing list. The base case is a number greater than n.",
    examples: [
      { input: "solve(3)", output: "[[1, 2, 3], [3, 2, 1]]" },
      { input: "solve(1)", output: "[[1], [1]]" },
    ],
    constraints: ["1 ≤ n ≤ 100."],
    hints: ["The call for i happens before the call for i + 1.", "The way back visits i again, in reverse."],
    approach: "climb(i) pushes i, calls climb(i + 1), then pushes i onto the reverse list. Start at 1 and stop when i passes n.",
    starter: "function solve(n) {\n  \n}\n",
    solution:
      "function solve(n) {\n  const up = [];\n  const down = [];\n  const climb = (i) => {\n    if (i > n) return;\n    up.push(i);\n    climb(i + 1);\n    down.push(i);\n  };\n  climb(1);\n  return [up, down];\n}\n",
    tests: [
      { args: [3], expected: [[1, 2, 3], [3, 2, 1]] },
      { args: [1], expected: [[1], [1]] },
    ],
  }),
  code({
    id: "palindrome-recursive",
    topicId: "recursion",
    title: "Palindrome check, recursive",
    difficulty: "easy",
    sheetOrder: 3,
    links: links("Check palindrome using recursion"),
    blurb: "The ends match, and the inside is a smaller palindrome.",
    prompt:
      "Return true when s reads the same forwards and backwards. Every character counts, including spaces, and the comparison is case-sensitive.\n\nThe recursive step compares the two ends. If they match, the answer is the same question on the string inside them. If the two indexes meet or cross, the string is a palindrome.",
    examples: [
      { input: "solve(\"racecar\")", output: "true" },
      { input: "solve(\"hello\")", output: "false" },
      { input: "solve(\"a\")", output: "true" },
    ],
    constraints: ["0 ≤ s.length ≤ 1000."],
    hints: ["Pass the left and right indexes, not a sliced copy, if you want the linear version.", "A mismatch returns false immediately."],
    approach: "check(i, j) returns true when i has reached j. Otherwise s[i] must equal s[j] and check(i + 1, j - 1) must be true.",
    starter: "function solve(s) {\n  \n}\n",
    solution:
      "function solve(s) {\n  const check = (i, j) => {\n    if (i >= j) return true;\n    if (s[i] !== s[j]) return false;\n    return check(i + 1, j - 1);\n  };\n  return check(0, s.length - 1);\n}\n",
    tests: [
      { args: ["racecar"], expected: true },
      { args: ["hello"], expected: false },
      { args: ["a"], expected: true },
      { args: [""], expected: true },
    ],
  }),
  code({
    id: "pow-linear",
    topicId: "recursion",
    title: "Pow(x, n)",
    difficulty: "medium",
    sheetOrder: 4,
    links: links("Pow(x, n)", lc("powx-n")),
    blurb: "x multiplied by itself n times, including a negative exponent.",
    prompt:
      "Return x raised to the power n. n may be negative, zero, or positive. A negative exponent means 1 divided by x raised to -n. x raised to 0 is 1.\n\nn is between -100 and 100, so a direct recursion is safe. Halving the exponent, instead of subtracting one each time, keeps the same answer with fewer multiplications.",
    examples: [
      { input: "solve(2, 10)", output: "1024" },
      { input: "solve(2, -2)", output: "0.25" },
      { input: "solve(3, 0)", output: "1" },
    ],
    constraints: ["-100 ≤ n ≤ 100.", "x is not zero when n is negative."],
    hints: ["If n is even, the square of x^(n/2) is the answer.", "If n is odd, multiply one extra x."],
    approach: "Negative n flips to a reciprocal. Even n squares the half power. Odd n multiplies x by the power n - 1. Zero returns 1.",
    starter: "function solve(x, n) {\n  \n}\n",
    solution:
      "function solve(x, n) {\n  if (n === 0) return 1;\n  if (n < 0) return 1 / solve(x, -n);\n  if (n % 2 === 0) {\n    const half = solve(x, n / 2);\n    return half * half;\n  }\n  return x * solve(x, n - 1);\n}\n",
    tests: [
      { args: [2, 10], expected: 1024 },
      { args: [2, -2], expected: 0.25 },
      { args: [3, 0], expected: 1 },
    ],
  }),
  code({
    id: "climbing-stairs",
    topicId: "nonlinear-recursion",
    title: "Climbing stairs",
    difficulty: "easy",
    sheetOrder: 2,
    links: links("Climbing stairs", lc("climbing-stairs")),
    blurb: "Ways to reach the top taking 1 or 2 stairs at a time.",
    prompt:
      "You are climbing a staircase of n stairs. Each move climbs either 1 stair or 2 stairs. Return how many distinct sequences reach the top.\n\nThe last move onto stair n came from n - 1 or from n - 2, so the two smaller answers add. One stair has 1 way. Two stairs have 2 ways: 1+1, or a single 2.",
    examples: [
      { input: "solve(2)", output: "2" },
      { input: "solve(3)", output: "3" },
      { input: "solve(5)", output: "8" },
    ],
    constraints: ["1 ≤ n ≤ 45."],
    hints: ["This is the Fibonacci recurrence with different starting values.", "Remember answers you have already computed, or roll two variables."],
    approach: "ways(n) = ways(n - 1) + ways(n - 2), with ways(1) = 1 and ways(2) = 2. A loop keeps the previous two answers.",
    starter: "function solve(n) {\n  \n}\n",
    solution:
      "function solve(n) {\n  if (n <= 2) return n;\n  let a = 1;\n  let b = 2;\n  for (let i = 3; i <= n; i++) {\n    const next = a + b;\n    a = b;\n    b = next;\n  }\n  return b;\n}\n",
    tests: [
      { args: [2], expected: 2 },
      { args: [3], expected: 3 },
      { args: [5], expected: 8 },
    ],
  }),
  code({
    id: "unique-paths",
    topicId: "nonlinear-recursion",
    title: "Unique paths",
    difficulty: "medium",
    sheetOrder: 3,
    links: links("Unique paths", lc("unique-paths")),
    blurb: "Routes from the top-left to the bottom-right, moving only right or down.",
    prompt:
      "A robot sits on an m by n grid, at the top-left cell. It may move one cell right or one cell down. Return how many routes reach the bottom-right cell.\n\nThe cell in row i, column j can be reached from above or from the left. The first row and the first column have only one route each, because the robot cannot move up or left.",
    examples: [
      { input: "solve(3, 7)", output: "28" },
      { input: "solve(3, 2)", output: "3" },
    ],
    constraints: ["1 ≤ m, n ≤ 15."],
    hints: ["paths(i, j) = paths(i - 1, j) + paths(i, j - 1).", "A cell on the top or left edge has one path."],
    approach: "Fill a grid. The first row and column are 1. Every later cell adds the cell above and the cell to the left.",
    starter: "function solve(m, n) {\n  \n}\n",
    solution:
      "function solve(m, n) {\n  const dp = Array.from({ length: m }, () => Array(n).fill(1));\n  for (let i = 1; i < m; i++) {\n    for (let j = 1; j < n; j++) dp[i][j] = dp[i - 1][j] + dp[i][j - 1];\n  }\n  return dp[m - 1][n - 1];\n}\n",
    tests: [
      { args: [3, 7], expected: 28 },
      { args: [3, 2], expected: 3 },
      { args: [1, 1], expected: 1 },
    ],
  }),
  code({
    id: "house-robber",
    topicId: "nonlinear-recursion",
    title: "House robber",
    difficulty: "medium",
    sheetOrder: 4,
    links: links("House robber", lc("house-robber")),
    blurb: "The most you can take without robbing two neighboring houses.",
    prompt:
      "nums[i] is the money in house i. You cannot rob two adjacent houses. Return the largest amount you can rob.\n\nAt each house you either skip it and keep the best total so far, or rob it and add it to the best total from two houses ago.",
    examples: [
      { input: "solve([1, 2, 3, 1])", output: "4", note: "Houses 1 and 3, using 1-based positions: 1 + 3." },
      { input: "solve([2, 7, 9, 3, 1])", output: "12", note: "2 + 9 + 1." },
    ],
    constraints: ["1 ≤ nums.length ≤ 100.", "Each value is non-negative."],
    hints: ["best(i) = max(best(i - 1), best(i - 2) + nums[i]).", "Two rolling numbers replace the whole table."],
    approach: "Walk the street once. prev is the best total ending at least one house back. curr is the best total including the decision at the previous house. The new total is the larger of skipping or robbing.",
    starter: "function solve(nums) {\n  \n}\n",
    solution:
      "function solve(nums) {\n  let prev = 0;\n  let curr = 0;\n  for (const n of nums) {\n    const next = Math.max(curr, prev + n);\n    prev = curr;\n    curr = next;\n  }\n  return curr;\n}\n",
    tests: [
      { args: [[1, 2, 3, 1]], expected: 4 },
      { args: [[2, 7, 9, 3, 1]], expected: 12 },
      { args: [[5]], expected: 5 },
    ],
  }),
  code({
    id: "merge-sort",
    topicId: "divide-conquer",
    title: "Merge sort",
    difficulty: "medium",
    sheetOrder: 1,
    links: links("Merge sort"),
    blurb: "Sort by merging two already sorted halves.",
    prompt:
      "Return nums sorted in non-decreasing order. Use merge sort: split the array until each piece has one value, then merge sorted pieces.\n\nEqual values may stay in either order relative to each other. The result must contain every original value.",
    examples: [
      { input: "solve([5, 2, 3, 1])", output: "[1, 2, 3, 5]" },
      { input: "solve([5, 1, 1, 2, 0, 0])", output: "[0, 0, 1, 1, 2, 5]" },
    ],
    constraints: ["0 ≤ nums.length ≤ 500."],
    hints: ["A piece of length 0 or 1 is already sorted.", "Merge with two indexes, always taking the smaller head."],
    approach: "sort(lo, hi) sorts the inclusive range. The middle splits it. After both halves return, merge them into a temporary list and copy it back.",
    starter: "function solve(nums) {\n  \n}\n",
    solution:
      "function solve(nums) {\n  const a = [...nums];\n  const merge = (lo, mid, hi) => {\n    const left = a.slice(lo, mid + 1);\n    const right = a.slice(mid + 1, hi + 1);\n    let i = 0;\n    let j = 0;\n    let k = lo;\n    while (i < left.length && j < right.length) {\n      if (left[i] <= right[j]) a[k++] = left[i++];\n      else a[k++] = right[j++];\n    }\n    while (i < left.length) a[k++] = left[i++];\n    while (j < right.length) a[k++] = right[j++];\n  };\n  const sort = (lo, hi) => {\n    if (lo >= hi) return;\n    const mid = Math.floor((lo + hi) / 2);\n    sort(lo, mid);\n    sort(mid + 1, hi);\n    merge(lo, mid, hi);\n  };\n  if (a.length) sort(0, a.length - 1);\n  return a;\n}\n",
    tests: [
      { args: [[5, 2, 3, 1]], expected: [1, 2, 3, 5] },
      { args: [[5, 1, 1, 2, 0, 0]], expected: [0, 0, 1, 1, 2, 5] },
      { args: [[]], expected: [] },
    ],
  }),
  code({
    id: "quick-sort",
    topicId: "divide-conquer",
    title: "Quick sort",
    difficulty: "medium",
    sheetOrder: 2,
    links: links("Quick sort"),
    blurb: "Partition around a pivot, then sort the two sides.",
    prompt:
      "Return nums sorted in non-decreasing order. Use quick sort: choose a pivot, move smaller values to its left and larger values to its right, then sort the two sides.\n\nThe final array must be fully sorted. Equal values may sit on either side of a pivot as long as the result is ordered.",
    examples: [
      { input: "solve([3, 6, 8, 10, 1, 2, 1])", output: "[1, 1, 2, 3, 6, 8, 10]" },
      { input: "solve([1])", output: "[1]" },
    ],
    constraints: ["0 ≤ nums.length ≤ 500."],
    hints: ["The last value of the current range can be the pivot.", "After the partition, the pivot is in its final place and is not sorted again."],
    approach: "Lomuto partition: scan the range, swap values smaller than the pivot toward the left, then drop the pivot into the boundary. Recurse on both sides of that index.",
    starter: "function solve(nums) {\n  \n}\n",
    solution:
      "function solve(nums) {\n  const a = [...nums];\n  const partition = (lo, hi) => {\n    const pivot = a[hi];\n    let i = lo;\n    for (let j = lo; j < hi; j++) {\n      if (a[j] <= pivot) {\n        [a[i], a[j]] = [a[j], a[i]];\n        i += 1;\n      }\n    }\n    [a[i], a[hi]] = [a[hi], a[i]];\n    return i;\n  };\n  const sort = (lo, hi) => {\n    if (lo >= hi) return;\n    const p = partition(lo, hi);\n    sort(lo, p - 1);\n    sort(p + 1, hi);\n  };\n  if (a.length) sort(0, a.length - 1);\n  return a;\n}\n",
    tests: [
      { args: [[3, 6, 8, 10, 1, 2, 1]], expected: [1, 1, 2, 3, 6, 8, 10] },
      { args: [[1]], expected: [1] },
      { args: [[]], expected: [] },
    ],
  }),
  code({
    id: "binary-search-recursive",
    topicId: "divide-conquer",
    title: "Binary search, recursive",
    difficulty: "easy",
    sheetOrder: 3,
    links: links("Recursive binary search", lc("binary-search")),
    blurb: "Search one half, and the other half is never visited.",
    prompt:
      "nums is sorted in increasing order and the values are distinct. Return the index of target, or -1 if it is absent.\n\nWrite the search as a function on a low and a high index. If the range is empty, the target is absent. Otherwise look at the middle and call the same function on the only half that can still hold the target.",
    examples: [
      { input: "solve([-1, 0, 3, 5, 9, 12], 9)", output: "4" },
      { input: "solve([-1, 0, 3, 5, 9, 12], 2)", output: "-1" },
    ],
    constraints: ["1 ≤ nums.length ≤ 1000."],
    hints: ["The base case is low > high.", "A middle that is too small means the next call starts at mid + 1."],
    approach: "search(low, high) returns the index or -1. The middle comparison chooses one recursive call. There is no second call.",
    starter: "function solve(nums, target) {\n  \n}\n",
    solution:
      "function solve(nums, target) {\n  const search = (low, high) => {\n    if (low > high) return -1;\n    const mid = Math.floor((low + high) / 2);\n    if (nums[mid] === target) return mid;\n    if (nums[mid] < target) return search(mid + 1, high);\n    return search(low, mid - 1);\n  };\n  return search(0, nums.length - 1);\n}\n",
    tests: [
      { args: [[-1, 0, 3, 5, 9, 12], 9], expected: 4 },
      { args: [[-1, 0, 3, 5, 9, 12], 2], expected: -1 },
      { args: [[5], 5], expected: 0 },
    ],
  }),
  code({
    id: "power-divide",
    topicId: "divide-conquer",
    title: "Power by halving",
    difficulty: "medium",
    sheetOrder: 4,
    links: links("Power x^n", lc("powx-n")),
    blurb: "x^n from x^(n/2), squared.",
    prompt:
      "Return x raised to n by halving the exponent. n may be negative or zero. x^0 is 1. A negative exponent is the reciprocal of the positive power.\n\nAn even exponent is the square of the half power. An odd exponent multiplies one extra x onto that square. n is between -100 and 100.",
    examples: [
      { input: "solve(2, 10)", output: "1024" },
      { input: "solve(2, -2)", output: "0.25" },
      { input: "solve(5, 1)", output: "5" },
    ],
    constraints: ["-100 ≤ n ≤ 100.", "x is not zero when n is negative."],
    hints: ["Do not multiply x, n times.", "Compute the half power once and square it."],
    approach: "The recursive call is on n / 2, not on n - 1. That is the divide step. Squaring is the combine step.",
    starter: "function solve(x, n) {\n  \n}\n",
    solution:
      "function solve(x, n) {\n  if (n === 0) return 1;\n  if (n < 0) return 1 / solve(x, -n);\n  const half = solve(x, Math.floor(n / 2));\n  return n % 2 === 0 ? half * half : half * half * x;\n}\n",
    tests: [
      { args: [2, 10], expected: 1024 },
      { args: [2, -2], expected: 0.25 },
      { args: [5, 1], expected: 5 },
    ],
  }),
  code({
    id: "median-two-arrays",
    topicId: "divide-conquer",
    title: "Median of two sorted arrays",
    difficulty: "hard",
    sheetOrder: 5,
    links: links("Median of two sorted arrays", lc("median-of-two-sorted-arrays")),
    blurb: "The middle value of two sorted arrays, without merging them all.",
    prompt:
      "nums1 and nums2 are sorted in non-decreasing order. Return the median of the combined values. If the combined length is even, the median is the average of the two middle values.\n\nYou can merge both arrays and pick the middle. The faster idea cuts each array so the left half of the combined sequence has the right count, and every value on the left is at most every value on the right.",
    examples: [
      { input: "solve([1, 3], [2])", output: "2" },
      { input: "solve([1, 2], [3, 4])", output: "2.5" },
    ],
    constraints: ["0 ≤ nums1.length, nums2.length ≤ 100.", "At least one array is non-empty."],
    hints: ["Binary search the cut on the shorter array.", "The left side must hold half of the combined length, rounded up when the total is odd."],
    approach: "Search how many values the shorter array contributes to the left half. The other array contributes the rest. A valid cut has leftA ≤ rightB and leftB ≤ rightA. The median is the max of the lefts, or the average with the min of the rights when the total length is even.",
    starter: "function solve(nums1, nums2) {\n  \n}\n",
    solution:
      "function solve(nums1, nums2) {\n  let a = nums1;\n  let b = nums2;\n  if (a.length > b.length) {\n    const swap = a;\n    a = b;\n    b = swap;\n  }\n  const m = a.length;\n  const n = b.length;\n  let lo = 0;\n  let hi = m;\n  const half = Math.floor((m + n + 1) / 2);\n  while (lo <= hi) {\n    const i = Math.floor((lo + hi) / 2);\n    const j = half - i;\n    const leftA = i === 0 ? -Infinity : a[i - 1];\n    const rightA = i === m ? Infinity : a[i];\n    const leftB = j === 0 ? -Infinity : b[j - 1];\n    const rightB = j === n ? Infinity : b[j];\n    if (leftA <= rightB && leftB <= rightA) {\n      if ((m + n) % 2 === 1) return Math.max(leftA, leftB);\n      return (Math.max(leftA, leftB) + Math.min(rightA, rightB)) / 2;\n    }\n    if (leftA > rightB) hi = i - 1;\n    else lo = i + 1;\n  }\n  return 0;\n}\n",
    tests: [
      { args: [[1, 3], [2]], expected: 2 },
      { args: [[1, 2], [3, 4]], expected: 2.5 },
      { args: [[0, 0], [0, 0]], expected: 0 },
    ],
  }),
  code({
    id: "reverse-list-rec",
    topicId: "recursion-links",
    title: "Reverse a linked list",
    difficulty: "easy",
    sheetOrder: 1,
    links: links("Reverse linked list", lc("reverse-linked-list")),
    blurb: "The tail becomes the head after the rest is reversed.",
    prompt:
      "values lists a chain from head to tail. Return the values from the new head to the new tail after the chain is reversed.\n\nRecursively, reverse the tail first. The old head then becomes the last node. For these tests, returning the reversed values is the whole answer.",
    examples: [
      { input: "solve([1, 2, 3, 4, 5])", output: "[5, 4, 3, 2, 1]" },
      { input: "solve([8])", output: "[8]" },
    ],
    constraints: ["0 ≤ values.length ≤ 500."],
    hints: ["The reverse of an empty list or a single node is itself.", "Reverse the tail, then put the head value at the end."],
    approach: "If the list has at most one value, return a copy. Otherwise reverse the tail and append the head.",
    starter: "function solve(values) {\n  \n}\n",
    solution:
      "function solve(values) {\n  if (values.length <= 1) return [...values];\n  const reversed = solve(values.slice(1));\n  reversed.push(values[0]);\n  return reversed;\n}\n",
    tests: [
      { args: [[1, 2, 3, 4, 5]], expected: [5, 4, 3, 2, 1] },
      { args: [[8]], expected: [8] },
      { args: [[]], expected: [] },
    ],
  }),
  code({
    id: "merge-two-lists",
    topicId: "recursion-links",
    title: "Merge two sorted lists",
    difficulty: "easy",
    sheetOrder: 2,
    links: links("Merge two sorted lists", lc("merge-two-sorted-lists")),
    blurb: "One sorted chain from two sorted chains.",
    prompt:
      "a and b are sorted in non-decreasing order. Return one sorted array containing every value from both.\n\nThe recursive step compares the two heads. The smaller head is the next output value, and the rest of the answer is the merge of what remains.",
    examples: [
      { input: "solve([1, 2, 4], [1, 3, 4])", output: "[1, 1, 2, 3, 4, 4]" },
      { input: "solve([], [0])", output: "[0]" },
    ],
    constraints: ["0 ≤ a.length, b.length ≤ 100."],
    hints: ["If one list is empty, the answer is the other list.", "Take a[0] when it is less than or equal to b[0]."],
    approach: "merge(i, j) emits a[i] or b[j], whichever is smaller, then calls itself on the remaining indexes. An exhausted side copies the other side.",
    starter: "function solve(a, b) {\n  \n}\n",
    solution:
      "function solve(a, b) {\n  const merge = (i, j) => {\n    if (i === a.length) return b.slice(j);\n    if (j === b.length) return a.slice(i);\n    if (a[i] <= b[j]) return [a[i], ...merge(i + 1, j)];\n    return [b[j], ...merge(i, j + 1)];\n  };\n  return merge(0, 0);\n}\n",
    tests: [
      { args: [[1, 2, 4], [1, 3, 4]], expected: [1, 1, 2, 3, 4, 4] },
      { args: [[], [0]], expected: [0] },
      { args: [[], []], expected: [] },
    ],
  }),
  code({
    id: "delete-middle-rec",
    topicId: "recursion-links",
    title: "Delete the middle of a stack",
    difficulty: "easy",
    sheetOrder: 3,
    links: links("Delete middle element of a stack"),
    blurb: "Pop down to the middle, drop it, and push the saved values back.",
    prompt:
      "items lists a stack from bottom to top. Delete the value at index floor((n - 1) / 2), counting from the bottom, and return the stack from bottom to top.\n\nFor 1, 2, 3, 4, 5 the removed value is 3. For 1, 2, 3, 4 the removed value is 2. An empty stack stays empty. Hold each top aside with a recursive call until that index is the top, discard it, then push the saved values on the way back.",
    examples: [
      { input: "solve([1, 2, 3, 4, 5])", output: "[1, 2, 4, 5]" },
      { input: "solve([1, 2, 3, 4])", output: "[1, 3, 4]" },
    ],
    constraints: ["0 ≤ items.length ≤ 200."],
    hints: ["The target index from the bottom is floor((n - 1) / 2).", "Pop until the current top is that index."],
    approach: "The recursive call receives the index of the current top, counting from the bottom. When that index is the target, pop and return. Otherwise save the top, recurse, and push it back.",
    starter: "function solve(items) {\n  \n}\n",
    solution:
      "function solve(items) {\n  if (!items.length) return [];\n  const target = Math.floor((items.length - 1) / 2);\n  const remove = (stack, index) => {\n    if (index === target) {\n      stack.pop();\n      return;\n    }\n    const top = stack.pop();\n    remove(stack, index - 1);\n    stack.push(top);\n  };\n  const stack = [...items];\n  remove(stack, stack.length - 1);\n  return stack;\n}\n",
    tests: [
      { args: [[1, 2, 3, 4, 5]], expected: [1, 2, 4, 5] },
      { args: [[1, 2, 3, 4]], expected: [1, 3, 4] },
      { args: [[]], expected: [] },
    ],
  }),
  code({
    id: "reverse-stack-rec",
    topicId: "recursion-links",
    title: "Reverse a stack",
    difficulty: "medium",
    sheetOrder: 4,
    links: links("Reverse a stack using recursion"),
    blurb: "The top waits, the rest reverses, then the saved value goes to the bottom.",
    prompt:
      "items lists a stack from bottom to top, so the last value is the top. Return the stack from bottom to top after reversing it. The old top becomes the new bottom.\n\nPop the top, reverse what remains, then insert the saved value at the bottom. Inserting at the bottom is the same trip: pop down to empty, push the new value, and push the saved values on the way back.",
    examples: [
      { input: "solve([1, 2, 3])", output: "[3, 2, 1]" },
      { input: "solve([4])", output: "[4]" },
    ],
    constraints: ["0 ≤ items.length ≤ 200."],
    hints: ["A stack of one value is already reversed.", "Insert-at-bottom is the helper. Reverse is the caller."],
    approach: "reverse pops the top, reverses the remainder, then insertBottom pushes the saved value under everything that came back.",
    starter: "function solve(items) {\n  \n}\n",
    solution:
      "function solve(items) {\n  const insertBottom = (stack, value) => {\n    if (!stack.length) {\n      stack.push(value);\n      return;\n    }\n    const top = stack.pop();\n    insertBottom(stack, value);\n    stack.push(top);\n  };\n  const reverse = (stack) => {\n    if (stack.length <= 1) return;\n    const top = stack.pop();\n    reverse(stack);\n    insertBottom(stack, top);\n  };\n  const stack = [...items];\n  reverse(stack);\n  return stack;\n}\n",
    tests: [
      { args: [[1, 2, 3]], expected: [3, 2, 1] },
      { args: [[4]], expected: [4] },
      { args: [[]], expected: [] },
    ],
  }),
  code({
    id: "generate-subsets",
    topicId: "subsequences",
    title: "Generate all subsets",
    difficulty: "medium",
    sheetOrder: 1,
    links: links("Subsets", lc("subsets")),
    blurb: "Every way to keep or skip each value.",
    prompt:
      "nums holds distinct integers. Return every subset, including the empty subset.\n\nDecide from left to right, and try skipping an element before keeping it. That order is part of the answer: for [1, 2] the subsets are [], [2], [1], [1, 2]. Each subset lists values in the order they appear in nums.",
    examples: [
      { input: "solve([1, 2, 3])", output: "[[], [3], [2], [2, 3], [1], [1, 3], [1, 2], [1, 2, 3]]" },
      { input: "solve([0])", output: "[[], [0]]" },
    ],
    constraints: ["0 ≤ nums.length ≤ 10.", "Values are distinct."],
    hints: ["At index i, one call skips nums[i] and the next call appends it.", "When i reaches the end, copy the current subset into the answer."],
    approach: "A depth-first walk. The skip call happens first, so subsets that omit the current value appear before subsets that include it.",
    starter: "function solve(nums) {\n  \n}\n",
    solution:
      "function solve(nums) {\n  const out = [];\n  const cur = [];\n  const walk = (i) => {\n    if (i === nums.length) {\n      out.push([...cur]);\n      return;\n    }\n    walk(i + 1);\n    cur.push(nums[i]);\n    walk(i + 1);\n    cur.pop();\n  };\n  walk(0);\n  return out;\n}\n",
    tests: [
      { args: [[1, 2, 3]], expected: [[], [3], [2], [2, 3], [1], [1, 3], [1, 2], [1, 2, 3]] },
      { args: [[0]], expected: [[], [0]] },
      { args: [[]], expected: [[]] },
    ],
  }),
  code({
    id: "subset-sum",
    topicId: "subsequences",
    title: "Subset sum",
    difficulty: "medium",
    sheetOrder: 2,
    links: links("Subset sum"),
    blurb: "Whether some subset adds up to the target.",
    prompt:
      "Return true when some subset of nums adds up to target. The empty subset sums to 0. Each value may be used only once.\n\nAt every index you either skip the value or add it. If any path reaches the end with a sum equal to target, the answer is true.",
    examples: [
      { input: "solve([3, 34, 4, 12, 5, 2], 9)", output: "true", note: "4 + 5." },
      { input: "solve([3, 34, 4, 12, 5, 2], 30)", output: "false" },
    ],
    constraints: ["1 ≤ nums.length ≤ 20.", "Values and the target are non-negative."],
    hints: ["A sum that already passes the target can stop, when every value is non-negative.", "The base case is the end of the array."],
    approach: "walk(i, sum) returns true if the remaining suffix can make up the difference. Skip or take nums[i]. Stop early when the running sum equals the target.",
    starter: "function solve(nums, target) {\n  \n}\n",
    solution:
      "function solve(nums, target) {\n  const walk = (i, sum) => {\n    if (sum === target) return true;\n    if (i === nums.length || sum > target) return false;\n    return walk(i + 1, sum) || walk(i + 1, sum + nums[i]);\n  };\n  return walk(0, 0);\n}\n",
    tests: [
      { args: [[3, 34, 4, 12, 5, 2], 9], expected: true },
      { args: [[3, 34, 4, 12, 5, 2], 30], expected: false },
      { args: [[1], 0], expected: true },
    ],
  }),
  code({
    id: "count-subsequences",
    topicId: "subsequences",
    title: "Count subsequences with a given sum",
    difficulty: "medium",
    sheetOrder: 3,
    links: links("Count subsequences with a given sum"),
    blurb: "How many subsequences add up to the target.",
    prompt:
      "Return how many subsequences of nums add up to target. Each index is chosen or skipped at most once, so two equal values at different indexes are different subsequences. The empty subsequence sums to 0 and counts only when the target is 0.\n\nOrder inside a subsequence follows the array. Two different index sets are different even if their values look the same.",
    examples: [
      { input: "solve([1, 2, 1], 2)", output: "2", note: "The single 2, and the two 1s." },
      { input: "solve([1, 2, 3], 3)", output: "2", note: "[3] and [1, 2]." },
    ],
    constraints: ["1 ≤ nums.length ≤ 20.", "Values and the target are non-negative."],
    hints: ["Add the skip branch and the take branch.", "At the end of the array, add 1 only when the sum equals the target."],
    approach: "walk(i, sum) returns the number of ways to finish from this index. The two recursive calls are skip and take. A leaf contributes 1 or 0.",
    starter: "function solve(nums, target) {\n  \n}\n",
    solution:
      "function solve(nums, target) {\n  const walk = (i, sum) => {\n    if (i === nums.length) return sum === target ? 1 : 0;\n    return walk(i + 1, sum) + walk(i + 1, sum + nums[i]);\n  };\n  return walk(0, 0);\n}\n",
    tests: [
      { args: [[1, 2, 1], 2], expected: 2 },
      { args: [[1, 2, 3], 3], expected: 2 },
      { args: [[1, 1, 1], 2], expected: 3 },
    ],
  }),
];
