import { code, links } from "./sheetUtil";

const lc = (slug: string) => `https://leetcode.com/problems/${slug}/`;

export const patternStrings = [
  code({
    id: "reverse-text",
    topicId: "string-palindrome",
    title: "Reverse a string",
    difficulty: "easy",
    sheetOrder: 1,
    links: links("Reverse a string", lc("reverse-string")),
    blurb: "The characters in the opposite order.",
    prompt:
      "Return a new string with the characters of s in reverse order. The first character becomes the last. Spaces and punctuation stay, they just move with their place.\n\nAn empty string stays empty. A single character stays itself.",
    examples: [
      { input: "solve(\"hello\")", output: "\"olleh\"" },
      { input: "solve(\"a\")", output: "\"a\"" },
    ],
    constraints: ["0 ≤ s.length ≤ 1000."],
    hints: ["Walk from the last index down to zero.", "Two indexes that swap toward the middle do the same job."],
    approach: "Build the result from the end of s toward the start. Each character is appended once.",
    starter: "function solve(s) {\n  \n}\n",
    solution: "function solve(s) {\n  let out = \"\";\n  for (let i = s.length - 1; i >= 0; i--) out += s[i];\n  return out;\n}\n",
    tests: [
      { args: ["hello"], expected: "olleh" },
      { args: ["a"], expected: "a" },
      { args: [""], expected: "" },
    ],
  }),
  code({
    id: "valid-palindrome-ii",
    topicId: "string-palindrome",
    title: "Valid palindrome II",
    difficulty: "easy",
    sheetOrder: 3,
    links: links("Valid palindrome II", lc("valid-palindrome-ii")),
    blurb: "A palindrome, or one that becomes one after deleting a single character.",
    prompt:
      "Return true when s is a palindrome, or when deleting exactly one character would make it a palindrome. Comparisons are case-sensitive and every character counts, including spaces.\n\nYou do not have to delete a character if the string is already a palindrome.",
    examples: [
      { input: "solve(\"aba\")", output: "true" },
      { input: "solve(\"abca\")", output: "true", note: "Delete the c." },
      { input: "solve(\"abc\")", output: "false" },
    ],
    constraints: ["1 ≤ s.length ≤ 1000.", "s contains only lowercase letters."],
    hints: ["Compare the ends.", "On the first mismatch, try skipping the left character, then try skipping the right."],
    approach: "Walk inward. When two characters differ, the rest must be a palindrome after dropping one of those two positions. A second mismatch means false.",
    starter: "function solve(s) {\n  \n}\n",
    solution:
      "function solve(s) {\n  const pal = (i, j) => {\n    while (i < j) {\n      if (s[i] !== s[j]) return false;\n      i += 1;\n      j -= 1;\n    }\n    return true;\n  };\n  let i = 0;\n  let j = s.length - 1;\n  while (i < j) {\n    if (s[i] !== s[j]) return pal(i + 1, j) || pal(i, j - 1);\n    i += 1;\n    j -= 1;\n  }\n  return true;\n}\n",
    tests: [
      { args: ["aba"], expected: true },
      { args: ["abca"], expected: true },
      { args: ["abc"], expected: false },
    ],
  }),
  code({
    id: "longest-palindrome",
    topicId: "string-palindrome",
    title: "Longest palindromic substring",
    difficulty: "medium",
    sheetOrder: 4,
    links: links("Longest palindromic substring", lc("longest-palindromic-substring")),
    blurb: "The longest slice that reads the same forwards and backwards.",
    prompt:
      "Return the longest contiguous substring of s that is a palindrome. If several answers share that length, return the one that starts earlier.\n\nA single character is always a palindrome. The answer is the text itself, not its length.",
    examples: [
      { input: "solve(\"babad\")", output: "\"bab\"" },
      { input: "solve(\"cbbd\")", output: "\"bb\"" },
    ],
    constraints: ["1 ≤ s.length ≤ 1000."],
    hints: ["Every index can be the center of an odd-length palindrome.", "Every gap between two indexes can be the center of an even-length one."],
    approach: "Expand around each center while the ends match. Keep the longer slice, and do not replace an equal-length slice that already starts earlier.",
    starter: "function solve(s) {\n  \n}\n",
    solution:
      "function solve(s) {\n  let best = \"\";\n  const grow = (l, r) => {\n    while (l >= 0 && r < s.length && s[l] === s[r]) {\n      l -= 1;\n      r += 1;\n    }\n    const slice = s.slice(l + 1, r);\n    if (slice.length > best.length) best = slice;\n  };\n  for (let i = 0; i < s.length; i++) {\n    grow(i, i);\n    grow(i, i + 1);\n  }\n  return best;\n}\n",
    tests: [
      { args: ["babad"], expected: "bab" },
      { args: ["cbbd"], expected: "bb" },
      { args: ["a"], expected: "a" },
    ],
  }),
  code({
    id: "count-palindromes",
    topicId: "string-palindrome",
    title: "Palindromic substrings",
    difficulty: "medium",
    sheetOrder: 5,
    links: links("Palindromic substrings", lc("palindromic-substrings")),
    blurb: "How many slices read the same forwards and backwards.",
    prompt:
      "Return how many contiguous substrings of s are palindromes. Every single character counts. A longer palindrome counts in addition to the shorter ones inside it.\n\nFor \"aaa\", the three letters, the two pairs, and the whole string are six palindromes.",
    examples: [
      { input: "solve(\"abc\")", output: "3" },
      { input: "solve(\"aaa\")", output: "6" },
    ],
    constraints: ["1 ≤ s.length ≤ 1000."],
    hints: ["Expand around each center and count every successful step.", "Odd and even centers are both needed."],
    approach: "Each expansion that still matches is one palindrome. There are 2n - 1 centers, and each character is visited a limited number of times.",
    starter: "function solve(s) {\n  \n}\n",
    solution:
      "function solve(s) {\n  let count = 0;\n  const grow = (l, r) => {\n    while (l >= 0 && r < s.length && s[l] === s[r]) {\n      count += 1;\n      l -= 1;\n      r += 1;\n    }\n  };\n  for (let i = 0; i < s.length; i++) {\n    grow(i, i);\n    grow(i, i + 1);\n  }\n  return count;\n}\n",
    tests: [
      { args: ["abc"], expected: 3 },
      { args: ["aaa"], expected: 6 },
      { args: ["a"], expected: 1 },
    ],
  }),
  code({
    id: "find-anagrams",
    topicId: "string-windows",
    title: "Find all anagrams in a string",
    difficulty: "medium",
    sheetOrder: 1,
    links: links("Find all anagrams in a string", lc("find-all-anagrams-in-a-string")),
    blurb: "Start indexes where a window is a rearrangement of p.",
    prompt:
      "Return the start indexes of every substring of s that is an anagram of p. An anagram uses the same characters the same number of times, in any order. The indexes should be in increasing order.\n\nIf p is longer than s, return an empty list.",
    examples: [
      { input: "solve(\"cbaebabacd\", \"abc\")", output: "[0, 6]" },
      { input: "solve(\"abab\", \"ab\")", output: "[0, 1, 2]" },
    ],
    constraints: ["1 ≤ s.length, p.length ≤ 1000.", "Both strings are lowercase letters."],
    hints: ["A window of length p is an anagram when its letter counts match p.", "Slide the window by adding one letter and dropping one."],
    approach: "Count the 26 letters in p and in the current window. When the window reaches length p and the counts match, record the start. Then drop the letter that falls out.",
    starter: "function solve(s, p) {\n  \n}\n",
    solution:
      "function solve(s, p) {\n  if (p.length > s.length) return [];\n  const need = Array(26).fill(0);\n  const have = Array(26).fill(0);\n  const codeOf = (ch) => ch.charCodeAt(0) - 97;\n  for (const ch of p) need[codeOf(ch)] += 1;\n  const out = [];\n  for (let i = 0; i < s.length; i++) {\n    have[codeOf(s[i])] += 1;\n    if (i >= p.length) have[codeOf(s[i - p.length])] -= 1;\n    if (i >= p.length - 1 && need.every((n, idx) => n === have[idx])) out.push(i - p.length + 1);\n  }\n  return out;\n}\n",
    tests: [
      { args: ["cbaebabacd", "abc"], expected: [0, 6] },
      { args: ["abab", "ab"], expected: [0, 1, 2] },
      { args: ["a", "ab"], expected: [] },
    ],
  }),
  code({
    id: "longest-k-unique",
    topicId: "string-windows",
    title: "Longest substring with k unique characters",
    difficulty: "medium",
    sheetOrder: 3,
    links: links("Longest substring with k unique characters"),
    blurb: "The longest slice that uses exactly k different characters.",
    prompt:
      "Return the length of the longest substring that contains exactly k different characters. If no such substring exists, return -1.\n\nRepeating a character does not increase the count of different characters. \"aa\" with k = 1 has length 2.",
    examples: [
      { input: "solve(\"eceba\", 2)", output: "3", note: "\"ece\"." },
      { input: "solve(\"aa\", 1)", output: "2" },
      { input: "solve(\"a\", 2)", output: "-1" },
    ],
    constraints: ["1 ≤ s.length ≤ 1000.", "1 ≤ k ≤ 26."],
    hints: ["Grow a window and count distinct characters.", "Shrink it while more than k are inside, and record the length only when the count is exactly k."],
    approach: "A frequency map tracks the window. Delete a character from the map when its count hits zero. The answer is the largest window whose map size is k.",
    starter: "function solve(s, k) {\n  \n}\n",
    solution:
      "function solve(s, k) {\n  const count = new Map();\n  let left = 0;\n  let best = -1;\n  for (let right = 0; right < s.length; right++) {\n    count.set(s[right], (count.get(s[right]) || 0) + 1);\n    while (count.size > k) {\n      count.set(s[left], count.get(s[left]) - 1);\n      if (count.get(s[left]) === 0) count.delete(s[left]);\n      left += 1;\n    }\n    if (count.size === k) best = Math.max(best, right - left + 1);\n  }\n  return best;\n}\n",
    tests: [
      { args: ["eceba", 2], expected: 3 },
      { args: ["aa", 1], expected: 2 },
      { args: ["a", 2], expected: -1 },
    ],
  }),
  code({
    id: "permutation-string",
    topicId: "string-windows",
    title: "Permutation in string",
    difficulty: "medium",
    sheetOrder: 4,
    links: links("Permutation in string", lc("permutation-in-string")),
    blurb: "Whether s2 contains a rearrangement of s1.",
    prompt:
      "Return true when some contiguous substring of s2 is a permutation of s1. A permutation uses the same letters the same number of times.\n\nThe rest of s2 can be anything. If s1 is longer than s2, the answer is false.",
    examples: [
      { input: "solve(\"ab\", \"eidbaooo\")", output: "true", note: "\"ba\" inside s2." },
      { input: "solve(\"ab\", \"eidboaoo\")", output: "false" },
    ],
    constraints: ["1 ≤ s1.length, s2.length ≤ 1000.", "Both strings are lowercase letters."],
    hints: ["This is the anagram window, but you only need one hit.", "Compare counts after each slide."],
    approach: "Keep a window of length s1. Adding the new letter and removing the old one updates the counts. Equal counts mean a permutation.",
    starter: "function solve(s1, s2) {\n  \n}\n",
    solution:
      "function solve(s1, s2) {\n  if (s1.length > s2.length) return false;\n  const need = Array(26).fill(0);\n  const have = Array(26).fill(0);\n  const codeOf = (ch) => ch.charCodeAt(0) - 97;\n  for (const ch of s1) need[codeOf(ch)] += 1;\n  for (let i = 0; i < s2.length; i++) {\n    have[codeOf(s2[i])] += 1;\n    if (i >= s1.length) have[codeOf(s2[i - s1.length])] -= 1;\n    if (i >= s1.length - 1 && need.every((n, idx) => n === have[idx])) return true;\n  }\n  return false;\n}\n",
    tests: [
      { args: ["ab", "eidbaooo"], expected: true },
      { args: ["ab", "eidboaoo"], expected: false },
      { args: ["abc", "ab"], expected: false },
    ],
  }),
  code({
    id: "min-window",
    topicId: "string-windows",
    title: "Minimum window substring",
    difficulty: "hard",
    sheetOrder: 5,
    links: links("Minimum window substring", lc("minimum-window-substring")),
    blurb: "The shortest slice of s that covers every character of t.",
    prompt:
      "Return the shortest contiguous substring of s that contains every character of t, including duplicates. If several answers share that length, return the one that starts earlier. If s cannot cover t, return an empty string.\n\nCharacters in s that t does not ask for may sit inside the window.",
    examples: [
      { input: "solve(\"ADOBECODEBANC\", \"ABC\")", output: "\"BANC\"" },
      { input: "solve(\"a\", \"a\")", output: "\"a\"" },
      { input: "solve(\"a\", \"aa\")", output: "\"\"" },
    ],
    constraints: ["1 ≤ s.length ≤ 1000.", "1 ≤ t.length ≤ 100."],
    hints: ["Count what t still needs.", "Once the window covers t, shrink the left end while it still covers t."],
    approach: "Grow the right end until every required count is met. Then move the left end forward, remembering the shortest window, until the cover breaks.",
    starter: "function solve(s, t) {\n  \n}\n",
    solution:
      "function solve(s, t) {\n  if (!t) return \"\";\n  const need = new Map();\n  for (const ch of t) need.set(ch, (need.get(ch) || 0) + 1);\n  let missing = need.size;\n  let best = \"\";\n  let left = 0;\n  const have = new Map();\n  for (let right = 0; right < s.length; right++) {\n    const ch = s[right];\n    have.set(ch, (have.get(ch) || 0) + 1);\n    if (need.has(ch) && have.get(ch) === need.get(ch)) missing -= 1;\n    while (missing === 0) {\n      const slice = s.slice(left, right + 1);\n      if (!best || slice.length < best.length) best = slice;\n      const drop = s[left];\n      have.set(drop, have.get(drop) - 1);\n      if (need.has(drop) && have.get(drop) < need.get(drop)) missing += 1;\n      left += 1;\n    }\n  }\n  return best;\n}\n",
    tests: [
      { args: ["ADOBECODEBANC", "ABC"], expected: "BANC" },
      { args: ["a", "a"], expected: "a" },
      { args: ["a", "aa"], expected: "" },
    ],
  }),
  code({
    id: "concat-words",
    topicId: "string-windows",
    title: "Substring with concatenation of all words",
    difficulty: "hard",
    sheetOrder: 6,
    links: links("Substring with concatenation of all words", lc("substring-with-concatenation-of-all-words")),
    blurb: "Start indexes where the words appear back to back, in any order.",
    prompt:
      "words is a list of strings that all have the same length. Return every start index in s where the words appear one after another, each used once, in any order, with nothing in between.\n\nThe same word may appear more than once in words, and then it must appear that many times in the slice. Return the indexes in increasing order.",
    examples: [
      { input: "solve(\"barfoothefoobarman\", [\"foo\", \"bar\"])", output: "[0, 9]" },
      { input: "solve(\"wordgoodgoodgoodbestword\", [\"word\", \"good\", \"best\", \"word\"])", output: "[]" },
      { input: "solve(\"barfoofoobarthefoobarman\", [\"bar\", \"foo\", \"the\"])", output: "[6, 9, 12]" },
    ],
    constraints: ["1 ≤ s.length ≤ 1000.", "1 ≤ words.length ≤ 20.", "Every word has the same positive length."],
    hints: ["Because the words share a length, you can jump by that length.", "Try each offset from 0 to word length - 1."],
    approach: "For each alignment, slide a window of whole words. A count map says when a word has been used too often. When the window holds exactly the required words, record its start.",
    starter: "function solve(s, words) {\n  \n}\n",
    solution:
      "function solve(s, words) {\n  if (!words.length) return [];\n  const wordLen = words[0].length;\n  const need = new Map();\n  for (const w of words) need.set(w, (need.get(w) || 0) + 1);\n  const total = words.length;\n  const out = [];\n  for (let offset = 0; offset < wordLen; offset++) {\n    let left = offset;\n    let count = 0;\n    const seen = new Map();\n    for (let right = offset; right + wordLen <= s.length; right += wordLen) {\n      const word = s.slice(right, right + wordLen);\n      if (!need.has(word)) {\n        seen.clear();\n        count = 0;\n        left = right + wordLen;\n        continue;\n      }\n      seen.set(word, (seen.get(word) || 0) + 1);\n      count += 1;\n      while (seen.get(word) > need.get(word)) {\n        const drop = s.slice(left, left + wordLen);\n        seen.set(drop, seen.get(drop) - 1);\n        count -= 1;\n        left += wordLen;\n      }\n      if (count === total) out.push(left);\n    }\n  }\n  return out.sort((a, b) => a - b);\n}\n",
    tests: [
      { args: ["barfoothefoobarman", ["foo", "bar"]], expected: [0, 9] },
      { args: ["wordgoodgoodgoodbestword", ["word", "good", "best", "word"]], expected: [] },
      { args: ["barfoofoobarthefoobarman", ["bar", "foo", "the"]], expected: [6, 9, 12] },
    ],
  }),
  code({
    id: "reverse-vowels",
    topicId: "string-palindrome",
    title: "Reverse only the vowels",
    difficulty: "easy",
    sheetOrder: 40,
    links: links("Reverse vowels of a string"),
    blurb: "The consonants stay put. The vowels swap from the outside in.",
    prompt:
      "Return a copy of s where the vowels are reversed and every other character stays in place. Vowels are a, e, i, o, u and their capitals. A string with no vowels is unchanged.\n\n\"hello\" becomes \"holle\": the e and o trade places, and the consonants do not move.",
    examples: [
      { input: "solve(\"hello\")", output: "\"holle\"" },
      { input: "solve(\"leetcode\")", output: "\"leotcede\"" },
    ],
    constraints: ["1 ≤ s.length ≤ 1000.", "s contains letters and spaces."],
    hints: ["One index walks from the left and one from the right.", "Move an index inward until it sits on a vowel, then swap the two vowels."],
    approach: "Walk from both ends. When both indexes sit on vowels, swap them and step inward. A consonant only moves its own index.",
    starter: "function solve(s) {\n  \n}\n",
    solution:
      "function solve(s) {\n  const vowels = new Set([\"a\", \"e\", \"i\", \"o\", \"u\", \"A\", \"E\", \"I\", \"O\", \"U\"]);\n  const chars = s.split(\"\");\n  let left = 0;\n  let right = chars.length - 1;\n  while (left < right) {\n    while (left < right && !vowels.has(chars[left])) left += 1;\n    while (left < right && !vowels.has(chars[right])) right -= 1;\n    const saved = chars[left];\n    chars[left] = chars[right];\n    chars[right] = saved;\n    left += 1;\n    right -= 1;\n  }\n  return chars.join(\"\");\n}\n",
    tests: [
      { args: ["hello"], expected: "holle" },
      { args: ["leetcode"], expected: "leotcede" },
      { args: ["aA"], expected: "Aa" },
      { args: ["rhythm"], expected: "rhythm" },
    ],
  }),
];
