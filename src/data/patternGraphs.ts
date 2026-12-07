import { code, links } from "./sheetUtil";

const lc = (slug: string) => `https://leetcode.com/problems/${slug}/`;

export const patternGraphs = [
  code({
    id: "matrix-01",
    topicId: "graph-bfs",
    title: "01 matrix",
    difficulty: "medium",
    sheetOrder: 1,
    links: links("01 matrix", lc("01-matrix")),
    blurb: "Distance from every cell to the nearest 0.",
    prompt:
      "mat contains only 0 and 1. Return a grid of the same size where each cell is the distance to the nearest 0. Distance is the number of steps up, down, left, or right.\n\nEvery 1 can reach a 0. Start the search from all the zeros together, so each cell is filled by the first wave that reaches it.",
    examples: [{ input: "solve([[0, 0, 0], [0, 1, 0], [1, 1, 1]])", output: "[[0, 0, 0], [0, 1, 0], [1, 2, 1]]" }],
    constraints: ["The grid has at most 100 by 100 cells."],
    hints: ["Put every 0 in the queue at distance 0.", "The first time you reach a 1, that distance is final."],
    approach: "Multi-source breadth-first search from every 0. Each step adds 1, and a cell is written only once.",
    starter: "function solve(mat) {\n  \n}\n",
    solution:
      "function solve(mat) {\n  const rows = mat.length;\n  const cols = mat[0].length;\n  const dist = Array.from({ length: rows }, () => Array(cols).fill(-1));\n  let wave = [];\n  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) if (mat[r][c] === 0) { dist[r][c] = 0; wave.push([r, c]); }\n  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];\n  while (wave.length) {\n    const next = [];\n    for (const [r, c] of wave) for (const [dr, dc] of dirs) {\n      const nr = r + dr;\n      const nc = c + dc;\n      if (nr < 0 || nc < 0 || nr >= rows || nc >= cols || dist[nr][nc] !== -1) continue;\n      dist[nr][nc] = dist[r][c] + 1;\n      next.push([nr, nc]);\n    }\n    wave = next;\n  }\n  return dist;\n}\n",
    tests: [
      { args: [[[0, 0, 0], [0, 1, 0], [1, 1, 1]]], expected: [[0, 0, 0], [0, 1, 0], [1, 2, 1]] },
      { args: [[[0, 0, 0], [0, 1, 0], [0, 0, 0]]], expected: [[0, 0, 0], [0, 1, 0], [0, 0, 0]] },
    ],
  }),
  code({
    id: "shortest-binary-matrix",
    topicId: "graph-bfs",
    title: "Shortest path in a binary matrix",
    difficulty: "medium",
    sheetOrder: 2,
    links: links("Shortest path in binary matrix", lc("shortest-path-in-binary-matrix")),
    blurb: "The shortest clear path from the top-left to the bottom-right.",
    prompt:
      "grid uses 0 for open and 1 for blocked. You may step to any of the 8 neighbors. Return the length of the shortest clear path from the top-left corner to the bottom-right corner, counting both ends. Return -1 when no path exists or either corner is blocked.\n\nA 1 by 1 open grid has length 1.",
    examples: [
      { input: "solve([[0, 1], [1, 0]])", output: "2" },
      { input: "solve([[0, 0, 0], [1, 1, 0], [1, 1, 0]])", output: "4" },
    ],
    constraints: ["The grid is n by n, with n at most 100."],
    hints: ["Breadth-first search gives the shortest path in an unweighted grid.", "Do not step on a 1, and do not visit a cell twice."],
    approach: "Search from the top-left through open cells in eight directions. The first time the bottom-right is reached, the step count is the answer.",
    starter: "function solve(grid) {\n  \n}\n",
    solution:
      "function solve(grid) {\n  const n = grid.length;\n  if (grid[0][0] === 1 || grid[n - 1][n - 1] === 1) return -1;\n  const seen = Array.from({ length: n }, () => Array(n).fill(false));\n  let wave = [[0, 0]];\n  seen[0][0] = true;\n  let steps = 1;\n  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];\n  while (wave.length) {\n    const next = [];\n    for (const [r, c] of wave) {\n      if (r === n - 1 && c === n - 1) return steps;\n      for (const [dr, dc] of dirs) {\n        const nr = r + dr;\n        const nc = c + dc;\n        if (nr < 0 || nc < 0 || nr >= n || nc >= n || seen[nr][nc] || grid[nr][nc] === 1) continue;\n        seen[nr][nc] = true;\n        next.push([nr, nc]);\n      }\n    }\n    wave = next;\n    steps += 1;\n  }\n  return -1;\n}\n",
    tests: [
      { args: [[[0, 1], [1, 0]]], expected: 2 },
      { args: [[[0, 0, 0], [1, 1, 0], [1, 1, 0]]], expected: 4 },
      { args: [[[1, 0], [0, 0]]], expected: -1 },
    ],
  }),
  code({
    id: "keys-rooms",
    topicId: "graph-bfs",
    title: "Keys and rooms",
    difficulty: "medium",
    sheetOrder: 3,
    links: links("Keys and rooms", lc("keys-and-rooms")),
    blurb: "Can you visit every room, starting with the keys in room 0?",
    prompt:
      "rooms[i] is the list of keys inside room i. Each key is a room number. You start in room 0. Return true when you can visit every room.\n\nA key lets you enter that room and pick up the keys inside it. You do not need to return.",
    examples: [
      { input: "solve([[1], [2], [3], []])", output: "true" },
      { input: "solve([[1, 3], [3, 0, 1], [2], [0]])", output: "false" },
    ],
    constraints: ["At most 1000 rooms."],
    hints: ["This is a graph where a key is an edge.", "Count the rooms a search from 0 can reach."],
    approach: "Search from room 0, following every key you find. The answer is true when the visited count equals the number of rooms.",
    starter: "function solve(rooms) {\n  \n}\n",
    solution:
      "function solve(rooms) {\n  const seen = new Set([0]);\n  const stack = [0];\n  while (stack.length) {\n    const room = stack.pop();\n    for (const key of rooms[room]) if (!seen.has(key)) { seen.add(key); stack.push(key); }\n  }\n  return seen.size === rooms.length;\n}\n",
    tests: [
      { args: [[[1], [2], [3], []]], expected: true },
      { args: [[[1, 3], [3, 0, 1], [2], [0]]], expected: false },
    ],
  }),
  code({
    id: "rotting-oranges",
    topicId: "graph-bfs",
    title: "Rotting oranges",
    difficulty: "medium",
    sheetOrder: 4,
    links: links("Rotting oranges", lc("rotting-oranges")),
    blurb: "Minutes until every fresh orange has a rotten neighbor.",
    prompt:
      "grid uses 0 for empty, 1 for fresh, and 2 for rotten. Every minute, a fresh orange next to a rotten one becomes rotten. Neighbors are up, down, left, and right. Return the minutes needed for every fresh orange to rot, or -1 if some fresh orange never rots.\n\nIf there is no fresh orange, the answer is 0.",
    examples: [
      { input: "solve([[2, 1, 1], [1, 1, 0], [0, 1, 1]])", output: "4" },
      { input: "solve([[2, 1, 1], [0, 1, 1], [1, 0, 1]])", output: "-1" },
    ],
    constraints: ["The grid has at most 10 by 10 cells."],
    hints: ["Start from every rotten orange at minute 0.", "After the search, a remaining 1 means the answer is -1."],
    approach: "Multi-source breadth-first search. Each wave is one minute. If any fresh orange is left, return -1. Otherwise return the minutes of the last rot, or 0 when nothing was fresh.",
    starter: "function solve(grid) {\n  \n}\n",
    solution:
      "function solve(grid) {\n  const rows = grid.length;\n  const cols = grid[0].length;\n  let fresh = 0;\n  let wave = [];\n  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {\n    if (grid[r][c] === 1) fresh += 1;\n    if (grid[r][c] === 2) wave.push([r, c]);\n  }\n  let minutes = 0;\n  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];\n  while (wave.length && fresh) {\n    const next = [];\n    for (const [r, c] of wave) for (const [dr, dc] of dirs) {\n      const nr = r + dr;\n      const nc = c + dc;\n      if (nr < 0 || nc < 0 || nr >= rows || nc >= cols || grid[nr][nc] !== 1) continue;\n      grid[nr][nc] = 2;\n      fresh -= 1;\n      next.push([nr, nc]);\n    }\n    wave = next;\n    if (next.length) minutes += 1;\n  }\n  return fresh ? -1 : minutes;\n}\n",
    tests: [
      { args: [[[2, 1, 1], [1, 1, 0], [0, 1, 1]]], expected: 4 },
      { args: [[[2, 1, 1], [0, 1, 1], [1, 0, 1]]], expected: -1 },
      { args: [[[0, 2]]], expected: 0 },
    ],
  }),
  code({
    id: "word-ladder",
    topicId: "graph-bfs",
    title: "Word ladder",
    difficulty: "hard",
    sheetOrder: 5,
    links: links("Word ladder", lc("word-ladder")),
    blurb: "The shortest chain of one-letter changes.",
    prompt:
      "Begin at beginWord and reach endWord. Each step changes exactly one letter, and every intermediate word must be in wordList. Return the number of words in the shortest chain, counting both ends. Return 0 when endWord is not in the list or no chain exists.\n\nbeginWord does not need to be in wordList. Two words in a row differ by one character.",
    examples: [
      { input: "solve(\"hit\", \"cog\", [\"hot\", \"dot\", \"dog\", \"lot\", \"log\", \"cog\"])", output: "5" },
      { input: "solve(\"hit\", \"cog\", [\"hot\", \"dot\", \"dog\", \"lot\", \"log\"])", output: "0" },
    ],
    constraints: ["Words have the same length, at most 10.", "The list has at most 500 words."],
    hints: ["Each word is a node, and a one-letter change is an edge.", "Breadth-first search finds the shortest chain. Try all 26 letters at each position."],
    approach: "Search from beginWord. For each word, try changing one character. The first time endWord is produced, the depth is the answer. Remove used words so they are not expanded twice.",
    starter: "function solve(beginWord, endWord, wordList) {\n  \n}\n",
    solution:
      "function solve(beginWord, endWord, wordList) {\n  const words = new Set(wordList);\n  if (!words.has(endWord)) return 0;\n  let wave = [beginWord];\n  let steps = 1;\n  while (wave.length) {\n    const next = [];\n    for (const word of wave) {\n      for (let i = 0; i < word.length; i++) for (let code = 97; code <= 122; code++) {\n        const cand = word.slice(0, i) + String.fromCharCode(code) + word.slice(i + 1);\n        if (!words.has(cand)) continue;\n        if (cand === endWord) return steps + 1;\n        words.delete(cand);\n        next.push(cand);\n      }\n    }\n    wave = next;\n    steps += 1;\n  }\n  return 0;\n}\n",
    tests: [
      { args: ["hit", "cog", ["hot", "dot", "dog", "lot", "log", "cog"]], expected: 5 },
      { args: ["hit", "cog", ["hot", "dot", "dog", "lot", "log"]], expected: 0 },
    ],
  }),
  code({
    id: "shortest-all-nodes",
    topicId: "graph-bfs",
    title: "Shortest path visiting all nodes",
    difficulty: "hard",
    sheetOrder: 6,
    links: links("Shortest path visiting all nodes", lc("shortest-path-visiting-all-nodes")),
    blurb: "The shortest walk that touches every node at least once.",
    prompt:
      "graph[i] lists the neighbors of node i. The graph is connected and undirected. Return the length of the shortest path that visits every node. You may start at any node, revisit nodes, and reuse edges. The length is the number of edges.\n\nThe state of the search is the current node plus the set of nodes already visited.",
    examples: [{ input: "solve([[1, 2, 3], [0], [0], [0]])", output: "4" }],
    constraints: ["n is at most 12."],
    hints: ["A bitmask can store the visited set, because n is small.", "Start a search from every node with only that node marked."],
    approach: "Breadth-first search on pairs of node and visited mask. The first time a mask has every bit set, the distance is the answer.",
    starter: "function solve(graph) {\n  \n}\n",
    solution:
      "function solve(graph) {\n  const n = graph.length;\n  const full = (1 << n) - 1;\n  const seen = new Set();\n  let wave = [];\n  for (let i = 0; i < n; i++) { wave.push([i, 1 << i]); seen.add(i + ':' + (1 << i)); }\n  let dist = 0;\n  while (wave.length) {\n    const next = [];\n    for (const [node, mask] of wave) {\n      if (mask === full) return dist;\n      for (const near of graph[node]) {\n        const nextMask = mask | (1 << near);\n        const key = near + ':' + nextMask;\n        if (!seen.has(key)) { seen.add(key); next.push([near, nextMask]); }\n      }\n    }\n    wave = next;\n    dist += 1;\n  }\n  return -1;\n}\n",
    tests: [
      { args: [[[1, 2, 3], [0], [0], [0]]], expected: 4 },
      { args: [[[1], [0, 2], [1]]], expected: 2 },
    ],
  }),
  code({
    id: "snakes-ladders",
    topicId: "graph-bfs",
    title: "Snakes and ladders",
    difficulty: "medium",
    sheetOrder: 7,
    links: links("Snakes and ladders", lc("snakes-and-ladders")),
    blurb: "The fewest dice rolls to reach n squared.",
    prompt:
      "board is n by n. Label 1 is the bottom-left, and labels increase along each row, alternating direction every row, until n * n at the top. board[r][c] is -1, or the label a snake or ladder sends you to. Each roll moves 1 through 6 steps. If you land on a snake or ladder, you take it and you do not roll again. Return the fewest rolls that reach n * n, or -1 if it is impossible.\n\nYou only follow one snake or ladder on a landing.",
    examples: [
      {
        input: "solve([[-1, -1, -1, -1, -1, -1], [-1, -1, -1, -1, -1, -1], [-1, -1, -1, -1, -1, -1], [-1, 35, -1, -1, 13, -1], [-1, -1, -1, -1, -1, -1], [-1, 15, -1, -1, -1, -1]])",
        output: "4",
      },
    ],
    constraints: ["n is at most 20."],
    hints: ["Convert a label to a row and column before you read the board.", "Breadth-first search on labels, with each roll as one edge."],
    approach: "Search from label 1. Each roll tries the next six labels, then follows a snake or ladder when the cell is not -1. The first time n * n is reached, the depth is the answer.",
    starter: "function solve(board) {\n  \n}\n",
    solution:
      "function solve(board) {\n  const n = board.length;\n  const dest = n * n;\n  const cell = (label) => {\n    const fromBottom = Math.floor((label - 1) / n);\n    const row = n - 1 - fromBottom;\n    let col = (label - 1) % n;\n    if (fromBottom % 2 === 1) col = n - 1 - col;\n    return [row, col];\n  };\n  const seen = new Set([1]);\n  let wave = [1];\n  let rolls = 0;\n  while (wave.length) {\n    const next = [];\n    for (const cur of wave) {\n      if (cur === dest) return rolls;\n      for (let die = 1; die <= 6 && cur + die <= dest; die++) {\n        let land = cur + die;\n        const [row, col] = cell(land);\n        if (board[row][col] !== -1) land = board[row][col];\n        if (!seen.has(land)) { seen.add(land); next.push(land); }\n      }\n    }\n    wave = next;\n    rolls += 1;\n  }\n  return -1;\n}\n",
    tests: [
      {
        args: [[[-1, -1, -1, -1, -1, -1], [-1, -1, -1, -1, -1, -1], [-1, -1, -1, -1, -1, -1], [-1, 35, -1, -1, 13, -1], [-1, -1, -1, -1, -1, -1], [-1, 15, -1, -1, -1, -1]]],
        expected: 4,
      },
      { args: [[[-1, -1], [-1, 3]]], expected: 1 },
    ],
  }),
  code({
    id: "flood-fill",
    topicId: "graph-dfs",
    title: "Flood fill",
    difficulty: "easy",
    sheetOrder: 1,
    links: links("Flood fill", lc("flood-fill")),
    blurb: "Repaint the connected region of the starting color.",
    prompt:
      "image[sr][sc] is the start. Replace that pixel and every pixel of the same original color connected through up, down, left, or right with color. Return the image.\n\nIf the start is already color, change nothing.",
    examples: [{ input: "solve([[1, 1, 1], [1, 1, 0], [1, 0, 1]], 1, 1, 2)", output: "[[2, 2, 2], [2, 2, 0], [2, 0, 1]]" }],
    constraints: ["The image has at most 50 by 50 pixels."],
    hints: ["Remember the starting color before you paint.", "Stop at a pixel that is a different color or already painted."],
    approach: "Depth-first or breadth-first search from the start, painting only pixels that still hold the original color.",
    starter: "function solve(image, sr, sc, color) {\n  \n}\n",
    solution:
      "function solve(image, sr, sc, color) {\n  const start = image[sr][sc];\n  if (start === color) return image;\n  const rows = image.length;\n  const cols = image[0].length;\n  const stack = [[sr, sc]];\n  while (stack.length) {\n    const [r, c] = stack.pop();\n    if (r < 0 || c < 0 || r >= rows || c >= cols || image[r][c] !== start) continue;\n    image[r][c] = color;\n    stack.push([r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]);\n  }\n  return image;\n}\n",
    tests: [
      { args: [[[1, 1, 1], [1, 1, 0], [1, 0, 1]], 1, 1, 2], expected: [[2, 2, 2], [2, 2, 0], [2, 0, 1]] },
      { args: [[[0, 0], [0, 0]], 0, 0, 0], expected: [[0, 0], [0, 0]] },
    ],
  }),
  code({
    id: "count-components",
    topicId: "graph-dfs",
    title: "Count connected components",
    difficulty: "medium",
    sheetOrder: 2,
    links: links("Number of connected components in an undirected graph", lc("number-of-connected-components-in-an-undirected-graph")),
    blurb: "How many separate pieces the undirected graph has.",
    prompt:
      "There are n nodes, numbered 0 through n - 1. edges lists undirected pairs. Return the number of connected components, counting a lone node as its own component.\n\nA search from an unvisited node marks one whole component.",
    examples: [{ input: "solve(5, [[0, 1], [1, 2], [3, 4]])", output: "2" }],
    constraints: ["n is at most 200."],
    hints: ["Build an adjacency list.", "Each time you start a search from an unseen node, add one component."],
    approach: "Depth-first search or union-find. The number of times you begin a search on an unvisited node is the number of components.",
    starter: "function solve(n, edges) {\n  \n}\n",
    solution:
      "function solve(n, edges) {\n  const graph = Array.from({ length: n }, () => []);\n  for (const [u, v] of edges) { graph[u].push(v); graph[v].push(u); }\n  const seen = Array(n).fill(false);\n  let count = 0;\n  function dfs(node) {\n    seen[node] = true;\n    for (const near of graph[node]) if (!seen[near]) dfs(near);\n  }\n  for (let i = 0; i < n; i++) if (!seen[i]) { count += 1; dfs(i); }\n  return count;\n}\n",
    tests: [
      { args: [5, [[0, 1], [1, 2], [3, 4]]], expected: 2 },
      { args: [1, []], expected: 1 },
    ],
  }),
  code({
    id: "number-of-islands",
    topicId: "graph-dfs",
    title: "Number of islands",
    difficulty: "medium",
    sheetOrder: 3,
    links: links("Number of islands", lc("number-of-islands")),
    blurb: "How many groups of land are touching.",
    prompt:
      "grid uses 1 for land and 0 for water. An island is a group of land cells connected up, down, left, or right. Return how many islands there are.\n\nDiagonal neighbors do not connect. Mark land as you count it so the same island is not counted twice.",
    examples: [
      { input: "solve([[1, 1, 0], [1, 1, 0], [0, 0, 1]])", output: "2" },
      { input: "solve([[0, 0], [0, 0]])", output: "0" },
    ],
    constraints: ["The grid has at most 300 by 300 cells."],
    hints: ["Each unvisited land cell starts one island.", "Sink the whole island before you look for the next."],
    approach: "Scan the grid. When you find a 1, add one island and flood every land cell connected to it, turning them into 0.",
    starter: "function solve(grid) {\n  \n}\n",
    solution:
      "function solve(grid) {\n  const rows = grid.length;\n  const cols = grid[0].length;\n  let count = 0;\n  function sink(r, c) {\n    if (r < 0 || c < 0 || r >= rows || c >= cols || grid[r][c] !== 1) return;\n    grid[r][c] = 0;\n    sink(r + 1, c); sink(r - 1, c); sink(r, c + 1); sink(r, c - 1);\n  }\n  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) if (grid[r][c] === 1) { count += 1; sink(r, c); }\n  return count;\n}\n",
    tests: [
      { args: [[[1, 1, 0], [1, 1, 0], [0, 0, 1]]], expected: 2 },
      { args: [[[0, 0], [0, 0]]], expected: 0 },
    ],
  }),
  code({
    id: "all-paths-source-target",
    topicId: "graph-dfs",
    title: "All paths from source to target",
    difficulty: "medium",
    sheetOrder: 4,
    links: links("All paths from source to target", lc("all-paths-from-source-to-target")),
    blurb: "Every path from node 0 to node n - 1.",
    prompt:
      "graph[i] lists the nodes you can walk to from i. The graph is a directed acyclic graph. Node 0 is the source and node n - 1 is the target. Return every path from source to target. Explore each node's edges in the order they are listed, so the paths come out in that search order.\n\nA path includes both ends.",
    examples: [{ input: "solve([[1, 2], [3], [3], []])", output: "[[0, 1, 3], [0, 2, 3]]" }],
    constraints: ["n is at most 15."],
    hints: ["Add the node, recurse through its edges, then remove it.", "When the node is n - 1, copy the path."],
    approach: "Depth-first search from 0. Record a copy of the path whenever you reach n - 1, then backtrack.",
    starter: "function solve(graph) {\n  \n}\n",
    solution:
      "function solve(graph) {\n  const out = [];\n  const path = [0];\n  function dfs(node) {\n    if (node === graph.length - 1) { out.push([...path]); return; }\n    for (const near of graph[node]) { path.push(near); dfs(near); path.pop(); }\n  }\n  dfs(0);\n  return out;\n}\n",
    tests: [
      { args: [[[1, 2], [3], [3], []]], expected: [[0, 1, 3], [0, 2, 3]] },
      { args: [[[4, 3, 1], [3, 2, 4], [3], [4], []]], expected: [[0, 4], [0, 3, 4], [0, 1, 3, 4], [0, 1, 2, 3, 4], [0, 1, 4]] },
    ],
  }),
  code({
    id: "surrounded-regions",
    topicId: "graph-dfs",
    title: "Surrounded regions",
    difficulty: "medium",
    sheetOrder: 5,
    links: links("Surrounded regions", lc("surrounded-regions")),
    blurb: "Capture every O that cannot reach the border.",
    prompt:
      "board contains \"X\" and \"O\". A region of O cells is captured when it is completely surrounded by X. Replace every captured O with X. An O on the border, or connected to the border by other O cells, stays O. Connection is up, down, left, and right.\n\nReturn the board after the capture.",
    examples: [
      {
        input: "solve([[\"X\", \"X\", \"X\", \"X\"], [\"X\", \"O\", \"O\", \"X\"], [\"X\", \"X\", \"O\", \"X\"], [\"X\", \"O\", \"X\", \"X\"]])",
        output: "[[\"X\", \"X\", \"X\", \"X\"], [\"X\", \"X\", \"X\", \"X\"], [\"X\", \"X\", \"X\", \"X\"], [\"X\", \"O\", \"X\", \"X\"]]",
      },
    ],
    constraints: ["The board has at most 200 by 200 cells."],
    hints: ["Mark every O that can reach the border first.", "Then flip the unmarked O cells, and restore the marked ones."],
    approach: "Search from every border O and mark the region that touches the border. Any O that was not marked is surrounded and becomes X.",
    starter: "function solve(board) {\n  \n}\n",
    solution:
      "function solve(board) {\n  const rows = board.length;\n  const cols = board[0].length;\n  function mark(r, c) {\n    if (r < 0 || c < 0 || r >= rows || c >= cols || board[r][c] !== 'O') return;\n    board[r][c] = '#';\n    mark(r + 1, c); mark(r - 1, c); mark(r, c + 1); mark(r, c - 1);\n  }\n  for (let r = 0; r < rows; r++) { mark(r, 0); mark(r, cols - 1); }\n  for (let c = 0; c < cols; c++) { mark(0, c); mark(rows - 1, c); }\n  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {\n    if (board[r][c] === 'O') board[r][c] = 'X';\n    else if (board[r][c] === '#') board[r][c] = 'O';\n  }\n  return board;\n}\n",
    tests: [
      {
        args: [[["X", "X", "X", "X"], ["X", "O", "O", "X"], ["X", "X", "O", "X"], ["X", "O", "X", "X"]]],
        expected: [["X", "X", "X", "X"], ["X", "X", "X", "X"], ["X", "X", "X", "X"], ["X", "O", "X", "X"]],
      },
    ],
  }),
  code({
    id: "pacific-atlantic",
    topicId: "graph-dfs",
    title: "Pacific Atlantic water flow",
    difficulty: "medium",
    sheetOrder: 6,
    links: links("Pacific Atlantic water flow", lc("pacific-atlantic-water-flow")),
    blurb: "Cells that can reach both oceans.",
    prompt:
      "heights[r][c] is the height of a cell. Water flows to a neighbor of equal or lower height. The Pacific touches the top and left edges. The Atlantic touches the bottom and right edges. Return every cell that can flow to both oceans, as [row, column], sorted by row and then by column.\n\nIt is easier to search uphill from each ocean than downhill from every cell.",
    examples: [
      {
        input: "solve([[1, 2, 2, 3, 5], [3, 2, 3, 4, 4], [2, 4, 5, 3, 1], [6, 7, 1, 4, 5], [5, 1, 1, 2, 4]])",
        output: "[[0, 4], [1, 3], [1, 4], [2, 2], [3, 0], [3, 1], [4, 0]]",
      },
    ],
    constraints: ["The grid has at most 200 by 200 cells."],
    hints: ["Mark cells reachable by walking to equal or higher neighbors from each ocean.", "A cell in both marks can reach both oceans."],
    approach: "Search from the Pacific edges and from the Atlantic edges, stepping only uphill or flat. Return the cells marked by both searches, in row-column order.",
    starter: "function solve(heights) {\n  \n}\n",
    solution:
      "function solve(heights) {\n  const rows = heights.length;\n  const cols = heights[0].length;\n  const pac = Array.from({ length: rows }, () => Array(cols).fill(false));\n  const atl = Array.from({ length: rows }, () => Array(cols).fill(false));\n  function walk(r, c, seen) {\n    seen[r][c] = true;\n    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {\n      const nr = r + dr;\n      const nc = c + dc;\n      if (nr < 0 || nc < 0 || nr >= rows || nc >= cols || seen[nr][nc] || heights[nr][nc] < heights[r][c]) continue;\n      walk(nr, nc, seen);\n    }\n  }\n  for (let c = 0; c < cols; c++) { walk(0, c, pac); walk(rows - 1, c, atl); }\n  for (let r = 0; r < rows; r++) { walk(r, 0, pac); walk(r, cols - 1, atl); }\n  const out = [];\n  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) if (pac[r][c] && atl[r][c]) out.push([r, c]);\n  return out;\n}\n",
    tests: [
      {
        args: [[[1, 2, 2, 3, 5], [3, 2, 3, 4, 4], [2, 4, 5, 3, 1], [6, 7, 1, 4, 5], [5, 1, 1, 2, 4]]],
        expected: [[0, 4], [1, 3], [1, 4], [2, 2], [3, 0], [3, 1], [4, 0]],
      },
    ],
  }),
  code({
    id: "bipartite-graph",
    topicId: "graph-dfs",
    title: "Is the graph bipartite",
    difficulty: "medium",
    sheetOrder: 7,
    links: links("Is graph bipartite", lc("is-graph-bipartite")),
    blurb: "Can the nodes be split into two groups with no edge inside a group?",
    prompt:
      "graph[i] lists the neighbors of node i. The graph is undirected. Return true when the nodes can be colored with two colors so every edge joins different colors.\n\nAn odd cycle makes the answer false. A graph may have more than one component.",
    examples: [
      { input: "solve([[1, 2, 3], [0, 2], [0, 1, 3], [0, 2]])", output: "false" },
      { input: "solve([[1, 3], [0, 2], [1, 3], [0, 2]])", output: "true" },
    ],
    constraints: ["n is at most 100."],
    hints: ["Color a node 0 and try to color each neighbor 1.", "A neighbor that already has your color is a conflict."],
    approach: "Search each component, assigning the opposite color to every neighbor. If a neighbor already has the same color, the graph is not bipartite.",
    starter: "function solve(graph) {\n  \n}\n",
    solution:
      "function solve(graph) {\n  const color = Array(graph.length).fill(-1);\n  function paint(start) {\n    const stack = [start];\n    color[start] = 0;\n    while (stack.length) {\n      const node = stack.pop();\n      for (const near of graph[node]) {\n        if (color[near] === -1) { color[near] = color[node] ^ 1; stack.push(near); }\n        else if (color[near] === color[node]) return false;\n      }\n    }\n    return true;\n  }\n  for (let i = 0; i < graph.length; i++) if (color[i] === -1 && !paint(i)) return false;\n  return true;\n}\n",
    tests: [
      { args: [[[1, 2, 3], [0, 2], [0, 1, 3], [0, 2]]], expected: false },
      { args: [[[1, 3], [0, 2], [1, 3], [0, 2]]], expected: true },
    ],
  }),
  code({
    id: "directed-cycle",
    topicId: "graph-dfs",
    title: "Directed cycle detection",
    difficulty: "medium",
    sheetOrder: 8,
    links: links("Detect cycle in a directed graph"),
    blurb: "True when a directed walk can return to a node.",
    prompt:
      "graph[i] lists the nodes with an edge from i. The graph is directed. Return true when it contains a cycle.\n\nA node on the current search path, seen again before that path finishes, closes a cycle. A node from an earlier finished search does not.",
    examples: [
      { input: "solve([[1], [2], [0]])", output: "true" },
      { input: "solve([[1], [2], []])", output: "false" },
    ],
    constraints: ["n is at most 200."],
    hints: ["Use three states: unseen, on the stack, and finished.", "An edge into a node that is still on the stack is a cycle."],
    approach: "Depth-first search with colors. Gray means the node is on the active path. An edge to a gray node is a cycle. Black means the node and its descendants are done.",
    starter: "function solve(graph) {\n  \n}\n",
    solution:
      "function solve(graph) {\n  const color = Array(graph.length).fill(0);\n  function dfs(node) {\n    color[node] = 1;\n    for (const near of graph[node]) {\n      if (color[near] === 1) return true;\n      if (color[near] === 0 && dfs(near)) return true;\n    }\n    color[node] = 2;\n    return false;\n  }\n  for (let i = 0; i < graph.length; i++) if (color[i] === 0 && dfs(i)) return true;\n  return false;\n}\n",
    tests: [
      { args: [[[1], [2], [0]]], expected: true },
      { args: [[[1], [2], []]], expected: false },
    ],
  }),
  code({
    id: "undirected-cycle",
    topicId: "graph-dfs",
    title: "Undirected cycle detection",
    difficulty: "medium",
    sheetOrder: 9,
    links: links("Detect cycle in an undirected graph"),
    blurb: "True when an undirected walk can return without immediately stepping back.",
    prompt:
      "There are n nodes, numbered 0 through n - 1. edges lists undirected pairs. Return true when the graph contains a cycle.\n\nThe edge you just used to arrive is not a cycle. A neighbor that is already visited, and is not the parent, is a cycle. Check every component.",
    examples: [
      { input: "solve(3, [[0, 1], [1, 2], [2, 0]])", output: "true" },
      { input: "solve(3, [[0, 1], [1, 2]])", output: "false" },
    ],
    constraints: ["n is at most 200."],
    hints: ["Pass the parent into the search.", "A visited neighbor other than the parent closes a cycle."],
    approach: "Build the undirected adjacency list. Depth-first search each component with the previous node. Any other visited neighbor is a cycle.",
    starter: "function solve(n, edges) {\n  \n}\n",
    solution:
      "function solve(n, edges) {\n  const graph = Array.from({ length: n }, () => []);\n  for (const [u, v] of edges) { graph[u].push(v); graph[v].push(u); }\n  const seen = Array(n).fill(false);\n  function dfs(node, parent) {\n    seen[node] = true;\n    for (const near of graph[node]) {\n      if (!seen[near]) { if (dfs(near, node)) return true; }\n      else if (near !== parent) return true;\n    }\n    return false;\n  }\n  for (let i = 0; i < n; i++) if (!seen[i] && dfs(i, -1)) return true;\n  return false;\n}\n",
    tests: [
      { args: [3, [[0, 1], [1, 2], [2, 0]]], expected: true },
      { args: [3, [[0, 1], [1, 2]]], expected: false },
    ],
  }),
  code({
    id: "longest-cycle",
    topicId: "graph-dfs",
    title: "Longest cycle in a graph",
    difficulty: "hard",
    sheetOrder: 10,
    links: links("Longest cycle in a graph", lc("longest-cycle-in-a-graph")),
    blurb: "The most nodes on any directed cycle.",
    prompt:
      "edges[i] is the only node you can walk to from i, or -1 when i has no outgoing edge. Return the number of nodes on the longest cycle. Return -1 when there is no cycle.\n\nEach node has out-degree at most 1, so a cycle is a loop in that chain of edges.",
    examples: [
      { input: "solve([3, 3, 4, 2, 3])", output: "3" },
      { input: "solve([2, -1, 3, 1])", output: "-1" },
    ],
    constraints: ["n is at most 1000."],
    hints: ["Follow the unique outgoing edge.", "If you return to a node you saw on this walk, the distance between the two visits is the cycle length."],
    approach: "From each unvisited node, follow edges and record the step of this walk. A repeat on the same walk is a cycle. Nodes from an earlier walk are skipped.",
    starter: "function solve(edges) {\n  \n}\n",
    solution:
      "function solve(edges) {\n  const seen = Array(edges.length).fill(false);\n  let best = -1;\n  for (let start = 0; start < edges.length; start++) {\n    if (seen[start]) continue;\n    const step = new Map();\n    let node = start;\n    let dist = 0;\n    while (node !== -1 && !seen[node]) {\n      seen[node] = true;\n      step.set(node, dist);\n      const next = edges[node];\n      dist += 1;\n      if (next !== -1 && step.has(next)) best = Math.max(best, dist - step.get(next));\n      node = next;\n    }\n  }\n  return best;\n}\n",
    tests: [
      { args: [[3, 3, 4, 2, 3]], expected: 3 },
      { args: [[2, -1, 3, 1]], expected: -1 },
    ],
  }),
  code({
    id: "articulation-points",
    topicId: "graph-dfs",
    title: "Articulation points",
    difficulty: "hard",
    sheetOrder: 11,
    links: links("Articulation points in a graph"),
    blurb: "Nodes whose removal disconnects the graph.",
    prompt:
      "There are n nodes, numbered 0 through n - 1. edges lists undirected pairs. Return every articulation point, sorted from smallest to largest. A node is an articulation point when removing it, and the edges touching it, increases the number of components.\n\nThe discovery time and the lowest reachable time of a depth-first search identify these nodes.",
    examples: [{ input: "solve(5, [[0, 1], [1, 2], [2, 0], [1, 3], [3, 4]])", output: "[1, 3]" }],
    constraints: ["n is at most 200."],
    hints: ["A root is critical when it has two or more search children.", "Any other node is critical when a child cannot climb back to an earlier ancestor."],
    approach: "Tarjan's search stores discovery times and low links. A non-root is critical when some child has low link at least the node's discovery time. A root is critical when it starts more than one search child.",
    starter: "function solve(n, edges) {\n  \n}\n",
    solution:
      "function solve(n, edges) {\n  const graph = Array.from({ length: n }, () => []);\n  for (const [u, v] of edges) { graph[u].push(v); graph[v].push(u); }\n  const tin = Array(n).fill(-1);\n  const low = Array(n).fill(0);\n  const out = new Set();\n  let time = 0;\n  function dfs(node, parent) {\n    tin[node] = low[node] = time++;\n    let kids = 0;\n    for (const near of graph[node]) {\n      if (near === parent) continue;\n      if (tin[near] === -1) {\n        kids += 1;\n        dfs(near, node);\n        low[node] = Math.min(low[node], low[near]);\n        if (parent !== -1 && low[near] >= tin[node]) out.add(node);\n      } else low[node] = Math.min(low[node], tin[near]);\n    }\n    if (parent === -1 && kids > 1) out.add(node);\n  }\n  for (let i = 0; i < n; i++) if (tin[i] === -1) dfs(i, -1);\n  return [...out].sort((a, b) => a - b);\n}\n",
    tests: [
      { args: [5, [[0, 1], [1, 2], [2, 0], [1, 3], [3, 4]]], expected: [1, 3] },
      { args: [3, [[0, 1], [1, 2]]], expected: [1] },
    ],
  }),
  code({
    id: "critical-bridges",
    topicId: "graph-dfs",
    title: "Bridges",
    difficulty: "hard",
    sheetOrder: 12,
    links: links("Critical connections in a network", lc("critical-connections-in-a-network")),
    blurb: "Edges whose removal disconnects the graph.",
    prompt:
      "There are n nodes, numbered 0 through n - 1. connections lists undirected edges. Return every bridge: an edge whose removal increases the number of components. Write each edge as [smaller, larger], and sort the edges by the first node, then the second.\n\nA bridge is an edge that is the only way back from some subtree.",
    examples: [{ input: "solve(4, [[0, 1], [1, 2], [2, 0], [1, 3]])", output: "[[1, 3]]" }],
    constraints: ["n is at most 200."],
    hints: ["The low link of a child tells you whether it can escape above this edge.", "The edge is a bridge when the child's low link is strictly greater than the parent's discovery time."],
    approach: "The same discovery times as articulation points. A tree edge to a child is a bridge when that child's low link is greater than the parent's discovery time.",
    starter: "function solve(n, connections) {\n  \n}\n",
    solution:
      "function solve(n, connections) {\n  const graph = Array.from({ length: n }, () => []);\n  for (const [u, v] of connections) { graph[u].push(v); graph[v].push(u); }\n  const tin = Array(n).fill(-1);\n  const low = Array(n).fill(0);\n  const out = [];\n  let time = 0;\n  function dfs(node, parent) {\n    tin[node] = low[node] = time++;\n    for (const near of graph[node]) {\n      if (near === parent) continue;\n      if (tin[near] === -1) {\n        dfs(near, node);\n        low[node] = Math.min(low[node], low[near]);\n        if (low[near] > tin[node]) out.push([Math.min(node, near), Math.max(node, near)]);\n      } else low[node] = Math.min(low[node], tin[near]);\n    }\n  }\n  for (let i = 0; i < n; i++) if (tin[i] === -1) dfs(i, -1);\n  return out.sort((a, b) => a[0] - b[0] || a[1] - b[1]);\n}\n",
    tests: [
      { args: [4, [[0, 1], [1, 2], [2, 0], [1, 3]]], expected: [[1, 3]] },
      { args: [2, [[0, 1]]], expected: [[0, 1]] },
    ],
  }),
  code({
    id: "course-schedule",
    topicId: "graph-topo",
    title: "Course schedule",
    difficulty: "medium",
    sheetOrder: 1,
    links: links("Course schedule", lc("course-schedule")),
    blurb: "Can you finish every course, given the prerequisites?",
    prompt:
      "There are numCourses courses, numbered 0 through numCourses - 1. prerequisites[i] is [course, prereq], meaning you must take prereq before course. Return true when there is an order that finishes every course.\n\nA cycle in the prerequisite graph means some course waits on itself.",
    examples: [
      { input: "solve(2, [[1, 0]])", output: "true" },
      { input: "solve(2, [[1, 0], [0, 1]])", output: "false" },
    ],
    constraints: ["numCourses is at most 200."],
    hints: ["Draw an edge from the prerequisite to the course.", "A directed cycle means the schedule is impossible."],
    approach: "Build the directed graph and look for a cycle. If the search finishes without finding one, every course can be taken.",
    starter: "function solve(numCourses, prerequisites) {\n  \n}\n",
    solution:
      "function solve(numCourses, prerequisites) {\n  const graph = Array.from({ length: numCourses }, () => []);\n  for (const [course, prereq] of prerequisites) graph[prereq].push(course);\n  const color = Array(numCourses).fill(0);\n  function dfs(node) {\n    color[node] = 1;\n    for (const near of graph[node]) {\n      if (color[near] === 1) return true;\n      if (color[near] === 0 && dfs(near)) return true;\n    }\n    color[node] = 2;\n    return false;\n  }\n  for (let i = 0; i < numCourses; i++) if (color[i] === 0 && dfs(i)) return false;\n  return true;\n}\n",
    tests: [
      { args: [2, [[1, 0]]], expected: true },
      { args: [2, [[1, 0], [0, 1]]], expected: false },
    ],
  }),
  code({
    id: "course-schedule-ii",
    topicId: "graph-topo",
    title: "Course schedule II",
    difficulty: "medium",
    sheetOrder: 2,
    links: links("Course schedule II", lc("course-schedule-ii")),
    blurb: "One valid order, with the smallest ready course taken first.",
    prompt:
      "There are numCourses courses, numbered 0 through numCourses - 1. prerequisites[i] is [course, prereq]: prereq comes before course. Return one order that finishes every course. When several courses are ready, take the smallest number first. If no order exists, return an empty list.\n\nA course is ready when every prerequisite is already taken.",
    examples: [
      { input: "solve(2, [[1, 0]])", output: "[0, 1]" },
      { input: "solve(4, [[1, 0], [2, 0], [3, 1], [3, 2]])", output: "[0, 1, 2, 3]" },
    ],
    constraints: ["numCourses is at most 200."],
    hints: ["Count how many prerequisites each course still needs.", "A min-ordered queue of courses with count 0 makes the order unique."],
    approach: "Kahn's algorithm. Edges go from prerequisite to course. Among courses with indegree 0, always take the smallest. If the order is shorter than numCourses, there was a cycle.",
    starter: "function solve(numCourses, prerequisites) {\n  \n}\n",
    solution:
      "function solve(numCourses, prerequisites) {\n  const graph = Array.from({ length: numCourses }, () => []);\n  const indegree = Array(numCourses).fill(0);\n  for (const [course, prereq] of prerequisites) { graph[prereq].push(course); indegree[course] += 1; }\n  const ready = [];\n  for (let i = 0; i < numCourses; i++) if (indegree[i] === 0) ready.push(i);\n  const order = [];\n  while (ready.length) {\n    ready.sort((a, b) => a - b);\n    const course = ready.shift();\n    order.push(course);\n    for (const next of graph[course]) {\n      indegree[next] -= 1;\n      if (indegree[next] === 0) ready.push(next);\n    }\n  }\n  return order.length === numCourses ? order : [];\n}\n",
    tests: [
      { args: [2, [[1, 0]]], expected: [0, 1] },
      { args: [4, [[1, 0], [2, 0], [3, 1], [3, 2]]], expected: [0, 1, 2, 3] },
      { args: [2, [[1, 0], [0, 1]]], expected: [] },
    ],
  }),
  code({
    id: "safe-states",
    topicId: "graph-topo",
    title: "Eventual safe states",
    difficulty: "medium",
    sheetOrder: 3,
    links: links("Find eventual safe states", lc("find-eventual-safe-states")),
    blurb: "Nodes from which every path ends.",
    prompt:
      "graph[i] lists the nodes with an edge from i. A node is eventually safe when every possible walk from it ends at a terminal node. A terminal node has no outgoing edges. Return all safe nodes, sorted.\n\nA node on a cycle, or a node that can reach a cycle, is not safe.",
    examples: [{ input: "solve([[1, 2], [2, 3], [5], [0], [5], [], []])", output: "[2, 4, 5, 6]" }],
    constraints: ["n is at most 200."],
    hints: ["Reverse every edge.", "Nodes with no outgoing edge in the original graph are the starts of a reverse topological walk."],
    approach: "Reverse the edges and count original out-degrees. Nodes with out-degree 0 are safe. Removing them reduces the out-degree of nodes that pointed at them. Whatever reaches out-degree 0 is safe. Sort the result.",
    starter: "function solve(graph) {\n  \n}\n",
    solution:
      "function solve(graph) {\n  const n = graph.length;\n  const rev = Array.from({ length: n }, () => []);\n  const out = Array(n).fill(0);\n  for (let node = 0; node < n; node++) for (const near of graph[node]) { rev[near].push(node); out[node] += 1; }\n  const queue = [];\n  for (let i = 0; i < n; i++) if (out[i] === 0) queue.push(i);\n  const safe = [];\n  while (queue.length) {\n    const node = queue.shift();\n    safe.push(node);\n    for (const prev of rev[node]) {\n      out[prev] -= 1;\n      if (out[prev] === 0) queue.push(prev);\n    }\n  }\n  return safe.sort((a, b) => a - b);\n}\n",
    tests: [
      { args: [[[1, 2], [2, 3], [5], [0], [5], [], []]], expected: [2, 4, 5, 6] },
      { args: [[[], [0, 2], []]], expected: [0, 1, 2] },
    ],
  }),
  code({
    id: "recipes-from-supplies",
    topicId: "graph-topo",
    title: "Recipes from supplies",
    difficulty: "medium",
    sheetOrder: 4,
    links: links("Find all possible recipes from given supplies", lc("find-all-possible-recipes-from-given-supplies")),
    blurb: "Which recipes can you cook, including ones that depend on other recipes?",
    prompt:
      "recipes[i] needs every ingredient in ingredients[i]. supplies are the items you already have. A recipe you cook becomes a supply. Return the recipes you can cook, in the order they first become possible when you scan the recipe list from the start on each pass.\n\nYou may cook a recipe only once. An ingredient that is never supplied and never cooked blocks that recipe.",
    examples: [
      {
        input: "solve([\"bread\", \"sandwich\", \"burger\"], [[\"yeast\", \"flour\"], [\"bread\", \"meat\"], [\"sandwich\", \"meat\", \"bread\"]], [\"yeast\", \"flour\", \"meat\"])",
        output: "[\"bread\", \"sandwich\", \"burger\"]",
      },
    ],
    constraints: ["At most 100 recipes."],
    hints: ["A set of what you currently have is enough.", "Repeat the recipe list until a full pass cooks nothing new."],
    approach: "Keep a set of supplies. Scan recipes in order and cook the first ones whose ingredients are all present. Repeat until a pass adds nothing.",
    starter: "function solve(recipes, ingredients, supplies) {\n  \n}\n",
    solution:
      "function solve(recipes, ingredients, supplies) {\n  const have = new Set(supplies);\n  const used = new Set();\n  const out = [];\n  let changed = true;\n  while (changed) {\n    changed = false;\n    for (let i = 0; i < recipes.length; i++) {\n      if (used.has(i)) continue;\n      if (ingredients[i].every((item) => have.has(item))) {\n        have.add(recipes[i]);\n        used.add(i);\n        out.push(recipes[i]);\n        changed = true;\n      }\n    }\n  }\n  return out;\n}\n",
    tests: [
      {
        args: [["bread", "sandwich", "burger"], [["yeast", "flour"], ["bread", "meat"], ["sandwich", "meat", "bread"]], ["yeast", "flour", "meat"]],
        expected: ["bread", "sandwich", "burger"],
      },
      { args: [["bread"], [["yeast", "flour"]], ["yeast"]], expected: [] },
    ],
  }),
  code({
    id: "alien-dictionary",
    topicId: "graph-topo",
    title: "Alien dictionary",
    difficulty: "hard",
    sheetOrder: 5,
    links: links("Alien dictionary", lc("alien-dictionary")),
    blurb: "The smallest alphabetical order of the alien letters.",
    prompt:
      "words are sorted in the alien language. Derive the order of the letters. When several letters are ready, take the one that comes first in ordinary alphabet order, so the answer is unique. Return that string. Return an empty string when the words contradict each other, including when a longer word comes before its own prefix.\n\nThe first difference between two neighboring words is one ordering rule.",
    examples: [
      { input: "solve([\"wrt\", \"wrf\", \"er\", \"ett\", \"rftt\"])", output: "\"wertf\"" },
      { input: "solve([\"z\", \"x\", \"z\"])", output: "\"\"" },
    ],
    constraints: ["At most 100 words.", "Words use lowercase English letters."],
    hints: ["Compare adjacent words until the letters differ.", "A cycle, or a longer word before its prefix, is invalid."],
    approach: "Build a graph of letter orderings. Kahn's algorithm with the smallest ready letter first produces the order. If some letter never reaches indegree 0, return an empty string.",
    starter: "function solve(words) {\n  \n}\n",
    solution:
      "function solve(words) {\n  const graph = new Map();\n  for (const word of words) for (const ch of word) if (!graph.has(ch)) graph.set(ch, new Set());\n  for (let i = 0; i + 1 < words.length; i++) {\n    const a = words[i];\n    const b = words[i + 1];\n    if (a.length > b.length && a.startsWith(b)) return '';\n    for (let k = 0; k < Math.min(a.length, b.length); k++) if (a[k] !== b[k]) { graph.get(a[k]).add(b[k]); break; }\n  }\n  const indegree = new Map([...graph.keys()].map((ch) => [ch, 0]));\n  for (const tos of graph.values()) for (const ch of tos) indegree.set(ch, indegree.get(ch) + 1);\n  const ready = [...indegree.keys()].filter((ch) => indegree.get(ch) === 0);\n  let order = '';\n  while (ready.length) {\n    ready.sort();\n    const ch = ready.shift();\n    order += ch;\n    for (const next of graph.get(ch)) {\n      indegree.set(next, indegree.get(next) - 1);\n      if (indegree.get(next) === 0) ready.push(next);\n    }\n  }\n  return order.length === graph.size ? order : '';\n}\n",
    tests: [
      { args: [["wrt", "wrf", "er", "ett", "rftt"]], expected: "wertf" },
      { args: [["z", "x"]], expected: "zx" },
      { args: [["z", "x", "z"]], expected: "" },
    ],
  }),
  code({
    id: "minimum-spanning-tree",
    topicId: "graph-mst",
    title: "Minimum spanning tree",
    difficulty: "medium",
    sheetOrder: 1,
    links: links("Minimum spanning tree"),
    blurb: "The cheapest set of edges that still connects every node.",
    prompt:
      "There are n nodes, numbered 0 through n - 1. edges[i] is [u, v, weight], an undirected edge. Return the total weight of a minimum spanning tree. If the edges cannot connect every node, return -1.\n\nSort the edges by weight and add an edge when it joins two different components.",
    examples: [{ input: "solve(4, [[0, 1, 1], [0, 2, 2], [1, 2, 2], [2, 3, 1]])", output: "4" }],
    constraints: ["n is at most 100."],
    hints: ["A union-find structure tells you whether two ends are already connected.", "Stop when you have added n - 1 edges."],
    approach: "Kruskal's algorithm: sort by weight, skip an edge whose ends share a parent, otherwise unite them and add the weight. The tree exists only after n - 1 unions.",
    starter: "function solve(n, edges) {\n  \n}\n",
    solution:
      "function solve(n, edges) {\n  const sorted = [...edges].sort((a, b) => a[2] - b[2]);\n  const parent = [...Array(n).keys()];\n  const find = (x) => parent[x] === x ? x : (parent[x] = find(parent[x]));\n  let weight = 0;\n  let used = 0;\n  for (const [u, v, w] of sorted) {\n    const a = find(u);\n    const b = find(v);\n    if (a === b) continue;\n    parent[a] = b;\n    weight += w;\n    used += 1;\n  }\n  return used === n - 1 ? weight : -1;\n}\n",
    tests: [
      { args: [4, [[0, 1, 1], [0, 2, 2], [1, 2, 2], [2, 3, 1]]], expected: 4 },
      { args: [2, []], expected: -1 },
    ],
  }),
  code({
    id: "redundant-connection",
    topicId: "graph-mst",
    title: "Redundant connection",
    difficulty: "medium",
    sheetOrder: 2,
    links: links("Redundant connection", lc("redundant-connection")),
    blurb: "The last edge that closes a cycle.",
    prompt:
      "edges is a list of undirected edges that started as a tree and then gained one extra edge. Nodes are numbered from 1. Return the edge that can be removed to leave a tree. If several edges could be removed, return the one that appears latest in the input.\n\nWalk the edges in order. The first edge whose ends are already connected is that extra edge.",
    examples: [
      { input: "solve([[1, 2], [1, 3], [2, 3]])", output: "[2, 3]" },
      { input: "solve([[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]])", output: "[1, 4]" },
    ],
    constraints: ["There are at most 1000 edges."],
    hints: ["Union-find starts with every node alone.", "An edge inside one component is the redundant one."],
    approach: "Process edges from first to last. Unite the ends when they differ. The first edge that does not unite anything is the answer, and because you go in order it is the latest such edge in these inputs.",
    starter: "function solve(edges) {\n  \n}\n",
    solution:
      "function solve(edges) {\n  const parent = [...Array(edges.length + 1).keys()];\n  const find = (x) => parent[x] === x ? x : (parent[x] = find(parent[x]));\n  for (const [u, v] of edges) {\n    const a = find(u);\n    const b = find(v);\n    if (a === b) return [u, v];\n    parent[a] = b;\n  }\n  return [];\n}\n",
    tests: [
      { args: [[[1, 2], [1, 3], [2, 3]]], expected: [2, 3] },
      { args: [[[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]]], expected: [1, 4] },
    ],
  }),
  code({
    id: "kruskal",
    topicId: "graph-mst",
    title: "Kruskal's algorithm",
    difficulty: "medium",
    sheetOrder: 3,
    links: links("Kruskal algorithm"),
    blurb: "The edges Kruskal adds, in the order they are added.",
    prompt:
      "There are n nodes, numbered 0 through n - 1. edges[i] is [u, v, weight], undirected. Run Kruskal's algorithm. Return the edges that enter the spanning tree, in the order they are added. Write each edge as [smaller node, larger node].\n\nWhen weights tie, consider the smaller first node, then the smaller second node, first. The graph is connected.",
    examples: [{ input: "solve(4, [[0, 1, 1], [0, 2, 2], [1, 2, 2], [2, 3, 1]])", output: "[[0, 1], [2, 3], [0, 2]]" }],
    constraints: ["n is at most 100."],
    hints: ["Sort by weight, then by the endpoints.", "Skip an edge that joins two nodes already in the same component."],
    approach: "Sort the edges, then unite endpoints that differ. Record each accepted edge with the smaller endpoint first.",
    starter: "function solve(n, edges) {\n  \n}\n",
    solution:
      "function solve(n, edges) {\n  const sorted = edges.map(([u, v, w]) => [Math.min(u, v), Math.max(u, v), w]).sort((a, b) => a[2] - b[2] || a[0] - b[0] || a[1] - b[1]);\n  const parent = [...Array(n).keys()];\n  const find = (x) => parent[x] === x ? x : (parent[x] = find(parent[x]));\n  const chosen = [];\n  for (const [u, v] of sorted) {\n    const a = find(u);\n    const b = find(v);\n    if (a === b) continue;\n    parent[a] = b;\n    chosen.push([u, v]);\n  }\n  return chosen;\n}\n",
    tests: [{ args: [4, [[0, 1, 1], [0, 2, 2], [1, 2, 2], [2, 3, 1]]], expected: [[0, 1], [2, 3], [0, 2]] }],
  }),
  code({
    id: "network-connected",
    topicId: "graph-mst",
    title: "Make the network connected",
    difficulty: "medium",
    sheetOrder: 4,
    links: links("Number of operations to make network connected", lc("number-of-operations-to-make-network-connected")),
    blurb: "How many cables you must move to connect every computer.",
    prompt:
      "There are n computers, numbered 0 through n - 1. connections lists undirected cables. You may remove a cable that is not the only path between its ends and plug it between two disconnected computers. Return the minimum number of such moves that connects every computer, or -1 when there are not enough cables.\n\nA connected network of n computers needs at least n - 1 cables.",
    examples: [
      { input: "solve(4, [[0, 1], [0, 2], [1, 2]])", output: "1" },
      { input: "solve(6, [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3]])", output: "2" },
      { input: "solve(6, [[0, 1], [0, 2], [0, 3], [1, 2]])", output: "-1" },
    ],
    constraints: ["n is at most 200."],
    hints: ["Count the components and the spare cables.", "You need one spare cable for each component beyond the first."],
    approach: "Union the cables. Spare cables are the ones that do not reduce the component count. If the spares are at least components - 1, that difference is the answer. Otherwise return -1.",
    starter: "function solve(n, connections) {\n  \n}\n",
    solution:
      "function solve(n, connections) {\n  const parent = [...Array(n).keys()];\n  const find = (x) => parent[x] === x ? x : (parent[x] = find(parent[x]));\n  let components = n;\n  let spare = 0;\n  for (const [u, v] of connections) {\n    const a = find(u);\n    const b = find(v);\n    if (a === b) spare += 1;\n    else { parent[a] = b; components -= 1; }\n  }\n  return spare >= components - 1 ? components - 1 : -1;\n}\n",
    tests: [
      { args: [4, [[0, 1], [0, 2], [1, 2]]], expected: 1 },
      { args: [6, [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3]]], expected: 2 },
      { args: [6, [[0, 1], [0, 2], [0, 3], [1, 2]]], expected: -1 },
    ],
  }),
  code({
    id: "remove-stones",
    topicId: "graph-mst",
    title: "Most stones removed with the same row or column",
    difficulty: "medium",
    sheetOrder: 5,
    links: links("Most stones removed with same row or column", lc("most-stones-removed-with-same-row-or-column")),
    blurb: "How many stones you can remove when a share of row or column is a move.",
    prompt:
      "stones[i] is [row, column]. In one move you remove a stone that shares a row or a column with another stone that is still there. Return the largest number of stones you can remove.\n\nStones that share rows and columns form one group. In a group of size s you can remove s - 1 stones, leaving one.",
    examples: [
      { input: "solve([[0, 0], [0, 1], [1, 0], [1, 2], [2, 1], [2, 2]])", output: "5" },
      { input: "solve([[0, 0], [0, 2], [1, 1], [2, 0], [2, 2]])", output: "3" },
    ],
    constraints: ["At most 1000 stones."],
    hints: ["Union a row id with a column id, using a different namespace for columns.", "The answer is the number of stones minus the number of groups."],
    approach: "Treat each row and each column as a union-find node. Every stone unites its row with its column. Each connected group of stones can be reduced to one stone.",
    starter: "function solve(stones) {\n  \n}\n",
    solution:
      "function solve(stones) {\n  const parent = new Map();\n  const find = (x) => {\n    if (!parent.has(x)) parent.set(x, x);\n    if (parent.get(x) !== x) parent.set(x, find(parent.get(x)));\n    return parent.get(x);\n  };\n  const unite = (a, b) => { a = find(a); b = find(b); if (a !== b) parent.set(a, b); };\n  for (const [row, col] of stones) unite(row, col + 10001);\n  const roots = new Set(stones.map(([row]) => find(row)));\n  return stones.length - roots.size;\n}\n",
    tests: [
      { args: [[[0, 0], [0, 1], [1, 0], [1, 2], [2, 1], [2, 2]]], expected: 5 },
      { args: [[[0, 0], [0, 2], [1, 1], [2, 0], [2, 2]]], expected: 3 },
    ],
  }),
  code({
    id: "min-cost-points",
    topicId: "graph-mst",
    title: "Min cost to connect all points",
    difficulty: "medium",
    sheetOrder: 6,
    links: links("Min cost to connect all points", lc("min-cost-to-connect-all-points")),
    blurb: "The cheapest network when the cost is Manhattan distance.",
    prompt:
      "points[i] is [x, y]. The cost of connecting two points is the Manhattan distance, |x1 - x2| + |y1 - y2|. Return the minimum cost to connect every point, directly or through other points.\n\nThis is a complete graph, and the answer is the weight of its minimum spanning tree.",
    examples: [
      { input: "solve([[0, 0], [2, 2], [3, 10], [5, 2], [7, 0]])", output: "20" },
      { input: "solve([[3, 12], [-2, 5], [-4, 1]])", output: "18" },
    ],
    constraints: ["At most 100 points."],
    hints: ["You do not need to store every edge if you generate them while sorting.", "Kruskal still works: add the next cheapest pair that joins two components."],
    approach: "Build every pair with its Manhattan distance, sort by cost, and add a pair when its points are in different components.",
    starter: "function solve(points) {\n  \n}\n",
    solution:
      "function solve(points) {\n  const edges = [];\n  for (let i = 0; i < points.length; i++) for (let j = i + 1; j < points.length; j++) {\n    edges.push([i, j, Math.abs(points[i][0] - points[j][0]) + Math.abs(points[i][1] - points[j][1])]);\n  }\n  edges.sort((a, b) => a[2] - b[2]);\n  const parent = [...Array(points.length).keys()];\n  const find = (x) => parent[x] === x ? x : (parent[x] = find(parent[x]));\n  let cost = 0;\n  for (const [u, v, w] of edges) {\n    const a = find(u);\n    const b = find(v);\n    if (a === b) continue;\n    parent[a] = b;\n    cost += w;\n  }\n  return cost;\n}\n",
    tests: [
      { args: [[[0, 0], [2, 2], [3, 10], [5, 2], [7, 0]]], expected: 20 },
      { args: [[[3, 12], [-2, 5], [-4, 1]]], expected: 18 },
    ],
  }),
  code({
    id: "accounts-merge",
    topicId: "graph-mst",
    title: "Accounts merge",
    difficulty: "medium",
    sheetOrder: 7,
    links: links("Accounts merge", lc("accounts-merge")),
    blurb: "Combine accounts that share an email.",
    prompt:
      "accounts[i] starts with a name, then one or more emails. Two accounts are the same person when they share an email, even through a chain of other accounts. Return the merged accounts. Each account is the name followed by its emails sorted alphabetically. Sort the accounts by name, then by the first email.\n\nA name alone does not merge accounts. Only a shared email does.",
    examples: [
      {
        input: "solve([[\"John\", \"johnsmith@mail.com\", \"john_newyork@mail.com\"], [\"John\", \"johnsmith@mail.com\", \"john00@mail.com\"], [\"Mary\", \"mary@mail.com\"], [\"John\", \"johnnybravo@mail.com\"]])",
        output: "[[\"John\", \"john00@mail.com\", \"john_newyork@mail.com\", \"johnsmith@mail.com\"], [\"John\", \"johnnybravo@mail.com\"], [\"Mary\", \"mary@mail.com\"]]",
      },
    ],
    constraints: ["At most 1000 accounts."],
    hints: ["Union every email in one account with the first email of that account.", "The name can be stored on any email in the group."],
    approach: "Union-find on emails. Each account unites its emails and records the name. Group emails by root, sort them, and sort the finished accounts.",
    starter: "function solve(accounts) {\n  \n}\n",
    solution:
      "function solve(accounts) {\n  const parent = new Map();\n  const owner = new Map();\n  const find = (x) => {\n    if (!parent.has(x)) parent.set(x, x);\n    if (parent.get(x) !== x) parent.set(x, find(parent.get(x)));\n    return parent.get(x);\n  };\n  for (const account of accounts) {\n    const name = account[0];\n    for (let i = 1; i < account.length; i++) {\n      owner.set(account[i], name);\n      if (!parent.has(account[i])) parent.set(account[i], account[i]);\n      const a = find(account[1]);\n      const b = find(account[i]);\n      if (a !== b) parent.set(b, a);\n    }\n  }\n  const groups = new Map();\n  for (const email of owner.keys()) {\n    const root = find(email);\n    if (!groups.has(root)) groups.set(root, []);\n    groups.get(root).push(email);\n  }\n  const out = [];\n  for (const emails of groups.values()) {\n    emails.sort();\n    out.push([owner.get(emails[0]), ...emails]);\n  }\n  return out.sort((a, b) => a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : a[1] < b[1] ? -1 : 1);\n}\n",
    tests: [
      {
        args: [[["John", "johnsmith@mail.com", "john_newyork@mail.com"], ["John", "johnsmith@mail.com", "john00@mail.com"], ["Mary", "mary@mail.com"], ["John", "johnnybravo@mail.com"]]],
        expected: [["John", "john00@mail.com", "john_newyork@mail.com", "johnsmith@mail.com"], ["John", "johnnybravo@mail.com"], ["Mary", "mary@mail.com"]],
      },
    ],
  }),
  code({
    id: "dijkstra",
    topicId: "graph-dijkstra",
    title: "Dijkstra",
    difficulty: "medium",
    sheetOrder: 1,
    links: links("Dijkstra shortest path"),
    blurb: "Shortest distances from one source on non-negative edges.",
    prompt:
      "There are n nodes, numbered 0 through n - 1. edges[i] is a directed edge [u, v, weight] with a non-negative weight. Return an array of the shortest distance from source to every node. Use -1 when a node cannot be reached. The source has distance 0.\n\nAlways expand the unsettled node with the smallest distance.",
    examples: [{ input: "solve(4, [[0, 1, 1], [0, 2, 4], [1, 2, 1], [1, 3, 2], [2, 3, 1]], 0)", output: "[0, 1, 2, 3]" }],
    constraints: ["n is at most 100.", "Weights are non-negative."],
    hints: ["A distance array starts at infinity, except the source.", "A better path updates a neighbor and puts it back in the frontier."],
    approach: "Dijkstra with a simple priority list. Pop the smallest tentative distance, and relax every outgoing edge. Unreached nodes become -1.",
    starter: "function solve(n, edges, source) {\n  \n}\n",
    solution:
      "function solve(n, edges, source) {\n  const graph = Array.from({ length: n }, () => []);\n  for (const [u, v, w] of edges) graph[u].push([v, w]);\n  const dist = Array(n).fill(Infinity);\n  dist[source] = 0;\n  const heap = [[0, source]];\n  while (heap.length) {\n    heap.sort((a, b) => a[0] - b[0]);\n    const [cost, node] = heap.shift();\n    if (cost !== dist[node]) continue;\n    for (const [near, w] of graph[node]) if (cost + w < dist[near]) { dist[near] = cost + w; heap.push([dist[near], near]); }\n  }\n  return dist.map((value) => value === Infinity ? -1 : value);\n}\n",
    tests: [
      { args: [4, [[0, 1, 1], [0, 2, 4], [1, 2, 1], [1, 3, 2], [2, 3, 1]], 0], expected: [0, 1, 2, 3] },
      { args: [2, [], 0], expected: [0, -1] },
    ],
  }),
  code({
    id: "network-delay",
    topicId: "graph-dijkstra",
    title: "Network delay time",
    difficulty: "medium",
    sheetOrder: 2,
    links: links("Network delay time", lc("network-delay-time")),
    blurb: "How long until every node has received the signal.",
    prompt:
      "times[i] is a directed edge [u, v, minutes]. There are n nodes, numbered 1 through n. The signal starts at node k. Return the time when the last node receives it, or -1 if some node never does.\n\nThat time is the maximum shortest-path distance from k.",
    examples: [
      { input: "solve([[2, 1, 1], [2, 3, 1], [3, 4, 1]], 4, 2)", output: "2" },
      { input: "solve([[1, 2, 1]], 2, 2)", output: "-1" },
    ],
    constraints: ["n is at most 100.", "Times are positive."],
    hints: ["Run Dijkstra from k.", "If any node stays unreachable, return -1."],
    approach: "Shortest paths from k. The answer is the largest finite distance, or -1 when any node was not reached.",
    starter: "function solve(times, n, k) {\n  \n}\n",
    solution:
      "function solve(times, n, k) {\n  const graph = Array.from({ length: n + 1 }, () => []);\n  for (const [u, v, w] of times) graph[u].push([v, w]);\n  const dist = Array(n + 1).fill(Infinity);\n  dist[k] = 0;\n  const heap = [[0, k]];\n  while (heap.length) {\n    heap.sort((a, b) => a[0] - b[0]);\n    const [cost, node] = heap.shift();\n    if (cost !== dist[node]) continue;\n    for (const [near, w] of graph[node]) if (cost + w < dist[near]) { dist[near] = cost + w; heap.push([dist[near], near]); }\n  }\n  let worst = 0;\n  for (let i = 1; i <= n; i++) {\n    if (dist[i] === Infinity) return -1;\n    worst = Math.max(worst, dist[i]);\n  }\n  return worst;\n}\n",
    tests: [
      { args: [[[2, 1, 1], [2, 3, 1], [3, 4, 1]], 4, 2], expected: 2 },
      { args: [[[1, 2, 1]], 2, 1], expected: 1 },
      { args: [[[1, 2, 1]], 2, 2], expected: -1 },
    ],
  }),
  code({
    id: "cheapest-flights",
    topicId: "graph-dijkstra",
    title: "Cheapest flights within k stops",
    difficulty: "medium",
    sheetOrder: 3,
    links: links("Cheapest flights within k stops", lc("cheapest-flights-within-k-stops")),
    blurb: "The cheapest price with at most k stops.",
    prompt:
      "There are n cities, numbered 0 through n - 1. flights[i] is a directed flight [from, to, price]. Return the cheapest price from src to dst with at most k stops. A stop is an intermediate city, so a direct flight uses 0 stops. Return -1 when no such route exists.\n\nA path may be cheaper if it uses more stops, but it cannot use more than k.",
    examples: [
      { input: "solve(4, [[0, 1, 100], [1, 2, 100], [2, 0, 100], [1, 3, 600], [2, 3, 200]], 0, 3, 1)", output: "700" },
      { input: "solve(3, [[0, 1, 100], [1, 2, 100], [0, 2, 500]], 0, 2, 1)", output: "200" },
    ],
    constraints: ["n is at most 100.", "k is at most n - 1."],
    hints: ["Relax every edge once per allowed hop.", "Copy the distance array so a flight added in this round is not chained inside the same round."],
    approach: "Bellman-Ford for k + 1 hops. Each round uses the distances from the previous round, so one round is one more flight. The destination's distance after those rounds is the answer.",
    starter: "function solve(n, flights, src, dst, k) {\n  \n}\n",
    solution:
      "function solve(n, flights, src, dst, k) {\n  let dist = Array(n).fill(Infinity);\n  dist[src] = 0;\n  for (let hop = 0; hop <= k; hop++) {\n    const next = [...dist];\n    for (const [u, v, w] of flights) if (dist[u] !== Infinity) next[v] = Math.min(next[v], dist[u] + w);\n    dist = next;\n  }\n  return dist[dst] === Infinity ? -1 : dist[dst];\n}\n",
    tests: [
      { args: [4, [[0, 1, 100], [1, 2, 100], [2, 0, 100], [1, 3, 600], [2, 3, 200]], 0, 3, 1], expected: 700 },
      { args: [3, [[0, 1, 100], [1, 2, 100], [0, 2, 500]], 0, 2, 1], expected: 200 },
      { args: [3, [[0, 1, 100], [1, 2, 100], [0, 2, 500]], 0, 2, 0], expected: 500 },
    ],
  }),
  code({
    id: "min-effort-path",
    topicId: "graph-dijkstra",
    title: "Path with minimum effort",
    difficulty: "medium",
    sheetOrder: 4,
    links: links("Path with minimum effort", lc("path-with-minimum-effort")),
    blurb: "The route whose largest step is as small as possible.",
    prompt:
      "heights[r][c] is the height of a cell. A step to an adjacent cell, up, down, left, or right, costs the absolute difference of the heights. The effort of a path is the maximum step on it. Return the minimum effort of any path from the top-left cell to the bottom-right cell.\n\nYou want the path whose hardest step is the easiest among all paths.",
    examples: [
      { input: "solve([[1, 2, 2], [3, 8, 2], [5, 3, 5]])", output: "2" },
      { input: "solve([[1, 2, 3], [3, 8, 4], [5, 3, 5]])", output: "1" },
    ],
    constraints: ["The grid has at most 100 by 100 cells."],
    hints: ["The edge cost into a neighbor is the max of the effort so far and this step.", "Dijkstra still works when the cost is that running maximum."],
    approach: "Search with a priority on effort. Moving to a neighbor costs the max of the effort already paid and the height difference. The first time you reach the bottom-right, that effort is best.",
    starter: "function solve(heights) {\n  \n}\n",
    solution:
      "function solve(heights) {\n  const rows = heights.length;\n  const cols = heights[0].length;\n  const best = Array.from({ length: rows }, () => Array(cols).fill(Infinity));\n  best[0][0] = 0;\n  const heap = [[0, 0, 0]];\n  while (heap.length) {\n    heap.sort((a, b) => a[0] - b[0]);\n    const [effort, r, c] = heap.shift();\n    if (effort !== best[r][c]) continue;\n    if (r === rows - 1 && c === cols - 1) return effort;\n    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {\n      const nr = r + dr;\n      const nc = c + dc;\n      if (nr < 0 || nc < 0 || nr >= rows || nc >= cols) continue;\n      const next = Math.max(effort, Math.abs(heights[nr][nc] - heights[r][c]));\n      if (next < best[nr][nc]) { best[nr][nc] = next; heap.push([next, nr, nc]); }\n    }\n  }\n  return best[rows - 1][cols - 1];\n}\n",
    tests: [
      { args: [[[1, 2, 2], [3, 8, 2], [5, 3, 5]]], expected: 2 },
      { args: [[[1, 2, 3], [3, 8, 4], [5, 3, 5]]], expected: 1 },
    ],
  }),
  code({
    id: "swim-rising-water",
    topicId: "graph-dijkstra",
    title: "Swim in rising water",
    difficulty: "medium",
    sheetOrder: 5,
    links: links("Swim in rising water", lc("swim-in-rising-water")),
    blurb: "The least time t such that a path of cells at most t reaches the corner.",
    prompt:
      "grid[r][c] is the water level at which you can enter that cell. At time t you may swim through any cell whose value is at most t, moving up, down, left, or right. You start at the top-left at time 0 and need the bottom-right. Return the least t that makes a path possible.\n\nOn a path, t has to be at least every cell on it, so t is the maximum cell on the path. You want the path whose maximum cell is as small as possible.",
    examples: [
      { input: "solve([[0, 2], [1, 3]])", output: "3" },
      { input: "solve([[0, 1, 2, 3, 4], [24, 23, 22, 21, 5], [12, 13, 14, 15, 16], [11, 17, 18, 19, 20], [10, 9, 8, 7, 6]])", output: "16" },
    ],
    constraints: ["The grid is n by n, with n at most 50.", "The values are a permutation of 0 through n * n - 1."],
    hints: ["Entering a neighbor raises t to at least that neighbor's value.", "Dijkstra on that running maximum reaches the corner at the best t."],
    approach: "The cost of a path is the highest cell on it. Expand the frontier by the smallest such cost. Moving into a cell sets the cost to the max of the cost so far and the cell's value.",
    starter: "function solve(grid) {\n  \n}\n",
    solution:
      "function solve(grid) {\n  const n = grid.length;\n  const best = Array.from({ length: n }, () => Array(n).fill(Infinity));\n  best[0][0] = grid[0][0];\n  const heap = [[grid[0][0], 0, 0]];\n  while (heap.length) {\n    heap.sort((a, b) => a[0] - b[0]);\n    const [time, r, c] = heap.shift();\n    if (time !== best[r][c]) continue;\n    if (r === n - 1 && c === n - 1) return time;\n    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {\n      const nr = r + dr;\n      const nc = c + dc;\n      if (nr < 0 || nc < 0 || nr >= n || nc >= n) continue;\n      const next = Math.max(time, grid[nr][nc]);\n      if (next < best[nr][nc]) { best[nr][nc] = next; heap.push([next, nr, nc]); }\n    }\n  }\n  return best[n - 1][n - 1];\n}\n",
    tests: [
      { args: [[[0, 2], [1, 3]]], expected: 3 },
      { args: [[[0, 1, 2, 3, 4], [24, 23, 22, 21, 5], [12, 13, 14, 15, 16], [11, 17, 18, 19, 20], [10, 9, 8, 7, 6]]], expected: 16 },
    ],
  }),
  code({
    id: "negative-cycle",
    topicId: "graph-bellman",
    title: "Negative cycle detection",
    difficulty: "medium",
    sheetOrder: 1,
    links: links("Negative weight cycle detection"),
    blurb: "True when a walk can decrease its cost forever.",
    prompt:
      "There are n nodes, numbered 0 through n - 1. edges[i] is a directed edge [u, v, weight]. Weights may be negative. Return true when the graph contains a negative cycle, anywhere, not only from node 0.\n\nAfter n - 1 rounds of relaxing every edge, one more improvement means a negative cycle is feeding that path.",
    examples: [
      { input: "solve(3, [[0, 1, 1], [1, 2, -1], [2, 0, -1]])", output: "true" },
      { input: "solve(3, [[0, 1, 1], [1, 2, 1]])", output: "false" },
    ],
    constraints: ["n is at most 100."],
    hints: ["Start every distance at 0 so a cycle that does not touch node 0 is still visible.", "The nth relaxation is the test."],
    approach: "Bellman-Ford from every node at once, by initializing distances to 0. If the nth pass still improves an edge, a negative cycle exists.",
    starter: "function solve(n, edges) {\n  \n}\n",
    solution:
      "function solve(n, edges) {\n  const dist = Array(n).fill(0);\n  for (let round = 0; round < n; round++) {\n    let changed = false;\n    for (const [u, v, w] of edges) if (dist[u] + w < dist[v]) {\n      dist[v] = dist[u] + w;\n      changed = true;\n      if (round === n - 1) return true;\n    }\n    if (!changed) return false;\n  }\n  return false;\n}\n",
    tests: [
      { args: [3, [[0, 1, 1], [1, 2, -1], [2, 0, -1]]], expected: true },
      { args: [3, [[0, 1, 1], [1, 2, 1]]], expected: false },
    ],
  }),
  code({
    id: "cheapest-flights-bf",
    topicId: "graph-bellman",
    title: "Cheapest flights within k stops, relaxed edge by edge",
    difficulty: "medium",
    sheetOrder: 2,
    links: links("Cheapest flights within k stops", lc("cheapest-flights-within-k-stops")),
    blurb: "The same limit on stops, computed by relaxing every flight once per hop.",
    prompt:
      "There are n cities, numbered 0 through n - 1. flights[i] is [from, to, price]. Return the cheapest price from src to dst using at most k stops, or -1 if none exists.\n\nDo it by relaxing every flight once for each allowed hop. A hop uses the prices from the previous hop only, so one cheap flight is not applied twice inside the same round.",
    examples: [{ input: "solve(3, [[0, 1, 100], [1, 2, 100], [0, 2, 500]], 0, 2, 1)", output: "200" }],
    constraints: ["n is at most 100."],
    hints: ["k stops means k + 1 flights.", "Copy the distance row before the round."],
    approach: "Initialize only the source to 0. For each of k + 1 rounds, relax every flight from the previous distances into a fresh row. Read the destination.",
    starter: "function solve(n, flights, src, dst, k) {\n  \n}\n",
    solution:
      "function solve(n, flights, src, dst, k) {\n  let dist = Array(n).fill(Infinity);\n  dist[src] = 0;\n  for (let hop = 0; hop <= k; hop++) {\n    const next = [...dist];\n    for (const [u, v, w] of flights) if (dist[u] !== Infinity) next[v] = Math.min(next[v], dist[u] + w);\n    dist = next;\n  }\n  return dist[dst] === Infinity ? -1 : dist[dst];\n}\n",
    tests: [
      { args: [3, [[0, 1, 100], [1, 2, 100], [0, 2, 500]], 0, 2, 1], expected: 200 },
      { args: [4, [[0, 1, 100], [1, 2, 100], [2, 0, 100], [1, 3, 600], [2, 3, 200]], 0, 3, 1], expected: 700 },
    ],
  }),
  code({
    id: "floyd-negative",
    topicId: "graph-floyd",
    title: "Negative cycle by Floyd-Warshall",
    difficulty: "medium",
    sheetOrder: 1,
    links: links("Detect negative cycle using Floyd Warshall"),
    blurb: "A negative diagonal after all-pairs relaxation.",
    prompt:
      "There are n nodes, numbered 0 through n - 1. edges[i] is a directed edge [u, v, weight]. Return true when a negative cycle exists.\n\nFloyd-Warshall fills the shortest path between every pair. A negative cycle shows up as a negative distance from a node back to itself.",
    examples: [
      { input: "solve(3, [[0, 1, 1], [1, 2, -1], [2, 0, -1]])", output: "true" },
      { input: "solve(3, [[0, 1, 1], [1, 2, -1]])", output: "false" },
    ],
    constraints: ["n is at most 100."],
    hints: ["Missing edges start at infinity, and the diagonal starts at 0.", "After the triple loop, look at dist[i][i]."],
    approach: "Build the distance matrix, then for every intermediate k relax every pair. A negative dist[i][i] is a negative cycle.",
    starter: "function solve(n, edges) {\n  \n}\n",
    solution:
      "function solve(n, edges) {\n  const dist = Array.from({ length: n }, () => Array(n).fill(Infinity));\n  for (let i = 0; i < n; i++) dist[i][i] = 0;\n  for (const [u, v, w] of edges) dist[u][v] = Math.min(dist[u][v], w);\n  for (let k = 0; k < n; k++) for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {\n    if (dist[i][k] + dist[k][j] < dist[i][j]) dist[i][j] = dist[i][k] + dist[k][j];\n  }\n  return dist.some((row, i) => row[i] < 0);\n}\n",
    tests: [
      { args: [3, [[0, 1, 1], [1, 2, -1], [2, 0, -1]]], expected: true },
      { args: [3, [[0, 1, 1], [1, 2, -1]]], expected: false },
    ],
  }),
  code({
    id: "city-threshold",
    topicId: "graph-floyd",
    title: "City with the fewest neighbors within a threshold",
    difficulty: "medium",
    sheetOrder: 2,
    links: links("Find the city with the smallest number of neighbors at a threshold distance", lc("find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance")),
    blurb: "The city that can reach the fewest other cities within the distance limit.",
    prompt:
      "There are n cities, numbered 0 through n - 1. edges[i] is an undirected road [u, v, weight]. distanceThreshold is the farthest you care about. Return the city that can reach the fewest other cities at distance at most distanceThreshold. If two cities tie, return the one with the larger number.\n\nThe distance between two cities is the shortest path.",
    examples: [
      { input: "solve(4, [[0, 1, 3], [1, 2, 1], [1, 3, 4], [2, 3, 1]], 4)", output: "3" },
      { input: "solve(5, [[0, 1, 2], [0, 4, 8], [1, 2, 3], [1, 4, 2], [2, 3, 1], [3, 4, 1]], 2)", output: "0" },
    ],
    constraints: ["n is at most 100."],
    hints: ["All-pairs shortest paths answer every city's reachable count.", "On a tie, keep the greater city number."],
    approach: "Floyd-Warshall on the undirected roads. Count, for each city, how many others are within the threshold. Keep the smallest count, and on a tie the larger index.",
    starter: "function solve(n, edges, distanceThreshold) {\n  \n}\n",
    solution:
      "function solve(n, edges, distanceThreshold) {\n  const dist = Array.from({ length: n }, () => Array(n).fill(Infinity));\n  for (let i = 0; i < n; i++) dist[i][i] = 0;\n  for (const [u, v, w] of edges) { dist[u][v] = Math.min(dist[u][v], w); dist[v][u] = Math.min(dist[v][u], w); }\n  for (let k = 0; k < n; k++) for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {\n    if (dist[i][k] + dist[k][j] < dist[i][j]) dist[i][j] = dist[i][k] + dist[k][j];\n  }\n  let best = Infinity;\n  let city = -1;\n  for (let i = 0; i < n; i++) {\n    let count = 0;\n    for (let j = 0; j < n; j++) if (i !== j && dist[i][j] <= distanceThreshold) count += 1;\n    if (count <= best) { best = count; city = i; }\n  }\n  return city;\n}\n",
    tests: [
      { args: [4, [[0, 1, 3], [1, 2, 1], [1, 3, 4], [2, 3, 1]], 4], expected: 3 },
      { args: [5, [[0, 1, 2], [0, 4, 8], [1, 2, 3], [1, 4, 2], [2, 3, 1], [3, 4, 1]], 2], expected: 0 },
    ],
  }),
  code({
    id: "all-pairs-shortest",
    topicId: "graph-floyd",
    title: "All-pairs shortest paths",
    difficulty: "medium",
    sheetOrder: 3,
    links: links("Floyd Warshall algorithm"),
    blurb: "The shortest directed distance between every pair.",
    prompt:
      "There are n nodes, numbered 0 through n - 1. edges[i] is a directed edge [u, v, weight]. Weights are non-negative. Return an n by n matrix of shortest distances. dist[i][j] is the shortest path from i to j. Use null when no path exists. dist[i][i] is 0.\n\nIf several edges share the same ends, the cheaper one matters.",
    examples: [{ input: "solve(3, [[0, 1, 2], [1, 2, 3]])", output: "[[0, 2, 5], [null, 0, 3], [null, null, 0]]" }],
    constraints: ["n is at most 100."],
    hints: ["Allow every node to be an intermediate, one at a time.", "A path through k is useful when it beats the distance you already have."],
    approach: "Initialize direct edges, then Floyd-Warshall: for each intermediate k, relax every pair i, j through k. Replace infinity with null at the end.",
    starter: "function solve(n, edges) {\n  \n}\n",
    solution:
      "function solve(n, edges) {\n  const dist = Array.from({ length: n }, () => Array(n).fill(Infinity));\n  for (let i = 0; i < n; i++) dist[i][i] = 0;\n  for (const [u, v, w] of edges) dist[u][v] = Math.min(dist[u][v], w);\n  for (let k = 0; k < n; k++) for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {\n    if (dist[i][k] + dist[k][j] < dist[i][j]) dist[i][j] = dist[i][k] + dist[k][j];\n  }\n  return dist.map((row) => row.map((value) => value === Infinity ? null : value));\n}\n",
    tests: [
      { args: [3, [[0, 1, 2], [1, 2, 3]]], expected: [[0, 2, 5], [null, 0, 3], [null, null, 0]] },
      { args: [2, [[0, 1, 4], [0, 1, 2]]], expected: [[0, 2], [null, 0]] },
    ],
  }),
];
