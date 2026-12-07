import { code, links } from "./sheetUtil";

export const monotonicStackTwo = [
  code({
    id: "greater-neighbor-sum",
    topicId: "monotonic-stack-ii",
    title: "Greater neighbors, added",
    difficulty: "easy",
    confidence: true,
    confidenceOrder: 1,
    links: links("Sum of nearest greater indexes"),
    blurb: "Add the nearest greater index on the left to the nearest greater index on the right.",
    prompt:
      "For each index, find two positions. x is the nearest index to the left whose value is strictly greater. y is the nearest index to the right whose value is strictly greater. Positions in the answer start at 1. When a side has no such index, that side is -1. Return x + y for every index.\n\n[5, 4, 1, 3, 2] has left indexes [-1, 1, 2, 2, 4] and right indexes [-1, -1, 4, -1, -1], so the sums are [-2, 0, 6, 1, 3].",
    examples: [
      { input: "solve([5, 4, 1, 3, 2])", output: "[-2, 0, 6, 1, 3]" },
      { input: "solve([2, 1])", output: "[-2, 0]" },
    ],
    constraints: ["1 ≤ nums.length < 1000.", "Values are integers."],
    hints: [
      "A decreasing stack of indexes finds the nearest greater neighbor on one side.",
      "Add 1 when you turn a stored index into the answer. A missing side stays -1.",
    ],
    approach: "Walk forward for the left neighbor and backward for the right neighbor. Convert each found index to a 1-based position, then add the two sides.",
    starter: "function solve(nums) {\n  \n}\n",
    solution:
      "function solve(nums) {\n  const n = nums.length;\n  const left = Array(n).fill(-1);\n  const right = Array(n).fill(-1);\n  const stack = [];\n  for (let i = 0; i < n; i++) {\n    while (stack.length && nums[stack[stack.length - 1]] <= nums[i]) stack.pop();\n    if (stack.length) left[i] = stack[stack.length - 1];\n    stack.push(i);\n  }\n  stack.length = 0;\n  for (let i = n - 1; i >= 0; i--) {\n    while (stack.length && nums[stack[stack.length - 1]] <= nums[i]) stack.pop();\n    if (stack.length) right[i] = stack[stack.length - 1];\n    stack.push(i);\n  }\n  return nums.map((_, i) => (left[i] === -1 ? -1 : left[i] + 1) + (right[i] === -1 ? -1 : right[i] + 1));\n}\n",
    tests: [
      { args: [[5, 4, 1, 3, 2]], expected: [-2, 0, 6, 1, 3] },
      { args: [[2, 1]], expected: [-2, 0] },
      { args: [[1]], expected: [-2] },
    ],
  }),
  code({
    id: "stack-palindrome",
    topicId: "monotonic-stack-ii",
    title: "Palindrome on a stack",
    difficulty: "easy",
    confidence: true,
    confidenceOrder: 2,
    links: links("Palindrome using a stack"),
    blurb: "Push the first half, then pop it against the second half.",
    prompt:
      "Return \"YES\" when s reads the same forwards and backwards, and \"NO\" otherwise. Use a stack: push the first half, skip the middle character when the length is odd, and pop the stack against the second half.\n\n\"vtrmtmv\" is \"NO\". \"abccba\" is \"YES\".",
    examples: [
      { input: "solve(\"vtrmtmv\")", output: "\"NO\"" },
      { input: "solve(\"abccba\")", output: "\"YES\"" },
    ],
    constraints: ["1 ≤ s.length ≤ 100.", "s is made of lowercase letters."],
    hints: ["The end of the list is the top.", "An odd length leaves the middle character off the stack."],
    approach: "Push indexes 0 through the middle. Then walk from the middle toward the end and reject the string when a character does not match the pop.",
    starter: "function solve(s) {\n  \n}\n",
    solution:
      "function solve(s) {\n  const stack = [];\n  const mid = Math.floor(s.length / 2);\n  for (let i = 0; i < mid; i++) stack.push(s[i]);\n  for (let i = s.length % 2 === 0 ? mid : mid + 1; i < s.length; i++) {\n    if (stack.pop() !== s[i]) return \"NO\";\n  }\n  return \"YES\";\n}\n",
    tests: [
      { args: ["vtrmtmv"], expected: "NO" },
      { args: ["abccba"], expected: "YES" },
      { args: ["a"], expected: "YES" },
      { args: ["ab"], expected: "NO" },
    ],
  }),
  code({
    id: "smaller-after-greater",
    topicId: "monotonic-stack-ii",
    title: "Smaller after the next greater",
    difficulty: "easy",
    confidence: true,
    confidenceOrder: 3,
    links: links("Next smaller of next greater"),
    blurb: "Find the next greater value, then the next smaller value after that one.",
    prompt:
      "For each value, look to its right for the next strictly greater value. From that greater value, look further right for the next strictly smaller value, and record that smaller value. If either value is missing, record -1.\n\n[5, 1, 6, 2, 5, 1] becomes [2, 2, -1, 1, -1, -1]. The first 5 and the 1 both see 6 next, and the next smaller value after 6 is 2. 2 sees 5 next, and the next smaller value after that 5 is 1.",
    examples: [
      { input: "solve([5, 1, 6, 2, 5, 1])", output: "[2, 2, -1, 1, -1, -1]" },
      { input: "solve([4, 8, 5, 2, 25])", output: "[5, -1, -1, -1, -1]" },
    ],
    constraints: ["1 ≤ nums.length < 1000.", "0 ≤ nums[i] ≤ 1000."],
    hints: ["Two right-to-left walks are enough: one for the next greater index, one for the next smaller index.", "The second lookup starts at the greater index, not at the original index."],
    approach: "Store the next greater index and the next smaller index for every position. The answer at i is the value at the next-smaller index of the next-greater index.",
    starter: "function solve(nums) {\n  \n}\n",
    solution:
      "function solve(nums) {\n  const n = nums.length;\n  const greater = Array(n).fill(-1);\n  const smaller = Array(n).fill(-1);\n  const stack = [];\n  for (let i = n - 1; i >= 0; i--) {\n    while (stack.length && nums[stack[stack.length - 1]] <= nums[i]) stack.pop();\n    if (stack.length) greater[i] = stack[stack.length - 1];\n    stack.push(i);\n  }\n  stack.length = 0;\n  for (let i = n - 1; i >= 0; i--) {\n    while (stack.length && nums[stack[stack.length - 1]] >= nums[i]) stack.pop();\n    if (stack.length) smaller[i] = stack[stack.length - 1];\n    stack.push(i);\n  }\n  return nums.map((_, i) => {\n    if (greater[i] === -1) return -1;\n    const at = smaller[greater[i]];\n    return at === -1 ? -1 : nums[at];\n  });\n}\n",
    tests: [
      { args: [[5, 1, 6, 2, 5, 1]], expected: [2, 2, -1, 1, -1, -1] },
      { args: [[4, 8, 5, 2, 25]], expected: [5, -1, -1, -1, -1] },
      { args: [[1, 2, 3]], expected: [-1, -1, -1] },
    ],
  }),
  code({
    id: "closest-greater",
    topicId: "monotonic-stack-ii",
    title: "Closest greater value",
    difficulty: "easy",
    confidence: true,
    confidenceOrder: 4,
    links: links("Nearest greater element either side"),
    blurb: "The greater value with the smaller distance. A tie keeps the one on the left.",
    prompt:
      "For each value, find the strictly greater value whose index is closest. Look on both sides. When two greater values are the same distance away, keep the one on the left. When none exists, record -1.\n\n[5, 4, 1, 3, 2] becomes [-1, 5, 4, 4, 3]. 1 has 4 one step left and 3 one step right, so the tie keeps 4.",
    examples: [
      { input: "solve([5, 4, 1, 3, 2])", output: "[-1, 5, 4, 4, 3]" },
      { input: "solve([2, 1, 2])", output: "[-1, 2, -1]" },
    ],
    constraints: ["1 ≤ nums.length < 1000.", "Values are positive integers."],
    hints: ["Find the nearest greater index on the left and on the right, then compare the distances.", "Equal values are not greater."],
    approach: "A decreasing stack in each direction gives the nearest greater index. Choose the closer index, and the left index when the distances are equal.",
    starter: "function solve(nums) {\n  \n}\n",
    solution:
      "function solve(nums) {\n  const n = nums.length;\n  const left = Array(n).fill(-1);\n  const right = Array(n).fill(-1);\n  const stack = [];\n  for (let i = 0; i < n; i++) {\n    while (stack.length && nums[stack[stack.length - 1]] <= nums[i]) stack.pop();\n    if (stack.length) left[i] = stack[stack.length - 1];\n    stack.push(i);\n  }\n  stack.length = 0;\n  for (let i = n - 1; i >= 0; i--) {\n    while (stack.length && nums[stack[stack.length - 1]] <= nums[i]) stack.pop();\n    if (stack.length) right[i] = stack[stack.length - 1];\n    stack.push(i);\n  }\n  return nums.map((_, i) => {\n    const L = left[i];\n    const R = right[i];\n    if (L === -1 && R === -1) return -1;\n    if (L === -1) return nums[R];\n    if (R === -1) return nums[L];\n    return i - L <= R - i ? nums[L] : nums[R];\n  });\n}\n",
    tests: [
      { args: [[5, 4, 1, 3, 2]], expected: [-1, 5, 4, 4, 3] },
      { args: [[2, 1, 2]], expected: [-1, 2, -1] },
      { args: [[1]], expected: [-1] },
    ],
  }),
  code({
    id: "price-span",
    topicId: "monotonic-stack-ii",
    title: "Price span",
    difficulty: "easy",
    confidence: true,
    confidenceOrder: 5,
    links: links("Stock span"),
    blurb: "How many days, ending today, stayed at or below today's price.",
    prompt:
      "prices[i] is the price on day i. The span of that day is the number of consecutive days ending at i whose price is less than or equal to prices[i]. Return the span of every day.\n\n[100, 60, 70, 65, 80, 85] becomes [1, 1, 2, 1, 4, 5]. 80 is above 65, 70, and 60, and it stops at 100, so its span is 4. 85 then covers 80 as well, so its span is 5.",
    examples: [
      { input: "solve([100, 60, 70, 65, 80, 85])", output: "[1, 1, 2, 1, 4, 5]" },
      { input: "solve([10, 20, 30])", output: "[1, 2, 3]" },
    ],
    constraints: ["1 ≤ prices.length < 1000.", "Prices are positive integers."],
    hints: ["Keep day indexes whose prices are still above the days that came after them.", "When today is greater than or equal to the top price, that older day is inside today's span."],
    approach: "Walk left to right with a decreasing stack of indexes. The span is the distance back to the first price that is still strictly above today, or back to the start of the row.",
    starter: "function solve(prices) {\n  \n}\n",
    solution:
      "function solve(prices) {\n  const span = [];\n  const stack = [];\n  for (let i = 0; i < prices.length; i++) {\n    while (stack.length && prices[stack[stack.length - 1]] <= prices[i]) stack.pop();\n    span.push(stack.length ? i - stack[stack.length - 1] : i + 1);\n    stack.push(i);\n  }\n  return span;\n}\n",
    tests: [
      { args: [[100, 60, 70, 65, 80, 85]], expected: [1, 1, 2, 1, 4, 5] },
      { args: [[10, 20, 30]], expected: [1, 2, 3] },
      { args: [[30, 20, 10]], expected: [1, 1, 1] },
      { args: [[5, 5, 5]], expected: [1, 2, 3] },
    ],
  }),
  code({
    id: "stack-order",
    topicId: "monotonic-stack-ii",
    title: "Push and pop agree",
    difficulty: "easy",
    confidence: true,
    confidenceOrder: 6,
    links: links("Validate stack sequences"),
    blurb: "Decide whether one row can be the pops of the other row.",
    prompt:
      "pushed and popped list the same distinct integers. Return \"YES\" when popped can be produced by pushing from pushed, in that order, onto an empty stack and popping at the right moments. Return \"NO\" otherwise.\n\nPushes [1, 2, 3, 4, 5] can produce pops [4, 5, 3, 2, 1]: push four values, pop 4, push 5, then pop the rest. The same pushes cannot produce [4, 5, 3, 1, 2], because 2 is still on top of 1 when 1 is requested.",
    examples: [
      { input: "solve([1, 2, 3, 4, 5], [4, 5, 3, 2, 1])", output: "\"YES\"" },
      { input: "solve([1, 2, 3, 4, 5], [4, 5, 3, 1, 2])", output: "\"NO\"" },
    ],
    constraints: ["1 ≤ pushed.length < 1000.", "pushed and popped hold the same distinct integers."],
    hints: ["Push the next value, then pop while the top is the next wanted pop.", "If a wanted pop is buried under a later push, the answer is \"NO\"."],
    approach: "Simulate the stack. After every push, pop while the top matches the next value in popped. The sequence works only when every popped value is taken.",
    starter: "function solve(pushed, popped) {\n  \n}\n",
    solution:
      "function solve(pushed, popped) {\n  const stack = [];\n  let j = 0;\n  for (const value of pushed) {\n    stack.push(value);\n    while (stack.length && j < popped.length && stack[stack.length - 1] === popped[j]) {\n      stack.pop();\n      j += 1;\n    }\n  }\n  return j === popped.length ? \"YES\" : \"NO\";\n}\n",
    tests: [
      { args: [[1, 2, 3, 4, 5], [4, 5, 3, 2, 1]], expected: "YES" },
      { args: [[1, 2, 3, 4, 5], [4, 5, 3, 1, 2]], expected: "NO" },
      { args: [[1, 2, 3], [1, 2, 3]], expected: "YES" },
    ],
  }),
];
