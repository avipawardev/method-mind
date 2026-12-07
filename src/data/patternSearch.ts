import { code, links } from "./sheetUtil";

const lc = (slug: string) => `https://leetcode.com/problems/${slug}/`;

export const patternSearch = [
  code({
    id: "search-insert",
    topicId: "binary-search",
    title: "Search insert position",
    difficulty: "easy",
    sheetOrder: 3,
    links: links("Search insert position", lc("search-insert-position")),
    blurb: "The index where target is, or where it would be inserted.",
    prompt:
      "nums is sorted in increasing order and has distinct values. Return the index of target. If target is missing, return the index where it would sit so the array stayed sorted.\n\nThat index is 0 when target is smaller than everything, and nums.length when it is larger than everything.",
    examples: [
      { input: "solve([1, 3, 5, 6], 5)", output: "2" },
      { input: "solve([1, 3, 5, 6], 2)", output: "1" },
      { input: "solve([1, 3, 5, 6], 7)", output: "4" },
    ],
    constraints: ["1 ≤ nums.length ≤ 1000."],
    hints: ["This is the first index whose value is greater than or equal to target.", "A half-open range ends on that boundary."],
    approach: "Keep low inclusive and high exclusive. If the middle is still too small, move low past it. Otherwise the boundary might be the middle, so pull high down.",
    starter: "function solve(nums, target) {\n  \n}\n",
    solution:
      "function solve(nums, target) {\n  let low = 0;\n  let high = nums.length;\n  while (low < high) {\n    const mid = Math.floor((low + high) / 2);\n    if (nums[mid] < target) low = mid + 1;\n    else high = mid;\n  }\n  return low;\n}\n",
    tests: [
      { args: [[1, 3, 5, 6], 5], expected: 2 },
      { args: [[1, 3, 5, 6], 2], expected: 1 },
      { args: [[1, 3, 5, 6], 7], expected: 4 },
      { args: [[1, 3, 5, 6], 0], expected: 0 },
    ],
  }),
  code({
    id: "search-rotated",
    topicId: "binary-search",
    title: "Search in a rotated sorted array",
    difficulty: "medium",
    sheetOrder: 4,
    links: links("Search in rotated sorted array", lc("search-in-rotated-sorted-array")),
    blurb: "A sorted array, cut and joined the other way, still searchable in log time.",
    prompt:
      "nums was sorted, then rotated some number of steps. Values are distinct. Return the index of target, or -1 if it is absent.\n\nOne half of the current range is always still sorted. The target is either inside that half or in the other one.",
    examples: [
      { input: "solve([4, 5, 6, 7, 0, 1, 2], 0)", output: "4" },
      { input: "solve([4, 5, 6, 7, 0, 1, 2], 3)", output: "-1" },
      { input: "solve([1], 0)", output: "-1" },
    ],
    constraints: ["1 ≤ nums.length ≤ 1000.", "Values are distinct."],
    hints: ["Compare the middle with the left end to see which half is sorted.", "Then ask whether target lies between the ends of that half."],
    approach: "If nums[low] <= nums[mid], the left side is sorted. Search there when target is inside it, otherwise search right. The mirror applies when the right side is the sorted one.",
    starter: "function solve(nums, target) {\n  \n}\n",
    solution:
      "function solve(nums, target) {\n  let lo = 0;\n  let hi = nums.length - 1;\n  while (lo <= hi) {\n    const mid = Math.floor((lo + hi) / 2);\n    if (nums[mid] === target) return mid;\n    if (nums[lo] <= nums[mid]) {\n      if (nums[lo] <= target && target < nums[mid]) hi = mid - 1;\n      else lo = mid + 1;\n    } else if (nums[mid] < target && target <= nums[hi]) lo = mid + 1;\n    else hi = mid - 1;\n  }\n  return -1;\n}\n",
    tests: [
      { args: [[4, 5, 6, 7, 0, 1, 2], 0], expected: 4 },
      { args: [[4, 5, 6, 7, 0, 1, 2], 3], expected: -1 },
      { args: [[1], 0], expected: -1 },
    ],
  }),
  code({
    id: "min-rotated",
    topicId: "binary-search",
    title: "Find minimum in a rotated sorted array",
    difficulty: "medium",
    sheetOrder: 5,
    links: links("Find minimum in rotated sorted array", lc("find-minimum-in-rotated-sorted-array")),
    blurb: "The smallest value after a sorted array has been rotated.",
    prompt:
      "nums was sorted in increasing order, then rotated, and every value is distinct. Return the minimum value.\n\nIf the array was not rotated, the minimum is the first value.",
    examples: [
      { input: "solve([3, 4, 5, 1, 2])", output: "1" },
      { input: "solve([4, 5, 6, 7, 0, 1, 2])", output: "0" },
      { input: "solve([11, 13, 15, 17])", output: "11" },
    ],
    constraints: ["1 ≤ nums.length ≤ 1000.", "Values are distinct."],
    hints: ["Compare the middle with the right end.", "If the middle is larger, the minimum is to its right."],
    approach: "The minimum is the only place the order drops. While the middle is greater than the right end, discard the left half including the middle. Otherwise the minimum is at the middle or to its left.",
    starter: "function solve(nums) {\n  \n}\n",
    solution:
      "function solve(nums) {\n  let lo = 0;\n  let hi = nums.length - 1;\n  while (lo < hi) {\n    const mid = Math.floor((lo + hi) / 2);\n    if (nums[mid] > nums[hi]) lo = mid + 1;\n    else hi = mid;\n  }\n  return nums[lo];\n}\n",
    tests: [
      { args: [[3, 4, 5, 1, 2]], expected: 1 },
      { args: [[4, 5, 6, 7, 0, 1, 2]], expected: 0 },
      { args: [[11, 13, 15, 17]], expected: 11 },
    ],
  }),
  code({
    id: "peak-element",
    topicId: "binary-search",
    title: "Find a peak element",
    difficulty: "medium",
    sheetOrder: 6,
    links: links("Find peak element", lc("find-peak-element")),
    blurb: "An index that is strictly greater than its neighbors.",
    prompt:
      "A peak is an index whose value is strictly greater than the neighbors it has. The ends have only one neighbor. Return any peak index. nums[i] is never equal to nums[i + 1].\n\nThe array is not fully sorted. A slope still tells you which way a peak sits: if the next value is larger, a peak exists on that side.",
    examples: [
      { input: "solve([1, 2, 3, 1])", output: "2" },
      { input: "solve([1, 2, 1, 3, 5, 6, 4])", output: "5" },
    ],
    constraints: ["1 ≤ nums.length ≤ 1000.", "Neighbors are never equal."],
    hints: ["If nums[mid] < nums[mid + 1], search to the right.", "Otherwise a peak is at mid or to the left."],
    approach: "Follow the rising side. The search stays on a slope that must crest, including the case where the end of the array is the peak.",
    starter: "function solve(nums) {\n  \n}\n",
    solution:
      "function solve(nums) {\n  let lo = 0;\n  let hi = nums.length - 1;\n  while (lo < hi) {\n    const mid = Math.floor((lo + hi) / 2);\n    if (nums[mid] < nums[mid + 1]) lo = mid + 1;\n    else hi = mid;\n  }\n  return lo;\n}\n",
    tests: [
      { args: [[1, 2, 3, 1]], expected: 2 },
      { args: [[1, 2, 1, 3, 5, 6, 4]], expected: 5 },
      { args: [[1]], expected: 0 },
    ],
  }),
  code({
    id: "first-last",
    topicId: "bounds",
    title: "Find first and last position",
    difficulty: "medium",
    sheetOrder: 1,
    links: links("Find first and last position of element in sorted array", lc("find-first-and-last-position-of-element-in-sorted-array")),
    blurb: "The span of a value that may repeat.",
    prompt:
      "nums is sorted in non-decreasing order. Return the first and last indexes of target as a two-element array. If target is absent, return [-1, -1].\n\nThe two searches are the lower bound of target and the lower bound of the next greater value.",
    examples: [
      { input: "solve([5, 7, 7, 8, 8, 10], 8)", output: "[3, 4]" },
      { input: "solve([5, 7, 7, 8, 8, 10], 6)", output: "[-1, -1]" },
      { input: "solve([], 0)", output: "[-1, -1]" },
    ],
    constraints: ["0 ≤ nums.length ≤ 1000."],
    hints: ["Find the first index that is greater than or equal to target.", "Find the first index that is strictly greater, then step back."],
    approach: "Two binary searches share one boundary helper. If the lower bound is out of range or holds a different value, the target is missing.",
    starter: "function solve(nums, target) {\n  \n}\n",
    solution:
      "function solve(nums, target) {\n  const bound = (upper) => {\n    let lo = 0;\n    let hi = nums.length;\n    while (lo < hi) {\n      const mid = Math.floor((lo + hi) / 2);\n      if (nums[mid] < target || (upper && nums[mid] === target)) lo = mid + 1;\n      else hi = mid;\n    }\n    return lo;\n  };\n  const left = bound(false);\n  if (left === nums.length || nums[left] !== target) return [-1, -1];\n  return [left, bound(true) - 1];\n}\n",
    tests: [
      { args: [[5, 7, 7, 8, 8, 10], 8], expected: [3, 4] },
      { args: [[5, 7, 7, 8, 8, 10], 6], expected: [-1, -1] },
      { args: [[], 0], expected: [-1, -1] },
    ],
  }),
  code({
    id: "rotation-count",
    topicId: "bounds",
    title: "Rotation count",
    difficulty: "easy",
    sheetOrder: 2,
    links: links("Find the rotation count of a sorted array"),
    blurb: "How many steps a sorted array was rotated.",
    prompt:
      "nums was strictly increasing, then rotated left some number of times. Return that number, which is also the index of the minimum value. A rotation count of 0 means the array is still sorted with the minimum at the front.",
    examples: [
      { input: "solve([15, 18, 2, 3, 6, 12])", output: "2" },
      { input: "solve([7, 9, 11, 12, 5])", output: "4" },
      { input: "solve([1, 2, 3, 4])", output: "0" },
    ],
    constraints: ["1 ≤ nums.length ≤ 1000.", "Values are distinct."],
    hints: ["The minimum’s index is the rotation count.", "Compare the middle with the right end."],
    approach: "Same boundary as the minimum in a rotated array. Return the index, not the value.",
    starter: "function solve(nums) {\n  \n}\n",
    solution:
      "function solve(nums) {\n  let lo = 0;\n  let hi = nums.length - 1;\n  while (lo < hi) {\n    const mid = Math.floor((lo + hi) / 2);\n    if (nums[mid] > nums[hi]) lo = mid + 1;\n    else hi = mid;\n  }\n  return lo;\n}\n",
    tests: [
      { args: [[15, 18, 2, 3, 6, 12]], expected: 2 },
      { args: [[7, 9, 11, 12, 5]], expected: 4 },
      { args: [[1, 2, 3, 4]], expected: 0 },
    ],
  }),
  code({
    id: "count-occurrences",
    topicId: "bounds",
    title: "Count occurrences",
    difficulty: "easy",
    sheetOrder: 3,
    links: links("Count occurrences of a number in a sorted array"),
    blurb: "How many times target appears in a sorted array.",
    prompt:
      "nums is sorted in non-decreasing order. Return how many times target appears. If it is absent, return 0.\n\nDo not scan the whole array once you know the first and last positions.",
    examples: [
      { input: "solve([1, 1, 2, 2, 2, 2, 3], 2)", output: "4" },
      { input: "solve([1, 1, 2, 2, 2, 2, 3], 4)", output: "0" },
    ],
    constraints: ["0 ≤ nums.length ≤ 1000."],
    hints: ["Last index minus first index, plus one.", "Both ends are binary searches."],
    approach: "Lower bound of target and lower bound of target + 1. Their difference is the count. If the first bound does not hold target, the count is 0.",
    starter: "function solve(nums, target) {\n  \n}\n",
    solution:
      "function solve(nums, target) {\n  const bound = (value) => {\n    let lo = 0;\n    let hi = nums.length;\n    while (lo < hi) {\n      const mid = Math.floor((lo + hi) / 2);\n      if (nums[mid] < value) lo = mid + 1;\n      else hi = mid;\n    }\n    return lo;\n  };\n  const left = bound(target);\n  if (left === nums.length || nums[left] !== target) return 0;\n  return bound(target + 1) - left;\n}\n",
    tests: [
      { args: [[1, 1, 2, 2, 2, 2, 3], 2], expected: 4 },
      { args: [[1, 1, 2, 2, 2, 2, 3], 4], expected: 0 },
      { args: [[], 1], expected: 0 },
    ],
  }),
  code({
    id: "ceiling-sorted",
    topicId: "bounds",
    title: "Ceiling in a sorted array",
    difficulty: "easy",
    sheetOrder: 4,
    links: links("Ceiling in a sorted array"),
    blurb: "The smallest value that is still at least x.",
    prompt:
      "nums is sorted in increasing order. Return the smallest value that is greater than or equal to x. If every value is smaller than x, return -1.",
    examples: [
      { input: "solve([1, 2, 8, 10, 10, 12, 19], 5)", output: "8" },
      { input: "solve([1, 2, 8, 10, 10, 12, 19], 10)", output: "10" },
      { input: "solve([1, 2, 8, 10, 10, 12, 19], 20)", output: "-1" },
    ],
    constraints: ["1 ≤ nums.length ≤ 1000."],
    hints: ["Find the first index whose value is at least x.", "If that index is past the end, there is no ceiling."],
    approach: "Binary search the lower bound. The value at that index is the ceiling.",
    starter: "function solve(nums, x) {\n  \n}\n",
    solution:
      "function solve(nums, x) {\n  let lo = 0;\n  let hi = nums.length;\n  while (lo < hi) {\n    const mid = Math.floor((lo + hi) / 2);\n    if (nums[mid] < x) lo = mid + 1;\n    else hi = mid;\n  }\n  return lo === nums.length ? -1 : nums[lo];\n}\n",
    tests: [
      { args: [[1, 2, 8, 10, 10, 12, 19], 5], expected: 8 },
      { args: [[1, 2, 8, 10, 10, 12, 19], 10], expected: 10 },
      { args: [[1, 2, 8, 10, 10, 12, 19], 20], expected: -1 },
    ],
  }),
  code({
    id: "floor-sorted",
    topicId: "bounds",
    title: "Floor in a sorted array",
    difficulty: "easy",
    sheetOrder: 5,
    links: links("Floor in a sorted array"),
    blurb: "The largest value that is still at most x.",
    prompt:
      "nums is sorted in increasing order. Return the largest value that is less than or equal to x. If every value is greater than x, return -1.",
    examples: [
      { input: "solve([1, 2, 8, 10, 10, 12, 19], 5)", output: "2" },
      { input: "solve([1, 2, 8, 10, 10, 12, 19], 10)", output: "10" },
      { input: "solve([1, 2, 8, 10, 10, 12, 19], 0)", output: "-1" },
    ],
    constraints: ["1 ≤ nums.length ≤ 1000."],
    hints: ["The floor sits just before the first value that is greater than x.", "If that first greater value is at index 0, there is no floor."],
    approach: "Binary search the first index whose value is greater than x, then step one back.",
    starter: "function solve(nums, x) {\n  \n}\n",
    solution:
      "function solve(nums, x) {\n  let lo = 0;\n  let hi = nums.length;\n  while (lo < hi) {\n    const mid = Math.floor((lo + hi) / 2);\n    if (nums[mid] <= x) lo = mid + 1;\n    else hi = mid;\n  }\n  return lo === 0 ? -1 : nums[lo - 1];\n}\n",
    tests: [
      { args: [[1, 2, 8, 10, 10, 12, 19], 5], expected: 2 },
      { args: [[1, 2, 8, 10, 10, 12, 19], 10], expected: 10 },
      { args: [[1, 2, 8, 10, 10, 12, 19], 0], expected: -1 },
    ],
  }),
  code({
    id: "ship-packages",
    topicId: "search-answers",
    title: "Capacity to ship packages within d days",
    difficulty: "medium",
    sheetOrder: 2,
    links: links("Capacity to ship packages within d days", lc("capacity-to-ship-packages-within-d-days")),
    blurb: "The smallest ship that finishes the conveyor in time.",
    prompt:
      "weights[i] is a package, and packages must be shipped in order. Each day the ship takes a contiguous group whose weight is at most the capacity, and it does not return for more that day. Return the smallest capacity that ships every package within days days.\n\nThe capacity has to be at least the heaviest package, or that package can never leave.",
    examples: [
      { input: "solve([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 5)", output: "15" },
      { input: "solve([3, 2, 2, 4, 1, 4], 3)", output: "6" },
    ],
    constraints: ["1 ≤ weights.length ≤ 500.", "1 ≤ days ≤ weights.length."],
    hints: ["If a capacity works, every larger capacity works.", "Greedily fill a day until the next package would overflow."],
    approach: "Binary search the capacity from the max package to the total weight. The check counts how many days that capacity needs.",
    starter: "function solve(weights, days) {\n  \n}\n",
    solution:
      "function solve(weights, days) {\n  const can = (cap) => {\n    let used = 1;\n    let load = 0;\n    for (const w of weights) {\n      if (load + w > cap) {\n        used += 1;\n        load = 0;\n      }\n      load += w;\n    }\n    return used <= days;\n  };\n  let lo = Math.max(...weights);\n  let hi = weights.reduce((sum, w) => sum + w, 0);\n  while (lo < hi) {\n    const mid = Math.floor((lo + hi) / 2);\n    if (can(mid)) hi = mid;\n    else lo = mid + 1;\n  }\n  return lo;\n}\n",
    tests: [
      { args: [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 5], expected: 15 },
      { args: [[3, 2, 2, 4, 1, 4], 3], expected: 6 },
      { args: [[1, 2, 3, 1, 1], 4], expected: 3 },
    ],
  }),
  code({
    id: "arrive-on-time",
    topicId: "search-answers",
    title: "Minimum speed to arrive on time",
    difficulty: "medium",
    sheetOrder: 3,
    links: links("Minimum speed to arrive on time", lc("minimum-speed-to-arrive-on-time")),
    blurb: "The slowest integer speed that still makes the commute.",
    prompt:
      "dist[i] is the distance of the i-th train. You travel at a constant integer speed. For every train except the last, the waiting time is the distance divided by the speed, rounded up to the next whole hour. The last train is not rounded. Return the smallest speed that finishes in at most hour hours, or -1 if it is impossible.\n\nhour can be a decimal. If the number of trains minus one is already greater than hour, even an infinite speed misses the hour on the rounded waits.",
    examples: [
      { input: "solve([1, 3, 2], 6)", output: "1" },
      { input: "solve([1, 3, 2], 2.7)", output: "3" },
      { input: "solve([1, 3, 2], 1.9)", output: "-1" },
    ],
    constraints: ["1 ≤ dist.length ≤ 100.", "hour is positive."],
    hints: ["Ceil every segment except the last.", "Search speeds from 1 upward. If the fastest speed you allow still fails, return -1."],
    approach: "The time only falls as the speed rises. Binary search that speed. Before the last train, add Math.ceil(distance / speed). Add the last distance divided by the speed as a real number.",
    starter: "function solve(dist, hour) {\n  \n}\n",
    solution:
      "function solve(dist, hour) {\n  const time = (speed) => {\n    let t = 0;\n    for (let i = 0; i < dist.length - 1; i++) t += Math.ceil(dist[i] / speed);\n    return t + dist[dist.length - 1] / speed;\n  };\n  let lo = 1;\n  let hi = 10000000;\n  if (time(hi) > hour) return -1;\n  while (lo < hi) {\n    const mid = Math.floor((lo + hi) / 2);\n    if (time(mid) <= hour) hi = mid;\n    else lo = mid + 1;\n  }\n  return lo;\n}\n",
    tests: [
      { args: [[1, 3, 2], 6], expected: 1 },
      { args: [[1, 3, 2], 2.7], expected: 3 },
      { args: [[1, 3, 2], 1.9], expected: -1 },
    ],
  }),
  code({
    id: "aggressive-cows",
    topicId: "search-answers",
    title: "Aggressive cows",
    difficulty: "medium",
    sheetOrder: 4,
    links: links("Aggressive cows"),
    blurb: "Place cows so the closest pair is as far apart as possible.",
    prompt:
      "stalls lists positions on a line. Place cows cows into different stalls. Return the largest possible distance between the closest pair of cows.\n\nThe stalls do not arrive sorted. One cow always takes the first stall you decide to use, and each later cow needs a stall at least that distance away.",
    examples: [
      { input: "solve([1, 2, 4, 8, 9], 3)", output: "3" },
      { input: "solve([10, 1, 2, 7, 5], 3)", output: "4" },
    ],
    constraints: ["2 ≤ cows ≤ stalls.length ≤ 1000."],
    hints: ["Sort the stalls.", "If a minimum gap is possible, every smaller gap is possible too."],
    approach: "Binary search the gap. Greedily place the next cow in the first stall that respects the gap. Keep the largest gap that still places every cow.",
    starter: "function solve(stalls, cows) {\n  \n}\n",
    solution:
      "function solve(stalls, cows) {\n  const a = [...stalls].sort((x, y) => x - y);\n  const can = (dist) => {\n    let count = 1;\n    let last = a[0];\n    for (let i = 1; i < a.length; i++) {\n      if (a[i] - last >= dist) {\n        count += 1;\n        last = a[i];\n      }\n    }\n    return count >= cows;\n  };\n  let lo = 0;\n  let hi = a[a.length - 1] - a[0];\n  while (lo < hi) {\n    const mid = Math.floor((lo + hi + 1) / 2);\n    if (can(mid)) lo = mid;\n    else hi = mid - 1;\n  }\n  return lo;\n}\n",
    tests: [
      { args: [[1, 2, 4, 8, 9], 3], expected: 3 },
      { args: [[10, 1, 2, 7, 5], 3], expected: 4 },
    ],
  }),
  code({
    id: "make-bouquets",
    topicId: "search-answers",
    title: "Minimum days to make m bouquets",
    difficulty: "medium",
    sheetOrder: 5,
    links: links("Minimum number of days to make m bouquets", lc("minimum-number-of-days-to-make-m-bouquets")),
    blurb: "The earliest day you can pick m bunches of k adjacent flowers.",
    prompt:
      "bloomDay[i] is the day flower i blooms. A bouquet needs k adjacent flowers that have all bloomed. Return the earliest day you can make m bouquets, or -1 if there are not enough flowers.\n\nFlowers used in one bouquet cannot be reused, and a bouquet cannot skip a flower that is still closed.",
    examples: [
      { input: "solve([1, 10, 3, 10, 2], 3, 1)", output: "3" },
      { input: "solve([1, 10, 3, 10, 2], 3, 2)", output: "-1" },
      { input: "solve([7, 7, 7, 7, 12, 7, 7], 2, 3)", output: "12" },
    ],
    constraints: ["1 ≤ bloomDay.length ≤ 1000.", "1 ≤ m, k."],
    hints: ["If a day works, every later day works.", "Walk the row and count finished groups of k."],
    approach: "If m * k exceeds the number of flowers, return -1. Otherwise binary search the day and count adjacent bloomed flowers.",
    starter: "function solve(bloomDay, m, k) {\n  \n}\n",
    solution:
      "function solve(bloomDay, m, k) {\n  if (m * k > bloomDay.length) return -1;\n  const can = (day) => {\n    let flowers = 0;\n    let bouquets = 0;\n    for (const bloom of bloomDay) {\n      if (bloom <= day) {\n        flowers += 1;\n        if (flowers === k) {\n          bouquets += 1;\n          flowers = 0;\n        }\n      } else flowers = 0;\n    }\n    return bouquets >= m;\n  };\n  let lo = 1;\n  let hi = Math.max(...bloomDay);\n  while (lo < hi) {\n    const mid = Math.floor((lo + hi) / 2);\n    if (can(mid)) hi = mid;\n    else lo = mid + 1;\n  }\n  return lo;\n}\n",
    tests: [
      { args: [[1, 10, 3, 10, 2], 3, 1], expected: 3 },
      { args: [[1, 10, 3, 10, 2], 3, 2], expected: -1 },
      { args: [[7, 7, 7, 7, 12, 7, 7], 2, 3], expected: 12 },
    ],
  }),
  code({
    id: "magnetic-force",
    topicId: "search-answers",
    title: "Magnetic force between two balls",
    difficulty: "medium",
    sheetOrder: 6,
    links: links("Magnetic force between two balls", lc("magnetic-force-between-two-balls")),
    blurb: "Place balls so the closest pair is as far apart as possible.",
    prompt:
      "position lists basket positions on a line. Place m balls into different baskets. Return the largest minimum distance you can guarantee between any two balls.\n\nThis is the same decision as placing cows in stalls: sort the positions, then search the gap.",
    examples: [
      { input: "solve([1, 2, 3, 4, 7], 3)", output: "3" },
      { input: "solve([5, 4, 3, 2, 1, 1000000000], 2)", output: "999999999" },
    ],
    constraints: ["2 ≤ m ≤ position.length ≤ 1000."],
    hints: ["Sort first.", "A gap that works means every smaller gap works."],
    approach: "Binary search the minimum distance and place each next ball in the first basket that respects it.",
    starter: "function solve(position, m) {\n  \n}\n",
    solution:
      "function solve(position, m) {\n  const a = [...position].sort((x, y) => x - y);\n  const can = (dist) => {\n    let count = 1;\n    let last = a[0];\n    for (let i = 1; i < a.length; i++) {\n      if (a[i] - last >= dist) {\n        count += 1;\n        last = a[i];\n      }\n    }\n    return count >= m;\n  };\n  let lo = 0;\n  let hi = a[a.length - 1] - a[0];\n  while (lo < hi) {\n    const mid = Math.floor((lo + hi + 1) / 2);\n    if (can(mid)) lo = mid;\n    else hi = mid - 1;\n  }\n  return lo;\n}\n",
    tests: [
      { args: [[1, 2, 3, 4, 7], 3], expected: 3 },
      { args: [[5, 4, 3, 2, 1, 1000000000], 2], expected: 999999999 },
    ],
  }),
  code({
    id: "allocate-pages",
    topicId: "search-answers",
    title: "Allocate minimum number of pages",
    difficulty: "medium",
    sheetOrder: 7,
    links: links("Allocate minimum number of pages"),
    blurb: "Split a row of books so the busiest student reads as little as possible.",
    prompt:
      "pages[i] is the number of pages in book i. Books are in a row and must be given to students as contiguous sections. Every student gets at least one section when there are enough books. Return the minimum possible maximum pages assigned to any student.\n\nIf there are more students than books, return -1.",
    examples: [
      { input: "solve([12, 34, 67, 90], 2)", output: "113", note: "12+34+67 and 90. The busier student has 113." },
      { input: "solve([15, 10], 3)", output: "-1" },
    ],
    constraints: ["1 ≤ pages.length ≤ 500.", "students ≥ 1."],
    hints: ["The answer lies between the thickest book and the sum of all books.", "A capacity works when a greedy left-to-right split uses at most students sections."],
    approach: "Binary search the maximum pages one student is allowed. Count how many students that limit needs. Keep the smallest limit that stays within the student count.",
    starter: "function solve(pages, students) {\n  \n}\n",
    solution:
      "function solve(pages, students) {\n  if (students > pages.length) return -1;\n  const can = (cap) => {\n    let used = 1;\n    let load = 0;\n    for (const p of pages) {\n      if (load + p > cap) {\n        used += 1;\n        load = 0;\n      }\n      load += p;\n    }\n    return used <= students;\n  };\n  let lo = Math.max(...pages);\n  let hi = pages.reduce((sum, p) => sum + p, 0);\n  while (lo < hi) {\n    const mid = Math.floor((lo + hi) / 2);\n    if (can(mid)) hi = mid;\n    else lo = mid + 1;\n  }\n  return lo;\n}\n",
    tests: [
      { args: [[12, 34, 67, 90], 2], expected: 113 },
      { args: [[15, 10], 3], expected: -1 },
      { args: [[10, 20, 30, 40], 2], expected: 60 },
    ],
  }),
  code({
    id: "split-array",
    topicId: "search-answers",
    title: "Split array largest sum",
    difficulty: "hard",
    sheetOrder: 8,
    links: links("Split array largest sum", lc("split-array-largest-sum")),
    blurb: "Cut the array into k contiguous parts and minimize the heaviest part.",
    prompt:
      "Split nums into k non-empty contiguous parts. Return the smallest possible largest sum among those parts.\n\nThe parts stay in order. This is the page-allocation decision with k students and one section of the array per student.",
    examples: [
      { input: "solve([7, 2, 5, 10, 8], 2)", output: "18", note: "7+2+5 and 10+8." },
      { input: "solve([1, 2, 3, 4, 5], 2)", output: "9" },
    ],
    constraints: ["1 ≤ k ≤ nums.length ≤ 500.", "Values are positive."],
    hints: ["Search the allowed largest sum.", "Greedily start a new part when the next value would overflow."],
    approach: "The lower bound is the largest single value. The upper bound is the total. Binary search, and count the parts a candidate sum requires.",
    starter: "function solve(nums, k) {\n  \n}\n",
    solution:
      "function solve(nums, k) {\n  const can = (cap) => {\n    let used = 1;\n    let load = 0;\n    for (const n of nums) {\n      if (load + n > cap) {\n        used += 1;\n        load = 0;\n      }\n      load += n;\n    }\n    return used <= k;\n  };\n  let lo = Math.max(...nums);\n  let hi = nums.reduce((sum, n) => sum + n, 0);\n  while (lo < hi) {\n    const mid = Math.floor((lo + hi) / 2);\n    if (can(mid)) hi = mid;\n    else lo = mid + 1;\n  }\n  return lo;\n}\n",
    tests: [
      { args: [[7, 2, 5, 10, 8], 2], expected: 18 },
      { args: [[1, 2, 3, 4, 5], 2], expected: 9 },
    ],
  }),
  code({
    id: "search-matrix",
    topicId: "matrix-search",
    title: "Search a 2D matrix",
    difficulty: "medium",
    sheetOrder: 1,
    links: links("Search a 2D matrix", lc("search-a-2d-matrix")),
    blurb: "Each row is sorted, and each row starts after the previous row ends.",
    prompt:
      "matrix is sorted left to right, and the first value of each row is greater than the last value of the row above. Return true when target appears, otherwise false.\n\nThe grid is one long sorted list written in rows. An index from 0 to rows * cols - 1 names a cell.",
    examples: [
      { input: "solve([[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], 3)", output: "true" },
      { input: "solve([[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], 13)", output: "false" },
    ],
    constraints: ["1 ≤ rows, columns ≤ 50."],
    hints: ["Convert a flat index into row = floor(index / cols) and col = index % cols.", "Binary search the flat indexes."],
    approach: "Binary search the range of flat indexes. The middle index maps back to a cell. Compare that cell with the target and discard half.",
    starter: "function solve(matrix, target) {\n  \n}\n",
    solution:
      "function solve(matrix, target) {\n  const rows = matrix.length;\n  const cols = matrix[0].length;\n  let lo = 0;\n  let hi = rows * cols - 1;\n  while (lo <= hi) {\n    const mid = Math.floor((lo + hi) / 2);\n    const value = matrix[Math.floor(mid / cols)][mid % cols];\n    if (value === target) return true;\n    if (value < target) lo = mid + 1;\n    else hi = mid - 1;\n  }\n  return false;\n}\n",
    tests: [
      { args: [[[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], 3], expected: true },
      { args: [[[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], 13], expected: false },
    ],
  }),
  code({
    id: "search-matrix-ii",
    topicId: "matrix-search",
    title: "Search a 2D matrix II",
    difficulty: "medium",
    sheetOrder: 2,
    links: links("Search a 2D matrix II", lc("search-a-2d-matrix-ii")),
    blurb: "Rows and columns are sorted, but the next row does not continue the last.",
    prompt:
      "Every row is sorted left to right, and every column is sorted top to bottom. Return true when target appears.\n\nYou cannot treat the grid as one sorted list. A corner still lets you throw away a whole row or a whole column.",
    examples: [
      {
        input: "solve([[1, 4, 7, 11], [2, 5, 8, 12], [3, 6, 9, 16]], 5)",
        output: "true",
      },
      {
        input: "solve([[1, 4, 7, 11], [2, 5, 8, 12], [3, 6, 9, 16]], 13)",
        output: "false",
      },
    ],
    constraints: ["1 ≤ rows, columns ≤ 50."],
    hints: ["Start at the top-right.", "A cell larger than the target eliminates its column. A smaller cell eliminates its row."],
    approach: "From the top-right, move left when the cell is too big and down when it is too small. Each step discards a line, so the walk is linear in the sides.",
    starter: "function solve(matrix, target) {\n  \n}\n",
    solution:
      "function solve(matrix, target) {\n  let row = 0;\n  let col = matrix[0].length - 1;\n  while (row < matrix.length && col >= 0) {\n    if (matrix[row][col] === target) return true;\n    if (matrix[row][col] > target) col -= 1;\n    else row += 1;\n  }\n  return false;\n}\n",
    tests: [
      { args: [[[1, 4, 7, 11], [2, 5, 8, 12], [3, 6, 9, 16]], 5], expected: true },
      { args: [[[1, 4, 7, 11], [2, 5, 8, 12], [3, 6, 9, 16]], 13], expected: false },
    ],
  }),
  code({
    id: "kth-matrix",
    topicId: "matrix-search",
    title: "Kth smallest element in a sorted matrix",
    difficulty: "medium",
    sheetOrder: 3,
    links: links("Kth smallest element in a sorted matrix", lc("kth-smallest-element-in-a-sorted-matrix")),
    blurb: "The kth smallest value in a grid sorted by rows and columns.",
    prompt:
      "matrix is an n by n grid. Each row is sorted, and each column is sorted. Return the kth smallest value, counting from 1. Duplicates are separate occurrences: two 13s both count.\n\nk is between 1 and n * n.",
    examples: [
      { input: "solve([[1, 5, 9], [10, 11, 13], [12, 13, 15]], 8)", output: "13" },
      { input: "solve([[-5]], 1)", output: "-5" },
    ],
    constraints: ["1 ≤ n ≤ 20.", "1 ≤ k ≤ n * n."],
    hints: ["Search the value, not the cell.", "Count how many entries are less than or equal to the middle value."],
    approach: "The smallest value with at least k entries at or below it is the answer. Count from the right of each row, walking the column pointer only left.",
    starter: "function solve(matrix, k) {\n  \n}\n",
    solution:
      "function solve(matrix, k) {\n  const n = matrix.length;\n  let lo = matrix[0][0];\n  let hi = matrix[n - 1][n - 1];\n  const count = (mid) => {\n    let total = 0;\n    let col = n - 1;\n    for (let row = 0; row < n; row++) {\n      while (col >= 0 && matrix[row][col] > mid) col -= 1;\n      total += col + 1;\n    }\n    return total;\n  };\n  while (lo < hi) {\n    const mid = Math.floor((lo + hi) / 2);\n    if (count(mid) < k) lo = mid + 1;\n    else hi = mid;\n  }\n  return lo;\n}\n",
    tests: [
      { args: [[[1, 5, 9], [10, 11, 13], [12, 13, 15]], 8], expected: 13 },
      { args: [[[-5]], 1], expected: -5 },
    ],
  }),
  code({
    id: "matrix-median",
    topicId: "matrix-search",
    title: "Median of a row-wise sorted matrix",
    difficulty: "hard",
    sheetOrder: 4,
    links: links("Median in a row-wise sorted matrix"),
    blurb: "The middle value when every row is sorted and the grid has an odd count.",
    prompt:
      "Each row of matrix is sorted left to right. The number of cells is odd. Return the median: if every cell were written in sorted order, the middle one.\n\nYou do not need to flatten the grid. Count how many cells are less than or equal to a candidate.",
    examples: [
      { input: "solve([[1, 3, 5], [2, 6, 9], [3, 6, 9]])", output: "5" },
      { input: "solve([[1], [2], [3]])", output: "2" },
    ],
    constraints: ["The row count and column count are odd and at most 21."],
    hints: ["The median is the smallest value with at least (cells + 1) / 2 entries at or below it.", "Binary search between the smallest first-column value and the largest last-column value."],
    approach: "Search the value range. For each row, binary search how many entries are ≤ the candidate. Keep the smallest candidate whose count reaches the middle rank.",
    starter: "function solve(matrix) {\n  \n}\n",
    solution:
      "function solve(matrix) {\n  const rows = matrix.length;\n  const cols = matrix[0].length;\n  let lo = Infinity;\n  let hi = -Infinity;\n  for (const row of matrix) {\n    lo = Math.min(lo, row[0]);\n    hi = Math.max(hi, row[cols - 1]);\n  }\n  const need = Math.floor((rows * cols) / 2) + 1;\n  const count = (mid) => {\n    let total = 0;\n    for (const row of matrix) {\n      let a = 0;\n      let b = cols;\n      while (a < b) {\n        const m = Math.floor((a + b) / 2);\n        if (row[m] <= mid) a = m + 1;\n        else b = m;\n      }\n      total += a;\n    }\n    return total;\n  };\n  while (lo < hi) {\n    const mid = Math.floor((lo + hi) / 2);\n    if (count(mid) < need) lo = mid + 1;\n    else hi = mid;\n  }\n  return lo;\n}\n",
    tests: [
      { args: [[[1, 3, 5], [2, 6, 9], [3, 6, 9]]], expected: 5 },
      { args: [[[1], [2], [3]]], expected: 2 },
    ],
  }),
];
