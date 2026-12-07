import { code, links } from "./sheetUtil";

const lc = (slug: string) => `https://leetcode.com/problems/${slug}/`;

export const patternStack = [
  code({
    id: "next-greater-i",
    topicId: "monotonic-stack",
    title: "Next greater element I",
    difficulty: "easy",
    sheetOrder: 1,
    links: links("Next greater element I", lc("next-greater-element-i")),
    blurb: "The next greater value of each nums1 item inside nums2.",
    prompt:
      "nums1 is a subset of nums2, and both hold distinct values. For each value in nums1, find the first value to its right in nums2 that is strictly greater. Return those answers in the same order as nums1. Use -1 when nums2 has no greater value to the right.\n\nYou are looking up positions in nums2, not in nums1.",
    examples: [
      { input: "solve([4, 1, 2], [1, 3, 4, 2])", output: "[-1, 3, -1]" },
      { input: "solve([2, 4], [1, 2, 3, 4])", output: "[3, -1]" },
    ],
    constraints: ["1 ≤ nums1.length ≤ nums2.length ≤ 1000.", "Values are distinct."],
    hints: ["Compute the next greater value for every index of nums2 first.", "A map from value to that answer then serves nums1."],
    approach: "A decreasing stack of indexes resolves next-greater pairs in nums2. Store value to answer, then read it for each item of nums1.",
    starter: "function solve(nums1, nums2) {\n  \n}\n",
    solution:
      "function solve(nums1, nums2) {\n  const next = new Map();\n  const stack = [];\n  for (let i = 0; i < nums2.length; i++) {\n    while (stack.length && nums2[i] > nums2[stack[stack.length - 1]]) next.set(nums2[stack.pop()], nums2[i]);\n    stack.push(i);\n  }\n  return nums1.map((n) => next.get(n) ?? -1);\n}\n",
    tests: [
      { args: [[4, 1, 2], [1, 3, 4, 2]], expected: [-1, 3, -1] },
      { args: [[2, 4], [1, 2, 3, 4]], expected: [3, -1] },
    ],
  }),
  code({
    id: "next-greater-ii",
    topicId: "monotonic-stack",
    title: "Next greater element II",
    difficulty: "medium",
    sheetOrder: 2,
    links: links("Next greater element II", lc("next-greater-element-ii")),
    blurb: "The next greater value, and the array wraps once.",
    prompt:
      "nums is circular: after the last index, the search may continue from the start, but it may not lap the same index twice. For each index return the next strictly greater value, or -1 if the whole circle has none.\n\nThe answer array has the same length as nums.",
    examples: [
      { input: "solve([1, 2, 1])", output: "[2, -1, 2]" },
      { input: "solve([1, 2, 3, 4, 3])", output: "[2, 3, 4, -1, 4]" },
    ],
    constraints: ["1 ≤ nums.length ≤ 1000."],
    hints: ["Walk the array twice, using i % n as the real index.", "Do not push the same index on the second lap."],
    approach: "A decreasing stack still works. The second pass lets later indexes see values from the front. Indexes are pushed only on the first pass.",
    starter: "function solve(nums) {\n  \n}\n",
    solution:
      "function solve(nums) {\n  const n = nums.length;\n  const answer = Array(n).fill(-1);\n  const stack = [];\n  for (let i = 0; i < 2 * n; i++) {\n    const idx = i % n;\n    while (stack.length && nums[idx] > nums[stack[stack.length - 1]]) answer[stack.pop()] = nums[idx];\n    if (i < n) stack.push(idx);\n  }\n  return answer;\n}\n",
    tests: [
      { args: [[1, 2, 1]], expected: [2, -1, 2] },
      { args: [[1, 2, 3, 4, 3]], expected: [2, 3, 4, -1, 4] },
    ],
  }),
  code({
    id: "stock-span",
    topicId: "monotonic-stack",
    title: "Online stock span",
    difficulty: "medium",
    sheetOrder: 4,
    links: links("Online stock span", lc("online-stock-span")),
    blurb: "How many consecutive days, ending today, stay at or below today’s price.",
    prompt:
      "prices arrives one day at a time, from oldest to newest. For each day, the span is the number of consecutive days ending on that day whose price is less than or equal to today’s price. Return the span of every day, in order.\n\nToday always counts, so a span is at least 1.",
    examples: [
      { input: "solve([100, 80, 60, 70, 60, 75, 85])", output: "[1, 1, 1, 2, 1, 4, 6]" },
      { input: "solve([31, 41])", output: "[1, 2]" },
    ],
    constraints: ["1 ≤ prices.length ≤ 1000."],
    hints: ["Store days that are still strictly greater than everything after them.", "When today is higher, those shorter days collapse into today’s span."],
    approach: "Keep a decreasing stack of [price, span]. Pop prices that are less than or equal to today and add their spans. Today’s span is 1 plus everything you popped.",
    starter: "function solve(prices) {\n  \n}\n",
    solution:
      "function solve(prices) {\n  const out = [];\n  const stack = [];\n  for (const price of prices) {\n    let span = 1;\n    while (stack.length && stack[stack.length - 1][0] <= price) span += stack.pop()[1];\n    stack.push([price, span]);\n    out.push(span);\n  }\n  return out;\n}\n",
    tests: [
      { args: [[100, 80, 60, 70, 60, 75, 85]], expected: [1, 1, 1, 2, 1, 4, 6] },
      { args: [[31, 41]], expected: [1, 2] },
    ],
  }),
  code({
    id: "largest-histogram",
    topicId: "monotonic-stack",
    title: "Largest rectangle in a histogram",
    difficulty: "hard",
    sheetOrder: 5,
    links: links("Largest rectangle in histogram", lc("largest-rectangle-in-histogram")),
    blurb: "The largest rectangle that fits under the bars.",
    prompt:
      "heights[i] is the height of a bar of width 1. Return the area of the largest rectangle that fits inside the histogram. The rectangle’s height is limited by the shortest bar it covers, and it must cover whole bars.\n\nA single bar is a rectangle of area heights[i].",
    examples: [
      { input: "solve([2, 1, 5, 6, 2, 3])", output: "10" },
      { input: "solve([2, 4])", output: "4" },
    ],
    constraints: ["1 ≤ heights.length ≤ 1000.", "Heights are non-negative."],
    hints: ["For each bar, find the nearest shorter bar on both sides.", "Sentinel zeroes at both ends make the stack flush."],
    approach: "Keep indexes of increasing heights. When a bar is shorter, it closes the rectangle of the bar on top. The width runs from the new stack top to the current index.",
    starter: "function solve(heights) {\n  \n}\n",
    solution:
      "function solve(heights) {\n  const h = [0, ...heights, 0];\n  const stack = [0];\n  let best = 0;\n  for (let i = 1; i < h.length; i++) {\n    while (h[i] < h[stack[stack.length - 1]]) {\n      const height = h[stack.pop()];\n      const width = i - stack[stack.length - 1] - 1;\n      best = Math.max(best, height * width);\n    }\n    stack.push(i);\n  }\n  return best;\n}\n",
    tests: [
      { args: [[2, 1, 5, 6, 2, 3]], expected: 10 },
      { args: [[2, 4]], expected: 4 },
    ],
  }),
  code({
    id: "maximal-rectangle",
    topicId: "monotonic-stack",
    title: "Maximal rectangle",
    difficulty: "hard",
    sheetOrder: 6,
    links: links("Maximal rectangle", lc("maximal-rectangle")),
    blurb: "The largest rectangle of ones in a binary grid.",
    prompt:
      "matrix holds 0 and 1. Return the area of the largest rectangle made only of ones. The rectangle must be contiguous.\n\nTreat each row as the base of a histogram: a cell’s height is how many ones sit above it, including itself, until a zero breaks the column.",
    examples: [
      {
        input: "solve([[1, 0, 1, 0, 0], [1, 0, 1, 1, 1], [1, 1, 1, 1, 1], [1, 0, 0, 1, 0]])",
        output: "6",
      },
      { input: "solve([[0]])", output: "0" },
      { input: "solve([[1]])", output: "1" },
    ],
    constraints: ["1 ≤ rows, columns ≤ 30."],
    hints: ["Build a height array row by row.", "Run the histogram rectangle on each row and keep the best area."],
    approach: "A zero resets that column’s height. A one adds one to the height from the previous row. The largest histogram under those heights is the answer for that base.",
    starter: "function solve(matrix) {\n  \n}\n",
    solution:
      "function solve(matrix) {\n  const cols = matrix[0].length;\n  const heights = Array(cols).fill(0);\n  let best = 0;\n  const area = (h) => {\n    const bars = [0, ...h, 0];\n    const stack = [0];\n    let local = 0;\n    for (let i = 1; i < bars.length; i++) {\n      while (bars[i] < bars[stack[stack.length - 1]]) {\n        const height = bars[stack.pop()];\n        local = Math.max(local, height * (i - stack[stack.length - 1] - 1));\n      }\n      stack.push(i);\n    }\n    return local;\n  };\n  for (const row of matrix) {\n    for (let c = 0; c < cols; c++) heights[c] = row[c] === 1 ? heights[c] + 1 : 0;\n    best = Math.max(best, area(heights));\n  }\n  return best;\n}\n",
    tests: [
      { args: [[[1, 0, 1, 0, 0], [1, 0, 1, 1, 1], [1, 1, 1, 1, 1], [1, 0, 0, 1, 0]]], expected: 6 },
      { args: [[[0]]], expected: 0 },
      { args: [[[1]]], expected: 1 },
    ],
  }),
  code({
    id: "asteroid-collision",
    topicId: "monotonic-stack",
    title: "Asteroid collision",
    difficulty: "medium",
    sheetOrder: 7,
    links: links("Asteroid collision", lc("asteroid-collision")),
    blurb: "Right-moving and left-moving rocks destroy the smaller one.",
    prompt:
      "asteroids[i] is a rock. A positive value moves right, a negative value moves left, and the absolute value is the size. They start in a row. A right-mover and a later left-mover collide. The smaller one explodes. Equal sizes both explode. Two rocks moving the same way never meet.\n\nReturn the rocks that remain, in their original order, with their signs.",
    examples: [
      { input: "solve([5, 10, -5])", output: "[5, 10]" },
      { input: "solve([8, -8])", output: "[]" },
      { input: "solve([10, 2, -5])", output: "[10]" },
    ],
    constraints: ["2 ≤ asteroids.length ≤ 1000.", "Values are non-zero."],
    hints: ["A stack holds rocks that are still moving.", "A new left-mover fights only while the top is a right-mover."],
    approach: "Push a rock when it does not collide. While the top moves right and the new rock moves left, pop the smaller one. If they are equal, pop and discard the new one too.",
    starter: "function solve(asteroids) {\n  \n}\n",
    solution:
      "function solve(asteroids) {\n  const stack = [];\n  for (const a of asteroids) {\n    let alive = true;\n    while (alive && a < 0 && stack.length && stack[stack.length - 1] > 0) {\n      const top = stack[stack.length - 1];\n      if (top < -a) stack.pop();\n      else if (top === -a) {\n        stack.pop();\n        alive = false;\n      } else alive = false;\n    }\n    if (alive) stack.push(a);\n  }\n  return stack;\n}\n",
    tests: [
      { args: [[5, 10, -5]], expected: [5, 10] },
      { args: [[8, -8]], expected: [] },
      { args: [[10, 2, -5]], expected: [10] },
    ],
  }),
  code({
    id: "basic-calculator",
    topicId: "expression-eval",
    title: "Basic calculator",
    difficulty: "hard",
    sheetOrder: 1,
    links: links("Basic calculator", lc("basic-calculator")),
    blurb: "Add and subtract, with parentheses.",
    prompt:
      "s is an expression of non-negative integers, plus, minus, parentheses, and spaces. Return its value. There is no multiplication. Parentheses change what the current sign applies to.\n\nThe expression is valid. Leading zeroes do not appear except for the number 0.",
    examples: [
      { input: "solve(\"1 + 1\")", output: "2" },
      { input: "solve(\" 2-1 + 2 \")", output: "3" },
      { input: "solve(\"(1+(4+5+2)-3)+(6+8)\")", output: "23" },
    ],
    constraints: ["1 ≤ s.length ≤ 1000."],
    hints: ["Keep a running sign.", "On an opening parenthesis, save the result so far and the sign, then start a fresh result."],
    approach: "Read a number digit by digit. Plus and minus flush that number with the current sign. An opening parenthesis pushes the outside result and sign. A closing parenthesis finishes the inside and combines it with what was pushed.",
    starter: "function solve(s) {\n  \n}\n",
    solution:
      "function solve(s) {\n  let sign = 1;\n  let num = 0;\n  let result = 0;\n  const stack = [];\n  for (const ch of s) {\n    if (ch >= \"0\" && ch <= \"9\") num = num * 10 + (ch.charCodeAt(0) - 48);\n    else if (ch === \"+\") {\n      result += sign * num;\n      num = 0;\n      sign = 1;\n    } else if (ch === \"-\") {\n      result += sign * num;\n      num = 0;\n      sign = -1;\n    } else if (ch === \"(\") {\n      stack.push(result, sign);\n      result = 0;\n      sign = 1;\n    } else if (ch === \")\") {\n      result += sign * num;\n      num = 0;\n      result *= stack.pop();\n      result += stack.pop();\n    }\n  }\n  return result + sign * num;\n}\n",
    tests: [
      { args: ["1 + 1"], expected: 2 },
      { args: [" 2-1 + 2 "], expected: 3 },
      { args: ["(1+(4+5+2)-3)+(6+8)"], expected: 23 },
    ],
  }),
  code({
    id: "basic-calculator-ii",
    topicId: "expression-eval",
    title: "Basic calculator II",
    difficulty: "medium",
    sheetOrder: 2,
    links: links("Basic calculator II", lc("basic-calculator-ii")),
    blurb: "Add, subtract, multiply, and divide, with no parentheses.",
    prompt:
      "s contains non-negative integers, the operators + - * /, and spaces. Return the value. Multiplication and division happen before addition and subtraction, and they associate left to right. Division truncates toward zero.\n\nThere are no parentheses and the expression is valid.",
    examples: [
      { input: "solve(\"3+2*2\")", output: "7" },
      { input: "solve(\" 3/2 \")", output: "1" },
      { input: "solve(\" 3+5 / 2 \")", output: "5" },
    ],
    constraints: ["1 ≤ s.length ≤ 1000."],
    hints: ["Remember the previous operator, not just the previous number.", "Apply * and / as soon as the next number is complete."],
    approach: "A stack collects terms that still need to be added. Plus pushes the number, minus pushes its negative, and times or divide replaces the top with the combined value. The answer is the sum of the stack.",
    starter: "function solve(s) {\n  \n}\n",
    solution:
      "function solve(s) {\n  const stack = [];\n  let num = 0;\n  let op = \"+\";\n  for (let i = 0; i < s.length; i++) {\n    const ch = s[i];\n    if (ch >= \"0\" && ch <= \"9\") num = num * 10 + (ch.charCodeAt(0) - 48);\n    if ((ch !== \" \" && (ch < \"0\" || ch > \"9\")) || i === s.length - 1) {\n      if (op === \"+\") stack.push(num);\n      else if (op === \"-\") stack.push(-num);\n      else if (op === \"*\") stack.push(stack.pop() * num);\n      else stack.push(Math.trunc(stack.pop() / num));\n      op = ch;\n      num = 0;\n    }\n  }\n  return stack.reduce((sum, n) => sum + n, 0);\n}\n",
    tests: [
      { args: ["3+2*2"], expected: 7 },
      { args: [" 3/2 "], expected: 1 },
      { args: [" 3+5 / 2 "], expected: 5 },
    ],
  }),
  code({
    id: "reverse-polish",
    topicId: "expression-eval",
    title: "Evaluate reverse Polish notation",
    difficulty: "medium",
    sheetOrder: 3,
    links: links("Evaluate reverse Polish notation", lc("evaluate-reverse-polish-notation")),
    blurb: "Operators come after the two numbers they use.",
    prompt:
      "tokens is an arithmetic expression in reverse Polish notation. Numbers are written as strings. The operators are +, -, *, and /. An operator uses the two numbers most recently produced. Division truncates toward zero.\n\nReturn the value of the expression. The input is always valid.",
    examples: [
      { input: "solve([\"2\", \"1\", \"+\", \"3\", \"*\"])", output: "9", note: "(2 + 1) * 3." },
      { input: "solve([\"4\", \"13\", \"5\", \"/\", \"+\"])", output: "6" },
      { input: "solve([\"10\", \"6\", \"9\", \"3\", \"+\", \"-11\", \"*\", \"/\", \"*\", \"17\", \"+\", \"5\", \"+\"])", output: "22" },
    ],
    constraints: ["1 ≤ tokens.length ≤ 1000."],
    hints: ["Push numbers.", "An operator pops the right operand first, then the left."],
    approach: "A stack is exactly the list of values still waiting. Truncate division with Math.trunc so negative results move toward zero.",
    starter: "function solve(tokens) {\n  \n}\n",
    solution:
      "function solve(tokens) {\n  const stack = [];\n  for (const token of tokens) {\n    if (token === \"+\" || token === \"-\" || token === \"*\" || token === \"/\") {\n      const b = stack.pop();\n      const a = stack.pop();\n      if (token === \"+\") stack.push(a + b);\n      else if (token === \"-\") stack.push(a - b);\n      else if (token === \"*\") stack.push(a * b);\n      else stack.push(Math.trunc(a / b));\n    } else stack.push(Number(token));\n  }\n  return stack[0];\n}\n",
    tests: [
      { args: [["2", "1", "+", "3", "*"]], expected: 9 },
      { args: [["4", "13", "5", "/", "+"]], expected: 6 },
      { args: [["10", "6", "9", "3", "+", "-11", "*", "/", "*", "17", "+", "5", "+"]], expected: 22 },
    ],
  }),
  code({
    id: "decode-string",
    topicId: "expression-eval",
    title: "Decode string",
    difficulty: "medium",
    sheetOrder: 4,
    links: links("Decode string", lc("decode-string")),
    blurb: "k[text] means text repeated k times, and the pattern nests.",
    prompt:
      "s is an encoded string. k[text] means text is repeated k times. k is a positive integer and can have more than one digit. Brackets nest, so 3[a2[c]] is acc repeated three times.\n\nReturn the decoded string. The input is always valid.",
    examples: [
      { input: "solve(\"3[a]2[bc]\")", output: "\"aaabcbc\"" },
      { input: "solve(\"3[a2[c]]\")", output: "\"accaccacc\"" },
      { input: "solve(\"2[abc]3[cd]ef\")", output: "\"abcabccdcdcdef\"" },
    ],
    constraints: ["1 ≤ s.length ≤ 300."],
    hints: ["On [, save the count and the text built so far.", "On ], repeat the current text and glue it onto the saved text."],
    approach: "Two stacks, or one stack of pairs: the repeat count and the string outside the bracket. Digits build the count. Other characters build the current piece.",
    starter: "function solve(s) {\n  \n}\n",
    solution:
      "function solve(s) {\n  const counts = [];\n  const parts = [];\n  let cur = \"\";\n  let num = 0;\n  for (const ch of s) {\n    if (ch >= \"0\" && ch <= \"9\") num = num * 10 + Number(ch);\n    else if (ch === \"[\") {\n      counts.push(num);\n      parts.push(cur);\n      num = 0;\n      cur = \"\";\n    } else if (ch === \"]\") cur = parts.pop() + cur.repeat(counts.pop());\n    else cur += ch;\n  }\n  return cur;\n}\n",
    tests: [
      { args: ["3[a]2[bc]"], expected: "aaabcbc" },
      { args: ["3[a2[c]]"], expected: "accaccacc" },
      { args: ["2[abc]3[cd]ef"], expected: "abcabccdcdcdef" },
    ],
  }),
  code({
    id: "backspace-compare",
    topicId: "stack-undo",
    title: "Backspace string compare",
    difficulty: "easy",
    sheetOrder: 1,
    links: links("Backspace string compare", lc("backspace-string-compare")),
    blurb: "A # deletes the previous character.",
    prompt:
      "s and t are typed strings. A # means backspace: it removes the last character that is still there. A backspace on an empty string does nothing. Return true when both strings become the same after every backspace is applied.",
    examples: [
      { input: "solve(\"ab#c\", \"ad#c\")", output: "true" },
      { input: "solve(\"ab##\", \"c#d#\")", output: "true" },
      { input: "solve(\"a#c\", \"b\")", output: "false" },
    ],
    constraints: ["1 ≤ s.length, t.length ≤ 200."],
    hints: ["Replay each string with a stack.", "Compare the stacks, not the raw text."],
    approach: "Push ordinary characters. Pop on #. The two final stacks are equal exactly when the typed results match.",
    starter: "function solve(s, t) {\n  \n}\n",
    solution:
      "function solve(s, t) {\n  const build = (text) => {\n    const stack = [];\n    for (const ch of text) {\n      if (ch === \"#\") stack.pop();\n      else stack.push(ch);\n    }\n    return stack.join(\"\");\n  };\n  return build(s) === build(t);\n}\n",
    tests: [
      { args: ["ab#c", "ad#c"], expected: true },
      { args: ["ab##", "c#d#"], expected: true },
      { args: ["a#c", "b"], expected: false },
    ],
  }),
  code({
    id: "remove-adjacent-duplicates",
    topicId: "stack-undo",
    title: "Remove all adjacent duplicates",
    difficulty: "easy",
    sheetOrder: 2,
    links: links("Remove all adjacent duplicates in string", lc("remove-all-adjacent-duplicates-in-string")),
    blurb: "Two equal neighbors cancel, and the cancellation can cascade.",
    prompt:
      "Return the string after repeatedly deleting every pair of adjacent equal letters. Each deletion can create a new pair. When no adjacent duplicates remain, return what is left.\n\nThe empty string is a possible answer.",
    examples: [
      { input: "solve(\"abbaca\")", output: "\"ca\"", note: "bb cancels, then aa cancels." },
      { input: "solve(\"azxxzy\")", output: "\"ay\"" },
    ],
    constraints: ["1 ≤ s.length ≤ 1000.", "s is lowercase letters."],
    hints: ["If the new letter equals the top, pop it.", "Otherwise push the new letter."],
    approach: "The stack is the text so far with every cancellation already applied. One walk is enough because a new letter only meets the latest survivor.",
    starter: "function solve(s) {\n  \n}\n",
    solution:
      "function solve(s) {\n  const stack = [];\n  for (const ch of s) {\n    if (stack.length && stack[stack.length - 1] === ch) stack.pop();\n    else stack.push(ch);\n  }\n  return stack.join(\"\");\n}\n",
    tests: [
      { args: ["abbaca"], expected: "ca" },
      { args: ["azxxzy"], expected: "ay" },
    ],
  }),
  code({
    id: "make-string-great",
    topicId: "stack-undo",
    title: "Make the string great",
    difficulty: "easy",
    sheetOrder: 3,
    links: links("Make the string great", lc("make-the-string-great")),
    blurb: "A letter and the same letter in the other case cancel.",
    prompt:
      "s is made of upper and lower case letters. Two adjacent characters cancel when they are the same letter in different cases, such as e and E. They do not cancel when the case matches. Repeat until nothing cancels, and return the result.\n\nThe empty string is allowed.",
    examples: [
      { input: "solve(\"leEeetcode\")", output: "\"leetcode\"" },
      { input: "solve(\"abBAcC\")", output: "\"\"" },
    ],
    constraints: ["1 ≤ s.length ≤ 100."],
    hints: ["Compare lowercase forms, and also require the characters themselves to differ.", "A stack applies the cancellation immediately."],
    approach: "Pop when the top and the new character fold to the same letter but are not identical. Otherwise push.",
    starter: "function solve(s) {\n  \n}\n",
    solution:
      "function solve(s) {\n  const stack = [];\n  for (const ch of s) {\n    const top = stack[stack.length - 1];\n    if (top && top !== ch && top.toLowerCase() === ch.toLowerCase()) stack.pop();\n    else stack.push(ch);\n  }\n  return stack.join(\"\");\n}\n",
    tests: [
      { args: ["leEeetcode"], expected: "leetcode" },
      { args: ["abBAcC"], expected: "" },
    ],
  }),
  code({
    id: "min-length-after-removal",
    topicId: "stack-undo",
    title: "Minimum length after removing substrings",
    difficulty: "medium",
    sheetOrder: 4,
    links: links("Minimum string length after removing substrings", lc("minimum-string-length-after-removing-substrings")),
    blurb: "Delete \"AB\" and \"CD\" until neither remains.",
    prompt:
      "You may delete the substring \"AB\" or \"CD\" from anywhere in s, any number of times. A deletion joins the two sides and may create a new pair. Return the shortest length you can reach.\n\nThe letters are only A, B, C, and D.",
    examples: [
      { input: "solve(\"ABFCACDB\")", output: "2" },
      { input: "solve(\"ACBBD\")", output: "5" },
    ],
    constraints: ["1 ≤ s.length ≤ 100."],
    hints: ["A stack cancels AB and CD the moment they form.", "The remaining length is the answer, not the string."],
    approach: "If the top is A and the new letter is B, or the top is C and the new letter is D, pop. Otherwise push. Nothing else cancels.",
    starter: "function solve(s) {\n  \n}\n",
    solution:
      "function solve(s) {\n  const stack = [];\n  for (const ch of s) {\n    const top = stack[stack.length - 1];\n    if ((top === \"A\" && ch === \"B\") || (top === \"C\" && ch === \"D\")) stack.pop();\n    else stack.push(ch);\n  }\n  return stack.length;\n}\n",
    tests: [
      { args: ["ABFCACDB"], expected: 2 },
      { args: ["ACBBD"], expected: 5 },
    ],
  }),
  code({
    id: "min-add-parentheses",
    topicId: "parentheses",
    title: "Minimum add to make parentheses valid",
    difficulty: "medium",
    sheetOrder: 2,
    links: links("Minimum add to make parentheses valid", lc("minimum-add-to-make-parentheses-valid")),
    blurb: "How many parentheses you must insert.",
    prompt:
      "s contains only '(' and ')'. Return the minimum number of parentheses you would need to insert, anywhere, to make the string valid.\n\nA string is valid when every closer has an unmatched opener before it and nothing is left open at the end.",
    examples: [
      { input: "solve(\"())\")", output: "1" },
      { input: "solve(\"(((\")", output: "3" },
    ],
    constraints: ["1 ≤ s.length ≤ 1000."],
    hints: ["Count unmatched closers as you go.", "Unmatched openers at the end also need a closer."],
    approach: "An opener increases a balance. A closer decreases it, unless the balance is already zero, in which case that closer needs a new opener. The final balance is the number of missing closers.",
    starter: "function solve(s) {\n  \n}\n",
    solution:
      "function solve(s) {\n  let open = 0;\n  let extra = 0;\n  for (const ch of s) {\n    if (ch === \"(\") open += 1;\n    else if (open) open -= 1;\n    else extra += 1;\n  }\n  return open + extra;\n}\n",
    tests: [
      { args: ["())"], expected: 1 },
      { args: ["((("], expected: 3 },
      { args: ["()"], expected: 0 },
    ],
  }),
  code({
    id: "longest-valid-parentheses",
    topicId: "parentheses",
    title: "Longest valid parentheses",
    difficulty: "hard",
    sheetOrder: 3,
    links: links("Longest valid parentheses", lc("longest-valid-parentheses")),
    blurb: "The longest slice that is a valid bracket string.",
    prompt:
      "s contains only '(' and ')'. Return the length of the longest contiguous substring that is a valid parentheses string. If none exists, return 0.\n\nThe slice has to be valid on its own. A longer string around it does not count unless that longer string is valid too.",
    examples: [
      { input: "solve(\"(()\")", output: "2" },
      { input: "solve(\")()())\")", output: "4" },
      { input: "solve(\"\")", output: "0" },
    ],
    constraints: ["0 ≤ s.length ≤ 1000."],
    hints: ["Store indexes, and start with -1 as a base.", "A closer with an empty stack becomes the new base. Otherwise the length is the distance to the index now on top."],
    approach: "Push the index of every opener. A closer pops. If the stack becomes empty, this closer is a hard break, so push its index. Otherwise the current valid length ends at the index still on top.",
    starter: "function solve(s) {\n  \n}\n",
    solution:
      "function solve(s) {\n  let best = 0;\n  const stack = [-1];\n  for (let i = 0; i < s.length; i++) {\n    if (s[i] === \"(\") stack.push(i);\n    else {\n      stack.pop();\n      if (!stack.length) stack.push(i);\n      else best = Math.max(best, i - stack[stack.length - 1]);\n    }\n  }\n  return best;\n}\n",
    tests: [
      { args: ["(()"], expected: 2 },
      { args: [")()())"], expected: 4 },
      { args: [""], expected: 0 },
    ],
  }),
  code({
    id: "score-parentheses",
    topicId: "parentheses",
    title: "Score of parentheses",
    difficulty: "medium",
    sheetOrder: 4,
    links: links("Score of parentheses", lc("score-of-parentheses")),
    blurb: "() is 1, and a wrapper doubles the score inside.",
    prompt:
      "s is a valid parentheses string. Its score is defined as follows. \"()\" scores 1. If A and B are balanced strings, AB scores score(A) + score(B). If A is balanced, (A) scores 2 * score(A).\n\nReturn the score of s.",
    examples: [
      { input: "solve(\"()\")", output: "1" },
      { input: "solve(\"(()(()))\")", output: "6" },
      { input: "solve(\"()()\")", output: "2" },
    ],
    constraints: ["2 ≤ s.length ≤ 50.", "s is valid and has even length."],
    hints: ["Push a 0 when you see an opener, meaning a fresh frame.", "A closer turns that frame into 1 if it is empty, otherwise into twice its value, and adds it to the frame outside."],
    approach: "The stack holds the score of each open frame. The bottom frame collects the total.",
    starter: "function solve(s) {\n  \n}\n",
    solution:
      "function solve(s) {\n  const stack = [0];\n  for (const ch of s) {\n    if (ch === \"(\") stack.push(0);\n    else {\n      const value = stack.pop();\n      stack[stack.length - 1] += value === 0 ? 1 : 2 * value;\n    }\n  }\n  return stack[0];\n}\n",
    tests: [
      { args: ["()"], expected: 1 },
      { args: ["(()(()))"], expected: 6 },
      { args: ["()()"], expected: 2 },
    ],
  }),
  code({
    id: "min-stack",
    topicId: "stack-design",
    title: "Min stack",
    difficulty: "medium",
    sheetOrder: 1,
    links: links("Min stack", lc("min-stack")),
    blurb: "Push, pop, top, and the minimum, all in constant time.",
    prompt:
      "Simulate a stack that also answers the current minimum. ops and args describe the calls in order. The first call is \"MinStack\" with no argument. Later calls are \"push\" with one number, \"pop\", \"top\", or \"getMin\".\n\nReturn an array with one entry per call. A call that does not return a value contributes null. pop and top are only called when the stack is not empty, and getMin is only called when it holds a value.",
    examples: [
      {
        input: "solve([\"MinStack\", \"push\", \"push\", \"push\", \"getMin\", \"pop\", \"top\", \"getMin\"], [[], [-2], [0], [-3], [], [], [], []])",
        output: "[null, null, null, null, -3, null, 0, -2]",
      },
    ],
    constraints: ["1 ≤ ops.length ≤ 1000."],
    hints: ["Store the minimum beside each pushed value.", "The minimum after a pop is the minimum that was stored with the new top."],
    approach: "A second stack holds the minimum at every depth. Push updates it with Math.min. Pop removes both the value and that minimum.",
    starter: "function solve(ops, args) {\n  \n}\n",
    solution:
      "function solve(ops, args) {\n  const stack = [];\n  const mins = [];\n  const out = [];\n  for (let i = 0; i < ops.length; i++) {\n    const op = ops[i];\n    if (op === \"MinStack\") out.push(null);\n    else if (op === \"push\") {\n      const x = args[i][0];\n      stack.push(x);\n      mins.push(mins.length ? Math.min(mins[mins.length - 1], x) : x);\n      out.push(null);\n    } else if (op === \"pop\") {\n      stack.pop();\n      mins.pop();\n      out.push(null);\n    } else if (op === \"top\") out.push(stack[stack.length - 1]);\n    else out.push(mins[mins.length - 1]);\n  }\n  return out;\n}\n",
    tests: [
      {
        args: [["MinStack", "push", "push", "push", "getMin", "pop", "top", "getMin"], [[], [-2], [0], [-3], [], [], [], []]],
        expected: [null, null, null, null, -3, null, 0, -2],
      },
    ],
  }),
  code({
    id: "max-stack",
    topicId: "stack-design",
    title: "Max stack",
    difficulty: "medium",
    sheetOrder: 2,
    links: links("Max stack"),
    blurb: "A stack that can also show and remove its maximum.",
    prompt:
      "Simulate a stack with push, pop, top, peekMax, and popMax. The first call is \"MaxStack\". push takes one number. pop removes the top. top reads it. peekMax reads the largest value currently stored. popMax removes the largest value; if it appears more than once, remove the one closest to the top.\n\nReturn one entry per call. Calls that do not answer contribute null. pop, top, peekMax, and popMax are only used when the stack is not empty.",
    examples: [
      {
        input: "solve([\"MaxStack\", \"push\", \"push\", \"push\", \"top\", \"popMax\", \"top\", \"peekMax\", \"pop\", \"top\"], [[], [5], [1], [5], [], [], [], [], [], []])",
        output: "[null, null, null, null, 5, 5, 1, 5, 1, 5]",
      },
    ],
    constraints: ["1 ≤ ops.length ≤ 200."],
    hints: ["popMax can scan for the last copy of the maximum.", "The tests check the answers, so a linear scan is acceptable here."],
    approach: "Keep the values in an array. peekMax is the maximum. popMax finds the last index of that maximum and splices it out, which removes the copy closest to the top.",
    starter: "function solve(ops, args) {\n  \n}\n",
    solution:
      "function solve(ops, args) {\n  const stack = [];\n  const out = [];\n  for (let i = 0; i < ops.length; i++) {\n    const op = ops[i];\n    if (op === \"MaxStack\") out.push(null);\n    else if (op === \"push\") {\n      stack.push(args[i][0]);\n      out.push(null);\n    } else if (op === \"pop\") out.push(stack.pop());\n    else if (op === \"top\") out.push(stack[stack.length - 1]);\n    else if (op === \"peekMax\") out.push(Math.max(...stack));\n    else {\n      const max = Math.max(...stack);\n      stack.splice(stack.lastIndexOf(max), 1);\n      out.push(max);\n    }\n  }\n  return out;\n}\n",
    tests: [
      {
        args: [["MaxStack", "push", "push", "push", "top", "popMax", "top", "peekMax", "pop", "top"], [[], [5], [1], [5], [], [], [], [], [], []]],
        expected: [null, null, null, null, 5, 5, 1, 5, 1, 5],
      },
    ],
  }),
  code({
    id: "queue-from-stacks",
    topicId: "stack-design",
    title: "Queue using stacks",
    difficulty: "easy",
    sheetOrder: 3,
    links: links("Implement queue using stacks", lc("implement-queue-using-stacks")),
    blurb: "First in, first out, built from two last-in stacks.",
    prompt:
      "Simulate a queue built from stacks. The first call is \"MyQueue\". Later calls are \"push\" with one number, \"peek\", \"pop\", and \"empty\". peek and pop are only called when the queue is not empty.\n\nReturn one entry per call. push and the constructor contribute null. empty contributes true or false.\n\nA correct design uses an inbox stack and an outbox stack. New values go in the inbox. When the outbox is empty, pour the inbox onto it. That pour reverses the order once, which is what a queue needs.",
    examples: [
      {
        input: "solve([\"MyQueue\", \"push\", \"push\", \"peek\", \"pop\", \"empty\"], [[], [1], [2], [], [], []])",
        output: "[null, null, null, 1, 1, false]",
      },
    ],
    constraints: ["1 ≤ ops.length ≤ 200."],
    hints: ["Pour only when the outbox is empty.", "Do not pour after every push."],
    approach: "Push onto the inbox. peek and pop pour the inbox onto the outbox if the outbox is empty, then read or pop the outbox.",
    starter: "function solve(ops, args) {\n  \n}\n",
    solution:
      "function solve(ops, args) {\n  const inbox = [];\n  const outbox = [];\n  const result = [];\n  const pour = () => {\n    if (!outbox.length) while (inbox.length) outbox.push(inbox.pop());\n  };\n  for (let i = 0; i < ops.length; i++) {\n    const op = ops[i];\n    if (op === \"MyQueue\") result.push(null);\n    else if (op === \"push\") {\n      inbox.push(args[i][0]);\n      result.push(null);\n    } else if (op === \"peek\") {\n      pour();\n      result.push(outbox[outbox.length - 1]);\n    } else if (op === \"pop\") {\n      pour();\n      result.push(outbox.pop());\n    } else result.push(inbox.length === 0 && outbox.length === 0);\n  }\n  return result;\n}\n",
    tests: [
      {
        args: [["MyQueue", "push", "push", "peek", "pop", "empty"], [[], [1], [2], [], [], []]],
        expected: [null, null, null, 1, 1, false],
      },
    ],
  }),
  code({
    id: "stack-from-queues",
    topicId: "stack-design",
    title: "Stack using queues",
    difficulty: "easy",
    sheetOrder: 4,
    links: links("Implement stack using queues", lc("implement-stack-using-queues")),
    blurb: "Last in, first out, built from a first-in queue.",
    prompt:
      "Simulate a stack built from a queue. The first call is \"MyStack\". Later calls are \"push\" with one number, \"top\", \"pop\", and \"empty\". top and pop are only called when the stack is not empty.\n\nReturn one entry per call. After a push, the new value has to come out first. One way is to add it to the queue and then rotate the older values behind it.",
    examples: [
      {
        input: "solve([\"MyStack\", \"push\", \"push\", \"top\", \"pop\", \"empty\"], [[], [1], [2], [], [], []])",
        output: "[null, null, null, 2, 2, false]",
      },
    ],
    constraints: ["1 ≤ ops.length ≤ 200."],
    hints: ["After pushing, move every older value from the front to the back.", "The front of the queue is then the stack top."],
    approach: "A single queue stays rotated so the latest push is at the front. pop and top read that front. empty checks the length.",
    starter: "function solve(ops, args) {\n  \n}\n",
    solution:
      "function solve(ops, args) {\n  const q = [];\n  const result = [];\n  for (let i = 0; i < ops.length; i++) {\n    const op = ops[i];\n    if (op === \"MyStack\") result.push(null);\n    else if (op === \"push\") {\n      q.push(args[i][0]);\n      for (let k = 0; k < q.length - 1; k++) q.push(q.shift());\n      result.push(null);\n    } else if (op === \"pop\") result.push(q.shift());\n    else if (op === \"top\") result.push(q[0]);\n    else result.push(q.length === 0);\n  }\n  return result;\n}\n",
    tests: [
      {
        args: [["MyStack", "push", "push", "top", "pop", "empty"], [[], [1], [2], [], [], []]],
        expected: [null, null, null, 2, 2, false],
      },
    ],
  }),
  code({
    id: "increment-stack",
    topicId: "stack-design",
    title: "Design a stack with increment",
    difficulty: "medium",
    sheetOrder: 5,
    links: links("Design a stack with increment operation", lc("design-a-stack-with-increment-operation")),
    blurb: "A size-capped stack that can add a value to its bottom k items.",
    prompt:
      "The first call is \"CustomStack\" with one argument, the maximum size. push adds a value only when the stack is below that size; otherwise it does nothing. pop removes the top, or returns -1 when the stack is empty. increment takes k and val and adds val to the bottom min(k, size) values.\n\nReturn one entry per call. push, increment, and the constructor contribute null.",
    examples: [
      {
        input: "solve([\"CustomStack\", \"push\", \"push\", \"pop\", \"push\", \"push\", \"push\", \"increment\", \"increment\", \"pop\", \"pop\", \"pop\", \"pop\"], [[3], [1], [2], [], [2], [3], [4], [5, 100], [2, 100], [], [], [], []])",
        output: "[null, null, null, 2, null, null, null, null, null, 103, 202, 201, -1]",
      },
    ],
    constraints: ["1 ≤ ops.length ≤ 300.", "The maximum size is at least 1."],
    hints: ["Ignore a push once the stack is full.", "The bottom of the array is index 0."],
    approach: "Store values from bottom to top. increment walks the first k indexes. pop reads the end and returns -1 on an empty stack.",
    starter: "function solve(ops, args) {\n  \n}\n",
    solution:
      "function solve(ops, args) {\n  let max = 0;\n  const stack = [];\n  const out = [];\n  for (let i = 0; i < ops.length; i++) {\n    const op = ops[i];\n    if (op === \"CustomStack\") {\n      max = args[i][0];\n      out.push(null);\n    } else if (op === \"push\") {\n      if (stack.length < max) stack.push(args[i][0]);\n      out.push(null);\n    } else if (op === \"pop\") out.push(stack.length ? stack.pop() : -1);\n    else {\n      const k = Math.min(args[i][0], stack.length);\n      for (let j = 0; j < k; j++) stack[j] += args[i][1];\n      out.push(null);\n    }\n  }\n  return out;\n}\n",
    tests: [
      {
        args: [
          ["CustomStack", "push", "push", "pop", "push", "push", "push", "increment", "increment", "pop", "pop", "pop", "pop"],
          [[3], [1], [2], [], [2], [3], [4], [5, 100], [2, 100], [], [], [], []],
        ],
        expected: [null, null, null, 2, null, null, null, null, null, 103, 202, 201, -1],
      },
    ],
  }),
  code({
    id: "remove-k-digits",
    topicId: "stack-greedy",
    title: "Remove k digits",
    difficulty: "medium",
    sheetOrder: 1,
    links: links("Remove k digits", lc("remove-k-digits")),
    blurb: "Delete k digits so the remaining number is as small as possible.",
    prompt:
      "num is a non-negative integer written as a string. It may have leading zeroes. Delete exactly k digits. Return the smallest possible integer, as a string without leading zeroes. If every digit is deleted, return \"0\".\n\nThe remaining digits stay in their original order.",
    examples: [
      { input: "solve(\"1432219\", 3)", output: "\"1219\"" },
      { input: "solve(\"10200\", 1)", output: "\"200\"" },
      { input: "solve(\"10\", 2)", output: "\"0\"" },
    ],
    constraints: ["1 ≤ num.length ≤ 1000.", "0 ≤ k ≤ num.length."],
    hints: ["While you can still delete, pop a larger digit that sits in front of a smaller one.", "Strip leading zeroes at the end."],
    approach: "A non-decreasing stack builds the smallest number. Each pop spends one deletion. After the walk, drop any leftover deletions from the end, then strip leading zeroes.",
    starter: "function solve(num, k) {\n  \n}\n",
    solution:
      "function solve(num, k) {\n  const stack = [];\n  for (const ch of num) {\n    while (k && stack.length && stack[stack.length - 1] > ch) {\n      stack.pop();\n      k -= 1;\n    }\n    stack.push(ch);\n  }\n  while (k > 0) {\n    stack.pop();\n    k -= 1;\n  }\n  const text = stack.join(\"\").replace(/^0+/, \"\");\n  return text === \"\" ? \"0\" : text;\n}\n",
    tests: [
      { args: ["1432219", 3], expected: "1219" },
      { args: ["10200", 1], expected: "200" },
      { args: ["10", 2], expected: "0" },
    ],
  }),
  code({
    id: "remove-duplicate-letters",
    topicId: "stack-greedy",
    title: "Remove duplicate letters",
    difficulty: "medium",
    sheetOrder: 2,
    links: links("Remove duplicate letters", lc("remove-duplicate-letters")),
    blurb: "The smallest string that keeps each distinct letter once, in order.",
    prompt:
      "Return the lexicographically smallest subsequence of s that contains every distinct letter exactly once. The letters you keep must stay in the order they appear.\n\nAmong every valid subsequence, pick the one that would come first in a dictionary.",
    examples: [
      { input: "solve(\"bcabc\")", output: "\"abc\"" },
      { input: "solve(\"cbacdcbc\")", output: "\"acdb\"" },
    ],
    constraints: ["1 ≤ s.length ≤ 1000.", "s is lowercase letters."],
    hints: ["Remember the last index of each letter.", "You may pop a larger letter only when it appears again later."],
    approach: "A stack builds the answer. Skip a letter already kept. Before pushing, pop a larger top while that letter still has a later copy and has not been passed forever.",
    starter: "function solve(s) {\n  \n}\n",
    solution:
      "function solve(s) {\n  const last = new Map();\n  for (let i = 0; i < s.length; i++) last.set(s[i], i);\n  const stack = [];\n  const seen = new Set();\n  for (let i = 0; i < s.length; i++) {\n    if (seen.has(s[i])) continue;\n    while (stack.length && stack[stack.length - 1] > s[i] && last.get(stack[stack.length - 1]) > i) seen.delete(stack.pop());\n    stack.push(s[i]);\n    seen.add(s[i]);\n  }\n  return stack.join(\"\");\n}\n",
    tests: [
      { args: ["bcabc"], expected: "abc" },
      { args: ["cbacdcbc"], expected: "acdb" },
    ],
  }),
  code({
    id: "smallest-subsequence",
    topicId: "stack-greedy",
    title: "Smallest subsequence of distinct characters",
    difficulty: "medium",
    sheetOrder: 3,
    links: links("Smallest subsequence of distinct characters", lc("smallest-subsequence-of-distinct-characters")),
    blurb: "One copy of each letter, in the smallest possible order.",
    prompt:
      "Return the lexicographically smallest subsequence of s that contains each distinct character once. Relative order must be preserved.\n\nThis is the same decision as removing duplicate letters: drop an earlier larger letter when a later copy can take its place.",
    examples: [
      { input: "solve(\"bcabc\")", output: "\"abc\"" },
      { input: "solve(\"cbacdcbc\")", output: "\"acdb\"" },
    ],
    constraints: ["1 ≤ s.length ≤ 1000.", "s is lowercase letters."],
    hints: ["Record the last index of every character.", "Pop a bigger character only if it shows up again."],
    approach: "Stack of increasing characters, with a set of characters already chosen. A later smaller character can evict a larger one that still has a future copy.",
    starter: "function solve(s) {\n  \n}\n",
    solution:
      "function solve(s) {\n  const last = new Map();\n  for (let i = 0; i < s.length; i++) last.set(s[i], i);\n  const stack = [];\n  const seen = new Set();\n  for (let i = 0; i < s.length; i++) {\n    if (seen.has(s[i])) continue;\n    while (stack.length && stack[stack.length - 1] > s[i] && last.get(stack[stack.length - 1]) > i) seen.delete(stack.pop());\n    stack.push(s[i]);\n    seen.add(s[i]);\n  }\n  return stack.join(\"\");\n}\n",
    tests: [
      { args: ["bcabc"], expected: "abc" },
      { args: ["cbacdcbc"], expected: "acdb" },
      { args: ["cba"], expected: "cba" },
    ],
  }),
  code({
    id: "create-maximum-number",
    topicId: "stack-greedy",
    title: "Create maximum number",
    difficulty: "hard",
    sheetOrder: 4,
    links: links("Create maximum number", lc("create-maximum-number")),
    blurb: "The largest number of length k formed from two arrays, keeping order.",
    prompt:
      "Build an array of length k by taking digits from nums1 and nums2. Digits taken from one array must keep their relative order. You may take any counts that add to k, including taking nothing from one array when the other is long enough.\n\nReturn the lexicographically largest result.",
    examples: [
      { input: "solve([3, 4, 6, 5], [9, 1, 2, 5, 8, 3], 5)", output: "[9, 8, 6, 5, 3]" },
      { input: "solve([6, 7], [6, 0, 4], 5)", output: "[6, 7, 6, 0, 4]" },
      { input: "solve([3, 9], [8, 9], 3)", output: "[9, 8, 9]" },
    ],
    constraints: ["k is between 1 and nums1.length + nums2.length.", "Each array has at most 40 values."],
    hints: ["The best subsequence of a fixed length drops digits that are smaller than a later digit.", "Try every split of k between the two arrays, then merge like the larger next digit wins."],
    approach: "For each i, take the maximum subsequence of length i from the first array and k - i from the second. Merge by always taking the side whose remaining sequence is larger. Keep the best merge.",
    starter: "function solve(nums1, nums2, k) {\n  \n}\n",
    solution:
      "function solve(nums1, nums2, k) {\n  const bestDrop = (nums, keep) => {\n    const stack = [];\n    let drop = nums.length - keep;\n    for (const n of nums) {\n      while (drop && stack.length && stack[stack.length - 1] < n) {\n        stack.pop();\n        drop -= 1;\n      }\n      stack.push(n);\n    }\n    stack.length = keep;\n    return stack;\n  };\n  const greater = (a, i, b, j) => {\n    while (i < a.length && j < b.length && a[i] === b[j]) {\n      i += 1;\n      j += 1;\n    }\n    return j === b.length || (i < a.length && a[i] > b[j]);\n  };\n  const merge = (a, b) => {\n    const out = [];\n    let i = 0;\n    let j = 0;\n    while (i < a.length || j < b.length) {\n      if (greater(a, i, b, j)) out.push(a[i++]);\n      else out.push(b[j++]);\n    }\n    return out;\n  };\n  let best = [];\n  const start = Math.max(0, k - nums2.length);\n  const end = Math.min(k, nums1.length);\n  for (let i = start; i <= end; i++) {\n    const candidate = merge(bestDrop(nums1, i), bestDrop(nums2, k - i));\n    if (greater(candidate, 0, best, 0)) best = candidate;\n  }\n  return best;\n}\n",
    tests: [
      { args: [[3, 4, 6, 5], [9, 1, 2, 5, 8, 3], 5], expected: [9, 8, 6, 5, 3] },
      { args: [[6, 7], [6, 0, 4], 5], expected: [6, 7, 6, 0, 4] },
      { args: [[3, 9], [8, 9], 3], expected: [9, 8, 9] },
    ],
  }),
  code({
    id: "min-remove-parentheses",
    topicId: "stack-greedy",
    title: "Minimum remove to make valid parentheses",
    difficulty: "medium",
    sheetOrder: 5,
    links: links("Minimum remove to make valid parentheses", lc("minimum-remove-to-make-valid-parentheses")),
    blurb: "Delete as few parentheses as possible and leave the other characters.",
    prompt:
      "s contains letters and the parentheses '(' and ')'. Delete the fewest parentheses so the remaining string is valid. Letters stay where they are. Return any valid result that uses the minimum number of deletions.\n\nA valid string closes every opener and never closes too early. This checker expects the result that removes unmatched closers as they appear and unmatched openers that never get a partner.",
    examples: [
      { input: "solve(\"lee(t(c)o)de)\")", output: "\"lee(t(c)o)de\"" },
      { input: "solve(\"a)b(c)d\")", output: "\"ab(c)d\"" },
      { input: "solve(\")(\")", output: "\"\"" },
    ],
    constraints: ["1 ≤ s.length ≤ 1000."],
    hints: ["A stack of opener indexes finds the ones that never close.", "A closer with an empty stack is itself a deletion."],
    approach: "Mark indexes to delete: closers that have no opener, and openers still on the stack at the end. Build the string from the unmarked characters.",
    starter: "function solve(s) {\n  \n}\n",
    solution:
      "function solve(s) {\n  const stack = [];\n  const remove = new Set();\n  for (let i = 0; i < s.length; i++) {\n    if (s[i] === \"(\") stack.push(i);\n    else if (s[i] === \")\") {\n      if (stack.length) stack.pop();\n      else remove.add(i);\n    }\n  }\n  for (const i of stack) remove.add(i);\n  let out = \"\";\n  for (let i = 0; i < s.length; i++) if (!remove.has(i)) out += s[i];\n  return out;\n}\n",
    tests: [
      { args: ["lee(t(c)o)de)"], expected: "lee(t(c)o)de" },
      { args: ["a)b(c)d"], expected: "ab(c)d" },
      { args: [")("], expected: "" },
    ],
  }),
  code({
    id: "reverse-stack",
    topicId: "stack-recursive",
    title: "Reverse a stack",
    difficulty: "medium",
    sheetOrder: 1,
    links: links("Reverse a stack using recursion"),
    blurb: "The bottom value becomes the top, using recursion rather than another stack.",
    prompt:
      "items lists a stack from bottom to top, so the last value is the top. Return the stack from bottom to top after it has been reversed. The old top becomes the new bottom.\n\nUse the idea of holding the top aside, reversing what remains, and inserting the saved value at the bottom. The tests check the final order.",
    examples: [
      { input: "solve([1, 2, 3])", output: "[3, 2, 1]", note: "3 was on top. After reversing, 1 is on top." },
      { input: "solve([4])", output: "[4]" },
    ],
    constraints: ["0 ≤ items.length ≤ 200."],
    hints: ["Pop the top, reverse the rest, then insert the saved value at the bottom.", "Inserting at the bottom is itself a recursion down to the empty stack."],
    approach: "Reverse the tail, then place the old top at index 0 of the bottom-to-top list. That index is the bottom.",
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
    id: "insert-bottom",
    topicId: "stack-recursive",
    title: "Insert at the bottom of a stack",
    difficulty: "medium",
    sheetOrder: 2,
    links: links("Insert an element at the bottom of a stack"),
    blurb: "The new value goes under everything already stored.",
    prompt:
      "items lists a stack from bottom to top. Return the stack from bottom to top after value is inserted at the bottom. The old values keep their order above it.\n\nThe recursive idea is to pop down to an empty stack, push the new value there, and push the saved values on the way back.",
    examples: [
      { input: "solve([1, 2, 3], 0)", output: "[0, 1, 2, 3]" },
      { input: "solve([], 5)", output: "[5]" },
    ],
    constraints: ["0 ≤ items.length ≤ 200."],
    hints: ["The empty stack is the bottom.", "Each popped value is pushed again after the recursive call."],
    approach: "Hold the top, insert into the remainder, then put the top back. The base case pushes the new value onto an empty stack.",
    starter: "function solve(items, value) {\n  \n}\n",
    solution:
      "function solve(items, value) {\n  const insert = (stack, next) => {\n    if (!stack.length) {\n      stack.push(next);\n      return;\n    }\n    const top = stack.pop();\n    insert(stack, next);\n    stack.push(top);\n  };\n  const stack = [...items];\n  insert(stack, value);\n  return stack;\n}\n",
    tests: [
      { args: [[1, 2, 3], 0], expected: [0, 1, 2, 3] },
      { args: [[], 5], expected: [5] },
    ],
  }),
  code({
    id: "delete-middle",
    topicId: "stack-recursive",
    title: "Delete the middle of a stack",
    difficulty: "easy",
    sheetOrder: 3,
    links: links("Delete middle element of a stack"),
    blurb: "Remove the middle value and close the gap.",
    prompt:
      "items lists a stack from bottom to top. Delete the value at index floor((n - 1) / 2), counting from the bottom, and return the stack from bottom to top.\n\nFor 1, 2, 3, 4, 5 the middle index is 2, so 3 is removed. For 1, 2, 3, 4 the middle index is 1, so 2 is removed. An empty stack stays empty.",
    examples: [
      { input: "solve([1, 2, 3, 4, 5])", output: "[1, 2, 4, 5]" },
      { input: "solve([1, 2, 3, 4])", output: "[1, 3, 4]" },
    ],
    constraints: ["0 ≤ items.length ≤ 200."],
    hints: ["Count how many pops it takes to reach that index.", "Push the saved values back, except the one at the middle."],
    approach: "Pop until the chosen index is the top, discard it, and push the saved values on the way back. The index from the bottom is floor((n - 1) / 2).",
    starter: "function solve(items) {\n  \n}\n",
    solution:
      "function solve(items) {\n  if (!items.length) return [];\n  const target = Math.floor((items.length - 1) / 2);\n  const remove = (stack, index) => {\n    if (index === target) {\n      stack.pop();\n      return;\n    }\n    const top = stack.pop();\n    remove(stack, index - 1);\n    stack.push(top);\n  };\n  const stack = [...items];\n  remove(stack, stack.length - 1);\n  return stack;\n}\n",
    tests: [
      { args: [[1, 2, 3, 4, 5]], expected: [1, 2, 4, 5] },
      { args: [[1, 2, 3, 4]], expected: [1, 3, 4] },
      { args: [[]], expected: [] },
    ],
  }),
];
