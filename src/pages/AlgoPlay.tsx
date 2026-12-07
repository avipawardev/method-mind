import { useEffect, useState } from "react";

type Cell = { text: string; hot?: boolean; dim?: boolean };
type Step = { caption: string; cells: Cell[] };

const plays: Record<string, { kicker: string; steps: Step[] }> = {
  "two-pointers": {
    kicker: "Two pointers",
    steps: [
      { caption: "The row is sorted. Start one finger at each end.", cells: mark([2, 7, 11, 15], [0, 3]) },
      { caption: "2 + 15 is 17, short of 18. The left value is too small, so it steps right.", cells: mark([2, 7, 11, 15], [1, 3]) },
      { caption: "7 + 15 is 22, too big. The right value steps left.", cells: mark([2, 7, 11, 15], [1, 2]) },
      { caption: "7 + 11 is 18. The two fingers meet the pair.", cells: mark([2, 7, 11, 15], [1, 2]) },
    ],
  },
  "sliding-window": {
    kicker: "Sliding window",
    steps: [
      { caption: "A window of three covers the first cells. Its sum is 6.", cells: mark([1, 3, 2, 6, 4], [0, 1, 2]) },
      { caption: "Slide one step. Drop 1, take 6. The sum becomes 11.", cells: mark([1, 3, 2, 6, 4], [1, 2, 3]) },
      { caption: "Slide again. Drop 3, take 4. The sum becomes 12.", cells: mark([1, 3, 2, 6, 4], [2, 3, 4]) },
    ],
  },
  "bubble-selection": {
    kicker: "Selection sort",
    steps: [
      { caption: "The unsorted stretch is the whole row. The smallest value is 0.", cells: mark([3, 5, 0, 9, 8], [2]) },
      { caption: "Swap 0 into the first cell. That cell is finished.", cells: mark([0, 5, 3, 9, 8], [0]) },
      { caption: "The next minimum is 3. Swap it into the second cell.", cells: mark([0, 3, 5, 9, 8], [1]) },
      { caption: "One more swap puts 8 before 9. The row is sorted.", cells: mark([0, 3, 5, 8, 9], [3, 4]) },
    ],
  },
  "prefix-sums": {
    kicker: "Prefix sums",
    steps: [
      { caption: "Write a running total beside the array.", cells: mark(["1", "3", "2", "6"], [0]) },
      { caption: "After the second cell the total is 4.", cells: mark(["1", "4", "2", "6"], [1]) },
      { caption: "After the third cell the total is 6.", cells: mark(["1", "4", "6", "6"], [2]) },
      { caption: "The last total is 12. A range sum is the difference of two totals.", cells: mark(["1", "4", "6", "12"], [3]) },
    ],
  },
  kadane: {
    kicker: "Kadane",
    steps: [
      { caption: "Start the best sum at the first cell.", cells: mark([-2, 1, -3, 4], [0]) },
      { caption: "1 is better than continuing from -2, so the run restarts.", cells: mark([-2, 1, -3, 4], [1]) },
      { caption: "1 + -3 is -2. The best so far stays 1.", cells: mark([-2, 1, -3, 4], [1, 2], [1]) },
      { caption: "4 is a better run on its own. The best becomes 4.", cells: mark([-2, 1, -3, 4], [3]) },
    ],
  },
  "binary-search": {
    kicker: "Binary search",
    steps: [
      { caption: "The array is sorted. Look at the middle.", cells: mark([1, 3, 5, 8, 9, 12, 14], [3]) },
      { caption: "8 is smaller than 12, so the left half is finished.", cells: mark([1, 3, 5, 8, 9, 12, 14], [5], [0, 1, 2, 3]) },
      { caption: "12 is the target. The search stops.", cells: mark([1, 3, 5, 8, 9, 12, 14], [5], [0, 1, 2, 3, 4, 6]) },
    ],
  },
  parentheses: {
    kicker: "Stack",
    steps: [
      { caption: "An opener goes on the stack.", cells: chips(["("]) },
      { caption: "Another opener stacks on top.", cells: chips(["(", "["]) },
      { caption: "A closer must match the top. [ matches ].", cells: chips(["("]) },
      { caption: "The last closer matches the remaining opener. The stack is empty.", cells: chips(["ok"]) },
    ],
  },
  "monotonic-stack": {
    kicker: "Monotonic stack",
    steps: [
      { caption: "73 is waiting for a warmer day.", cells: mark([73, 74, 75, 71], [0]) },
      { caption: "74 is warmer. 73 is answered, and 74 starts waiting.", cells: mark([73, 74, 75, 71], [1], [0]) },
      { caption: "75 answers 74. Days still on the stack are the ones waiting.", cells: mark([73, 74, 75, 71], [2], [0, 1]) },
    ],
  },
  "monotonic-stack-ii": {
    kicker: "Monotonic stack II",
    steps: [
      { caption: "100 has no earlier day. Its span is 1.", cells: mark([100, 60, 70, 65, 80, 85], [0]) },
      { caption: "60 is below 100, so the span stops at once. Span 1.", cells: mark([100, 60, 70, 65, 80, 85], [1], [0]) },
      { caption: "70 covers 60 and stops at 100. Span 2.", cells: mark([100, 60, 70, 65, 80, 85], [2], [1]) },
      { caption: "80 clears 65, 70, and 60, then stops at 100. Span 4.", cells: mark([100, 60, 70, 65, 80, 85], [4], [1, 2, 3]) },
      { caption: "85 clears 80 and still stops at 100. Span 5. The spans are 1, 1, 2, 1, 4, 5.", cells: mark([100, 60, 70, 65, 80, 85], [5], [4]) },
    ],
  },
  graphs: {
    kicker: "Breadth-first search",
    steps: [
      { caption: "Start at the source. Distance 0.", cells: chips(["A"]) },
      { caption: "Visit the neighbors next. Distance 1.", cells: chips(["B", "C"]) },
      { caption: "Then their neighbors. Distance 2.", cells: chips(["D", "E"]) },
      { caption: "Each layer is one step farther from the start.", cells: chips(["A", "B", "C", "D", "E"]) },
    ],
  },
  "linked-lists": {
    kicker: "Linked list",
    steps: [
      { caption: "Each node knows the next one, not its index.", cells: chips(["1", "→", "2", "→", "3"]) },
      { caption: "To reverse, point the current node back at the previous one.", cells: chips(["1", "←", "2", "→", "3"]) },
      { caption: "Walk forward. The list now reads from the old tail.", cells: chips(["3", "→", "2", "→", "1"]) },
    ],
  },
  hashing: {
    kicker: "Hash map",
    steps: [
      { caption: "Remember each value you have seen.", cells: chips(["2"]) },
      { caption: "7 arrives. 9 − 7 is 2, and 2 is already stored.", cells: chips(["2", "7"]) },
      { caption: "The pair is found without scanning the whole row again.", cells: chips(["2", "+", "7"]) },
    ],
  },
  recursion: {
    kicker: "Recursion",
    steps: [
      { caption: "Factorial of 4 asks for factorial of 3.", cells: chips(["4", "→", "3"]) },
      { caption: "3 asks for 2, and 2 asks for 1.", cells: chips(["4", "3", "2", "1"]) },
      { caption: "1 stops and returns. Each caller multiplies on the way back.", cells: chips(["24"]) },
    ],
  },
  trees: {
    kicker: "Tree",
    steps: [
      { caption: "Start at the root.", cells: chips(["8"]) },
      { caption: "Visit the left child, then the right.", cells: chips(["3", "10"]) },
      { caption: "Then the next level. Depth grows one row at a time.", cells: chips(["1", "6", "14"]) },
    ],
  },
  "dynamic-programming": {
    kicker: "Dynamic programming",
    steps: [
      { caption: "Climbing stairs: one step has 1 way.", cells: chips(["1"]) },
      { caption: "Two steps have 2 ways.", cells: chips(["1", "2"]) },
      { caption: "Each later step is the sum of the two before it.", cells: chips(["1", "2", "3", "5"]) },
    ],
  },
  "queue-intro": {
    kicker: "Queue",
    steps: [
      { caption: "2 joins an empty line. 2 is at the front.", cells: chips(["2"]) },
      { caption: "3 joins the back. The front is still 2.", cells: chips(["2", "3"]) },
      { caption: "The front leaves. 2 is served, and 3 steps up.", cells: chips(["3"]) },
      { caption: "3 leaves. The next take finds an empty line.", cells: chips(["empty"]) },
    ],
  },
  "queues-ii": {
    kicker: "Queues II",
    steps: [
      { caption: "Pushes land on the first pile. 1, then 2, then 3. The latest value is on top.", cells: chips(["1", "2", "3"]) },
      { caption: "Pour onto the second pile. The oldest value, 1, is now on top. That is the front of the line.", cells: chips(["3", "2", "1"]) },
      { caption: "A peek reads 1. A pop removes it.", cells: chips(["3", "2"]) },
      { caption: "The next peek reads 2.", cells: chips(["2"]) },
    ],
  },
  queues: {
    kicker: "Queue",
    steps: [
      { caption: "The first person in line is served first.", cells: chips(["A", "B", "C"]) },
      { caption: "A leaves. B is now at the front.", cells: chips(["B", "C"]) },
      { caption: "New arrivals join the back.", cells: chips(["B", "C", "D"]) },
    ],
  },
  "string-windows": {
    kicker: "String window",
    steps: [
      { caption: "Grow the window until the rule breaks.", cells: mark(["a", "b", "c", "a"], [0, 1, 2]) },
      { caption: "A repeat appears. Shrink from the left.", cells: mark(["a", "b", "c", "a"], [1, 2, 3], [0]) },
      { caption: "The window is valid again.", cells: mark(["a", "b", "c", "a"], [1, 2, 3], [0]) },
    ],
  },
  greedy: {
    kicker: "Greedy",
    steps: [
      { caption: "At each step, take the choice that still looks best.", cells: mark([1, 3, 2], [1]) },
      { caption: "Jump as far as that choice allows.", cells: mark([1, 3, 2], [1, 2]) },
      { caption: "The end is reached without trying every path.", cells: chips(["end"]) },
    ],
  },
  "arrays-intro": {
    kicker: "Array",
    steps: [
      { caption: "Values sit in a row. An index picks one.", cells: mark([4, 8, 1, 6], [0]) },
      { caption: "Index 2 holds 1.", cells: mark([4, 8, 1, 6], [2]) },
      { caption: "Swap the ends. The row changes in place.", cells: mark([6, 8, 1, 4], [0, 3]) },
    ],
  },
};

function mark(values: (number | string)[], hot: number[], dim: number[] = []): Cell[] {
  return values.map((value, index) => ({ text: String(value), hot: hot.includes(index), dim: dim.includes(index) }));
}

function chips(values: string[]): Cell[] {
  return values.map((text) => ({ text, hot: true }));
}

export function hasAlgoPlay(topicId: string) {
  return Object.prototype.hasOwnProperty.call(plays, topicId);
}

export function AlgoPlay({ topicId }: { topicId: string }) {
  const play = plays[topicId];
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  useEffect(() => {
    if (!play || !playing) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % play.steps.length), 5200);
    return () => window.clearInterval(timer);
  }, [play, playing]);
  if (!play) return null;
  const step = play.steps[index];
  return (
    <section className="algo" aria-label={`${play.kicker} animation`}>
      <div className="spread">
        <span className="kicker">
          {play.kicker} · step {index + 1} of {play.steps.length}
        </span>
        <button type="button" className="btn-ghost" onClick={() => setPlaying((value) => !value)}>
          {playing ? "Pause" : "Play"}
        </button>
      </div>
      <p>{step.caption}</p>
      <div className="algo-row">
        {step.cells.map((cell, cellIndex) => (
          <i key={`${cell.text}-${cellIndex}`} className={cell.hot ? "hot" : cell.dim ? "dim" : ""}>
            {cell.text}
          </i>
        ))}
      </div>
    </section>
  );
}
