import type { CodeProblem, Problem } from "./types";
import { links } from "./sheetUtil";

const lc = (slug: string) => `https://leetcode.com/problems/${slug}/`;

const notes: Record<string, Partial<CodeProblem>> = {
  "pair-sum-sorted": {
    title: "Two sum on a sorted array",
    difficulty: "medium",
    sheetOrder: 1,
    links: links("Two sum II input array is sorted", lc("two-sum-ii-input-array-is-sorted")),
    blurb: "Two indexes on a sorted row that add up to the target.",
    prompt:
      "nums is sorted in non-decreasing order. Find two different indexes whose values add up to target, and return them as [left, right] with left < right. Indexes start at 0. There is exactly one answer, and you may not use the same element twice.\n\nBecause the row is sorted, the two ends tell you which side to move. A sum that is too small needs a larger left value. A sum that is too large needs a smaller right value.",
  },
  container: {
    title: "Container with most water",
    sheetOrder: 5,
    links: links("Container with most water", lc("container-with-most-water")),
    blurb: "The widest useful pair of heights.",
    prompt:
      "height[i] is a vertical line at x = i. Pick two lines so the container between them holds as much water as possible. The area is the shorter line times the distance between the indexes. Return that maximum area.\n\nThe container cannot tilt. A taller line does not help if you pair it with a short one far away and a better short pair exists, so both width and the limiting height matter.",
  },
  palindrome: {
    title: "Valid palindrome",
    topicId: "string-palindrome",
    sheetOrder: 2,
    links: links("Valid palindrome", lc("valid-palindrome")),
    blurb: "Ignore case, spaces, and punctuation.",
    prompt:
      "Return true when the letters and digits of s read the same forward and backward. Ignore case. Ignore spaces and punctuation. An empty cleaned string is a palindrome.\n\n\"A man, a plan, a canal: Panama\" keeps only letters and becomes a palindrome. \"race a car\" does not.",
  },
  "window-sum": {
    title: "Maximum sum subarray of size k",
    sheetOrder: 1,
    links: links("Maximum sum subarray of size k"),
    blurb: "The largest sum of any contiguous k elements.",
    prompt:
      "Return the maximum sum of any contiguous subarray of length exactly k. Every window has the same length, so the only question is which placement adds up to the most.\n\nThe first window is nums[0] through nums[k - 1]. Each step drops the value that falls off the left and adds the new value on the right.",
  },
  "max-subarray": {
    sheetOrder: 1,
    links: links("Maximum subarray", lc("maximum-subarray")),
    prompt:
      "Return the largest sum of any non-empty contiguous subarray. The slice can be a single number. If every number is negative, the answer is the largest number, not zero.\n\nAt each index the best slice ending there either starts fresh at this number or extends the previous slice. Extending is only useful when the previous slice is still positive.",
  },
  "longest-unique": {
    title: "Longest substring without repeating characters",
    sheetOrder: 2,
    links: links("Longest substring without repeating characters", lc("longest-substring-without-repeating-characters")),
    prompt:
      "Return the length of the longest substring that contains no repeated character. The answer is a length, not the text. An empty string has length 0.\n\nA window stays valid by moving its start past the previous copy of a character when that copy is still inside the window.",
  },
  "range-sum": { sheetOrder: 7 },
  "classic-search": {
    title: "Binary search",
    sheetOrder: 1,
    links: links("Binary search", lc("binary-search")),
    blurb: "Find a value in a sorted array.",
    prompt:
      "nums is sorted in increasing order and every value is distinct. Return the index of target, or -1 if it is not there.\n\nEach step looks at the middle of the remaining range. If the middle is too small, every index at or left of it is too small. If it is too large, every index at or right of it is too large.",
  },
  "floor-sqrt": {
    title: "Square root",
    topicId: "binary-search",
    sheetOrder: 2,
    links: links("Sqrt(x)", lc("sqrtx")),
    blurb: "The greatest integer whose square is still at most n.",
    prompt:
      "Return the greatest integer x such that x * x is still less than or equal to n. Do not use a floating-point square root. For a perfect square, x * x equals n.\n\nThe answers from 0 through n are ordered: small candidates still fit, and past a point they do not. That boundary is what you are searching.",
  },
  "eating-speed": {
    title: "Koko eating bananas",
    sheetOrder: 1,
    links: links("Koko eating bananas", lc("koko-eating-bananas")),
    prompt:
      "piles[i] is a pile of bananas. Each hour you choose one pile and eat up to speed bananas from it. If the pile has fewer, you finish it and wait out the rest of that hour. You do not start another pile in the same hour. Return the minimum integer speed that lets you finish every pile within h hours.\n\nIf a speed is fast enough, every faster speed also finishes in time. If it is too slow, every slower speed fails.",
  },
  "daily-temperatures": {
    title: "Daily temperatures",
    sheetOrder: 3,
    links: links("Daily temperatures", lc("daily-temperatures")),
    prompt:
      "Return an array answer where answer[i] is how many days you wait after day i until a strictly warmer temperature. If no later day is warmer, answer[i] is 0.\n\nThe wait is a distance between indexes, so the structure has to remember where each unanswered day sits.",
  },
  "ticket-time": {
    title: "Time needed to buy tickets",
    sheetOrder: 1,
    links: links("Time needed to buy tickets", lc("time-needed-to-buy-tickets")),
    prompt:
      "People stand in a queue. tickets[i] is how many tickets person i still wants. Each second, the person at the front buys one ticket. If they still want more, they move to the back. Return how many seconds pass until the person at index k has bought every ticket they wanted.\n\nSomeone in front of k buys at most tickets[k] tickets before k finishes. Someone behind k buys at most tickets[k] - 1, because k's last purchase happens before those people get another turn.",
  },
  factorial: {
    title: "Factorial",
    sheetOrder: 1,
    links: links("Factorial"),
    prompt:
      "Return n factorial. 0! is 1, and n! is n times (n - 1)!.\n\nA recursive version multiplies n by factorial(n - 1) and stops at 0 or 1. A loop that multiplies 1 through n is the same product.",
  },
  fibonacci: {
    title: "Fibonacci number",
    topicId: "nonlinear-recursion",
    sheetOrder: 1,
    links: links("Fibonacci number", lc("fibonacci-number")),
    prompt:
      "Return the nth Fibonacci number. F(0) is 0, F(1) is 1, and every later term is the sum of the two before it.\n\nEach call asks for two smaller terms. Those calls overlap, so a loop that keeps the previous pair, or a stored answer, is the version to keep.",
  },
  "valid-parens": {
    title: "Valid parentheses",
    sheetOrder: 1,
    links: links("Valid parentheses", lc("valid-parentheses")),
    prompt:
      "s contains only the brackets ()[]{}. Return true when every closer matches the most recent unmatched opener of the same kind, and no opener is left over. Return false otherwise.\n\nAn empty string is valid. A closer with nothing open, or the wrong partner, is not.",
  },
};

export function applySheetMeta(problem: Problem): Problem {
  const note = notes[problem.id];
  if (!note || problem.kind !== "code") return problem;
  return { ...problem, ...note };
}
