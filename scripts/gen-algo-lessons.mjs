import fs from "node:fs";

const check = (id, q, choices, answer, why) => ({ id, q, choices, answer, why });

function pack(id, walk, steps, cost, miss, qs) {
  if (qs.length !== 3) throw new Error(`${id} needs 3 questions`);
  for (const [q, choices, answer] of qs) {
    if (choices.length !== 4 || answer < 0 || answer > 3) throw new Error(`bad question on ${id}: ${q}`);
  }
  return {
    sections: [
      { h: "A small input, all the way through", p: walk },
      { h: "The steps you repeat", p: steps },
      { h: "What it costs", p: [cost] },
      { h: "A miss this topic is built to catch", p: [miss] },
    ],
    checks: qs.map((item, index) => check(`${id}-x${index + 2}`, item[0], item[1], item[2], item[3])),
  };
}

const q = (question, choices, answer, why) => [question, choices, answer, why];

const notes = {
  "two-pointers": pack(
    "two-pointers",
    ["Take the sorted row [2, 7, 11, 15] and the target 18. One finger starts on 2 and the other on 15. Their sum is 17, which is short, so only a larger left value can help and the left finger steps to 7. Now 7 + 15 is 22, which is too big, so the right finger steps to 11. 7 + 11 is 18 and the search stops.", "Every move deletes values that cannot belong to the answer. After 2 was too small with the largest remaining partner, no later partner can save 2, because every later partner is even smaller than 15."],
    ["Name the two ends. Compare their combination with the goal. Move only the end that can still improve that comparison. Stop when the ends cross or the goal is met.", "If the row is not sorted and the original positions matter, this picture is the wrong tool. A map keeps the first index beside the value and answers the pair in one pass."],
    "After the row is ordered, the walk is O(n) time and O(1) extra memory. Sorting first is O(n log n) and is allowed when the problem does not ask for the original indexes.",
    "Moving both ends after a too-small sum skips the pair that needed only the left value to grow. One decision moves one end.",
    [
      q("The sorted pair sums to less than the target. Which end moves?", ["The right end, leftward", "The left end, rightward", "Both ends", "Neither, the search has failed"], 1, "A larger left value is the only way to raise the sum while the right value stays."),
      q("[1, 4, 6, 8] and target 10. The ends are 1 and 8. Their sum is 9. Next?", ["Replace 8 with 6", "Replace 1 with 4", "Return the middle pair", "Restart"], 1, "9 is short of 10, so the left value has to grow."),
      q("The array is unsorted and the answer must be the original indexes. What replaces the two ends?", ["Sort and forget the indexes", "A map from value to index", "A stack of both ends", "Binary search on an unsorted row"], 1, "A map remembers where a value was seen without reordering the positions."),
    ],
  ),
};

const ids = fs.readFileSync("src/data/topics.ts", "utf8").split("sheet: \"patterns\"").length - 1;
console.log("pattern topics", ids, "notes", Object.keys(notes).length);
fs.writeFileSync("/tmp/algo-notes-count.txt", String(Object.keys(notes).length));
