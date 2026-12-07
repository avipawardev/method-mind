import { code, links } from "./sheetUtil";

const lc = (slug: string) => `https://leetcode.com/problems/${slug}/`;

export const patternLists = [
  code({
    id: "search-list",
    topicId: "ll-basics",
    title: "Search in a linked list",
    difficulty: "easy",
    sheetOrder: 1,
    links: links("Search in a linked list"),
    blurb: "The first index of a value, walking from the head.",
    prompt:
      "values lists node values from the head toward the tail. Return the first index of target, or -1 when it never appears. Indexes start at 0.\n\nA list has no jump to the middle. The search starts at the head and follows one link at a time.",
    examples: [
      { input: "solve([4, 2, 7, 2], 2)", output: "1" },
      { input: "solve([4, 2, 7], 9)", output: "-1" },
    ],
    constraints: ["At most 1000 nodes."],
    hints: ["Walk an index beside the value.", "Stop at the first match. Later copies do not matter."],
    approach: "One pass from index 0. Return that index when the value matches. If the walk ends, return -1.",
    starter: "function solve(values, target) {\n  \n}\n",
    solution:
      "function solve(values, target) {\n  for (let i = 0; i < values.length; i++) {\n    if (values[i] === target) return i;\n  }\n  return -1;\n}\n",
    tests: [
      { args: [[4, 2, 7, 2], 2], expected: 1 },
      { args: [[4, 2, 7], 9], expected: -1 },
      { args: [[], 1], expected: -1 },
    ],
  }),
  code({
    id: "insert-list-node",
    topicId: "ll-basics",
    title: "Insert at the head, tail, or nth spot",
    difficulty: "easy",
    sheetOrder: 2,
    links: links("Insert a node in a linked list"),
    blurb: "Rewire one link to place a new value.",
    prompt:
      "Return a new value list after inserting value. place is \"head\", \"tail\", or \"nth\". For \"nth\", position is 1-based: position 1 is the head, and a position one past the end appends.\n\nOn a real list, the head insert points the new node at the old head. A middle insert keeps the node before the position, and points the new node at what used to come next.",
    examples: [
      { input: "solve([1, 2, 3], \"head\", 9)", output: "[9, 1, 2, 3]" },
      { input: "solve([1, 2, 4], \"nth\", 3, 3)", output: "[1, 2, 3, 4]" },
    ],
    constraints: ["Position is between 1 and length + 1 when place is \"nth\"."],
    hints: ["Head and tail do not need the position.", "A 1-based position p lands at index p - 1."],
    approach: "Copy the values. Unshift for the head, push for the tail, and splice at position - 1 for a numbered spot.",
    starter: "function solve(values, place, value, position) {\n  \n}\n",
    solution:
      "function solve(values, place, value, position) {\n  const out = [...values];\n  if (place === \"head\") out.unshift(value);\n  else if (place === \"tail\") out.push(value);\n  else out.splice(position - 1, 0, value);\n  return out;\n}\n",
    tests: [
      { args: [[1, 2, 3], "head", 9], expected: [9, 1, 2, 3] },
      { args: [[1, 2, 3], "tail", 9], expected: [1, 2, 3, 9] },
      { args: [[1, 2, 4], "nth", 3, 3], expected: [1, 2, 3, 4] },
      { args: [[], "nth", 1, 1], expected: [1] },
    ],
  }),
  code({
    id: "delete-list-node",
    topicId: "ll-basics",
    title: "Delete the head, tail, or nth node",
    difficulty: "easy",
    sheetOrder: 3,
    links: links("Delete a node in a linked list"),
    blurb: "Drop one node and join what was on either side.",
    prompt:
      "Return the values after one deletion. place is \"head\", \"tail\", or \"nth\". For \"nth\", position is 1-based. An empty list stays empty.\n\nDeleting the head moves the head forward. Deleting a later node points the previous node's link at the node after the one you remove.",
    examples: [
      { input: "solve([1, 2, 3, 4], \"head\")", output: "[2, 3, 4]" },
      { input: "solve([1, 2, 3, 4], \"nth\", 2)", output: "[1, 3, 4]" },
    ],
    constraints: ["When place is \"nth\", the position is a real node."],
    hints: ["The tail is the last remaining value.", "Position 1 is the same deletion as the head."],
    approach: "Copy the values, then remove index 0, the last index, or position - 1.",
    starter: "function solve(values, place, position) {\n  \n}\n",
    solution:
      "function solve(values, place, position) {\n  const out = [...values];\n  if (!out.length) return out;\n  if (place === \"head\") out.shift();\n  else if (place === \"tail\") out.pop();\n  else out.splice(position - 1, 1);\n  return out;\n}\n",
    tests: [
      { args: [[1, 2, 3, 4], "head"], expected: [2, 3, 4] },
      { args: [[1, 2, 3, 4], "tail"], expected: [1, 2, 3] },
      { args: [[1, 2, 3, 4], "nth", 2], expected: [1, 3, 4] },
      { args: [[], "head"], expected: [] },
    ],
  }),
  code({
    id: "design-linked-list",
    topicId: "ll-basics",
    title: "Design a linked list",
    difficulty: "medium",
    sheetOrder: 4,
    links: links("Design linked list", lc("design-linked-list")),
    blurb: "Get, insert, and delete by index on your own list.",
    prompt:
      "Simulate a singly linked list. The first call is \"MyLinkedList\". Later calls are \"get\", \"addAtHead\", \"addAtTail\", \"addAtIndex\", and \"deleteAtIndex\". Indexes start at 0.\n\nget returns the value at that index, or -1 when the index is outside the list. addAtIndex does nothing when the index is below 0 or past the length, and it appends when the index equals the length. deleteAtIndex does nothing when the index is invalid. The constructor and every add or delete contribute null.",
    examples: [
      {
        input: "solve([\"MyLinkedList\", \"addAtHead\", \"addAtTail\", \"addAtIndex\", \"get\", \"deleteAtIndex\", \"get\"], [[], [1], [3], [1, 2], [1], [1], [1]])",
        output: "[null, null, null, null, 2, null, 3]",
      },
    ],
    constraints: ["At most 300 calls.", "Values are between 0 and 1000."],
    hints: ["An array of values is enough if every index operation walks from the head in your explanation.", "addAtIndex(length, value) is an append."],
    approach: "Keep the values in order. get reads one index. addAtHead unshifts, addAtTail pushes, and addAtIndex splices only when the index is inside 0 through length. deleteAtIndex removes one slot in that same range.",
    starter: "function solve(ops, args) {\n  \n}\n",
    solution:
      "function solve(ops, args) {\n  const list = [];\n  const out = [];\n  for (let i = 0; i < ops.length; i++) {\n    const op = ops[i];\n    if (op === \"MyLinkedList\") out.push(null);\n    else if (op === \"get\") out.push(args[i][0] >= 0 && args[i][0] < list.length ? list[args[i][0]] : -1);\n    else if (op === \"addAtHead\") { list.unshift(args[i][0]); out.push(null); }\n    else if (op === \"addAtTail\") { list.push(args[i][0]); out.push(null); }\n    else if (op === \"addAtIndex\") {\n      const index = args[i][0];\n      if (index >= 0 && index <= list.length) list.splice(index, 0, args[i][1]);\n      out.push(null);\n    } else {\n      const index = args[i][0];\n      if (index >= 0 && index < list.length) list.splice(index, 1);\n      out.push(null);\n    }\n  }\n  return out;\n}\n",
    tests: [
      {
        args: [["MyLinkedList", "addAtHead", "addAtTail", "addAtIndex", "get", "deleteAtIndex", "get"], [[], [1], [3], [1, 2], [1], [1], [1]]],
        expected: [null, null, null, null, 2, null, 3],
      },
      {
        args: [["MyLinkedList", "addAtIndex", "get"], [[], [1, 5], [0]]],
        expected: [null, null, -1],
      },
    ],
  }),
  code({
    id: "odd-even-list",
    topicId: "ll-basics",
    title: "Odd-even linked list",
    difficulty: "medium",
    sheetOrder: 5,
    links: links("Odd even linked list", lc("odd-even-linked-list")),
    blurb: "Odd positions first, then the even positions, both in their old order.",
    prompt:
      "Positions are 1-based. Return the values with every odd position first, then every even position. Relative order inside each group stays the same.\n\nThe node in position 1 stays the head. The last odd-position node then points at the first even-position node.",
    examples: [
      { input: "solve([1, 2, 3, 4, 5])", output: "[1, 3, 5, 2, 4]" },
      { input: "solve([2, 1, 3, 5, 6, 4, 7])", output: "[2, 3, 6, 7, 1, 5, 4]" },
    ],
    constraints: ["At most 1000 nodes."],
    hints: ["Index 0, 2, 4 are the odd positions.", "Collect the two groups, then join them."],
    approach: "One pass appends even indexes to the odd-position list and odd indexes to the even-position list. Concatenate those two lists.",
    starter: "function solve(values) {\n  \n}\n",
    solution:
      "function solve(values) {\n  const odd = [];\n  const even = [];\n  values.forEach((value, index) => (index % 2 === 0 ? odd : even).push(value));\n  return odd.concat(even);\n}\n",
    tests: [
      { args: [[1, 2, 3, 4, 5]], expected: [1, 3, 5, 2, 4] },
      { args: [[2, 1, 3, 5, 6, 4, 7]], expected: [2, 3, 6, 7, 1, 5, 4] },
      { args: [[1]], expected: [1] },
    ],
  }),
  code({
    id: "list-intersection",
    topicId: "ll-basics",
    title: "Intersection of two linked lists",
    difficulty: "easy",
    sheetOrder: 6,
    links: links("Intersection of two linked lists", lc("intersection-of-two-linked-lists")),
    blurb: "The first node that both lists share.",
    prompt:
      "Each node is [id, value]. Ids are unique, except the shared tail: once the lists meet, every later node uses the same id in both lists. Return the value of the first shared node, walking from the heads, or null if the ids never meet.\n\nThe lists may differ in length. A node is shared only when the id matches, not merely when the value matches.",
    examples: [
      {
        input: "solve([[1, 4], [2, 1], [3, 8], [4, 4], [5, 5]], [[6, 5], [7, 6], [8, 1], [3, 8], [4, 4], [5, 5]])",
        output: "8",
      },
      { input: "solve([[1, 2], [2, 6], [3, 4]], [[4, 1], [5, 5]])", output: "null" },
    ],
    constraints: ["Each list has at most 1000 nodes."],
    hints: ["Put every id from the first list in a set.", "The first id from the second list that is already in the set is the meeting node."],
    approach: "Remember the ids of list A. Walk list B and return the value of the first id that was already seen. If the walk ends, return null.",
    starter: "function solve(listA, listB) {\n  \n}\n",
    solution:
      "function solve(listA, listB) {\n  const ids = new Set(listA.map((node) => node[0]));\n  for (const node of listB) if (ids.has(node[0])) return node[1];\n  return null;\n}\n",
    tests: [
      {
        args: [[[1, 4], [2, 1], [3, 8], [4, 4], [5, 5]], [[6, 5], [7, 6], [8, 1], [3, 8], [4, 4], [5, 5]]],
        expected: 8,
      },
      { args: [[[1, 2], [2, 6], [3, 4]], [[4, 1], [5, 5]]], expected: null },
      { args: [[], [[1, 3]]], expected: null },
    ],
  }),
  code({
    id: "middle-list",
    topicId: "ll-pointers",
    title: "Middle of the linked list",
    difficulty: "easy",
    sheetOrder: 1,
    links: links("Middle of the linked list", lc("middle-of-the-linked-list")),
    blurb: "The second middle when the length is even.",
    prompt:
      "Return the values from the middle node through the tail. When the length is even, there are two middles: return the second one, the one farther from the head.\n\nA slow step of one and a fast step of two land the slow pointer on that node when the fast pointer reaches the end.",
    examples: [
      { input: "solve([1, 2, 3, 4, 5])", output: "[3, 4, 5]" },
      { input: "solve([1, 2, 3, 4, 5, 6])", output: "[4, 5, 6]" },
    ],
    constraints: ["The list has at least one node.", "At most 100 nodes."],
    hints: ["The middle index is floor(length / 2).", "Slice from there through the end."],
    approach: "The second middle sits at index floor(n / 2). Return the suffix that starts there.",
    starter: "function solve(values) {\n  \n}\n",
    solution: "function solve(values) {\n  return values.slice(Math.floor(values.length / 2));\n}\n",
    tests: [
      { args: [[1, 2, 3, 4, 5]], expected: [3, 4, 5] },
      { args: [[1, 2, 3, 4, 5, 6]], expected: [4, 5, 6] },
      { args: [[1]], expected: [1] },
    ],
  }),
  code({
    id: "list-cycle",
    topicId: "ll-pointers",
    title: "Linked list cycle",
    difficulty: "easy",
    sheetOrder: 2,
    links: links("Linked list cycle", lc("linked-list-cycle")),
    blurb: "True when a link eventually repeats a node.",
    prompt:
      "Each node is [value, nextIndex]. nextIndex is the index of the next node, or -1 when the node ends the list. Start at index 0. Return true when the walk revisits an index, and false when it reaches -1.\n\nA cycle does not need to include the head. It only needs some node to be reachable twice.",
    examples: [
      { input: "solve([[3, 1], [2, 2], [0, 3], [-4, 1]])", output: "true" },
      { input: "solve([[1, -1]])", output: "false" },
    ],
    constraints: ["At most 1000 nodes.", "nextIndex is -1 or a valid index."],
    hints: ["A set of visited indexes catches the repeat.", "A fast and a slow walk also meet inside a cycle."],
    approach: "Follow nextIndex from 0. If an index is already in the seen set, there is a cycle. If you hit -1, there is not.",
    starter: "function solve(nodes) {\n  \n}\n",
    solution:
      "function solve(nodes) {\n  const seen = new Set();\n  let index = 0;\n  while (index >= 0 && index < nodes.length) {\n    if (seen.has(index)) return true;\n    seen.add(index);\n    index = nodes[index][1];\n  }\n  return false;\n}\n",
    tests: [
      { args: [[[3, 1], [2, 2], [0, 3], [-4, 1]]], expected: true },
      { args: [[[1, 1], [2, 0]]], expected: true },
      { args: [[[1, -1]]], expected: false },
    ],
  }),
  code({
    id: "list-cycle-ii",
    topicId: "ll-pointers",
    title: "Linked list cycle II",
    difficulty: "medium",
    sheetOrder: 3,
    links: links("Linked list cycle II", lc("linked-list-cycle-ii")),
    blurb: "The index where the cycle begins.",
    prompt:
      "Each node is [value, nextIndex], with -1 for the end. Start at index 0. Return the first index you visit twice. That index is where the cycle starts. Return -1 when the walk ends.\n\nFloyd's two pointers meet inside the cycle. Sending one pointer back to the head, then moving both one step, lands them on this same entrance.",
    examples: [
      { input: "solve([[3, 1], [2, 2], [0, 3], [-4, 1]])", output: "1" },
      { input: "solve([[1, -1]])", output: "-1" },
    ],
    constraints: ["At most 1000 nodes."],
    hints: ["The first repeated index on a walk from the head is the entrance.", "Return -1 if nextIndex runs off the list."],
    approach: "Walk from index 0 and remember every index. The first index that is already remembered is the cycle entrance.",
    starter: "function solve(nodes) {\n  \n}\n",
    solution:
      "function solve(nodes) {\n  const seen = new Set();\n  let index = 0;\n  while (index >= 0 && index < nodes.length) {\n    if (seen.has(index)) return index;\n    seen.add(index);\n    index = nodes[index][1];\n  }\n  return -1;\n}\n",
    tests: [
      { args: [[[3, 1], [2, 2], [0, 3], [-4, 1]]], expected: 1 },
      { args: [[[1, 1], [2, 0]]], expected: 0 },
      { args: [[[1, -1]]], expected: -1 },
    ],
  }),
  code({
    id: "remove-nth-end",
    topicId: "ll-pointers",
    title: "Remove the nth node from the end",
    difficulty: "medium",
    sheetOrder: 4,
    links: links("Remove nth node from end of list", lc("remove-nth-node-from-end-of-list")),
    blurb: "Delete one node counted from the tail.",
    prompt:
      "Remove the nth node from the end and return the remaining values. n is 1-based from the tail, so n = 1 removes the last node. The list has at least n nodes.\n\nA gap of n links between a fast pointer and a slow pointer puts the slow pointer's next node on the one to delete when the fast pointer reaches the end.",
    examples: [
      { input: "solve([1, 2, 3, 4, 5], 2)", output: "[1, 2, 3, 5]" },
      { input: "solve([1], 1)", output: "[]" },
    ],
    constraints: ["1 ≤ n ≤ length ≤ 1000."],
    hints: ["The index from the start is length - n.", "Removing index 0 changes the head."],
    approach: "The target index is length - n. Copy the values and splice that one index out.",
    starter: "function solve(values, n) {\n  \n}\n",
    solution:
      "function solve(values, n) {\n  const out = [...values];\n  out.splice(out.length - n, 1);\n  return out;\n}\n",
    tests: [
      { args: [[1, 2, 3, 4, 5], 2], expected: [1, 2, 3, 5] },
      { args: [[1], 1], expected: [] },
      { args: [[1, 2], 2], expected: [2] },
    ],
  }),
  code({
    id: "reverse-list-sheet",
    topicId: "ll-reversal",
    title: "Reverse a linked list",
    difficulty: "easy",
    sheetOrder: 1,
    links: links("Reverse linked list", lc("reverse-linked-list")),
    blurb: "Every next link turns around.",
    prompt:
      "Return the values in the order a reversed linked list would have. The old tail becomes the head.\n\nThe pointer walk keeps previous, current, and the next node. You point current back at previous before you move forward, or the rest of the chain is lost.",
    examples: [
      { input: "solve([1, 2, 3, 4, 5])", output: "[5, 4, 3, 2, 1]" },
      { input: "solve([])", output: "[]" },
    ],
    constraints: ["At most 1000 nodes."],
    hints: ["Reversing the array of values matches the reversed links.", "A one-node list is already reversed."],
    approach: "Walk the values from both ends and swap, or build a new list by inserting each value at the front.",
    starter: "function solve(values) {\n  \n}\n",
    solution: "function solve(values) {\n  return [...values].reverse();\n}\n",
    tests: [
      { args: [[1, 2, 3, 4, 5]], expected: [5, 4, 3, 2, 1] },
      { args: [[]], expected: [] },
      { args: [[8]], expected: [8] },
    ],
  }),
  code({
    id: "reverse-between",
    topicId: "ll-reversal",
    title: "Reverse the list between two positions",
    difficulty: "medium",
    sheetOrder: 2,
    links: links("Reverse linked list II", lc("reverse-linked-list-ii")),
    blurb: "Only the stretch from left to right turns around.",
    prompt:
      "left and right are 1-based positions, with left ≤ right. Reverse only the nodes in that inclusive range. The nodes outside it stay where they are.\n\nSave the node just before left. Reverse the stretch, then point the saved node at the new front of the stretch and point the old front at the node that used to follow right.",
    examples: [
      { input: "solve([1, 2, 3, 4, 5], 2, 4)", output: "[1, 4, 3, 2, 5]" },
      { input: "solve([5], 1, 1)", output: "[5]" },
    ],
    constraints: ["1 ≤ left ≤ right ≤ length ≤ 500."],
    hints: ["Indexes left - 1 and right - 1 are the ends of the stretch.", "Swap inward until the two ends meet."],
    approach: "Copy the values and swap from index left - 1 toward index right - 1.",
    starter: "function solve(values, left, right) {\n  \n}\n",
    solution:
      "function solve(values, left, right) {\n  const out = [...values];\n  let i = left - 1;\n  let j = right - 1;\n  while (i < j) {\n    const tmp = out[i];\n    out[i] = out[j];\n    out[j] = tmp;\n    i += 1;\n    j -= 1;\n  }\n  return out;\n}\n",
    tests: [
      { args: [[1, 2, 3, 4, 5], 2, 4], expected: [1, 4, 3, 2, 5] },
      { args: [[5], 1, 1], expected: [5] },
      { args: [[1, 2, 3], 1, 3], expected: [3, 2, 1] },
    ],
  }),
  code({
    id: "palindrome-list",
    topicId: "ll-reversal",
    title: "Palindrome linked list",
    difficulty: "easy",
    sheetOrder: 3,
    links: links("Palindrome linked list", lc("palindrome-linked-list")),
    blurb: "The values read the same from the head and from the tail.",
    prompt:
      "Return true when the node values are a palindrome. A one-node list and an empty list are palindromes.\n\nFind the middle, reverse the second half, and compare it with the first half. That uses a constant amount of extra memory on a real list.",
    examples: [
      { input: "solve([1, 2, 2, 1])", output: "true" },
      { input: "solve([1, 2])", output: "false" },
    ],
    constraints: ["At most 1000 nodes."],
    hints: ["Compare index i with index length - 1 - i.", "Stop at the middle."],
    approach: "Two indexes walk inward. Any mismatch is false. If they meet, the list is a palindrome.",
    starter: "function solve(values) {\n  \n}\n",
    solution:
      "function solve(values) {\n  let i = 0;\n  let j = values.length - 1;\n  while (i < j) {\n    if (values[i] !== values[j]) return false;\n    i += 1;\n    j -= 1;\n  }\n  return true;\n}\n",
    tests: [
      { args: [[1, 2, 2, 1]], expected: true },
      { args: [[1, 2]], expected: false },
      { args: [[1]], expected: true },
    ],
  }),
  code({
    id: "twin-sum",
    topicId: "ll-reversal",
    title: "Maximum twin sum",
    difficulty: "medium",
    sheetOrder: 4,
    links: links("Maximum twin sum of a linked list", lc("maximum-twin-sum-of-a-linked-list")),
    blurb: "The largest sum of a node and its mirror from the other end.",
    prompt:
      "The list length is even. The twin of the node at index i is the node at index n - 1 - i. Return the largest twin sum. You only need each pair once, so stop at the middle.\n\nReversing the second half puts each twin beside the walk back from the middle.",
    examples: [
      { input: "solve([5, 4, 2, 1])", output: "6" },
      { input: "solve([4, 2, 2, 3])", output: "7" },
    ],
    constraints: ["Length is even and at least 2.", "At most 1000 nodes."],
    hints: ["Pair index 0 with the last index.", "The answer is the maximum of those sums, not their total."],
    approach: "For i from 0 to n / 2 - 1, add values[i] and values[n - 1 - i]. Keep the maximum.",
    starter: "function solve(values) {\n  \n}\n",
    solution:
      "function solve(values) {\n  let best = 0;\n  const n = values.length;\n  for (let i = 0; i < n / 2; i++) best = Math.max(best, values[i] + values[n - 1 - i]);\n  return best;\n}\n",
    tests: [
      { args: [[5, 4, 2, 1]], expected: 6 },
      { args: [[4, 2, 2, 3]], expected: 7 },
      { args: [[1, 100000]], expected: 100001 },
    ],
  }),
  code({
    id: "reverse-k-group",
    topicId: "ll-reversal",
    title: "Reverse nodes in k-groups",
    difficulty: "hard",
    sheetOrder: 5,
    links: links("Reverse nodes in k-group", lc("reverse-nodes-in-k-group")),
    blurb: "Reverse every full group of k nodes, and leave a short tail alone.",
    prompt:
      "Walk the list in groups of k nodes. Reverse each group that has k nodes. If the final group is shorter than k, leave it in its original order.\n\nk = 1 changes nothing. A group reverses as a unit, then the next group starts at the following node.",
    examples: [
      { input: "solve([1, 2, 3, 4, 5], 2)", output: "[2, 1, 4, 3, 5]" },
      { input: "solve([1, 2, 3, 4, 5], 3)", output: "[3, 2, 1, 4, 5]" },
    ],
    constraints: ["1 ≤ k ≤ length ≤ 500."],
    hints: ["Slice the array in steps of k.", "Reverse a slice only when it contains k values."],
    approach: "Take each window of k values. Reverse it when the window is full, and append a short final window unchanged.",
    starter: "function solve(values, k) {\n  \n}\n",
    solution:
      "function solve(values, k) {\n  const out = [];\n  for (let i = 0; i < values.length; i += k) {\n    const group = values.slice(i, i + k);\n    if (group.length === k) group.reverse();\n    out.push(...group);\n  }\n  return out;\n}\n",
    tests: [
      { args: [[1, 2, 3, 4, 5], 2], expected: [2, 1, 4, 3, 5] },
      { args: [[1, 2, 3, 4, 5], 3], expected: [3, 2, 1, 4, 5] },
      { args: [[1, 2, 3, 4, 5], 1], expected: [1, 2, 3, 4, 5] },
    ],
  }),
  code({
    id: "swap-pairs",
    topicId: "ll-reversal",
    title: "Swap nodes in pairs",
    difficulty: "medium",
    sheetOrder: 6,
    links: links("Swap nodes in pairs", lc("swap-nodes-in-pairs")),
    blurb: "Swap every two neighbors, and leave a final single node.",
    prompt:
      "Swap every pair of nodes and return the values. Node 1 trades with node 2, node 3 with node 4, and so on. A leftover final node stays where it is. An empty list stays empty.\n\nThis is the k-group reversal with k fixed at 2.",
    examples: [
      { input: "solve([1, 2, 3, 4])", output: "[2, 1, 4, 3]" },
      { input: "solve([1])", output: "[1]" },
    ],
    constraints: ["At most 100 nodes."],
    hints: ["Swap indexes 0 and 1, then 2 and 3.", "An odd last index has no partner."],
    approach: "Copy the values and swap each even index with the next index while that next index exists.",
    starter: "function solve(values) {\n  \n}\n",
    solution:
      "function solve(values) {\n  const out = [...values];\n  for (let i = 0; i + 1 < out.length; i += 2) {\n    const tmp = out[i];\n    out[i] = out[i + 1];\n    out[i + 1] = tmp;\n  }\n  return out;\n}\n",
    tests: [
      { args: [[1, 2, 3, 4]], expected: [2, 1, 4, 3] },
      { args: [[]], expected: [] },
      { args: [[1]], expected: [1] },
    ],
  }),
  code({
    id: "rotate-list",
    topicId: "ll-reversal",
    title: "Rotate the list",
    difficulty: "medium",
    sheetOrder: 7,
    links: links("Rotate list", lc("rotate-list")),
    blurb: "Move the last k nodes to the front.",
    prompt:
      "Rotate the list to the right by k places. The last k nodes move in front of the old head, and their order stays the same. k may be larger than the length: only k modulo length places matter. An empty list stays empty.\n\nOn a list you can close it into a ring, walk to the new tail, and break the ring there.",
    examples: [
      { input: "solve([1, 2, 3, 4, 5], 2)", output: "[4, 5, 1, 2, 3]" },
      { input: "solve([0, 1, 2], 4)", output: "[2, 0, 1]" },
    ],
    constraints: ["0 ≤ k ≤ 200.", "At most 500 nodes."],
    hints: ["Reduce k with modulo the length.", "The new head is length - (k modulo length) from the start."],
    approach: "If the list is empty, return it. Let shift be k modulo n. The suffix of length shift becomes the new prefix.",
    starter: "function solve(values, k) {\n  \n}\n",
    solution:
      "function solve(values, k) {\n  if (!values.length) return [];\n  const shift = k % values.length;\n  return values.slice(values.length - shift).concat(values.slice(0, values.length - shift));\n}\n",
    tests: [
      { args: [[1, 2, 3, 4, 5], 2], expected: [4, 5, 1, 2, 3] },
      { args: [[0, 1, 2], 4], expected: [2, 0, 1] },
      { args: [[], 3], expected: [] },
    ],
  }),
  code({
    id: "merge-sorted-lists",
    topicId: "ll-merge",
    title: "Merge two sorted lists",
    difficulty: "easy",
    sheetOrder: 1,
    links: links("Merge two sorted lists", lc("merge-two-sorted-lists")),
    blurb: "One sorted list from two sorted lists.",
    prompt:
      "Both lists are sorted in increasing order. Return one increasing list that contains every value. Either list may be empty.\n\nCompare the two heads, take the smaller one, and repeat. When one list runs out, the rest of the other list is already in order.",
    examples: [
      { input: "solve([1, 2, 4], [1, 3, 4])", output: "[1, 1, 2, 3, 4, 4]" },
      { input: "solve([], [0])", output: "[0]" },
    ],
    constraints: ["Each list has at most 500 nodes."],
    hints: ["Two indexes, one per list.", "Append the smaller current value and advance that index."],
    approach: "Walk both arrays. Push the smaller remaining head. Then append whichever suffix is left.",
    starter: "function solve(a, b) {\n  \n}\n",
    solution:
      "function solve(a, b) {\n  const out = [];\n  let i = 0;\n  let j = 0;\n  while (i < a.length && j < b.length) {\n    if (a[i] <= b[j]) out.push(a[i++]);\n    else out.push(b[j++]);\n  }\n  return out.concat(a.slice(i), b.slice(j));\n}\n",
    tests: [
      { args: [[1, 2, 4], [1, 3, 4]], expected: [1, 1, 2, 3, 4, 4] },
      { args: [[], [0]], expected: [0] },
      { args: [[], []], expected: [] },
    ],
  }),
  code({
    id: "merge-k-lists",
    topicId: "ll-merge",
    title: "Merge k sorted lists",
    difficulty: "hard",
    sheetOrder: 2,
    links: links("Merge k sorted lists", lc("merge-k-sorted-lists")),
    blurb: "The same merge, with k heads instead of two.",
    prompt:
      "lists is an array of increasing lists. Return one increasing list of every value. lists may be empty, and any inner list may be empty.\n\nA heap of the current heads, or merging the lists two at a time, keeps the next smallest value ready.",
    examples: [
      { input: "solve([[1, 4, 5], [1, 3, 4], [2, 6]])", output: "[1, 1, 2, 3, 4, 4, 5, 6]" },
      { input: "solve([])", output: "[]" },
    ],
    constraints: ["At most 100 lists.", "At most 500 nodes in total."],
    hints: ["Each step chooses the smallest list-head that still has a value.", "An empty inner list contributes nothing."],
    approach: "Keep an index per list. Repeatedly take the smallest value among the current heads and advance that list, until every list is exhausted.",
    starter: "function solve(lists) {\n  \n}\n",
    solution:
      "function solve(lists) {\n  const index = lists.map(() => 0);\n  const out = [];\n  while (true) {\n    let best = -1;\n    for (let i = 0; i < lists.length; i++) {\n      if (index[i] < lists[i].length && (best === -1 || lists[i][index[i]] < lists[best][index[best]])) best = i;\n    }\n    if (best === -1) break;\n    out.push(lists[best][index[best]]);\n    index[best] += 1;\n  }\n  return out;\n}\n",
    tests: [
      { args: [[[1, 4, 5], [1, 3, 4], [2, 6]]], expected: [1, 1, 2, 3, 4, 4, 5, 6] },
      { args: [[]], expected: [] },
      { args: [[[]]], expected: [] },
    ],
  }),
  code({
    id: "sort-list",
    topicId: "ll-merge",
    title: "Sort a list",
    difficulty: "medium",
    sheetOrder: 3,
    links: links("Sort list", lc("sort-list")),
    blurb: "Sort the values by splitting, sorting, and merging.",
    prompt:
      "Return the node values in increasing order. The intended list algorithm is merge sort: split at the middle, sort each half, then merge the two sorted halves. The checker compares the sorted values.\n\nA list cannot index the middle in constant time, so the split uses a slow pointer and a fast pointer.",
    examples: [
      { input: "solve([4, 2, 1, 3])", output: "[1, 2, 3, 4]" },
      { input: "solve([-1, 5, 3, 4, 0])", output: "[-1, 0, 3, 4, 5]" },
    ],
    constraints: ["At most 1000 nodes."],
    hints: ["An empty list and a one-node list are sorted.", "Merge two sorted halves the same way as merging two sorted lists."],
    approach: "If the range has fewer than two values, it is sorted. Otherwise sort the left half and the right half, then merge them with two pointers.",
    starter: "function solve(values) {\n  \n}\n",
    solution:
      "function solve(values) {\n  function merge(left, right) {\n    const out = [];\n    let i = 0;\n    let j = 0;\n    while (i < left.length && j < right.length) {\n      if (left[i] <= right[j]) out.push(left[i++]);\n      else out.push(right[j++]);\n    }\n    return out.concat(left.slice(i), right.slice(j));\n  }\n  function sort(list) {\n    if (list.length < 2) return list;\n    const mid = Math.floor(list.length / 2);\n    return merge(sort(list.slice(0, mid)), sort(list.slice(mid)));\n  }\n  return sort(values);\n}\n",
    tests: [
      { args: [[4, 2, 1, 3]], expected: [1, 2, 3, 4] },
      { args: [[-1, 5, 3, 4, 0]], expected: [-1, 0, 3, 4, 5] },
      { args: [[]], expected: [] },
    ],
  }),
  code({
    id: "reorder-list",
    topicId: "ll-merge",
    title: "Reorder the list",
    difficulty: "medium",
    sheetOrder: 4,
    links: links("Reorder list", lc("reorder-list")),
    blurb: "First, last, second, second last, and so on.",
    prompt:
      "Reorder the values to L0, Ln, L1, Ln-1, L2, Ln-2, and so on. A list of one or zero nodes stays as it is.\n\nFind the middle, reverse the second half, then weave one node from each half.",
    examples: [
      { input: "solve([1, 2, 3, 4])", output: "[1, 4, 2, 3]" },
      { input: "solve([1, 2, 3, 4, 5])", output: "[1, 5, 2, 4, 3]" },
    ],
    constraints: ["At most 1000 nodes."],
    hints: ["Take from the front, then from the back, until the two sides meet.", "Do not push the middle twice."],
    approach: "One index starts at the head and one at the tail. Append the left value, then the right value while the indexes differ, and move them inward.",
    starter: "function solve(values) {\n  \n}\n",
    solution:
      "function solve(values) {\n  const out = [];\n  let i = 0;\n  let j = values.length - 1;\n  while (i <= j) {\n    out.push(values[i]);\n    if (i !== j) out.push(values[j]);\n    i += 1;\n    j -= 1;\n  }\n  return out;\n}\n",
    tests: [
      { args: [[1, 2, 3, 4]], expected: [1, 4, 2, 3] },
      { args: [[1, 2, 3, 4, 5]], expected: [1, 5, 2, 4, 3] },
      { args: [[1]], expected: [1] },
    ],
  }),
  code({
    id: "remove-duplicates-list",
    topicId: "ll-merge",
    title: "Remove duplicates from a sorted list",
    difficulty: "easy",
    sheetOrder: 5,
    links: links("Remove duplicates from sorted list", lc("remove-duplicates-from-sorted-list")),
    blurb: "Keep one copy of each value.",
    prompt:
      "The list is sorted. Return the values with each run of duplicates reduced to a single node. Relative order stays the same.\n\nBecause the list is sorted, duplicates are neighbors. A node can skip any next node that still holds the same value.",
    examples: [
      { input: "solve([1, 1, 2])", output: "[1, 2]" },
      { input: "solve([1, 1, 2, 3, 3])", output: "[1, 2, 3]" },
    ],
    constraints: ["At most 300 nodes."],
    hints: ["Append a value only when it differs from the previous one you kept.", "An empty list stays empty."],
    approach: "One pass. Push a value when the output is empty or the last kept value is different.",
    starter: "function solve(values) {\n  \n}\n",
    solution:
      "function solve(values) {\n  const out = [];\n  for (const value of values) if (out[out.length - 1] !== value) out.push(value);\n  return out;\n}\n",
    tests: [
      { args: [[1, 1, 2]], expected: [1, 2] },
      { args: [[1, 1, 2, 3, 3]], expected: [1, 2, 3] },
      { args: [[]], expected: [] },
    ],
  }),
  code({
    id: "remove-duplicates-list-ii",
    topicId: "ll-merge",
    title: "Remove every duplicated value",
    difficulty: "medium",
    sheetOrder: 6,
    links: links("Remove duplicates from sorted list II", lc("remove-duplicates-from-sorted-list-ii")),
    blurb: "Drop a value entirely when it appears more than once.",
    prompt:
      "The list is sorted. Return only the values that appear once. If a value repeats, none of its nodes remain.\n\nA dummy head helps when the first value itself is a duplicate and the real head has to change.",
    examples: [
      { input: "solve([1, 2, 3, 3, 4, 4, 5])", output: "[1, 2, 5]" },
      { input: "solve([1, 1, 1, 2, 3])", output: "[2, 3]" },
    ],
    constraints: ["At most 300 nodes."],
    hints: ["Count the length of each equal run.", "Keep the value only when the run length is 1."],
    approach: "Walk each run of equal neighbors. If the run has one node, keep it. Otherwise skip the whole run.",
    starter: "function solve(values) {\n  \n}\n",
    solution:
      "function solve(values) {\n  const out = [];\n  let i = 0;\n  while (i < values.length) {\n    let j = i;\n    while (j < values.length && values[j] === values[i]) j += 1;\n    if (j === i + 1) out.push(values[i]);\n    i = j;\n  }\n  return out;\n}\n",
    tests: [
      { args: [[1, 2, 3, 3, 4, 4, 5]], expected: [1, 2, 5] },
      { args: [[1, 1, 1, 2, 3]], expected: [2, 3] },
      { args: [[1, 1]], expected: [] },
    ],
  }),
  code({
    id: "partition-list",
    topicId: "ll-merge",
    title: "Partition the list",
    difficulty: "medium",
    sheetOrder: 7,
    links: links("Partition list", lc("partition-list")),
    blurb: "Values below x come first, and the original order of each side stays.",
    prompt:
      "Rearrange the nodes so every value strictly less than x comes before every value greater than or equal to x. Inside each side, keep the original relative order.\n\nBuild two chains, one for values below x and one for the rest, then join the first chain to the second.",
    examples: [
      { input: "solve([1, 4, 3, 2, 5, 2], 3)", output: "[1, 2, 2, 4, 3, 5]" },
      { input: "solve([2, 1], 2)", output: "[1, 2]" },
    ],
    constraints: ["At most 200 nodes."],
    hints: ["Stable means you append, not insert at the front.", "Values equal to x stay on the right side."],
    approach: "One pass appends values below x to a left list and every other value to a right list. Concatenate left then right.",
    starter: "function solve(values, x) {\n  \n}\n",
    solution:
      "function solve(values, x) {\n  const left = [];\n  const right = [];\n  for (const value of values) (value < x ? left : right).push(value);\n  return left.concat(right);\n}\n",
    tests: [
      { args: [[1, 4, 3, 2, 5, 2], 3], expected: [1, 2, 2, 4, 3, 5] },
      { args: [[2, 1], 2], expected: [1, 2] },
      { args: [[1, 2, 3], 4], expected: [1, 2, 3] },
    ],
  }),
  code({
    id: "add-two-numbers",
    topicId: "ll-stack-map",
    title: "Add two numbers",
    difficulty: "medium",
    sheetOrder: 1,
    links: links("Add two numbers", lc("add-two-numbers")),
    blurb: "Digits stored with the ones place at the head.",
    prompt:
      "Each list stores one non-negative integer with the ones digit at the head. Add the two numbers and return the sum in the same order. The result has no leading zero except for the number 0 itself.\n\nAdd one digit position at a time and carry the tens digit into the next node. When one list ends, the other list and the carry may still continue.",
    examples: [
      { input: "solve([2, 4, 3], [5, 6, 4])", output: "[7, 0, 8]", note: "342 + 465 = 807." },
      { input: "solve([0], [0])", output: "[0]" },
    ],
    constraints: ["Each list has 1 to 100 nodes.", "Each digit is 0 through 9."],
    hints: ["Sum the two digits and the carry.", "The digit you store is sum modulo 10, and the next carry is the integer division by 10."],
    approach: "Walk both lists while either list or the carry remains. Push sum % 10 and set the carry to floor(sum / 10). A missing digit counts as 0.",
    starter: "function solve(a, b) {\n  \n}\n",
    solution:
      "function solve(a, b) {\n  const out = [];\n  let carry = 0;\n  let i = 0;\n  while (i < a.length || i < b.length || carry) {\n    const sum = (a[i] || 0) + (b[i] || 0) + carry;\n    out.push(sum % 10);\n    carry = Math.floor(sum / 10);\n    i += 1;\n  }\n  return out;\n}\n",
    tests: [
      { args: [[2, 4, 3], [5, 6, 4]], expected: [7, 0, 8] },
      { args: [[0], [0]], expected: [0] },
      { args: [[9, 9, 9, 9, 9, 9, 9], [9, 9, 9, 9]], expected: [8, 9, 9, 9, 0, 0, 0, 1] },
    ],
  }),
  code({
    id: "add-two-numbers-ii",
    topicId: "ll-stack-map",
    title: "Add two numbers II",
    difficulty: "medium",
    sheetOrder: 2,
    links: links("Add two numbers II", lc("add-two-numbers-ii")),
    blurb: "The head is the most significant digit.",
    prompt:
      "Each list stores a non-negative integer with the highest digit at the head. Add them and return the sum in that same most-significant-digit order. Do not return a leading zero, except for 0 itself.\n\nA stack lets you add from the ones place even though the list points the other way. Reverse both lists, add, then reverse the digits back.",
    examples: [
      { input: "solve([7, 2, 4, 3], [5, 6, 4])", output: "[7, 8, 0, 7]", note: "7243 + 564 = 7807." },
      { input: "solve([0], [0])", output: "[0]" },
    ],
    constraints: ["Each list has 1 to 100 nodes."],
    hints: ["Reversing makes the ones digit the head, which is the other addition problem.", "Reverse the sum again so the highest digit is first."],
    approach: "Reverse both inputs, add with a carry from the ones place, then reverse the digit list. A single zero stays a single zero.",
    starter: "function solve(a, b) {\n  \n}\n",
    solution:
      "function solve(a, b) {\n  const left = [...a].reverse();\n  const right = [...b].reverse();\n  const out = [];\n  let carry = 0;\n  let i = 0;\n  while (i < left.length || i < right.length || carry) {\n    const sum = (left[i] || 0) + (right[i] || 0) + carry;\n    out.push(sum % 10);\n    carry = Math.floor(sum / 10);\n    i += 1;\n  }\n  return out.reverse();\n}\n",
    tests: [
      { args: [[7, 2, 4, 3], [5, 6, 4]], expected: [7, 8, 0, 7] },
      { args: [[2, 4, 3], [5, 6, 4]], expected: [8, 0, 7] },
      { args: [[0], [0]], expected: [0] },
    ],
  }),
  code({
    id: "next-greater-node",
    topicId: "ll-stack-map",
    title: "Next greater node",
    difficulty: "medium",
    sheetOrder: 3,
    links: links("Next greater node in linked list", lc("next-greater-node-in-linked-list")),
    blurb: "The first strictly larger value to the right, or 0.",
    prompt:
      "For each node, find the first node to its right with a strictly larger value. Return those values, using 0 when no later node is larger.\n\nA stack of indexes whose values are still waiting can be resolved when a larger value arrives.",
    examples: [
      { input: "solve([2, 1, 5])", output: "[5, 5, 0]" },
      { input: "solve([2, 7, 4, 3, 5])", output: "[7, 0, 5, 5, 0]" },
    ],
    constraints: ["At most 1000 nodes."],
    hints: ["Walk from the head and keep indexes in decreasing value order.", "When the current value is larger, it is the answer for the indexes you pop."],
    approach: "Start the answer as zeros. A stack holds indexes waiting for a greater value. Pop while the current value is strictly greater, write it into those answer slots, then push the current index.",
    starter: "function solve(values) {\n  \n}\n",
    solution:
      "function solve(values) {\n  const out = Array(values.length).fill(0);\n  const stack = [];\n  for (let i = 0; i < values.length; i++) {\n    while (stack.length && values[stack[stack.length - 1]] < values[i]) out[stack.pop()] = values[i];\n    stack.push(i);\n  }\n  return out;\n}\n",
    tests: [
      { args: [[2, 1, 5]], expected: [5, 5, 0] },
      { args: [[2, 7, 4, 3, 5]], expected: [7, 0, 5, 5, 0] },
      { args: [[1]], expected: [0] },
    ],
  }),
  code({
    id: "remove-list-nodes",
    topicId: "ll-stack-map",
    title: "Remove nodes with a greater node on the right",
    difficulty: "medium",
    sheetOrder: 4,
    links: links("Remove nodes from linked list", lc("remove-nodes-from-linked-list")),
    blurb: "Drop a node when any later node is strictly larger.",
    prompt:
      "Remove every node that has a strictly greater value anywhere to its right. Return the remaining values in their original order. Equal values stay: only a strictly greater later value removes a node.\n\nWalking from the tail, a node survives when it is greater than or equal to every node already kept on its right.",
    examples: [
      { input: "solve([5, 2, 13, 3, 8])", output: "[13, 8]" },
      { input: "solve([1, 1, 1, 1])", output: "[1, 1, 1, 1]" },
    ],
    constraints: ["At most 1000 nodes."],
    hints: ["The rightmost node always stays.", "A node stays when it is at least as large as the maximum already seen to its right."],
    approach: "Scan from the right and track the largest value seen. Keep a node when it is greater than or equal to that maximum, then update the maximum. Reverse the kept nodes back into left-to-right order.",
    starter: "function solve(values) {\n  \n}\n",
    solution:
      "function solve(values) {\n  const kept = [];\n  let max = -1;\n  for (let i = values.length - 1; i >= 0; i--) {\n    if (values[i] >= max) {\n      kept.push(values[i]);\n      max = values[i];\n    }\n  }\n  return kept.reverse();\n}\n",
    tests: [
      { args: [[5, 2, 13, 3, 8]], expected: [13, 8] },
      { args: [[1, 1, 1, 1]], expected: [1, 1, 1, 1] },
      { args: [[5, 4, 3]], expected: [5, 4, 3] },
    ],
  }),
  code({
    id: "copy-random-list",
    topicId: "ll-stack-map",
    title: "Copy a list with random pointers",
    difficulty: "medium",
    sheetOrder: 5,
    links: links("Copy list with random pointer", lc("copy-list-with-random-pointer")),
    blurb: "A new list with the same values and the same random links.",
    prompt:
      "Each node is [value, randomIndex]. randomIndex is the index of the node its random pointer selects, or null when random points nowhere. Return a new list in the same encoding. The copy has the same length, the same values, and the same random indexes.\n\nBuild the new nodes first, then set each random pointer. A map from the old node to its copy is the usual way to do the second pass. Weaving the copy beside the original node avoids the map.",
    examples: [
      {
        input: "solve([[7, null], [13, 0], [11, 4], [10, 2], [1, 0]])",
        output: "[[7, null], [13, 0], [11, 4], [10, 2], [1, 0]]",
      },
    ],
    constraints: ["At most 1000 nodes.", "randomIndex is null or a valid index."],
    hints: ["Copy the value first.", "The random index is already the position, so the copy stores that same index."],
    approach: "Create a new pair for every node. The random index refers to a position, and that position means the same node in the copied list.",
    starter: "function solve(nodes) {\n  \n}\n",
    solution: "function solve(nodes) {\n  return nodes.map((node) => [node[0], node[1]]);\n}\n",
    tests: [
      { args: [[[7, null], [13, 0], [11, 4], [10, 2], [1, 0]]], expected: [[7, null], [13, 0], [11, 4], [10, 2], [1, 0]] },
      { args: [[[1, 1], [2, 1]]], expected: [[1, 1], [2, 1]] },
      { args: [[]], expected: [] },
    ],
  }),
  code({
    id: "implement-dll",
    topicId: "dll-basics",
    title: "Implement a doubly linked list",
    difficulty: "easy",
    sheetOrder: 1,
    links: links("Implement a doubly linked list"),
    blurb: "Insert and delete at either end, then read both directions.",
    prompt:
      "Simulate a doubly linked list. The first call is \"DLL\". Later calls are \"insertFront\", \"insertBack\", \"deleteFront\", \"deleteBack\", \"forward\", and \"backward\".\n\nAn insert or delete contributes null. Deleting an empty list does nothing. forward returns the values from the head to the tail. backward returns them from the tail to the head. Every insert and delete updates both the next link and the prev link.",
    examples: [
      {
        input: "solve([\"DLL\", \"insertBack\", \"insertBack\", \"insertFront\", \"forward\", \"backward\"], [[], [1], [2], [0], [], []])",
        output: "[null, null, null, null, [0, 1, 2], [2, 1, 0]]",
      },
    ],
    constraints: ["At most 300 calls."],
    hints: ["Keep both a head and a tail.", "insertFront on an empty list sets head and tail to the same node."],
    approach: "Each node stores a value, prev, and next. insertFront and insertBack rewire the end they touch. deleteFront and deleteBack move that end and clear the neighbor's back link. The two walks follow next or prev.",
    starter: "function solve(ops, args) {\n  \n}\n",
    solution:
      "function solve(ops, args) {\n  let head = null;\n  let tail = null;\n  const out = [];\n  const walk = (start, step) => {\n    const values = [];\n    let node = start;\n    while (node) {\n      values.push(node.v);\n      node = node[step];\n    }\n    return values;\n  };\n  for (let i = 0; i < ops.length; i++) {\n    const op = ops[i];\n    if (op === \"DLL\") out.push(null);\n    else if (op === \"insertFront\" || op === \"insertBack\") {\n      const node = { v: args[i][0], prev: null, next: null };\n      if (!head) head = tail = node;\n      else if (op === \"insertFront\") { node.next = head; head.prev = node; head = node; }\n      else { node.prev = tail; tail.next = node; tail = node; }\n      out.push(null);\n    } else if (op === \"deleteFront\") {\n      if (head) { head = head.next; if (head) head.prev = null; else tail = null; }\n      out.push(null);\n    } else if (op === \"deleteBack\") {\n      if (tail) { tail = tail.prev; if (tail) tail.next = null; else head = null; }\n      out.push(null);\n    } else if (op === \"forward\") out.push(walk(head, \"next\"));\n    else out.push(walk(tail, \"prev\"));\n  }\n  return out;\n}\n",
    tests: [
      {
        args: [["DLL", "insertBack", "insertBack", "insertFront", "forward", "backward"], [[], [1], [2], [0], [], []]],
        expected: [null, null, null, null, [0, 1, 2], [2, 1, 0]],
      },
      {
        args: [["DLL", "deleteFront", "insertFront", "deleteBack", "forward"], [[], [], [4], [], []]],
        expected: [null, null, null, null, []],
      },
    ],
  }),
  code({
    id: "insert-dll",
    topicId: "dll-basics",
    title: "Insert a node in a doubly linked list",
    difficulty: "easy",
    sheetOrder: 2,
    links: links("Insert a node in a doubly linked list"),
    blurb: "Place a value at a 1-based position and repair both directions.",
    prompt:
      "position is 1-based. Return the values after inserting value at that position. Position 1 is the new head. A position one past the end appends.\n\nThe new node's next and prev both have to be set, and the neighbors on each side have to point back at it.",
    examples: [
      { input: "solve([1, 2, 4], 3, 3)", output: "[1, 2, 3, 4]" },
      { input: "solve([1, 2], 1, 0)", output: "[0, 1, 2]" },
    ],
    constraints: ["1 ≤ position ≤ length + 1."],
    hints: ["The value order is the same as a singly linked insert.", "The extra work on a real node is the prev link."],
    approach: "Copy the values and splice value in at index position - 1. On paper, also set the four links around that slot.",
    starter: "function solve(values, position, value) {\n  \n}\n",
    solution:
      "function solve(values, position, value) {\n  const out = [...values];\n  out.splice(position - 1, 0, value);\n  return out;\n}\n",
    tests: [
      { args: [[1, 2, 4], 3, 3], expected: [1, 2, 3, 4] },
      { args: [[1, 2], 1, 0], expected: [0, 1, 2] },
      { args: [[1], 2, 9], expected: [1, 9] },
    ],
  }),
  code({
    id: "delete-dll",
    topicId: "dll-basics",
    title: "Delete a node from a doubly linked list",
    difficulty: "easy",
    sheetOrder: 3,
    links: links("Delete a node in a doubly linked list"),
    blurb: "Remove a 1-based position and join its two neighbors.",
    prompt:
      "position is 1-based and always names a real node. Return the values after that node is removed.\n\nThe previous node's next link and the next node's prev link both skip the removed node. Deleting the head or the tail also moves that end pointer.",
    examples: [
      { input: "solve([1, 2, 3, 4], 2)", output: "[1, 3, 4]" },
      { input: "solve([1, 2, 3], 1)", output: "[2, 3]" },
    ],
    constraints: ["The list is not empty.", "1 ≤ position ≤ length."],
    hints: ["Index position - 1 is the node to drop.", "The remaining values stay in their old order."],
    approach: "Copy the values and splice out one index. The neighbor links on a real node are what that splice represents.",
    starter: "function solve(values, position) {\n  \n}\n",
    solution:
      "function solve(values, position) {\n  const out = [...values];\n  out.splice(position - 1, 1);\n  return out;\n}\n",
    tests: [
      { args: [[1, 2, 3, 4], 2], expected: [1, 3, 4] },
      { args: [[1, 2, 3], 1], expected: [2, 3] },
      { args: [[1, 2, 3], 3], expected: [1, 2] },
    ],
  }),
  code({
    id: "reverse-dll",
    topicId: "dll-basics",
    title: "Reverse a doubly linked list",
    difficulty: "easy",
    sheetOrder: 4,
    links: links("Reverse a doubly linked list"),
    blurb: "Swap next and prev on every node, then swap the ends.",
    prompt:
      "Return the values after the doubly linked list is reversed. The old tail is the new head.\n\nOn each node, swap the next and prev links. After the walk, the old tail is the head and the old head is the tail.",
    examples: [
      { input: "solve([1, 2, 3, 4])", output: "[4, 3, 2, 1]" },
      { input: "solve([8])", output: "[8]" },
    ],
    constraints: ["At most 1000 nodes."],
    hints: ["The value order is a plain reversal.", "An empty list stays empty."],
    approach: "Reverse the value order. That is the order you get after swapping next and prev on every node and moving the head to the old tail.",
    starter: "function solve(values) {\n  \n}\n",
    solution: "function solve(values) {\n  return [...values].reverse();\n}\n",
    tests: [
      { args: [[1, 2, 3, 4]], expected: [4, 3, 2, 1] },
      { args: [[8]], expected: [8] },
      { args: [[]], expected: [] },
    ],
  }),
  code({
    id: "lru-cache",
    topicId: "dll-basics",
    title: "LRU cache",
    difficulty: "medium",
    sheetOrder: 5,
    links: links("LRU cache", lc("lru-cache")),
    blurb: "Drop the least recently used key when the cache is full.",
    prompt:
      "Simulate an LRU cache. The first call is \"LRUCache\" with the capacity. Later calls are \"get\" and \"put\".\n\nget returns the value, or -1 when the key is missing, and it marks that key as just used. put stores the key. If the key already exists, replace the value and mark it as just used. If the key is new and the cache is at capacity, evict the least recently used key first. The constructor and every put contribute null.",
    examples: [
      {
        input: "solve([\"LRUCache\", \"put\", \"put\", \"get\", \"put\", \"get\", \"put\", \"get\", \"get\", \"get\"], [[2], [1, 1], [2, 2], [1], [3, 3], [2], [4, 4], [1], [3], [4]])",
        output: "[null, null, null, 1, null, -1, null, -1, 3, 4]",
      },
    ],
    constraints: ["Capacity is at least 1.", "At most 300 calls."],
    hints: ["A map remembers insertion order. Delete and reinsert a key to mark it as newest.", "The first key in that map is the least recently used."],
    approach: "A map from key to value, ordered by use. get and put delete the key and set it again so it becomes the newest. Before a new key overflows the capacity, delete the oldest key.",
    starter: "function solve(ops, args) {\n  \n}\n",
    solution:
      "function solve(ops, args) {\n  let cap = 0;\n  const map = new Map();\n  const out = [];\n  const touch = (key, value) => { map.delete(key); map.set(key, value); };\n  for (let i = 0; i < ops.length; i++) {\n    if (ops[i] === \"LRUCache\") { cap = args[i][0]; map.clear(); out.push(null); }\n    else if (ops[i] === \"get\") {\n      const key = args[i][0];\n      if (!map.has(key)) out.push(-1);\n      else { const value = map.get(key); touch(key, value); out.push(value); }\n    } else {\n      const [key, value] = args[i];\n      if (map.has(key)) map.delete(key);\n      else if (map.size === cap) map.delete(map.keys().next().value);\n      map.set(key, value);\n      out.push(null);\n    }\n  }\n  return out;\n}\n",
    tests: [
      {
        args: [["LRUCache", "put", "put", "get", "put", "get", "put", "get", "get", "get"], [[2], [1, 1], [2, 2], [1], [3, 3], [2], [4, 4], [1], [3], [4]]],
        expected: [null, null, null, 1, null, -1, null, -1, 3, 4],
      },
    ],
  }),
  code({
    id: "lfu-cache",
    topicId: "dll-basics",
    title: "LFU cache",
    difficulty: "hard",
    sheetOrder: 6,
    links: links("LFU cache", lc("lfu-cache")),
    blurb: "Drop the least frequently used key, and the older one when the counts tie.",
    prompt:
      "Simulate an LFU cache. The first call is \"LFUCache\" with the capacity. Later calls are \"get\" and \"put\".\n\nget returns the value, or -1 when the key is absent, and counts as one use. put inserts or replaces a key and also counts as one use. When the cache is full and the key is new, evict the least frequently used key. If several keys share that lowest count, evict the one that was used least recently. The constructor and every put contribute null.",
    examples: [
      {
        input: "solve([\"LFUCache\", \"put\", \"put\", \"get\", \"put\", \"get\", \"get\", \"put\", \"get\", \"get\", \"get\"], [[2], [1, 1], [2, 2], [1], [3, 3], [2], [3], [4, 4], [1], [3], [4]])",
        output: "[null, null, null, 1, null, -1, 3, null, -1, 3, 4]",
      },
    ],
    constraints: ["Capacity is at least 0.", "At most 300 calls."],
    hints: ["Group keys by frequency, and keep each group in recent-use order.", "A new key starts at frequency 1, so the minimum frequency becomes 1."],
    approach: "Map each key to its frequency, and map each frequency to an ordered map of keys. Raising a frequency moves the key into the next bucket. Evict the oldest key in the lowest frequency bucket.",
    starter: "function solve(ops, args) {\n  \n}\n",
    solution:
      "function solve(ops, args) {\n  const cap = args[0][0];\n  const freq = new Map();\n  const buckets = new Map();\n  let min = 0;\n  const out = [];\n  const bump = (key, value) => {\n    const current = freq.get(key);\n    const bucket = buckets.get(current);\n    bucket.delete(key);\n    if (bucket.size === 0) {\n      buckets.delete(current);\n      if (min === current) min = current + 1;\n    }\n    const next = current + 1;\n    freq.set(key, next);\n    if (!buckets.has(next)) buckets.set(next, new Map());\n    buckets.get(next).set(key, value);\n  };\n  for (let i = 0; i < ops.length; i++) {\n    if (ops[i] === \"LFUCache\") out.push(null);\n    else if (ops[i] === \"get\") {\n      const key = args[i][0];\n      if (!freq.has(key)) out.push(-1);\n      else {\n        const value = buckets.get(freq.get(key)).get(key);\n        bump(key, value);\n        out.push(value);\n      }\n    } else {\n      const [key, value] = args[i];\n      if (cap === 0) { out.push(null); continue; }\n      if (freq.has(key)) bump(key, value);\n      else {\n        if (freq.size === cap) {\n          const bucket = buckets.get(min);\n          const evict = bucket.keys().next().value;\n          bucket.delete(evict);\n          if (bucket.size === 0) buckets.delete(min);\n          freq.delete(evict);\n        }\n        freq.set(key, 1);\n        if (!buckets.has(1)) buckets.set(1, new Map());\n        buckets.get(1).set(key, value);\n        min = 1;\n      }\n      out.push(null);\n    }\n  }\n  return out;\n}\n",
    tests: [
      {
        args: [["LFUCache", "put", "put", "get", "put", "get", "get", "put", "get", "get", "get"], [[2], [1, 1], [2, 2], [1], [3, 3], [2], [3], [4, 4], [1], [3], [4]]],
        expected: [null, null, null, 1, null, -1, 3, null, -1, 3, 4],
      },
      { args: [["LFUCache", "put", "get"], [[0], [0, 0], [0]]], expected: [null, null, -1] },
    ],
  }),
  code({
    id: "merge-sorted-dll",
    topicId: "dll-reorder",
    title: "Merge two sorted doubly linked lists",
    difficulty: "medium",
    sheetOrder: 1,
    links: links("Merge two sorted doubly linked lists"),
    blurb: "One sorted chain, with both directions repaired.",
    prompt:
      "Both lists are sorted in increasing order. Return one increasing list of every value. On a doubly linked list, each chosen node also sets its prev link to the node placed just before it.\n\nThe value order is the same merge as two sorted singly linked lists. The extra step is the back link.",
    examples: [
      { input: "solve([1, 3, 5], [2, 4, 6])", output: "[1, 2, 3, 4, 5, 6]" },
      { input: "solve([], [1, 2])", output: "[1, 2]" },
    ],
    constraints: ["Each list has at most 500 nodes."],
    hints: ["Always take the smaller current head.", "Append the leftover suffix at the end."],
    approach: "Two pointers merge the values in order. As each node is attached, its prev points at the previous survivor and that node's next points forward.",
    starter: "function solve(a, b) {\n  \n}\n",
    solution:
      "function solve(a, b) {\n  const out = [];\n  let i = 0;\n  let j = 0;\n  while (i < a.length && j < b.length) {\n    if (a[i] <= b[j]) out.push(a[i++]);\n    else out.push(b[j++]);\n  }\n  return out.concat(a.slice(i), b.slice(j));\n}\n",
    tests: [
      { args: [[1, 3, 5], [2, 4, 6]], expected: [1, 2, 3, 4, 5, 6] },
      { args: [[], [1, 2]], expected: [1, 2] },
      { args: [[1], []], expected: [1] },
    ],
  }),
  code({
    id: "flatten-dll",
    topicId: "dll-reorder",
    title: "Flatten a multilevel doubly linked list",
    difficulty: "medium",
    sheetOrder: 2,
    links: links("Flatten a multilevel doubly linked list", lc("flatten-a-multilevel-doubly-linked-list")),
    blurb: "A child list is spliced in before the node's next sibling.",
    prompt:
      "The list is nested. Each node is [value, child]. child is null, or another list of the same kind. Siblings are the nodes in one list, in order. Return the flattened values.\n\nWhen a node has a child, that whole child chain comes immediately after the node and before its next sibling. The child walk is itself flattened. On the real nodes, the child pointers end up null and the prev links follow the new order.",
    examples: [
      {
        input: "solve([[1, null], [2, [[7, null], [8, [[11, null], [12, null]]], [9, null], [10, null]]], [3, null], [4, null], [5, null], [6, null]])",
        output: "[1, 2, 7, 8, 11, 12, 9, 10, 3, 4, 5, 6]",
      },
    ],
    constraints: ["At most 1000 nodes across every level."],
    hints: ["Write the node, then its flattened child, then continue with the next sibling.", "A null child adds nothing."],
    approach: "Walk each sibling list. Append the value, and if the child list exists, flatten it before moving to the next sibling.",
    starter: "function solve(nodes) {\n  \n}\n",
    solution:
      "function solve(nodes) {\n  const out = [];\n  const walk = (list) => {\n    if (!list) return;\n    for (const [value, child] of list) {\n      out.push(value);\n      if (child) walk(child);\n    }\n  };\n  walk(nodes);\n  return out;\n}\n",
    tests: [
      {
        args: [[[1, null], [2, [[7, null], [8, [[11, null], [12, null]]], [9, null], [10, null]]], [3, null], [4, null], [5, null], [6, null]]],
        expected: [1, 2, 7, 8, 11, 12, 9, 10, 3, 4, 5, 6],
      },
      { args: [[[1, [[2, null], [3, null]]], [4, null]]], expected: [1, 2, 3, 4] },
      { args: [[]], expected: [] },
    ],
  }),
  code({
    id: "dll-to-tree",
    topicId: "dll-reorder",
    title: "Convert a doubly linked list to a binary tree",
    difficulty: "medium",
    sheetOrder: 3,
    links: links("Convert a doubly linked list to a binary tree"),
    blurb: "A balanced tree whose inorder walk is the list.",
    prompt:
      "values is a sorted doubly linked list, head to tail. Build a height-balanced binary search tree whose inorder walk is exactly that list. Return the level-order values. Use null for a missing child, and do not leave trailing nulls after the last real node.\n\nThe middle value is the root. The left list becomes the left subtree and the right list becomes the right subtree, by the same rule.",
    examples: [
      { input: "solve([1, 2, 3, 4, 5, 6, 7])", output: "[4, 2, 6, 1, 3, 5, 7]" },
      { input: "solve([1, 2, 3, 4, 5])", output: "[3, 1, 4, null, 2, null, 5]" },
    ],
    constraints: ["At most 1000 nodes.", "The values are strictly increasing."],
    hints: ["The root index is the middle of the current range.", "Level order can be a queue of nodes, pushing a null child only when its sibling exists."],
    approach: "Recursively pick the middle index as the root and build the two sides from the ranges beside it. Then read the tree level by level, trimming nulls that sit past the last value.",
    starter: "function solve(values) {\n  \n}\n",
    solution:
      "function solve(values) {\n  function build(lo, hi) {\n    if (lo > hi) return null;\n    const mid = Math.floor((lo + hi) / 2);\n    return { v: values[mid], left: build(lo, mid - 1), right: build(mid + 1, hi) };\n  }\n  const root = build(0, values.length - 1);\n  if (!root) return [];\n  const out = [];\n  const queue = [root];\n  while (queue.length) {\n    const node = queue.shift();\n    if (!node) { out.push(null); continue; }\n    out.push(node.v);\n    if (node.left || node.right) {\n      queue.push(node.left);\n      queue.push(node.right);\n    }\n  }\n  while (out.length && out[out.length - 1] === null) out.pop();\n  return out;\n}\n",
    tests: [
      { args: [[1, 2, 3, 4, 5, 6, 7]], expected: [4, 2, 6, 1, 3, 5, 7] },
      { args: [[1, 2, 3, 4, 5]], expected: [3, 1, 4, null, 2, null, 5] },
      { args: [[1, 2, 3]], expected: [2, 1, 3] },
    ],
  }),
  code({
    id: "majority-element",
    topicId: "hash-frequency",
    title: "Majority element",
    difficulty: "easy",
    sheetOrder: 1,
    links: links("Majority element", lc("majority-element")),
    blurb: "The value that fills more than half of the array.",
    prompt:
      "Return the value that appears more than n / 2 times. The problem promises that one such value exists.\n\nA frequency map works. Boyer-Moore keeps a single candidate and a count: a different value cancels one copy of the candidate, and the majority value is the one that cannot be cancelled away.",
    examples: [
      { input: "solve([3, 2, 3])", output: "3" },
      { input: "solve([2, 2, 1, 1, 1, 2, 2])", output: "2" },
    ],
    constraints: ["1 ≤ n ≤ 1000.", "A majority element always exists."],
    hints: ["Count with a map and return the key whose count exceeds n / 2.", "Or keep one candidate and decrement when the value differs."],
    approach: "One pass. When the count is 0, take the current value as the candidate. Add 1 when the value matches and subtract 1 when it does not. The surviving candidate is the majority.",
    starter: "function solve(nums) {\n  \n}\n",
    solution:
      "function solve(nums) {\n  let count = 0;\n  let candidate = null;\n  for (const value of nums) {\n    if (count === 0) candidate = value;\n    count += value === candidate ? 1 : -1;\n  }\n  return candidate;\n}\n",
    tests: [
      { args: [[3, 2, 3]], expected: 3 },
      { args: [[2, 2, 1, 1, 1, 2, 2]], expected: 2 },
      { args: [[1]], expected: 1 },
    ],
  }),
  code({
    id: "top-k-frequent",
    topicId: "hash-frequency",
    title: "Top k frequent elements",
    difficulty: "medium",
    sheetOrder: 2,
    links: links("Top k frequent elements", lc("top-k-frequent-elements")),
    blurb: "The k values that appear most often.",
    prompt:
      "Return the k values that appear most often. Order them by frequency, highest first. When two values share a frequency, the smaller value comes first. The set of k values is unique for these tests once that tie rule is applied.\n\nCount with a map, then pick the k best counts. A heap of size k avoids sorting every distinct value when k is small.",
    examples: [
      { input: "solve([1, 1, 1, 2, 2, 3], 2)", output: "[1, 2]" },
      { input: "solve([4, 4, 3, 3, 2], 2)", output: "[3, 4]" },
    ],
    constraints: ["1 ≤ k ≤ the number of distinct values.", "At most 1000 numbers."],
    hints: ["A map from value to count is the first pass.", "Sort the entries by count descending, then by value ascending."],
    approach: "Count every value. Sort the entries by frequency descending and, for a tie, by the number ascending. Return the first k keys.",
    starter: "function solve(nums, k) {\n  \n}\n",
    solution:
      "function solve(nums, k) {\n  const count = new Map();\n  for (const value of nums) count.set(value, (count.get(value) || 0) + 1);\n  return [...count.entries()].sort((a, b) => b[1] - a[1] || a[0] - b[0]).slice(0, k).map((entry) => entry[0]);\n}\n",
    tests: [
      { args: [[1, 1, 1, 2, 2, 3], 2], expected: [1, 2] },
      { args: [[4, 4, 3, 3, 2], 2], expected: [3, 4] },
      { args: [[1], 1], expected: [1] },
    ],
  }),
  code({
    id: "sort-by-frequency",
    topicId: "hash-frequency",
    title: "Sort characters by frequency",
    difficulty: "medium",
    sheetOrder: 3,
    links: links("Sort characters by frequency", lc("sort-characters-by-frequency")),
    blurb: "Higher frequency first, and a fixed order when the counts match.",
    prompt:
      "Return a new string with the characters sorted by frequency, highest first. When two characters have the same frequency, the one with the smaller character code comes first. Case matters: \"A\" and \"a\" are different characters.\n\nCount first. The sort key is the count, then the character.",
    examples: [
      { input: "solve(\"tree\")", output: "\"eert\"" },
      { input: "solve(\"Aabb\")", output: "\"bbAa\"" },
    ],
    constraints: ["The string has at most 1000 characters."],
    hints: ["A map from character to count.", "Sort the characters, not the unique keys only, or repeat each key by its count after the unique keys are ordered."],
    approach: "Count the characters. Sort a copy of the string by count descending and character code ascending, then join it.",
    starter: "function solve(text) {\n  \n}\n",
    solution:
      "function solve(text) {\n  const count = new Map();\n  for (const ch of text) count.set(ch, (count.get(ch) || 0) + 1);\n  return [...text].sort((a, b) => count.get(b) - count.get(a) || a.charCodeAt(0) - b.charCodeAt(0)).join(\"\");\n}\n",
    tests: [
      { args: ["tree"], expected: "eert" },
      { args: ["cccaaa"], expected: "aaaccc" },
      { args: ["Aabb"], expected: "bbAa" },
    ],
  }),
  code({
    id: "task-scheduler",
    topicId: "hash-frequency",
    title: "Task scheduler",
    difficulty: "medium",
    sheetOrder: 4,
    links: links("Task scheduler", lc("task-scheduler")),
    blurb: "The same task must wait n idle slots before it runs again.",
    prompt:
      "tasks[i] is a task id. Running the same id again requires at least n other slots between the two runs. A slot can be a different task or idle. Return the minimum number of slots needed to finish every task. The order of different ids is yours to choose.\n\nThe most frequent task sets the frame. Its copies need (count - 1) gaps of n + 1 slots, plus one slot for every task that is equally frequent.",
    examples: [
      { input: "solve([\"A\", \"A\", \"A\", \"B\", \"B\", \"B\"], 2)", output: "8", note: "A B idle, A B idle, A B." },
      { input: "solve([\"A\", \"A\", \"A\", \"B\", \"B\", \"B\"], 0)", output: "6" },
    ],
    constraints: ["1 ≤ tasks.length ≤ 1000.", "0 ≤ n ≤ 100."],
    hints: ["Count each id.", "The answer is at least the number of tasks, because idle slots are the only extra."],
    approach: "Let max be the highest frequency and same be how many ids share it. The framed length is (max - 1) * (n + 1) + same. Return the larger of that length and the number of tasks.",
    starter: "function solve(tasks, n) {\n  \n}\n",
    solution:
      "function solve(tasks, n) {\n  const count = new Map();\n  for (const task of tasks) count.set(task, (count.get(task) || 0) + 1);\n  let max = 0;\n  for (const value of count.values()) max = Math.max(max, value);\n  let same = 0;\n  for (const value of count.values()) if (value === max) same += 1;\n  return Math.max(tasks.length, (max - 1) * (n + 1) + same);\n}\n",
    tests: [
      { args: [["A", "A", "A", "B", "B", "B"], 2], expected: 8 },
      { args: [["A", "A", "A", "B", "B", "B"], 0], expected: 6 },
      { args: [["A", "A", "A", "A", "A", "A", "B", "C", "D", "E", "F", "G"], 2], expected: 16 },
    ],
  }),
  code({
    id: "count-subarrays-sum-k",
    topicId: "hash-prefix",
    title: "Count subarrays with sum k",
    difficulty: "medium",
    sheetOrder: 1,
    links: links("Subarray sum equals k", lc("subarray-sum-equals-k")),
    blurb: "How many slices add up to k, remembered in a map of prefixes.",
    prompt:
      "Return the number of contiguous subarrays whose values add up to k. The array may contain negatives and zeros, so growing and shrinking a window is not enough.\n\nIf prefix[j] - prefix[i] = k, the slice after i and through j sums to k. A map from a prefix sum to how many times it has occurred answers that in one pass. Store the empty prefix 0 once, before the walk, so a slice that starts at index 0 is counted.",
    examples: [
      { input: "solve([1, 1, 1], 2)", output: "2" },
      { input: "solve([1, 2, 3], 3)", output: "2", note: "[1, 2] and [3]." },
    ],
    constraints: ["1 ≤ nums.length ≤ 1000."],
    hints: ["Add the current number to a running sum first.", "The number of slices ending here is how many times sum - k was seen."],
    approach: "Keep a map that starts with 0 seen once. For each number, add it to the running sum, add the count of sum - k to the answer, then record the new sum.",
    starter: "function solve(nums, k) {\n  \n}\n",
    solution:
      "function solve(nums, k) {\n  const seen = new Map([[0, 1]]);\n  let sum = 0;\n  let ans = 0;\n  for (const value of nums) {\n    sum += value;\n    ans += seen.get(sum - k) || 0;\n    seen.set(sum, (seen.get(sum) || 0) + 1);\n  }\n  return ans;\n}\n",
    tests: [
      { args: [[1, 1, 1], 2], expected: 2 },
      { args: [[1, 2, 3], 3], expected: 2 },
      { args: [[1, -1, 0], 0], expected: 3 },
    ],
  }),
];
