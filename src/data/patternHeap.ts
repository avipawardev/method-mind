import { code, links } from "./sheetUtil";

const lc = (slug: string) => `https://leetcode.com/problems/${slug}/`;

export const patternHeap = [
  code({
    id: "implement-priority-queue",
    topicId: "heap-impl",
    title: "Implement a priority queue",
    difficulty: "easy",
    sheetOrder: 1,
    links: links("Implement priority queue"),
    blurb: "A queue that always removes the smallest value next.",
    prompt:
      "Build a min priority queue and run the operations in order. \"push\" takes one number and returns null. \"pop\" removes and returns the smallest value, or null when the queue is empty. \"peek\" returns the smallest value without removing it, or null when empty. \"size\" returns how many values are stored.\n\nReturn one result per operation. The smallest value is the one that leaves first, even if it was not pushed first.",
    examples: [{ input: "solve([\"push\", \"push\", \"push\", \"pop\", \"peek\", \"size\"], [[3], [1], [2], [], [], []])", output: "[null, null, null, 1, 2, 2]" }],
    constraints: ["At most 1000 operations."],
    hints: ["A heap keeps the smallest value at the front.", "After a push or a pop, bubble that value until the parent is smaller."],
    approach: "Store values in a binary min-heap. Push sifts up. Pop swaps the last value into the root and sifts down. Peek and size only read the structure.",
    starter: "function solve(ops, args) {\n  \n}\n",
    solution:
      "function solve(ops, args) {\n  const heap = [];\n  const siftUp = (i) => { while (i && heap[i] < heap[(i - 1) >> 1]) { const p = (i - 1) >> 1; [heap[i], heap[p]] = [heap[p], heap[i]]; i = p; } };\n  const siftDown = (i) => { for (;;) { let s = i; const l = i * 2 + 1; const r = l + 1; if (l < heap.length && heap[l] < heap[s]) s = l; if (r < heap.length && heap[r] < heap[s]) s = r; if (s === i) break; [heap[i], heap[s]] = [heap[s], heap[i]]; i = s; } };\n  return ops.map((op, index) => {\n    if (op === 'push') { heap.push(args[index][0]); siftUp(heap.length - 1); return null; }\n    if (op === 'pop') { if (!heap.length) return null; const top = heap[0]; heap[0] = heap[heap.length - 1]; heap.pop(); if (heap.length) siftDown(0); return top; }\n    if (op === 'peek') return heap.length ? heap[0] : null;\n    return heap.length;\n  });\n}\n",
    tests: [
      { args: [["push", "push", "push", "pop", "peek", "size"], [[3], [1], [2], [], [], []]], expected: [null, null, null, 1, 2, 2] },
      { args: [["pop", "peek"], [[], []]], expected: [null, null] },
    ],
  }),
  code({
    id: "implement-min-heap",
    topicId: "heap-impl",
    title: "Implement a min heap",
    difficulty: "medium",
    sheetOrder: 2,
    links: links("Implement min heap"),
    blurb: "Insert and extract, with the smallest value at the root.",
    prompt:
      "Run a min-heap. \"insert\" takes one number and returns null. \"extract\" removes and returns the smallest value, or null when the heap is empty. \"min\" returns the smallest value without removing it, or null when empty.\n\nThe root is always the smallest value currently stored. A child is at least as large as its parent.",
    examples: [{ input: "solve([\"insert\", \"insert\", \"insert\", \"min\", \"extract\", \"min\"], [[5], [3], [8], [], [], []])", output: "[null, null, null, 3, 3, 5]" }],
    constraints: ["At most 1000 operations."],
    hints: ["Insert at the end, then sift up while the parent is larger.", "Extract replaces the root with the last value, then sifts down."],
    approach: "Array-backed binary heap. Parent of index i is (i - 1) >> 1. Children are 2i + 1 and 2i + 2. Restore the heap after every insert and extract.",
    starter: "function solve(ops, args) {\n  \n}\n",
    solution:
      "function solve(ops, args) {\n  const heap = [];\n  const up = (i) => { while (i && heap[i] < heap[(i - 1) >> 1]) { const p = (i - 1) >> 1; [heap[i], heap[p]] = [heap[p], heap[i]]; i = p; } };\n  const down = (i) => { for (;;) { let s = i; const l = i * 2 + 1; const r = l + 1; if (l < heap.length && heap[l] < heap[s]) s = l; if (r < heap.length && heap[r] < heap[s]) s = r; if (s === i) break; [heap[i], heap[s]] = [heap[s], heap[i]]; i = s; } };\n  return ops.map((op, index) => {\n    if (op === 'insert') { heap.push(args[index][0]); up(heap.length - 1); return null; }\n    if (op === 'extract') { if (!heap.length) return null; const top = heap[0]; heap[0] = heap.at(-1); heap.pop(); if (heap.length) down(0); return top; }\n    return heap.length ? heap[0] : null;\n  });\n}\n",
    tests: [
      { args: [["insert", "insert", "insert", "min", "extract", "min"], [[5], [3], [8], [], [], []]], expected: [null, null, null, 3, 3, 5] },
      { args: [["extract"], [[]]], expected: [null] },
    ],
  }),
  code({
    id: "implement-max-heap",
    topicId: "heap-impl",
    title: "Implement a max heap",
    difficulty: "medium",
    sheetOrder: 3,
    links: links("Implement max heap"),
    blurb: "The same shape, with the largest value at the root.",
    prompt:
      "Run a max-heap. \"insert\" takes one number and returns null. \"extract\" removes and returns the largest value, or null when the heap is empty. \"max\" returns the largest value without removing it, or null when empty.\n\nA parent is at least as large as both children.",
    examples: [{ input: "solve([\"insert\", \"insert\", \"insert\", \"max\", \"extract\", \"max\"], [[5], [3], [8], [], [], []])", output: "[null, null, null, 8, 8, 5]" }],
    constraints: ["At most 1000 operations."],
    hints: ["Sift a value up while it is larger than its parent.", "The comparison is the only change from a min-heap."],
    approach: "Array-backed binary heap with the opposite comparison. Insert sifts up toward larger values. Extract moves the last value to the root and sifts down.",
    starter: "function solve(ops, args) {\n  \n}\n",
    solution:
      "function solve(ops, args) {\n  const heap = [];\n  const up = (i) => { while (i && heap[i] > heap[(i - 1) >> 1]) { const p = (i - 1) >> 1; [heap[i], heap[p]] = [heap[p], heap[i]]; i = p; } };\n  const down = (i) => { for (;;) { let s = i; const l = i * 2 + 1; const r = l + 1; if (l < heap.length && heap[l] > heap[s]) s = l; if (r < heap.length && heap[r] > heap[s]) s = r; if (s === i) break; [heap[i], heap[s]] = [heap[s], heap[i]]; i = s; } };\n  return ops.map((op, index) => {\n    if (op === 'insert') { heap.push(args[index][0]); up(heap.length - 1); return null; }\n    if (op === 'extract') { if (!heap.length) return null; const top = heap[0]; heap[0] = heap.at(-1); heap.pop(); if (heap.length) down(0); return top; }\n    return heap.length ? heap[0] : null;\n  });\n}\n",
    tests: [
      { args: [["insert", "insert", "insert", "max", "extract", "max"], [[5], [3], [8], [], [], []]], expected: [null, null, null, 8, 8, 5] },
    ],
  }),
  code({
    id: "k-frequent-words",
    topicId: "heap-topk",
    title: "K most frequent words",
    difficulty: "medium",
    sheetOrder: 1,
    links: links("Top k frequent words", lc("top-k-frequent-words")),
    blurb: "The k words that appear most, with ties broken by dictionary order.",
    prompt:
      "Return the k words that appear most often. A more frequent word comes first. When two words appear equally often, the one that comes first in dictionary order comes first.\n\nThe answer has exactly k words when the input has at least k distinct words.",
    examples: [
      { input: "solve([\"i\", \"love\", \"leetcode\", \"i\", \"love\", \"coding\"], 2)", output: "[\"i\", \"love\"]" },
      { input: "solve([\"the\", \"day\", \"is\", \"sunny\", \"the\", \"the\", \"the\", \"sunny\", \"is\", \"is\"], 4)", output: "[\"the\", \"is\", \"sunny\", \"day\"]" },
    ],
    constraints: ["At most 500 words.", "k is at least 1 and at most the number of distinct words."],
    hints: ["Count the words first.", "Sort by count descending, then by the word itself ascending."],
    approach: "One map stores the counts. Sorting the distinct words by frequency, then by dictionary order, and taking the first k, gives the answer. A heap of size k does the same selection.",
    starter: "function solve(words, k) {\n  \n}\n",
    solution:
      "function solve(words, k) {\n  const count = new Map();\n  for (const word of words) count.set(word, (count.get(word) || 0) + 1);\n  return [...count.keys()].sort((a, b) => count.get(b) - count.get(a) || (a < b ? -1 : 1)).slice(0, k);\n}\n",
    tests: [
      { args: [["i", "love", "leetcode", "i", "love", "coding"], 2], expected: ["i", "love"] },
      { args: [["the", "day", "is", "sunny", "the", "the", "the", "sunny", "is", "is"], 4], expected: ["the", "is", "sunny", "day"] },
    ],
  }),
  code({
    id: "kth-largest",
    topicId: "heap-topk",
    title: "Kth largest element",
    difficulty: "medium",
    sheetOrder: 2,
    links: links("Kth largest element in an array", lc("kth-largest-element-in-an-array")),
    blurb: "The value that would sit at index k - 1 after sorting from large to small.",
    prompt:
      "Return the kth largest value in nums. Duplicates count separately, so two equal values can occupy two of the largest places. k is 1-based: k = 1 is the maximum.\n\nYou do not have to sort the whole array. A heap of the k largest values is enough.",
    examples: [
      { input: "solve([3, 2, 1, 5, 6, 4], 2)", output: "5" },
      { input: "solve([3, 2, 3, 1, 2, 4, 5, 5, 6], 4)", output: "4" },
    ],
    constraints: ["At most 10000 values.", "k is between 1 and the length."],
    hints: ["Keep a min-heap of size k.", "The root of that heap is the kth largest."],
    approach: "Sort descending and read index k - 1, or keep a min-heap of the k largest values seen so far. The smallest of those k values is the answer.",
    starter: "function solve(nums, k) {\n  \n}\n",
    solution: "function solve(nums, k) {\n  return [...nums].sort((a, b) => b - a)[k - 1];\n}\n",
    tests: [
      { args: [[3, 2, 1, 5, 6, 4], 2], expected: 5 },
      { args: [[3, 2, 3, 1, 2, 4, 5, 5, 6], 4], expected: 4 },
    ],
  }),
  code({
    id: "sort-chars-heap",
    topicId: "heap-topk",
    title: "Sort characters by frequency",
    difficulty: "medium",
    sheetOrder: 3,
    links: links("Sort characters by frequency", lc("sort-characters-by-frequency")),
    blurb: "More frequent characters come first.",
    prompt:
      "Return a new string that uses every character of s, with more frequent characters earlier. When two characters appear equally often, the one with the smaller character code comes first.\n\nUppercase and lowercase letters are different characters.",
    examples: [
      { input: "solve(\"tree\")", output: "\"eert\"" },
      { input: "solve(\"Aabb\")", output: "\"bbAa\"" },
    ],
    constraints: ["s has at most 1000 characters."],
    hints: ["Count each character.", "Sort the characters by count descending, then by character code."],
    approach: "Build a frequency map, sort the keys, and repeat each character once per occurrence.",
    starter: "function solve(s) {\n  \n}\n",
    solution:
      "function solve(s) {\n  const count = new Map();\n  for (const ch of s) count.set(ch, (count.get(ch) || 0) + 1);\n  return [...count.keys()].sort((a, b) => count.get(b) - count.get(a) || a.charCodeAt(0) - b.charCodeAt(0)).map((ch) => ch.repeat(count.get(ch))).join('');\n}\n",
    tests: [
      { args: ["tree"], expected: "eert" },
      { args: ["cccaaa"], expected: "aaaccc" },
      { args: ["Aabb"], expected: "bbAa" },
    ],
  }),
  code({
    id: "top-k-frequent-heap",
    topicId: "heap-topk",
    title: "Top k frequent elements",
    difficulty: "medium",
    sheetOrder: 4,
    links: links("Top k frequent elements", lc("top-k-frequent-elements")),
    blurb: "The k values that appear most.",
    prompt:
      "Return the k values that appear most often in nums. A more frequent value comes first. When two values appear equally often, the smaller value comes first.\n\nThe answer has length k.",
    examples: [
      { input: "solve([1, 1, 1, 2, 2, 3], 2)", output: "[1, 2]" },
      { input: "solve([1], 1)", output: "[1]" },
    ],
    constraints: ["At most 10000 values."],
    hints: ["Count first.", "A heap of size k can keep the best values, or you can sort the distinct values."],
    approach: "Count each value. Sort the distinct values by frequency descending and value ascending, then take k.",
    starter: "function solve(nums, k) {\n  \n}\n",
    solution:
      "function solve(nums, k) {\n  const count = new Map();\n  for (const value of nums) count.set(value, (count.get(value) || 0) + 1);\n  return [...count.keys()].sort((a, b) => count.get(b) - count.get(a) || a - b).slice(0, k);\n}\n",
    tests: [
      { args: [[1, 1, 1, 2, 2, 3], 2], expected: [1, 2] },
      { args: [[1], 1], expected: [1] },
    ],
  }),
  code({
    id: "kth-largest-stream",
    topicId: "heap-topk",
    title: "Kth largest in a stream",
    difficulty: "easy",
    sheetOrder: 5,
    links: links("Kth largest element in a stream", lc("kth-largest-element-in-a-stream")),
    blurb: "After each new value, report the kth largest so far.",
    prompt:
      "Start with the numbers already in nums, and a fixed k. Then process adds from left to right. After each added value, return the kth largest value among everything seen so far, including the original numbers.\n\nThe result has one number per added value. k = 1 means the maximum so far.",
    examples: [{ input: "solve(3, [4, 5, 8, 2], [3, 5, 10, 9, 4])", output: "[4, 5, 5, 8, 8]" }],
    constraints: ["k is at least 1.", "There are always at least k numbers before the first answer is required."],
    hints: ["A min-heap of size k holds the k largest values.", "Its root is the kth largest, and a new value enters only when it is larger than that root."],
    approach: "Keep the k largest values. After each addition, sort or re-heap those values and read the smallest of them.",
    starter: "function solve(k, nums, adds) {\n  \n}\n",
    solution:
      "function solve(k, nums, adds) {\n  const all = [...nums];\n  return adds.map((value) => {\n    all.push(value);\n    return [...all].sort((a, b) => b - a)[k - 1];\n  });\n}\n",
    tests: [{ args: [3, [4, 5, 8, 2], [3, 5, 10, 9, 4]], expected: [4, 5, 5, 8, 8] }],
  }),
  code({
    id: "median-stream",
    topicId: "heap-topk",
    title: "Median of a data stream",
    difficulty: "hard",
    sheetOrder: 6,
    links: links("Find median from data stream", lc("find-median-from-data-stream")),
    blurb: "The middle value after every insertion.",
    prompt:
      "nums arrives one value at a time. After each value, return the median of everything received so far. When the count is odd, the median is the middle value of the sorted list. When the count is even, it is the average of the two middle values.\n\nThe result has one number per input value.",
    examples: [
      { input: "solve([1, 2, 3])", output: "[1, 1.5, 2]" },
      { input: "solve([5, 15, 1, 3])", output: "[5, 10, 5, 4]" },
    ],
    constraints: ["At most 1000 values."],
    hints: ["The lower half can live in a max-heap and the upper half in a min-heap.", "The tops of those two heaps are the middle."],
    approach: "Two heaps keep the lower half and the upper half the same size, or the lower half one larger. The median is the lower top, or the average of both tops.",
    starter: "function solve(nums) {\n  \n}\n",
    solution:
      "function solve(nums) {\n  const low = [];\n  const high = [];\n  const up = (heap, i, max) => { while (i && (max ? heap[i] > heap[(i - 1) >> 1] : heap[i] < heap[(i - 1) >> 1])) { const p = (i - 1) >> 1; [heap[i], heap[p]] = [heap[p], heap[i]]; i = p; } };\n  const down = (heap, i, max) => { for (;;) { let s = i; const l = i * 2 + 1; const r = l + 1; const better = (a, b) => max ? a > b : a < b; if (l < heap.length && better(heap[l], heap[s])) s = l; if (r < heap.length && better(heap[r], heap[s])) s = r; if (s === i) break; [heap[i], heap[s]] = [heap[s], heap[i]]; i = s; } };\n  const push = (heap, value, max) => { heap.push(value); up(heap, heap.length - 1, max); };\n  const pop = (heap, max) => { const top = heap[0]; heap[0] = heap.at(-1); heap.pop(); if (heap.length) down(heap, 0, max); return top; };\n  return nums.map((value) => {\n    if (!low.length || value <= low[0]) push(low, value, true);\n    else push(high, value, false);\n    if (low.length > high.length + 1) push(high, pop(low, true), false);\n    if (high.length > low.length) push(low, pop(high, false), true);\n    return low.length === high.length ? (low[0] + high[0]) / 2 : low[0];\n  });\n}\n",
    tests: [
      { args: [[1, 2, 3]], expected: [1, 1.5, 2] },
      { args: [[5, 15, 1, 3]], expected: [5, 10, 5, 4] },
    ],
  }),
  code({
    id: "merge-k-sorted-heap",
    topicId: "heap-merge",
    title: "Merge k sorted lists",
    difficulty: "hard",
    sheetOrder: 1,
    links: links("Merge k sorted lists", lc("merge-k-sorted-lists")),
    blurb: "One sorted list from k sorted lists.",
    prompt:
      "lists contains k arrays, and each array is already sorted from small to large. Return one array with every value, still sorted from small to large.\n\nAn empty collection, or a collection of empty lists, returns an empty array. A heap of the current head of each list can pick the next smallest value.",
    examples: [{ input: "solve([[1, 4, 5], [1, 3, 4], [2, 6]])", output: "[1, 1, 2, 3, 4, 4, 5, 6]" }],
    constraints: ["At most 100 lists.", "At most 500 values in total."],
    hints: ["The next output value is the smallest head among the lists that still have values.", "After you take it, that list's next value becomes the new head."],
    approach: "Keep a pointer into each list. Repeatedly take the smallest current head and advance that pointer. A min-heap of the heads makes each choice cheap.",
    starter: "function solve(lists) {\n  \n}\n",
    solution:
      "function solve(lists) {\n  const heads = lists.map((list, index) => [list[0], index, 0]).filter((entry) => entry[0] !== undefined);\n  const out = [];\n  while (heads.length) {\n    heads.sort((a, b) => a[0] - b[0]);\n    const [, list, at] = heads.shift();\n    out.push(lists[list][at]);\n    if (at + 1 < lists[list].length) heads.push([lists[list][at + 1], list, at + 1]);\n  }\n  return out;\n}\n",
    tests: [
      { args: [[[1, 4, 5], [1, 3, 4], [2, 6]]], expected: [1, 1, 2, 3, 4, 4, 5, 6] },
      { args: [[]], expected: [] },
      { args: [[[]]], expected: [] },
    ],
  }),
  code({
    id: "k-smallest-pairs",
    topicId: "heap-merge",
    title: "K pairs with the smallest sums",
    difficulty: "medium",
    sheetOrder: 2,
    links: links("Find k pairs with smallest sums", lc("find-k-pairs-with-smallest-sums")),
    blurb: "The k pairs, one value from each sorted array, with the smallest sums.",
    prompt:
      "nums1 and nums2 are sorted from small to large. A pair is one value from each array. Return the k pairs with the smallest sums, as [value from nums1, value from nums2]. If there are fewer than k possible pairs, return all of them.\n\nWhen sums tie, take the pair that uses the earlier index in nums1, then the earlier index in nums2. The result follows that same order.",
    examples: [
      { input: "solve([1, 7, 11], [2, 4, 6], 3)", output: "[[1, 2], [1, 4], [1, 6]]" },
      { input: "solve([1, 1, 2], [1, 2, 3], 2)", output: "[[1, 1], [1, 1]]" },
    ],
    constraints: ["Each array has at most 1000 values.", "k is at least 1."],
    hints: ["The best partner for nums1[0] is nums2[0].", "After taking (i, j), the next candidates are (i, j + 1) and (i + 1, j)."],
    approach: "Both arrays are sorted, so a min-heap of index pairs ordered by sum can expand only the frontier. Stop after k pairs.",
    starter: "function solve(nums1, nums2, k) {\n  \n}\n",
    solution:
      "function solve(nums1, nums2, k) {\n  if (!nums1.length || !nums2.length) return [];\n  const pairs = [];\n  for (let i = 0; i < nums1.length; i++) for (let j = 0; j < nums2.length; j++) pairs.push([nums1[i], nums2[j], nums1[i] + nums2[j], i, j]);\n  pairs.sort((a, b) => a[2] - b[2] || a[3] - b[3] || a[4] - b[4]);\n  return pairs.slice(0, k).map(([a, b]) => [a, b]);\n}\n",
    tests: [
      { args: [[1, 7, 11], [2, 4, 6], 3], expected: [[1, 2], [1, 4], [1, 6]] },
      { args: [[1, 1, 2], [1, 2, 3], 2], expected: [[1, 1], [1, 1]] },
      { args: [[1, 2], [3], 3], expected: [[1, 3], [2, 3]] },
    ],
  }),
  code({
    id: "smallest-range-k-lists",
    topicId: "heap-merge",
    title: "Smallest range covering k lists",
    difficulty: "hard",
    sheetOrder: 3,
    links: links("Smallest range covering elements from k lists", lc("smallest-range-covering-elements-from-k-lists")),
    blurb: "The shortest interval that contains at least one value from every list.",
    prompt:
      "lists contains k sorted arrays of numbers. Return [start, end], the shortest inclusive range that contains at least one value from every list. If several ranges have the same length, return the one with the smaller start.\n\nA range covers a list when some value of that list sits between start and end, inclusive.",
    examples: [
      { input: "solve([[4, 10, 15, 24, 26], [0, 9, 12, 20], [5, 18, 22, 30]])", output: "[20, 24]" },
      { input: "solve([[1, 2, 3], [1, 2, 3], [1, 2, 3]])", output: "[1, 1]" },
    ],
    constraints: ["k is at least 2.", "Each list is sorted and non-empty."],
    hints: ["Start with the first value of every list.", "The current range runs from the smallest of those values to the largest. Advance the list that owns the smallest."],
    approach: "Keep one pointer per list. The window of current values covers every list. Record the tightest window, then move the pointer of the minimum value forward.",
    starter: "function solve(lists) {\n  \n}\n",
    solution:
      "function solve(lists) {\n  const ptr = lists.map(() => 0);\n  let best = [-Infinity, Infinity];\n  for (;;) {\n    let low = 0;\n    let high = 0;\n    for (let i = 0; i < lists.length; i++) {\n      if (lists[i][ptr[i]] < lists[low][ptr[low]]) low = i;\n      if (lists[i][ptr[i]] > lists[high][ptr[high]]) high = i;\n    }\n    const start = lists[low][ptr[low]];\n    const end = lists[high][ptr[high]];\n    if (end - start < best[1] - best[0] || (end - start === best[1] - best[0] && start < best[0])) best = [start, end];\n    ptr[low] += 1;\n    if (ptr[low] === lists[low].length) return best;\n  }\n}\n",
    tests: [
      { args: [[[4, 10, 15, 24, 26], [0, 9, 12, 20], [5, 18, 22, 30]]], expected: [20, 24] },
      { args: [[[1, 2, 3], [1, 2, 3], [1, 2, 3]]], expected: [1, 1] },
    ],
  }),
  code({
    id: "connect-sticks",
    topicId: "heap-huffman",
    title: "Minimum cost to connect sticks",
    difficulty: "easy",
    sheetOrder: 1,
    links: links("Minimum cost to connect sticks", lc("minimum-cost-to-connect-sticks")),
    blurb: "Join two sticks at a time. The cost of a join is their combined length.",
    prompt:
      "sticks lists the lengths you have. In one move, pick two lengths, pay their sum, and replace them with one stick of that sum. Repeat until one stick remains. Return the smallest total you can pay.\n\nOne stick, or none, costs 0. Always joining the two shortest remaining sticks is optimal.",
    examples: [
      { input: "solve([1, 8, 3, 5])", output: "30" },
      { input: "solve([2, 4, 3])", output: "14" },
    ],
    constraints: ["At most 1000 sticks."],
    hints: ["A min-heap gives you the two shortest sticks.", "Push their sum back into the heap and add it to the cost."],
    approach: "Huffman joining: while two or more sticks remain, remove the two smallest, add their sum to the cost, and insert that sum.",
    starter: "function solve(sticks) {\n  \n}\n",
    solution:
      "function solve(sticks) {\n  const heap = [...sticks].sort((a, b) => a - b);\n  let cost = 0;\n  while (heap.length > 1) {\n    const sum = heap.shift() + heap.shift();\n    cost += sum;\n    heap.push(sum);\n    heap.sort((a, b) => a - b);\n  }\n  return cost;\n}\n",
    tests: [
      { args: [[1, 8, 3, 5]], expected: 30 },
      { args: [[2, 4, 3]], expected: 14 },
      { args: [[7]], expected: 0 },
    ],
  }),
  code({
    id: "min-cost-ropes",
    topicId: "heap-huffman",
    title: "Minimum cost of ropes",
    difficulty: "medium",
    sheetOrder: 2,
    links: links("Minimum cost of ropes"),
    blurb: "Connect every rope. Each connection costs the sum of the two ropes.",
    prompt:
      "ropes lists lengths. Connecting two ropes replaces them with one rope whose length is their sum, and that sum is added to the cost. Return the minimum cost to connect every rope into one.\n\nA single rope costs nothing to connect. Choosing the two shortest ropes each time keeps the later connections cheaper.",
    examples: [{ input: "solve([4, 3, 2, 6])", output: "29" }],
    constraints: ["At most 1000 ropes."],
    hints: ["This is the same two-smallest join as connecting sticks.", "Add the sum back so it can be joined again."],
    approach: "Repeatedly connect the two shortest ropes, charging their sum, until one rope remains.",
    starter: "function solve(ropes) {\n  \n}\n",
    solution:
      "function solve(ropes) {\n  const heap = [...ropes].sort((a, b) => a - b);\n  let cost = 0;\n  while (heap.length > 1) {\n    const sum = heap.shift() + heap.shift();\n    cost += sum;\n    heap.push(sum);\n    heap.sort((a, b) => a - b);\n  }\n  return cost;\n}\n",
    tests: [
      { args: [[4, 3, 2, 6]], expected: 29 },
      { args: [[1, 2, 3, 4, 5]], expected: 33 },
    ],
  }),
  code({
    id: "merge-files-min-cost",
    topicId: "heap-huffman",
    title: "Merge files with minimum cost",
    difficulty: "medium",
    sheetOrder: 3,
    links: links("Minimum cost to merge files"),
    blurb: "Merging two files costs the sum of their sizes, and the merged file can be merged again.",
    prompt:
      "files lists the sizes. Merging two files replaces them with one file of that combined size and costs that size. Return the minimum cost to merge everything into one file.\n\nOne file is already done and costs 0.",
    examples: [{ input: "solve([8, 4, 6, 12])", output: "58" }],
    constraints: ["At most 1000 files."],
    hints: ["Merge the two smallest files first.", "Their combined size goes back into the set of files."],
    approach: "The same greedy join: take the two smallest sizes, charge the sum, and put the sum back until one file remains.",
    starter: "function solve(files) {\n  \n}\n",
    solution:
      "function solve(files) {\n  const heap = [...files].sort((a, b) => a - b);\n  let cost = 0;\n  while (heap.length > 1) {\n    const sum = heap.shift() + heap.shift();\n    cost += sum;\n    heap.push(sum);\n    heap.sort((a, b) => a - b);\n  }\n  return cost;\n}\n",
    tests: [
      { args: [[8, 4, 6, 12]], expected: 58 },
      { args: [[5, 5, 5, 5]], expected: 40 },
    ],
  }),
  code({
    id: "combine-numbers-min-cost",
    topicId: "heap-huffman",
    title: "Combine numbers with minimum cost",
    difficulty: "medium",
    sheetOrder: 4,
    links: links("Minimum cost to combine numbers"),
    blurb: "Replace two numbers with their sum, and pay that sum, until one number remains.",
    prompt:
      "nums lists positive numbers. One move removes two numbers and inserts their sum, adding that sum to the cost. Return the minimum cost of reducing the list to one number.\n\nA list of one number costs 0. Combining the two smallest numbers each time is optimal.",
    examples: [{ input: "solve([1, 2, 3, 4])", output: "19" }],
    constraints: ["At most 1000 numbers."],
    hints: ["The sum you insert is a future candidate.", "A min-heap keeps the next pair ready."],
    approach: "While more than one number remains, remove the two smallest, add their sum to the cost, and insert the sum.",
    starter: "function solve(nums) {\n  \n}\n",
    solution:
      "function solve(nums) {\n  const heap = [...nums].sort((a, b) => a - b);\n  let cost = 0;\n  while (heap.length > 1) {\n    const sum = heap.shift() + heap.shift();\n    cost += sum;\n    heap.push(sum);\n    heap.sort((a, b) => a - b);\n  }\n  return cost;\n}\n",
    tests: [
      { args: [[1, 2, 3, 4]], expected: 19 },
      { args: [[5, 5]], expected: 10 },
    ],
  }),
];
