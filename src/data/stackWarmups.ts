import { code, links } from "./sheetUtil";

export const stackWarmups = [
  code({
    id: "stack-ops",
    topicId: "stack-design",
    title: "Push, pop, and top",
    difficulty: "easy",
    confidence: true,
    confidenceOrder: 1,
    links: links("Stack push pop and top"),
    blurb: "Three operations on an empty stack. A top on an empty stack says so.",
    prompt:
      "ops is a list of stack operations, starting from an empty stack. Each operation is a small list.\n\n[1, x] pushes x. [2] pops the top, and does nothing when the stack is empty. [3] asks for the top: record the top value as a string, or \"Empty!\" when the stack is empty.\n\nReturn the recorded lines, in order. [[1, 15], [1, 20], [2], [3], [2], [3]] pushes 15, pushes 20, pops 20, records \"15\", pops 15, and records \"Empty!\".",
    examples: [
      { input: "solve([[1, 15], [1, 20], [2], [3], [2], [3]])", output: "[\"15\", \"Empty!\"]" },
      { input: "solve([[1, 4], [3]])", output: "[\"4\"]" },
    ],
    constraints: ["1 ≤ ops.length < 1000.", "A pushed value is an integer."],
    hints: ["A list is enough. The end of the list is the top.", "Pop only when the list is not empty. A top on an empty list records \"Empty!\"."],
    approach: "Walk the operations. Push appends, pop removes the last item when there is one, and a top reads the last item or records that the stack is empty.",
    starter: "function solve(ops) {\n  \n}\n",
    solution:
      "function solve(ops) {\n  const stack = [];\n  const out = [];\n  for (const op of ops) {\n    if (op[0] === 1) stack.push(op[1]);\n    else if (op[0] === 2) {\n      if (stack.length) stack.pop();\n    } else out.push(stack.length ? String(stack[stack.length - 1]) : \"Empty!\");\n  }\n  return out;\n}\n",
    tests: [
      { args: [[[1, 15], [1, 20], [2], [3], [2], [3]]], expected: ["15", "Empty!"] },
      { args: [[[1, 4], [3]]], expected: ["4"] },
      { args: [[[2], [3]]], expected: ["Empty!"] },
    ],
  }),
  code({
    id: "package-pile",
    topicId: "stack-design",
    title: "Package pile",
    difficulty: "easy",
    confidence: true,
    confidenceOrder: 2,
    links: links("Stack of packages"),
    blurb: "The chef adds a package on top. A customer takes the top package.",
    prompt:
      "queries run a pile of food packages, which starts empty. [2, cost] means the chef puts a package of that cost on top. [1] means a customer takes the top package.\n\nReturn one line for each customer. The line is the cost they pay, as a string. When the pile is empty, the line is \"No Food\".\n\n[[1], [2, 5], [2, 7], [2, 9], [1], [1]] returns [\"No Food\", \"9\", \"7\"]. The first customer finds an empty pile. The chef then stacks 5, then 7, then 9. The next customer takes 9, and the one after takes 7.",
    examples: [
      { input: "solve([[1], [2, 5], [2, 7], [2, 9], [1], [1]])", output: "[\"No Food\", \"9\", \"7\"]" },
      { input: "solve([[2, 4], [1]])", output: "[\"4\"]" },
    ],
    constraints: ["1 ≤ queries.length < 100.", "A package cost is a positive integer below 1000."],
    hints: ["The pile is a stack. The chef pushes, and a customer pops.", "A customer who arrives when the pile is empty does not change the pile."],
    approach: "Push a chef's cost. On a customer, pop the last cost and record it, or record \"No Food\" when nothing is there.",
    starter: "function solve(queries) {\n  \n}\n",
    solution:
      "function solve(queries) {\n  const pile = [];\n  const out = [];\n  for (const query of queries) {\n    if (query[0] === 2) pile.push(query[1]);\n    else out.push(pile.length ? String(pile.pop()) : \"No Food\");\n  }\n  return out;\n}\n",
    tests: [
      { args: [[[1], [2, 5], [2, 7], [2, 9], [1], [1]]], expected: ["No Food", "9", "7"] },
      { args: [[[2, 4], [1]]], expected: ["4"] },
      { args: [[[1], [1]]], expected: ["No Food", "No Food"] },
    ],
  }),
  code({
    id: "drop-adjacent-pairs",
    topicId: "stack-undo",
    title: "Drop adjacent twins",
    difficulty: "easy",
    confidence: true,
    confidenceOrder: 1,
    links: links("Remove all adjacent duplicates in string"),
    blurb: "Two equal neighbors cancel. The letter underneath might cancel next.",
    prompt:
      "s is a lowercase word. While two equal letters sit next to each other, delete that pair. Return the word that remains. The result does not depend on which pair you delete first.\n\n\"abbaca\" becomes \"ca\". The pair \"bb\" cancels and leaves \"aaca\", then \"aa\" cancels and leaves \"ca\".",
    examples: [
      { input: "solve(\"abbaca\")", output: "\"ca\"" },
      { input: "solve(\"abba\")", output: "\"\"" },
    ],
    constraints: ["1 ≤ s.length ≤ 1000.", "s is lowercase letters."],
    hints: ["A stack holds the letters that have not canceled yet.", "If the new letter equals the top, pop the top. Otherwise push the new letter."],
    approach: "Walk the word once. The stack's top is the previous survivor. A match pops it. The joined stack is the answer.",
    starter: "function solve(s) {\n  \n}\n",
    solution:
      "function solve(s) {\n  const stack = [];\n  for (const ch of s) {\n    if (stack.length && stack[stack.length - 1] === ch) stack.pop();\n    else stack.push(ch);\n  }\n  return stack.join(\"\");\n}\n",
    tests: [
      { args: ["abbaca"], expected: "ca" },
      { args: ["abba"], expected: "" },
      { args: ["a"], expected: "a" },
    ],
  }),
  code({
    id: "bracket-balance",
    topicId: "parentheses",
    title: "Balanced brackets",
    difficulty: "easy",
    confidence: true,
    confidenceOrder: 1,
    links: links("Valid parentheses"),
    blurb: "Every opener must be closed by its own closer, in the opposite order.",
    prompt:
      "s contains only brackets: () [] {}. Return \"balanced\" when every opener has a matching closer and the pairs are nested properly. Return \"not balanced\" otherwise.\n\n\"{([])}\" is balanced. \"()\" is balanced. \"([)\" is not, because the closer does not match the latest opener.",
    examples: [
      { input: "solve(\"{([])}\")", output: "\"balanced\"" },
      { input: "solve(\"()\")", output: "\"balanced\"" },
      { input: "solve(\"([)\")", output: "\"not balanced\"" },
    ],
    constraints: ["s.length < 100.", "Every character is one of ( ) [ ] { }."],
    hints: ["Push an opener.", "A closer is legal only when it matches the top of the stack. Then pop that opener."],
    approach: "The stack holds unmatched openers. A closer that does not match the top fails immediately. An empty stack at the end means the string is balanced.",
    starter: "function solve(s) {\n  \n}\n",
    solution:
      "function solve(s) {\n  const pair = { \")\": \"(\", \"]\": \"[\", \"}\": \"{\" };\n  const stack = [];\n  for (const ch of s) {\n    if (ch === \"(\" || ch === \"[\" || ch === \"{\") stack.push(ch);\n    else if (!stack.length || stack.pop() !== pair[ch]) return \"not balanced\";\n  }\n  return stack.length === 0 ? \"balanced\" : \"not balanced\";\n}\n",
    tests: [
      { args: ["{([])}"], expected: "balanced" },
      { args: ["()"], expected: "balanced" },
      { args: ["([)"], expected: "not balanced" },
    ],
  }),
  code({
    id: "brackets-among-words",
    topicId: "parentheses",
    title: "Brackets among words",
    difficulty: "easy",
    confidence: true,
    confidenceOrder: 2,
    links: links("Valid parentheses with extra characters"),
    blurb: "Letters are scenery. Only the brackets have to match.",
    prompt:
      "s may contain letters and brackets () [] {}. Ignore every character that is not a bracket. Return \"balanced\" when the brackets that remain are a valid nesting, and \"unbalanced\" otherwise. A string with no brackets is balanced.\n\n\"((((((((()))))))))\" is balanced. \"[one[two[three[four[five[six[seven[eight[nine[ten]]]]]]]]]]\" is balanced. \"(]\" is unbalanced.",
    examples: [
      { input: "solve(\"((((((((()))))))))\")", output: "\"balanced\"" },
      { input: "solve(\"[one[two[three[four[five[six[seven[eight[nine[ten]]]]]]]]]]\")", output: "\"balanced\"" },
    ],
    constraints: ["s.length ≤ 1000."],
    hints: ["Skip letters.", "The bracket check is the same stack as a string that contains only brackets."],
    approach: "Walk the string. Push openers, match closers against the top, and ignore everything else. Leftover openers mean unbalanced.",
    starter: "function solve(s) {\n  \n}\n",
    solution:
      "function solve(s) {\n  const pair = { \")\": \"(\", \"]\": \"[\", \"}\": \"{\" };\n  const open = new Set([\"(\", \"[\", \"{\"]);\n  const stack = [];\n  for (const ch of s) {\n    if (open.has(ch)) stack.push(ch);\n    else if (pair[ch]) {\n      if (!stack.length || stack.pop() !== pair[ch]) return \"unbalanced\";\n    }\n  }\n  return stack.length === 0 ? \"balanced\" : \"unbalanced\";\n}\n",
    tests: [
      { args: ["((((((((()))))))))"], expected: "balanced" },
      { args: ["[one[two[three[four[five[six[seven[eight[nine[ten]]]]]]]]]]"], expected: "balanced" },
      { args: ["(]"], expected: "unbalanced" },
    ],
  }),
  code({
    id: "nearest-smaller-left",
    topicId: "monotonic-stack",
    title: "Nearest smaller on the left",
    difficulty: "easy",
    confidence: true,
    confidenceOrder: 1,
    links: links("Nearest smaller element to the left"),
    blurb: "For each value, the closest strictly smaller value sitting to its left.",
    prompt:
      "For each index i, find the nearest index j to the left with nums[j] < nums[i]. \"Nearest\" means the largest such j. Return those values, and use -1 when a value has no smaller neighbor on its left.\n\n[39, 27, 11, 4, 24, 32, 32, 1] returns [-1, -1, -1, -1, 4, 24, 24, -1]. The second 32 does not count the first 32, because it is equal rather than smaller, so the answer there is 24.",
    examples: [
      { input: "solve([39, 27, 11, 4, 24, 32, 32, 1])", output: "[-1, -1, -1, -1, 4, 24, 24, -1]" },
      { input: "solve([1, 2, 3])", output: "[-1, 1, 2]" },
    ],
    constraints: ["1 ≤ nums.length ≤ 1000.", "Values may repeat."],
    hints: ["Keep indexes whose values are still waiting for a smaller neighbor.", "When the current value is smaller than or equal to the top, that top can never be the nearest smaller for anyone further right. Pop it."],
    approach: "Walk left to right with a stack of indexes, kept in increasing value order. Pop while the top is greater than or equal to the current value. The new top, if any, is the nearest smaller value. Then push the current index.",
    starter: "function solve(nums) {\n  \n}\n",
    solution:
      "function solve(nums) {\n  const stack = [];\n  const out = [];\n  for (let i = 0; i < nums.length; i++) {\n    while (stack.length && nums[stack[stack.length - 1]] >= nums[i]) stack.pop();\n    out.push(stack.length ? nums[stack[stack.length - 1]] : -1);\n    stack.push(i);\n  }\n  return out;\n}\n",
    tests: [
      { args: [[39, 27, 11, 4, 24, 32, 32, 1]], expected: [-1, -1, -1, -1, 4, 24, 24, -1] },
      { args: [[1, 2, 3]], expected: [-1, 1, 2] },
      { args: [[5, 4, 4]], expected: [-1, -1, -1] },
    ],
  }),
];
