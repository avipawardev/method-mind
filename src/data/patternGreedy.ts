import { code, links } from "./sheetUtil";

const lc = (slug: string) => `https://leetcode.com/problems/${slug}/`;

export const patternGreedy = [
  code({
    id: "merge-intervals",
    topicId: "greedy-intervals",
    title: "Merge intervals",
    difficulty: "medium",
    sheetOrder: 1,
    links: links("Merge intervals", lc("merge-intervals")),
    blurb: "Overlap becomes one longer interval.",
    prompt:
      "intervals[i] is [start, end], inclusive. Merge every pair that overlaps or touches, and return the merged intervals sorted by start.\n\nTwo intervals overlap when one starts before the other ends, including the case where they only share an endpoint.",
    examples: [
      { input: "solve([[1, 3], [2, 6], [8, 10], [15, 18]])", output: "[[1, 6], [8, 10], [15, 18]]" },
      { input: "solve([[1, 4], [4, 5]])", output: "[[1, 5]]" },
    ],
    constraints: ["At most 1000 intervals."],
    hints: ["Sort by the start.", "If the next start is past the current end, begin a new interval. Otherwise extend the end."],
    approach: "Sort by start. Walk once, extending the last merged interval whenever the next one overlaps it.",
    starter: "function solve(intervals) {\n  \n}\n",
    solution:
      "function solve(intervals) {\n  const sorted = [...intervals].sort((a, b) => a[0] - b[0]);\n  const out = [];\n  for (const [start, end] of sorted) {\n    if (!out.length || start > out[out.length - 1][1]) out.push([start, end]);\n    else out[out.length - 1][1] = Math.max(out[out.length - 1][1], end);\n  }\n  return out;\n}\n",
    tests: [
      { args: [[[1, 3], [2, 6], [8, 10], [15, 18]]], expected: [[1, 6], [8, 10], [15, 18]] },
      { args: [[[1, 4], [4, 5]]], expected: [[1, 5]] },
    ],
  }),
  code({
    id: "insert-interval",
    topicId: "greedy-intervals",
    title: "Insert interval",
    difficulty: "medium",
    sheetOrder: 2,
    links: links("Insert interval", lc("insert-interval")),
    blurb: "Add one interval into a list that is already merged.",
    prompt:
      "intervals is sorted by start and the intervals do not overlap. Insert newInterval, which is [start, end], and merge anything it overlaps. Return the sorted merged list.\n\nAn empty list returns a list containing only the new interval.",
    examples: [
      { input: "solve([[1, 3], [6, 9]], [2, 5])", output: "[[1, 5], [6, 9]]" },
      { input: "solve([[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]], [4, 8])", output: "[[1, 2], [3, 10], [12, 16]]" },
    ],
    constraints: ["At most 1000 intervals."],
    hints: ["Copy the intervals that end before the new one starts.", "Merge every interval that overlaps the new one, then copy the rest."],
    approach: "Three stretches: intervals completely before, the overlapping run merged into the new interval, and intervals completely after.",
    starter: "function solve(intervals, newInterval) {\n  \n}\n",
    solution:
      "function solve(intervals, newInterval) {\n  const out = [];\n  let [start, end] = newInterval;\n  let i = 0;\n  while (i < intervals.length && intervals[i][1] < start) out.push(intervals[i++]);\n  while (i < intervals.length && intervals[i][0] <= end) { start = Math.min(start, intervals[i][0]); end = Math.max(end, intervals[i][1]); i++; }\n  out.push([start, end]);\n  while (i < intervals.length) out.push(intervals[i++]);\n  return out;\n}\n",
    tests: [
      { args: [[[1, 3], [6, 9]], [2, 5]], expected: [[1, 5], [6, 9]] },
      { args: [[[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]], [4, 8]], expected: [[1, 2], [3, 10], [12, 16]] },
    ],
  }),
  code({
    id: "non-overlapping-intervals",
    topicId: "greedy-intervals",
    title: "Non-overlapping intervals",
    difficulty: "medium",
    sheetOrder: 3,
    links: links("Non-overlapping intervals", lc("non-overlapping-intervals")),
    blurb: "How many intervals you must remove so the rest do not overlap.",
    prompt:
      "intervals[i] is [start, end]. Return the smallest number of intervals to remove so the remaining ones do not overlap. Touching at an endpoint is allowed: [1, 2] and [2, 3] can both stay.\n\nKeeping the interval that ends sooner leaves more room for the ones that follow.",
    examples: [
      { input: "solve([[1, 2], [2, 3], [3, 4], [1, 3]])", output: "1" },
      { input: "solve([[1, 2], [1, 2], [1, 2]])", output: "2" },
    ],
    constraints: ["At most 1000 intervals."],
    hints: ["Sort by the end.", "If the next interval starts before the last kept end, it must be removed."],
    approach: "Sort by ending time. Keep an interval when it starts at or after the end of the last one you kept. The removals are the intervals you skip.",
    starter: "function solve(intervals) {\n  \n}\n",
    solution:
      "function solve(intervals) {\n  const sorted = [...intervals].sort((a, b) => a[1] - b[1]);\n  let end = -Infinity;\n  let keep = 0;\n  for (const [start, finish] of sorted) if (start >= end) { keep += 1; end = finish; }\n  return intervals.length - keep;\n}\n",
    tests: [
      { args: [[[1, 2], [2, 3], [3, 4], [1, 3]]], expected: 1 },
      { args: [[[1, 2], [1, 2], [1, 2]]], expected: 2 },
      { args: [[[1, 2], [2, 3]]], expected: 0 },
    ],
  }),
  code({
    id: "meeting-rooms-ii",
    topicId: "greedy-intervals",
    title: "Meeting rooms II",
    difficulty: "medium",
    sheetOrder: 4,
    links: links("Meeting rooms II", lc("meeting-rooms-ii")),
    blurb: "The fewest rooms that can hold every meeting.",
    prompt:
      "intervals[i] is a meeting [start, end]. A room is free at end, so a meeting that starts at that same time can use it. Return the smallest number of rooms that lets every meeting run.\n\nTwo meetings need different rooms only when their times overlap.",
    examples: [
      { input: "solve([[0, 30], [5, 10], [15, 20]])", output: "2" },
      { input: "solve([[7, 10], [2, 4]])", output: "1" },
    ],
    constraints: ["At most 1000 meetings."],
    hints: ["Sort the starts and the ends separately.", "A start before the next end means a new room. An end at or before that start frees a room."],
    approach: "Walk the starts in order and point at the earliest end that is still in use. If the meeting starts before that end, it needs another room. Otherwise reuse the room.",
    starter: "function solve(intervals) {\n  \n}\n",
    solution:
      "function solve(intervals) {\n  const starts = intervals.map((item) => item[0]).sort((a, b) => a - b);\n  const ends = intervals.map((item) => item[1]).sort((a, b) => a - b);\n  let rooms = 0;\n  let end = 0;\n  for (const start of starts) {\n    if (start < ends[end]) rooms += 1;\n    else end += 1;\n  }\n  return rooms;\n}\n",
    tests: [
      { args: [[[0, 30], [5, 10], [15, 20]]], expected: 2 },
      { args: [[[7, 10], [2, 4]]], expected: 1 },
    ],
  }),
  code({
    id: "burst-balloons",
    topicId: "greedy-intervals",
    title: "Minimum arrows to burst balloons",
    difficulty: "medium",
    sheetOrder: 5,
    links: links("Minimum number of arrows to burst balloons", lc("minimum-number-of-arrows-to-burst-balloons")),
    blurb: "One arrow at a point bursts every balloon that covers that point.",
    prompt:
      "points[i] is a balloon covering [start, end] along a line. An arrow shot at position x bursts every balloon with start <= x <= end. Return the fewest arrows that burst every balloon.\n\nA balloon that ends where the next one starts can share an arrow.",
    examples: [
      { input: "solve([[10, 16], [2, 8], [1, 6], [7, 12]])", output: "2" },
      { input: "solve([[1, 2], [3, 4], [5, 6], [7, 8]])", output: "4" },
      { input: "solve([[1, 2], [2, 3], [3, 4], [4, 5]])", output: "2" },
    ],
    constraints: ["At most 1000 balloons."],
    hints: ["Sort by the end.", "The first arrow goes at the end of the first balloon, and every balloon that covers that point is done."],
    approach: "Sort by ending point. Shoot at the current end. Any later balloon that starts after that end needs a new arrow.",
    starter: "function solve(points) {\n  \n}\n",
    solution:
      "function solve(points) {\n  const sorted = [...points].sort((a, b) => a[1] - b[1]);\n  let arrows = 0;\n  let end = -Infinity;\n  for (const [start, finish] of sorted) if (start > end) { arrows += 1; end = finish; }\n  return arrows;\n}\n",
    tests: [
      { args: [[[10, 16], [2, 8], [1, 6], [7, 12]]], expected: 2 },
      { args: [[[1, 2], [3, 4], [5, 6], [7, 8]]], expected: 4 },
      { args: [[[1, 2], [2, 3], [3, 4], [4, 5]]], expected: 2 },
    ],
  }),
  code({
    id: "activity-selection",
    topicId: "greedy-intervals",
    title: "Activity selection",
    difficulty: "easy",
    sheetOrder: 6,
    links: links("Activity selection problem"),
    blurb: "The most activities one person can finish, with no overlap.",
    prompt:
      "activities[i] is [start, end]. One person can do an activity only when it starts at or after the previous one ends. Return the largest number of activities that person can finish.\n\nThe person does not have to start with the earliest activity. The activity that ends soonest is the one to take next.",
    examples: [{ input: "solve([[1, 2], [3, 4], [0, 6], [5, 7], [8, 9], [5, 9]])", output: "4" }],
    constraints: ["At most 1000 activities."],
    hints: ["Sort by the finish time.", "Take the next activity whose start is at least the last finish."],
    approach: "Sort by end time and take every activity that does not start before the last chosen end. The count of taken activities is the answer.",
    starter: "function solve(activities) {\n  \n}\n",
    solution:
      "function solve(activities) {\n  const sorted = [...activities].sort((a, b) => a[1] - b[1]);\n  let end = -Infinity;\n  let count = 0;\n  for (const [start, finish] of sorted) if (start >= end) { count += 1; end = finish; }\n  return count;\n}\n",
    tests: [{ args: [[[1, 2], [3, 4], [0, 6], [5, 7], [8, 9], [5, 9]]], expected: 4 }],
  }),
  code({
    id: "jump-game-sheet",
    topicId: "greedy-intervals",
    title: "Jump game",
    difficulty: "medium",
    sheetOrder: 7,
    links: links("Jump game", lc("jump-game")),
    blurb: "Can you reach the last index?",
    prompt:
      "nums[i] is the farthest jump you may take from index i. From i you may land on any index from i + 1 through i + nums[i]. Return true when some sequence of jumps reaches the last index.\n\nStanding on the last index already counts as success. A 0 traps you unless you are already at the end.",
    examples: [
      { input: "solve([2, 3, 1, 1, 4])", output: "true" },
      { input: "solve([3, 2, 1, 0, 4])", output: "false" },
    ],
    constraints: ["At most 10000 indexes."],
    hints: ["Remember the farthest index you can reach.", "If the walk reaches an index beyond that farthest point, you are stuck."],
    approach: "One pass updates the farthest reachable index. If that reach covers the last index, return true. If the current index is past the reach, return false.",
    starter: "function solve(nums) {\n  \n}\n",
    solution:
      "function solve(nums) {\n  let reach = 0;\n  for (let i = 0; i < nums.length; i++) {\n    if (i > reach) return false;\n    reach = Math.max(reach, i + nums[i]);\n  }\n  return true;\n}\n",
    tests: [
      { args: [[2, 3, 1, 1, 4]], expected: true },
      { args: [[3, 2, 1, 0, 4]], expected: false },
    ],
  }),
  code({
    id: "jump-game-ii",
    topicId: "greedy-intervals",
    title: "Jump game II",
    difficulty: "medium",
    sheetOrder: 8,
    links: links("Jump game II", lc("jump-game-ii")),
    blurb: "The fewest jumps that reach the last index.",
    prompt:
      "nums[i] is the farthest jump from index i. You can always reach the last index. Return the smallest number of jumps that gets there.\n\nA jump may land on any index inside its range. From a range, the next jump should extend as far as any index in that range allows.",
    examples: [
      { input: "solve([2, 3, 1, 1, 4])", output: "2" },
      { input: "solve([2, 3, 0, 1, 4])", output: "2" },
    ],
    constraints: ["At most 10000 indexes.", "The last index is reachable."],
    hints: ["The current jump covers a window.", "When you reach the end of that window, take one jump to the farthest index seen inside it."],
    approach: "Track the end of the current jump and the farthest index reachable inside it. Each time the walk hits that end, before the last index, add one jump and move the end to the farthest reach.",
    starter: "function solve(nums) {\n  \n}\n",
    solution:
      "function solve(nums) {\n  let jumps = 0;\n  let end = 0;\n  let far = 0;\n  for (let i = 0; i < nums.length - 1; i++) {\n    far = Math.max(far, i + nums[i]);\n    if (i === end) { jumps += 1; end = far; }\n  }\n  return jumps;\n}\n",
    tests: [
      { args: [[2, 3, 1, 1, 4]], expected: 2 },
      { args: [[2, 3, 0, 1, 4]], expected: 2 },
    ],
  }),
  code({
    id: "min-taps",
    topicId: "greedy-intervals",
    title: "Minimum taps to water a garden",
    difficulty: "hard",
    sheetOrder: 9,
    links: links("Minimum number of taps to open to water a garden", lc("minimum-number-of-taps-to-open-to-water-a-garden")),
    blurb: "The fewest taps that cover the garden from 0 to n.",
    prompt:
      "The garden is the interval from 0 to n. There is a tap at every integer point 0 through n. ranges[i] says the tap at i waters [i - ranges[i], i + ranges[i]], clipped to the garden. Return the fewest taps that together cover the whole garden, or -1 when they cannot.\n\nOpening a tap is useful only if its interval reaches past the part you have already covered.",
    examples: [
      { input: "solve(5, [3, 4, 1, 1, 0, 0])", output: "1" },
      { input: "solve(3, [0, 0, 0, 0])", output: "-1" },
    ],
    constraints: ["n is at most 1000."],
    hints: ["Turn each tap into the farthest point it can water from the leftmost point it covers.", "Then this is the minimum-jump problem on that reach array."],
    approach: "For each point, store the farthest right end of any tap that covers it. Walk from 0 to n, jumping to the farthest stored end, the same way jump game II counts jumps. If a point is beyond the current reach, return -1.",
    starter: "function solve(n, ranges) {\n  \n}\n",
    solution:
      "function solve(n, ranges) {\n  const maxReach = Array(n + 1).fill(0);\n  for (let i = 0; i < ranges.length; i++) {\n    const left = Math.max(0, i - ranges[i]);\n    const right = Math.min(n, i + ranges[i]);\n    maxReach[left] = Math.max(maxReach[left], right);\n  }\n  let end = 0;\n  let far = 0;\n  let taps = 0;\n  for (let i = 0; i <= n; i++) {\n    if (i > far) return -1;\n    far = Math.max(far, maxReach[i]);\n    if (i === end) { taps += 1; end = far; if (end >= n) return taps; }\n  }\n  return -1;\n}\n",
    tests: [
      { args: [5, [3, 4, 1, 1, 0, 0]], expected: 1 },
      { args: [3, [0, 0, 0, 0]], expected: -1 },
    ],
  }),
  code({
    id: "car-pooling",
    topicId: "greedy-intervals",
    title: "Car pooling",
    difficulty: "medium",
    sheetOrder: 10,
    links: links("Car pooling", lc("car-pooling")),
    blurb: "Does the car stay within capacity on every road?",
    prompt:
      "trips[i] is [passengers, from, to]. Those passengers ride from location from up to, but not including, location to. capacity is the most passengers the car can hold at once. Return true when the car can complete every trip without going over capacity.\n\nPassengers get off at to before new passengers at that same location get on.",
    examples: [
      { input: "solve([[2, 1, 5], [3, 3, 7]], 4)", output: "false" },
      { input: "solve([[2, 1, 5], [3, 3, 7]], 5)", output: "true" },
    ],
    constraints: ["At most 1000 trips.", "Locations are between 0 and 1000."],
    hints: ["A pickup adds passengers. A drop-off removes them.", "Process a drop-off at a location before a pickup at that location."],
    approach: "Record +passengers at from and -passengers at to. Sweep the locations in order. If the running total ever exceeds capacity, return false.",
    starter: "function solve(trips, capacity) {\n  \n}\n",
    solution:
      "function solve(trips, capacity) {\n  const stops = [];\n  for (const [passengers, from, to] of trips) { stops.push([from, passengers]); stops.push([to, -passengers]); }\n  stops.sort((a, b) => a[0] - b[0] || a[1] - b[1]);\n  let riding = 0;\n  for (const [, change] of stops) {\n    riding += change;\n    if (riding > capacity) return false;\n  }\n  return true;\n}\n",
    tests: [
      { args: [[[2, 1, 5], [3, 3, 7]], 4], expected: false },
      { args: [[[2, 1, 5], [3, 3, 7]], 5], expected: true },
    ],
  }),
  code({
    id: "largest-number",
    topicId: "greedy-sort",
    title: "Largest number",
    difficulty: "medium",
    sheetOrder: 1,
    links: links("Largest number", lc("largest-number")),
    blurb: "Arrange the numbers so the concatenation is as large as possible.",
    prompt:
      "nums is a list of non-negative integers. Return the largest number you can form by concatenating them, as a string. The order of the numbers may change. Their digits may not.\n\nIf every number is 0, return \"0\" rather than a string of several zeros. Compare two numbers by which order, a then b or b then a, makes the larger concatenation.",
    examples: [
      { input: "solve([10, 2])", output: "\"210\"" },
      { input: "solve([3, 30, 34, 5, 9])", output: "\"9534330\"" },
    ],
    constraints: ["At most 100 numbers."],
    hints: ["Sort with the comparator (b + a) versus (a + b), using the decimal strings.", "Strip a result that starts with 0."],
    approach: "Turn each number into a string and sort so that a comes before b when a + b is larger than b + a. Join the strings. If the first character is 0, the whole number is 0.",
    starter: "function solve(nums) {\n  \n}\n",
    solution:
      "function solve(nums) {\n  const text = nums.map(String).sort((a, b) => (a + b < b + a ? 1 : a + b > b + a ? -1 : 0)).join('');\n  return text[0] === '0' ? '0' : text;\n}\n",
    tests: [
      { args: [[10, 2]], expected: "210" },
      { args: [[3, 30, 34, 5, 9]], expected: "9534330" },
      { args: [[0, 0]], expected: "0" },
    ],
  }),
  code({
    id: "fractional-knapsack",
    topicId: "greedy-sort",
    title: "Fractional knapsack",
    difficulty: "medium",
    sheetOrder: 2,
    links: links("Fractional knapsack problem"),
    blurb: "Fill the bag by value per unit of weight, taking a fraction when the bag is almost full.",
    prompt:
      "items[i] is [value, weight]. capacity is how much weight the bag can hold. You may take a fraction of an item. Return the largest total value the bag can carry.\n\nTake items in order of value divided by weight, largest first. The answer is a number, and these tests use values that divide evenly.",
    examples: [{ input: "solve([[60, 10], [100, 20], [120, 30]], 50)", output: "240" }],
    constraints: ["At most 1000 items.", "Weights are positive."],
    hints: ["The best item is the one with the highest value per unit weight.", "When the next item does not fit, take the fraction that fills the bag."],
    approach: "Sort by value / weight descending. Take a whole item while it fits. For the first item that does not fit, add capacity * value / weight and stop.",
    starter: "function solve(items, capacity) {\n  \n}\n",
    solution:
      "function solve(items, capacity) {\n  const sorted = [...items].sort((a, b) => b[0] / b[1] - a[0] / a[1]);\n  let value = 0;\n  for (const [worth, weight] of sorted) {\n    if (capacity >= weight) { value += worth; capacity -= weight; }\n    else { value += capacity * worth / weight; break; }\n  }\n  return value;\n}\n",
    tests: [{ args: [[[60, 10], [100, 20], [120, 30]], 50], expected: 240 }],
  }),
  code({
    id: "partition-labels",
    topicId: "greedy-sort",
    title: "Partition labels",
    difficulty: "medium",
    sheetOrder: 3,
    links: links("Partition labels", lc("partition-labels")),
    blurb: "Cut the string so each letter lives in only one part.",
    prompt:
      "s consists of lowercase letters. Split it into as many parts as possible so that each letter appears in at most one part. Return the lengths of those parts, in order.\n\nA part must be extended through the last occurrence of every letter it already contains.",
    examples: [
      { input: "solve(\"ababcbacadefegdehijhklij\")", output: "[9, 7, 8]" },
      { input: "solve(\"eccbbbbdec\")", output: "[10]" },
    ],
    constraints: ["s has at most 500 characters."],
    hints: ["Record the last index of every letter.", "A part ends when the walk reaches the farthest last index of the letters inside it."],
    approach: "Store the last index of each character. Walk the string, extending the current part to the last index of each character you see. When the index catches that end, close the part.",
    starter: "function solve(s) {\n  \n}\n",
    solution:
      "function solve(s) {\n  const last = new Map();\n  for (let i = 0; i < s.length; i++) last.set(s[i], i);\n  const out = [];\n  let start = 0;\n  let end = 0;\n  for (let i = 0; i < s.length; i++) {\n    end = Math.max(end, last.get(s[i]));\n    if (i === end) { out.push(end - start + 1); start = i + 1; }\n  }\n  return out;\n}\n",
    tests: [
      { args: ["ababcbacadefegdehijhklij"], expected: [9, 7, 8] },
      { args: ["eccbbbbdec"], expected: [10] },
    ],
  }),
  code({
    id: "candy",
    topicId: "greedy-sort",
    title: "Candy",
    difficulty: "hard",
    sheetOrder: 4,
    links: links("Candy", lc("candy")),
    blurb: "The fewest candies that still respect every rating slope.",
    prompt:
      "ratings[i] is the rating of child i, standing in a line. Each child gets at least one candy. A child with a higher rating than a neighbor must get more candies than that neighbor. Return the smallest total number of candies.\n\nBoth neighbors matter. A child in a valley can have one. A child on a rising slope needs one more than the child before.",
    examples: [
      { input: "solve([1, 0, 2])", output: "5" },
      { input: "solve([1, 2, 2])", output: "4" },
    ],
    constraints: ["At most 20000 children."],
    hints: ["One pass left to right handles a rise from the left.", "A second pass right to left handles a rise from the right, keeping the larger requirement."],
    approach: "Give everyone one candy. Sweep left to right and raise a child who outranks the left neighbor. Sweep right to left and raise a child who outranks the right neighbor when they do not already have more. Sum the array.",
    starter: "function solve(ratings) {\n  \n}\n",
    solution:
      "function solve(ratings) {\n  const candy = Array(ratings.length).fill(1);\n  for (let i = 1; i < ratings.length; i++) if (ratings[i] > ratings[i - 1]) candy[i] = candy[i - 1] + 1;\n  for (let i = ratings.length - 2; i >= 0; i--) if (ratings[i] > ratings[i + 1]) candy[i] = Math.max(candy[i], candy[i + 1] + 1);\n  return candy.reduce((sum, value) => sum + value, 0);\n}\n",
    tests: [
      { args: [[1, 0, 2]], expected: 5 },
      { args: [[1, 2, 2]], expected: 4 },
    ],
  }),
  code({
    id: "task-scheduler-greedy",
    topicId: "greedy-sort",
    title: "Task scheduler",
    difficulty: "medium",
    sheetOrder: 5,
    links: links("Task scheduler", lc("task-scheduler")),
    blurb: "The shortest schedule when the same task must cool down.",
    prompt:
      "tasks is a list of uppercase letters. The same letter must have at least n other slots between two of its runs. A slot can be a different task or an idle gap. Return the smallest number of slots that finishes every task.\n\nThe answer is never smaller than the number of tasks. The most frequent task decides how many gaps the schedule must contain.",
    examples: [
      { input: "solve([\"A\", \"A\", \"A\", \"B\", \"B\", \"B\"], 2)", output: "8" },
      { input: "solve([\"A\", \"A\", \"A\", \"B\", \"B\", \"B\"], 0)", output: "6" },
    ],
    constraints: ["At most 10000 tasks.", "n is between 0 and 100."],
    hints: ["Count each letter.", "The busiest letters set the frame: (max count - 1) groups of (n + 1), plus one slot for each letter that has that max count."],
    approach: "Find the highest frequency and how many tasks share it. The formula max(tasks.length, (maxFreq - 1) * (n + 1) + ties) is the length of the shortest schedule.",
    starter: "function solve(tasks, n) {\n  \n}\n",
    solution:
      "function solve(tasks, n) {\n  const count = new Map();\n  for (const task of tasks) count.set(task, (count.get(task) || 0) + 1);\n  const maxFreq = Math.max(...count.values());\n  const ties = [...count.values()].filter((value) => value === maxFreq).length;\n  return Math.max(tasks.length, (maxFreq - 1) * (n + 1) + ties);\n}\n",
    tests: [
      { args: [["A", "A", "A", "B", "B", "B"], 2], expected: 8 },
      { args: [["A", "A", "A", "B", "B", "B"], 0], expected: 6 },
    ],
  }),
  code({
    id: "min-platforms",
    topicId: "greedy-sort",
    title: "Minimum platforms",
    difficulty: "medium",
    sheetOrder: 6,
    links: links("Minimum platforms required"),
    blurb: "How many platforms a station needs so no two trains share one.",
    prompt:
      "arrival[i] and departure[i] are the times of one train, written as integers such as 900 or 1100. A platform is free at the departure time, so another train may arrive then. Return the smallest number of platforms that lets every train stop.\n\nTimes are comparable as numbers. A train that arrives while another is still there needs its own platform.",
    examples: [{ input: "solve([900, 940, 950, 1100, 1500, 1800], [910, 1200, 1120, 1130, 1900, 2000])", output: "3" }],
    constraints: ["At most 1000 trains."],
    hints: ["Sort arrivals and departures on their own.", "An arrival before the next departure needs a new platform."],
    approach: "Two pointers on the sorted arrivals and departures. An arrival that comes first increases the count. A departure that comes first, or ties, decreases it. The peak count is the answer.",
    starter: "function solve(arrival, departure) {\n  \n}\n",
    solution:
      "function solve(arrival, departure) {\n  const arrive = [...arrival].sort((a, b) => a - b);\n  const depart = [...departure].sort((a, b) => a - b);\n  let i = 0;\n  let j = 0;\n  let platforms = 0;\n  let best = 0;\n  while (i < arrive.length) {\n    if (arrive[i] <= depart[j]) { platforms += 1; i += 1; best = Math.max(best, platforms); }\n    else { platforms -= 1; j += 1; }\n  }\n  return best;\n}\n",
    tests: [{ args: [[900, 940, 950, 1100, 1500, 1800], [910, 1200, 1120, 1130, 1900, 2000]], expected: 3 }],
  }),
  code({
    id: "maximum-units",
    topicId: "greedy-sort",
    title: "Maximum units on a truck",
    difficulty: "easy",
    sheetOrder: 7,
    links: links("Maximum units on a truck", lc("maximum-units-on-a-truck")),
    blurb: "Fill the truck with the boxes that hold the most units.",
    prompt:
      "boxTypes[i] is [number of boxes, units per box]. truckSize is how many boxes fit. Return the most units you can load. You may take fewer boxes of a type than are available, but you cannot open a box.\n\nTake the type with the most units per box first.",
    examples: [
      { input: "solve([[1, 3], [2, 2], [3, 1]], 4)", output: "8" },
      { input: "solve([[5, 10], [2, 5], [4, 7], [3, 9]], 10)", output: "91" },
    ],
    constraints: ["At most 1000 box types."],
    hints: ["Sort by units per box, descending.", "Take as many boxes of that type as the truck still has room for."],
    approach: "Sort by units descending. For each type, load min(boxes, remaining space) and add that many times the units. Stop when the truck is full.",
    starter: "function solve(boxTypes, truckSize) {\n  \n}\n",
    solution:
      "function solve(boxTypes, truckSize) {\n  const sorted = [...boxTypes].sort((a, b) => b[1] - a[1]);\n  let units = 0;\n  for (const [boxes, each] of sorted) {\n    const take = Math.min(boxes, truckSize);\n    units += take * each;\n    truckSize -= take;\n    if (!truckSize) break;\n  }\n  return units;\n}\n",
    tests: [
      { args: [[[1, 3], [2, 2], [3, 1]], 4], expected: 8 },
      { args: [[[5, 10], [2, 5], [4, 7], [3, 9]], 10], expected: 91 },
    ],
  }),
  code({
    id: "next-permutation",
    topicId: "greedy-sort",
    title: "Next permutation",
    difficulty: "medium",
    sheetOrder: 8,
    links: links("Next permutation", lc("next-permutation")),
    blurb: "The next larger ordering of the same digits.",
    prompt:
      "nums is a permutation of its own values. Return the next permutation in dictionary order. If nums is already the last permutation, the descending one, return the first permutation, which is the values sorted ascending.\n\nThe result is a new array. For example, the ordering after [1, 2, 3] is [1, 3, 2], and the ordering after [3, 2, 1] wraps to [1, 2, 3].",
    examples: [
      { input: "solve([1, 2, 3])", output: "[1, 3, 2]" },
      { input: "solve([3, 2, 1])", output: "[1, 2, 3]" },
      { input: "solve([1, 1, 5])", output: "[1, 5, 1]" },
    ],
    constraints: ["At most 100 values."],
    hints: ["Find the longest decreasing suffix.", "Swap the pivot just before that suffix with the next larger value in the suffix, then reverse the suffix."],
    approach: "Walk from the right to the first descent. Swap that pivot with the smallest later value that is still larger, then reverse the suffix so it becomes the smallest possible tail.",
    starter: "function solve(nums) {\n  \n}\n",
    solution:
      "function solve(nums) {\n  const out = [...nums];\n  let i = out.length - 2;\n  while (i >= 0 && out[i] >= out[i + 1]) i--;\n  if (i >= 0) {\n    let j = out.length - 1;\n    while (out[j] <= out[i]) j--;\n    [out[i], out[j]] = [out[j], out[i]];\n  }\n  let left = i + 1;\n  let right = out.length - 1;\n  while (left < right) { [out[left], out[right]] = [out[right], out[left]]; left++; right--; }\n  return out;\n}\n",
    tests: [
      { args: [[1, 2, 3]], expected: [1, 3, 2] },
      { args: [[3, 2, 1]], expected: [1, 2, 3] },
      { args: [[1, 1, 5]], expected: [1, 5, 1] },
    ],
  }),
];
