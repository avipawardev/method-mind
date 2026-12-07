import type { Topic } from "./types";

const check = (
  id: string,
  q: string,
  choices: string[],
  answer: number,
  why: string,
) => ({ id, q, choices, answer, why });

export const topics: Topic[] = [
  {
    id: "language",
    sheet: "foundations",
    group: "start",
    order: 1,
    title: "What a programming language is",
    summary: "A language is a precise way to tell a computer which steps to run.",
    cue: "someone says code, syntax, or “the computer didn’t understand me”",
    minutes: 12,
    sections: [
      {
        h: "The machine is literal",
        p: [
          "A program is a list of instructions. A person can hear “make tea” and fill in the missing steps. A computer will not. It only does what the instruction says, in order, using the rules of one language.",
          "Those rules are the programming language. JavaScript, Python, Java, and C++ are different rulebooks for the same kind of job: name a value, make a decision, repeat a step, and hand work to a function.",
        ],
      },
      {
        h: "Syntax and meaning",
        p: [
          "Syntax is the spelling and punctuation. Meaning is what that spelling does. `let score = 10` and `score = 10` are two spellings of one idea: remember the number 10 under the name score.",
          "When a program fails, first ask which of the two broke. A missing bracket is syntax. A total that is off by one is meaning. MethodMind’s practice pad is where you separate those two.",
        ],
        code: "let score = 10;\nscore = score + 5;\nconsole.log(score);",
        also: { language: "Python", code: "score = 10\nscore = score + 5\nprint(score)" },
      },
      {
        h: "What you will practice here",
        p: [
          "The foundations sheet teaches the ideas in order. The logic lab makes you predict output before you trust it. The pattern sheet and core DSA sheet reuse those ideas on harder shapes: arrays, stacks, trees, graphs, and dynamic programming.",
          "You do not need another site for the path. Read the page, write in the note, run code in the practice pad or on a problem, then flag anything shaky for review.",
        ],
      },
    ],
    checks: [
      check(
        "language-1",
        "What is a program?",
        [
          "A suggestion the computer may reinterpret",
          "A list of instructions written in a language with fixed rules",
          "Only a website",
          "A file the computer can change whenever it likes",
        ],
        1,
        "The computer follows the instructions you wrote. It does not fill in what you meant.",
      ),
      check(
        "language-2",
        "Python and JavaScript can express the same “remember a number” idea with different spelling. What changed?",
        ["The idea of storing a value", "Only the syntax", "The laws of arithmetic", "Nothing, the files are identical"],
        1,
        "The storage idea is the same. The punctuation and keywords are the language’s syntax.",
      ),
    ],
  },
  {
    id: "variables",
    sheet: "foundations",
    group: "start",
    order: 2,
    title: "Variables",
    summary: "A variable is a name attached to a value you may read or replace.",
    cue: "a problem says “keep track of”, “store”, or “update a running value”",
    minutes: 10,
    sections: [
      {
        h: "A name, not a box you have to picture",
        p: [
          "A variable lets you refer to a value later. The name is for you and for the program. The value is what gets used in calculations.",
          "`let` introduces a name you can update. `const` introduces a name you will not reassign. Use `const` when the name should stay pointed at the same value. Use `let` for counters and running totals.",
        ],
        code: "let steps = 0;\nsteps = steps + 1;\nconst label = \"easy\";\nconsole.log(steps, label);",
      },
      {
        h: "Updating means replacing",
        p: [
          "`steps = steps + 1` reads the current value, adds one, and stores the result back under the same name. The old number is gone.",
          "Names are case-sensitive. `total` and `Total` are two different variables. Pick one spelling and keep it.",
        ],
      },
    ],
    checks: [
      check(
        "var-1",
        "After `let n = 3; n = n + 2;`, what is n?",
        ["3", "2", "5", "n + 2"],
        2,
        "The right-hand side uses the old value 3, adds 2, and stores 5.",
      ),
      check(
        "var-2",
        "When should you prefer const?",
        [
          "When you plan to reassign the name",
          "When the name should not be reassigned",
          "Only for strings",
          "Never, let is always required",
        ],
        1,
        "const blocks a later assignment to that name. It is the clearer choice for values that stay put.",
      ),
    ],
  },
  {
    id: "types",
    sheet: "foundations",
    group: "start",
    order: 3,
    title: "Types",
    summary: "Numbers, text, booleans, lists, and “nothing” behave differently.",
    cue: "a value is unexpectedly joined as text, or a comparison looks wrong",
    minutes: 12,
    sections: [
      {
        h: "The common types you need first",
        p: [
          "A number is for arithmetic: 3, 3.5, -1. A string is text, always written in quotes: \"3\". A boolean is only true or false. An array is an ordered list. null means “no value on purpose.”",
          "The type decides which operations make sense. Adding two numbers adds them. Adding a number and a string concatenates, because JavaScript converts the number to text.",
        ],
        code: "console.log(2 + 3);\nconsole.log(\"2\" + 3);\nconsole.log(7 > 4);\nconsole.log([\"a\", \"b\"].length);",
      },
      {
        h: "Don’t confuse the look of a value with its type",
        p: [
          "\"10\" and 10 print similarly and compare differently. If a problem says “the input is a number”, keep it a number. If it says “return a string”, quotes are part of the contract.",
          "On MethodMind, the checker compares your return value exactly. Returning \"5\" when the test expects 5 is a type mismatch, not a math mistake.",
        ],
      },
    ],
    checks: [
      check(
        "types-1",
        "What is the value of `\"2\" + 3` in JavaScript?",
        ["5", "\"5\"", "23", "\"23\""],
        3,
        "The number is converted to text and the two strings are joined: \"23\".",
      ),
      check(
        "types-2",
        "A problem’s test expects the number 5. Which return value passes?",
        ["\"5\"", "5", "\"five\"", "true"],
        1,
        "The checker uses exact JSON comparison. The number 5 and the string \"5\" are different.",
      ),
    ],
  },
  {
    id: "operators",
    sheet: "foundations",
    group: "start",
    order: 4,
    title: "Operators",
    summary: "Operators combine values: arithmetic, comparison, and logic.",
    cue: "you see +, -, *, /, %, ===, &&, or ||",
    minutes: 10,
    sections: [
      {
        h: "Arithmetic",
        p: [
          "+ - * / do the school operations. % is the remainder. `7 % 3` is 1, because 7 = 2 * 3 + 1. Remainder is how you test even numbers: a number is even when `n % 2 === 0`.",
          "Integer-looking division still produces a decimal in JavaScript. `5 / 2` is 2.5. When you want the whole-number part, use `Math.floor`.",
        ],
        code: "console.log(7 % 3);\nconsole.log(8 % 2 === 0);\nconsole.log(Math.floor(5 / 2));",
      },
      {
        h: "Comparison and logic",
        p: [
          "`===` asks “are these the same value and the same type?” Prefer it over `==`, which converts types first and hides mistakes.",
          "`&&` is and. `||` is or. `!` flips a boolean. Comparisons are how conditions in the next lesson decide which branch to take.",
        ],
      },
    ],
    checks: [
      check(
        "op-1",
        "What is 10 % 4?",
        ["2", "2.5", "0", "4"],
        0,
        "10 = 2 * 4 + 2, so the remainder is 2.",
      ),
      check(
        "op-2",
        "Which expression is true?",
        ["\"5\" === 5", "5 === 5", "5 === \"5\"", "!true"],
        1,
        "=== does not convert types. The number 5 equals the number 5.",
      ),
    ],
  },
  {
    id: "conditionals",
    sheet: "foundations",
    group: "start",
    order: 5,
    title: "Conditionals",
    summary: "if, else if, and else choose one path.",
    cue: "the next step depends on a yes-or-no question",
    minutes: 10,
    sections: [
      {
        h: "One question, mutually exclusive paths",
        p: [
          "An if statement runs its block only when the condition is true. else runs when that condition was false. else if checks another question after earlier ones failed.",
          "Write the most specific test first when ranges overlap. For “positive, negative, or zero”, test `n > 0`, then `n < 0`, and leave zero to else.",
        ],
        code: "function sign(n) {\n  if (n > 0) return \"positive\";\n  if (n < 0) return \"negative\";\n  return \"zero\";\n}",
      },
      {
        h: "A condition is a boolean",
        p: [
          "The parentheses need an expression that is true or false. `if (n)` is true for any value that is not 0, \"\", null, undefined, or NaN. That is a different question from `if (n > 0)`. Say the question you mean.",
        ],
      },
    ],
    checks: [
      check(
        "cond-1",
        "In the sign function above, what does sign(0) return?",
        ["\"positive\"", "\"negative\"", "\"zero\"", "undefined"],
        2,
        "Zero fails both tests, so the function falls through to the last return.",
      ),
      check(
        "cond-2",
        "Why test the stricter case before the broader one?",
        [
          "JavaScript runs every branch",
          "The first true branch wins and later branches are skipped",
          "else if is slower than if",
          "Order never changes the result",
        ],
        1,
        "As soon as one condition matches, the others are not considered.",
      ),
    ],
  },
  {
    id: "loops",
    sheet: "foundations",
    group: "start",
    order: 6,
    title: "Loops",
    summary: "A loop repeats work until a condition says stop.",
    cue: "you would otherwise copy the same three lines many times",
    minutes: 12,
    sections: [
      {
        h: "for is a counted loop",
        p: [
          "A for loop has a start, a test, and an update. `for (let i = 1; i <= n; i++)` means: start i at 1, keep going while i is at most n, and add 1 after each pass.",
          "The body sees a new i each pass. A running total lives outside the loop so it survives from pass to pass.",
        ],
        code: "let total = 0;\nfor (let i = 1; i <= 4; i++) {\n  total += i;\n}\nconsole.log(total);",
      },
      {
        h: "Off-by-one",
        p: [
          "The classic bug is the boundary. `i < n` visits 0 through n - 1. `i <= n` visits 1 through n if you started at 1. Say the first and last values out loud before you run the code.",
          "If the test never becomes false, the loop does not end. The practice runner stops a runaway loop and tells you.",
        ],
      },
    ],
    checks: [
      check(
        "loop-1",
        "What does the total example print?",
        ["4", "8", "10", "24"],
        2,
        "1 + 2 + 3 + 4 = 10.",
      ),
      check(
        "loop-2",
        "How many times does the body run in `for (let i = 0; i < 3; i++)`?",
        ["2", "3", "4", "0"],
        1,
        "i takes 0, 1, and 2. When i becomes 3 the test fails.",
      ),
    ],
  },
  {
    id: "functions",
    sheet: "foundations",
    group: "start",
    order: 7,
    title: "Functions",
    summary: "A function names a piece of work and returns a result.",
    cue: "the same calculation is needed in more than one place",
    minutes: 12,
    sections: [
      {
        h: "Inputs, body, return",
        p: [
          "A function packages steps behind a name. Parameters are the inputs. `return` sends a value back to the caller and ends the function.",
          "Every code problem on this site asks for a function named solve. The checker calls it with the test inputs and compares the returned value. Printing the answer is not the same as returning it.",
        ],
        code: "function solve(n) {\n  if (n < 2) return false;\n  for (let d = 2; d * d <= n; d++) {\n    if (n % d === 0) return false;\n  }\n  return true;\n}",
      },
      {
        h: "Scope",
        p: [
          "A variable declared inside a function is local. The caller cannot see it. Values you need outside must be returned.",
          "Parameters are local copies of the inputs for numbers and strings. Arrays are passed so that changing an element changes the caller’s array. If a problem says “do not change the input”, copy it first.",
        ],
      },
    ],
    checks: [
      check(
        "fn-1",
        "What does the checker look at?",
        [
          "The last line printed with console.log",
          "The value returned by solve",
          "The number of lines in the editor",
          "Comments above the function",
        ],
        1,
        "console.log can help you debug. The tests compare the return value.",
      ),
      check(
        "fn-2",
        "What happens after return?",
        [
          "The rest of the function still runs",
          "The function stops and hands that value back",
          "The program closes",
          "The variable becomes global",
        ],
        1,
        "return exits the function immediately with that value.",
      ),
    ],
  },
  {
    id: "arrays-intro",
    sheet: "foundations",
    group: "start",
    order: 8,
    title: "Arrays",
    summary: "An array stores values in order and lets you visit them by index.",
    cue: "the input is a list, a row, or “the ith element”",
    minutes: 12,
    sections: [
      {
        h: "Index starts at zero",
        p: [
          "The first element is at index 0, the second at 1, and the last at `arr.length - 1`. The length is the count of elements, not the last index.",
          "A loop from 0 inclusive to length exclusive visits every element once: `for (let i = 0; i < arr.length; i++)`.",
        ],
        code: "const nums = [4, 8, 15];\nconsole.log(nums[0]);\nconsole.log(nums[nums.length - 1]);",
      },
      {
        h: "Build a new array when the problem asks for one",
        p: [
          "Push adds to the end. If you must keep the original list, copy it with `[...arr]` before you reorder it.",
          "Most array problems later on this site are about the pattern of the walk: two ends, a fixed window, a running total. The array itself stays this simple.",
        ],
      },
    ],
    checks: [
      check(
        "arr-1",
        "What is the last index of an array with length 5?",
        ["5", "4", "6", "0"],
        1,
        "Indexes are 0, 1, 2, 3, 4. The last is length - 1.",
      ),
      check(
        "arr-2",
        "Which loop header visits every index exactly once?",
        [
          "for (let i = 1; i <= arr.length; i++)",
          "for (let i = 0; i < arr.length; i++)",
          "for (let i = 0; i <= arr.length; i++)",
          "for (let i = 0; i < arr.length - 1; i++)",
        ],
        1,
        "Start at 0 and stop before length. The other options skip an end or read past the array.",
      ),
    ],
  },
  {
    id: "strings-intro",
    sheet: "foundations",
    group: "start",
    order: 9,
    title: "Strings",
    summary: "A string is a sequence of characters with a length and indexes.",
    cue: "the input is a word, a sentence, or a character class",
    minutes: 10,
    sections: [
      {
        h: "Characters in a row",
        p: [
          "You can loop a string the same way you loop an array. `text[i]` is one character. `text.length` is how many characters there are.",
          "Strings are case-sensitive. `\"A\"` and `\"a\"` are different. Convert with `toLowerCase()` when the problem ignores case.",
        ],
        code: "const word = \"MethodMind\";\nconsole.log(word.length);\nconsole.log(word[0]);",
      },
      {
        h: "Building a new string",
        p: [
          "You usually create a new string rather than edit the middle of the old one. `includes` tests whether a character or substring is present. That is enough for vowel counts and simple filters.",
        ],
      },
    ],
    checks: [
      check(
        "str-1",
        "What is `\"Hi\"[1]`?",
        ["\"H\"", "\"i\"", "\"Hi\"", "1"],
        1,
        "Index 0 is H and index 1 is i.",
      ),
      check(
        "str-2",
        "Why call toLowerCase() before counting vowels?",
        [
          "It makes the string shorter",
          "So uppercase vowels match the lowercase letters you test",
          "JavaScript cannot loop uppercase text",
          "It sorts the characters",
        ],
        1,
        "\"A\" is a vowel, but it is not inside the string \"aeiou\" until you lowercase it.",
      ),
    ],
  },
  {
    id: "debugging",
    sheet: "foundations",
    group: "start",
    order: 10,
    title: "Debugging",
    summary: "Read the failure, predict one value, then change one thing.",
    cue: "a test fails, a page throws, or the output “looks close”",
    minutes: 8,
    sections: [
      {
        h: "A method, not a mood",
        p: [
          "Read the message. A SyntaxError means the file does not parse: a missing brace, quote, or parenthesis. A wrong answer with no throw means the program ran and the logic is off.",
          "Print the one value you are unsure about just before you use it. Compare it with the value you predicted on paper. Change one thing and run again.",
        ],
      },
      {
        h: "How the checker talks",
        p: [
          "A failed test shows what solve returned and what the test expected. If they differ only by quotes, you returned the wrong type. If you see a timeout, a loop’s test never became false.",
          "Flag the problem if you needed a hint. Review collects flags, hinted solves, and notes so the shaky ideas come back.",
        ],
      },
    ],
    checks: [
      check(
        "debug-1",
        "The editor says SyntaxError before any test runs. What failed?",
        ["The algorithm’s idea", "The spelling or punctuation of the code", "The expected output", "The browser"],
        1,
        "Syntax errors are parse failures. The function never got to run.",
      ),
      check(
        "debug-2",
        "A test expected 5 and got \"5\". What should you change?",
        [
          "Add another loop",
          "Return a number instead of a string",
          "Rename solve",
          "Print the answer twice",
        ],
        1,
        "The digits are right and the type is wrong. Return 5, not \"5\".",
      ),
    ],
  },
  {
    id: "explain",
    sheet: "foundations",
    group: "start",
    order: 11,
    title: "Explain a solution out loud",
    summary: "A solution you cannot describe is a solution you do not own yet.",
    cue: "you want to know whether an idea is actually understood",
    minutes: 8,
    sections: [
      {
        h: "Four sentences are enough",
        p: [
          "State the input and the output. Name the idea in one line, such as “walk inward from both ends.” Say what you store along the way. Then walk one example, including the step where a wrong guess would have failed.",
          "Write that explanation in the note on the problem before you open the reference solution. The note stays on this site, attached to that problem.",
        ],
      },
    ],
    checks: [
      check(
        "exp-1",
        "Which note actually tests understanding?",
        [
          "“I used a loop.”",
          "“I walk from both ends, move the smaller side, and keep the best width times height.”",
          "“See the solution.”",
          "“It works.”",
        ],
        1,
        "The useful note names the stored value and the decision. “I used a loop” fits almost every program.",
      ),
      check(
        "exp-2",
        "When should you write the explanation?",
        [
          "Only after pasting the reference solution",
          "Before you reveal the approach, using your own example",
          "Never, notes are for later courses",
          "Only if every test fails",
        ],
        1,
        "Writing it first shows whether the idea is yours. The reference is there to compare afterward.",
      ),
    ],
  },
  {
    id: "tracing",
    sheet: "logic",
    group: "logic",
    order: 1,
    title: "Trace before you run",
    summary: "Predict each variable on paper, then check yourself.",
    cue: "a short program and the question “what is printed?”",
    minutes: 10,
    sections: [
      {
        h: "Make a table",
        p: [
          "Write a column for every variable that changes. Add a row each time a value is stored. Do not skip the update step: `i++` is its own row if you are unsure.",
          "The quizzes in this topic are the practice. Finish them before the coding problems. The point is confidence, not speed.",
        ],
      },
    ],
    checks: [
      check(
        "trace-lesson-1",
        "What belongs in a trace table?",
        [
          "Only the final answer",
          "Each variable, updated row by row",
          "The file name",
          "A guess of the time complexity",
        ],
        1,
        "The table is how you catch the pass where the value stops matching your story.",
      ),
    ],
  },
  {
    id: "numbers",
    sheet: "logic",
    group: "logic",
    order: 2,
    title: "Number sense",
    summary: "Digits, divisibility, and primes are loops plus remainder.",
    cue: "a problem peels off digits or asks whether a number divides another",
    minutes: 8,
    sections: [
      {
        h: "Digits come off the end",
        p: [
          "`n % 10` is the last digit. `Math.floor(n / 10)` drops it. Repeat until the number is 0 and you have seen every digit.",
          "A prime has no divisor other than 1 and itself. You only need to test divisors up to the square root: if a number has a factor, one of the pair is at most the square root.",
        ],
      },
    ],
    checks: [
      check(
        "num-lesson-1",
        "How do you get the last digit of 482?",
        ["482 / 10", "482 % 10", "482 - 10", "482[2]"],
        1,
        "Remainder 10 isolates the units digit: 2.",
      ),
    ],
  },
  {
    id: "decisions",
    sheet: "logic",
    group: "logic",
    order: 3,
    title: "Decisions on values",
    summary: "Compare as you go so you never need every value at once.",
    cue: "the problem asks for the largest, smallest, or first match",
    minutes: 8,
    sections: [
      {
        h: "Keep the best so far",
        p: [
          "Start with the first value as the champion. Walk the rest. Whenever the current value beats the champion, replace it. This is the same shape as maximum profit and Kadane’s algorithm later, just with a simpler comparison.",
        ],
      },
    ],
    checks: [
      check(
        "dec-lesson-1",
        "To find a maximum in one pass, what do you store?",
        [
          "Every value in a second array, then sort",
          "The best value seen so far",
          "Only the last value",
          "The length of the array",
        ],
        1,
        "One stored champion is enough if you update it whenever a better value appears.",
      ),
    ],
  },
  {
    id: "paper-patterns",
    sheet: "logic",
    group: "logic",
    order: 4,
    title: "Patterns on paper",
    summary: "Rows and counts are nested structure you can see.",
    cue: "the output is a shape built from repeating characters",
    minutes: 8,
    sections: [
      {
        h: "Row number tells you the work",
        p: [
          "If row i should contain i stars, the outer loop picks the row and the inner loop (or a repeat) builds that row. Get row 1 and row 3 right on paper before you write the loop.",
        ],
      },
    ],
    checks: [
      check(
        "paper-1",
        "Row 4 of a left triangle of stars contains how many stars?",
        ["3", "4", "5", "16"],
        1,
        "If row i has i stars, row 4 has four.",
      ),
    ],
  },
  {
    id: "two-pointers",
    sheet: "patterns",
    group: "array",
    order: 1,
    title: "Two pointers",
    summary: "Pairs, a sorted row, or two indexes that move toward each other.",
    cue: "Move the index on the weaker side. That is the only side that can still improve the answer.",
    minutes: 12,
    sections: [
      {
        h: "The idea",
        p: [
          "Put one index at the left and one at the right. If the pair is too small, move the left index right, because the array is sorted and only a larger left value can help. If the pair is too big, move the right index left.",
          "The same picture works for a palindrome: compare the ends and walk inward. It also works for the water container: the width shrinks by one each time, and you discard the shorter side because it cannot beat the current area.",
        ],
      },
      {
        h: "When not to use it",
        p: [
          "If the array is not sorted and you need a pair that adds to a target, do not pretend it is sorted. That problem is a hash map. Sorting first is allowed only when the problem does not ask for the original indexes, or when you can carry the indexes along.",
        ],
      },
    ],
    checks: [
      check(
        "tp-1",
        "The array is sorted and the current pair sums to less than the target. Which move is correct?",
        ["Move the right index left", "Move the left index right", "Move both", "Start over"],
        1,
        "A larger left value is the only way to increase the sum while the right value stays.",
      ),
    ],
  },
  {
    id: "sliding-window",
    sheet: "patterns",
    group: "array",
    order: 2,
    title: "Sliding window",
    summary: "A contiguous segment of fixed length, or the longest or shortest segment that still qualifies.",
    cue: "Add the new end and drop whatever falls outside the window.",
    minutes: 10,
    sections: [
      {
        h: "Fixed size",
        p: [
          "Compute the sum of the first k elements. Then slide: add the new right element and subtract the element that fell off the left. Each slide is O(1), so the whole array is O(n).",
        ],
      },
      {
        h: "Variable size",
        p: [
          "Grow the right end until the window breaks the rule. Shrink the left end until the rule holds again. Track the best length while the window is valid. Longest substring without a repeat is this shape.",
        ],
      },
    ],
    checks: [
      check(
        "win-1",
        "You already know the sum of nums[i..i+k-1]. How do you get the next window sum?",
        [
          "Add every element of the next window again",
          "Add the incoming element and subtract the outgoing one",
          "Sort the window",
          "You cannot, the sum must restart at zero",
        ],
        1,
        "Only two elements change. That is the whole point of the window.",
      ),
    ],
  },
  {
    id: "bubble-selection",
    sheet: "patterns",
    group: "array",
    order: 2.5,
    title: "Bubble sort + Selection sort",
    summary: "Two ways to put a row in order by swapping, plus a sort key that is not the value itself.",
    cue: "Selection picks the next minimum and parks it. Bubble swaps neighbors until the largest one has bubbled to the end.",
    minutes: 14,
    sections: [
      {
        h: "A small input, all the way through",
        p: [
          "Selection sort on [3, 5, 0, 9, 8]. The unsorted stretch starts at the left. The smallest value in the whole row is 0, so it swaps with 3. The row is [0, 5, 3, 9, 8]. The next unsorted stretch starts at 5. Its smallest value is 3, so 5 and 3 swap: [0, 3, 5, 9, 8]. Then 5 is already the smallest of what remains. Then 8 swaps with 9. The row is [0, 3, 5, 8, 9].",
          "Bubble sort walks neighbors instead of hunting the minimum. On the same row, 3 and 5 stay, 5 and 0 swap, 5 and 9 stay, 9 and 8 swap. After one pass the largest value, 9, sits at the end: [3, 0, 5, 8, 9]. The next pass only needs to look at the unsorted prefix. 3 and 0 swap, and the row settles to [0, 3, 5, 8, 9].",
        ],
      },
      {
        h: "The steps you repeat",
        p: [
          "Selection: for each index i, scan every index after i, remember the smallest, and swap it into i. One swap parks the next value. The scan is the work.",
          "Bubble: compare each pair of neighbors. When the left one is larger, swap them. After a pass, the largest unsorted value is at the end of that pass, so the next pass can stop one position earlier.",
          "A different key uses the same idea of order. Sorting by the square compares x * x, and sorting by a remainder compares value % k. When the keys tie, the value that appeared earlier in the input stays earlier. Removing values to leave an increasing row is a single walk: keep a value when it is at least as large as the last one you kept, and drop it when it is smaller.",
        ],
      },
      {
        h: "What it costs",
        p: [
          "Selection always scans the remaining row, so it is about n² / 2 comparisons even when the row is already sorted. Bubble is also O(n²) comparisons in the usual double loop. A pass that makes no swaps can stop early, which makes an already sorted row O(n), but a reversed row still takes every pass.",
          "The extra memory is O(1) when you swap inside the same row. Returning a copy for the checker does not change the swaps. The square sort and the remainder sort are O(n log n) when you hand the key to a sort, and still O(n²) when you drop that key into selection or bubble.",
        ],
      },
      {
        h: "A miss this topic is built to catch",
        p: [
          "Selection that swaps on every smaller value, instead of once at the end of the scan, still sorts, and it does extra swaps. The miss that breaks the answer is remembering the value and losing the index, then writing the minimum on top of the wrong cell.",
          "Bubble that compares a cell with the cell two steps away is no longer bubble sort, and it can skip a neighbor that needed to move. For the square and remainder problems, sorting only by the key and throwing away the original order ties the wrong way: -2 and 2 have the same square, and the one that appeared first has to stay first.",
        ],
      },
    ],
    checks: [
      check(
        "sort-1",
        "Selection sort runs on [3, 5, 0, 9, 8]. What does the row look like after the first swap?",
        ["[0, 5, 3, 9, 8]", "[0, 3, 5, 8, 9]", "[3, 0, 5, 9, 8]", "[3, 5, 0, 8, 9]"],
        0,
        "The scan finds 0 and swaps it with the first cell. The rest of the row has not been ordered yet.",
      ),
      check(
        "sort-2",
        "Bubble sort looks at [3, 1, 4]. Which pair does it compare first?",
        ["1 and 4", "3 and 4", "3 and 1", "The whole row at once"],
        2,
        "Bubble starts with the first two neighbors. 3 is larger than 1, so those two swap.",
      ),
      check(
        "sort-3",
        "You are sorting [-2, 2] by square, and a tie keeps the earlier input first. What is the result?",
        ["[2, -2]", "[-2, 2]", "[4, 4]", "[0, 0]"],
        1,
        "Both squares are 4. -2 appears first, so it stays first.",
      ),
      check(
        "sort-4",
        "You are keeping an increasing row from [1, 4, 3]. You have kept 1 and 4. What happens to 3?",
        ["It replaces 4", "It is dropped, because it is smaller than the last kept value", "The row is reversed", "It is kept in front of 1"],
        1,
        "3 is smaller than 4, so it does not continue the increasing row. The kept row stays [1, 4].",
      ),
    ],
  },
  {
    id: "prefix-sums",
    sheet: "patterns",
    group: "array",
    order: 3,
    title: "Prefix sums",
    summary: "Range sums and subarray totals you can answer from stored prefixes.",
    cue: "Build the prefix once. Any range is the difference of two prefixes.",
    minutes: 10,
    sections: [
      {
        h: "Build once, answer many times",
        p: [
          "Let prefix[0] = 0 and prefix[i + 1] = prefix[i] + nums[i]. The sum of nums[l..r] is prefix[r + 1] - prefix[l].",
          "The empty prefix at index 0 is what makes a range that starts at 0 work with the same formula.",
        ],
      },
    ],
    checks: [
      check(
        "pre-1",
        "nums = [2, 4, 1]. prefix = [0, 2, 6, 7]. What is the sum of indexes 1 through 2?",
        ["4", "5", "7", "6"],
        1,
        "prefix[3] - prefix[1] = 7 - 2 = 5, which is 4 + 1.",
      ),
    ],
  },
  {
    id: "kadane",
    sheet: "patterns",
    group: "array",
    order: 4,
    title: "Kadane’s algorithm",
    summary: "The best contiguous sum or product that ends at this index.",
    cue: "Extend the current run when it helps. Start a new run when it becomes a burden.",
    minutes: 10,
    sections: [
      {
        h: "The choice",
        p: [
          "Walk left to right. Let run be the best sum of a subarray that ends at the current index. Either you extend the previous run, or the previous run is a burden and you start over at the current number.",
          "The answer is the largest run you saw. This handles an array of negative numbers, because the best run is the largest single number.",
        ],
      },
    ],
    checks: [
      check(
        "kad-1",
        "The running sum is -4 and the next number is 6. What should the new running sum be?",
        ["2", "-4", "6", "10"],
        2,
        "Extending would start from a negative burden. Starting over at 6 is better.",
      ),
    ],
  },
  {
    id: "string-palindrome",
    sheet: "patterns",
    group: "strings",
    order: 4.5,
    title: "Two pointers on a string",
    summary: "Palindrome checks and reversals, comparing the string from both ends.",
    cue: "Compare the ends and walk inward. One mismatch is sometimes allowed.",
    minutes: 8,
    sections: [
      {
        h: "The ends have to agree",
        p: [
          "A palindrome reads the same forwards and backwards. Put one index at each end. If the characters match, move both inward. If they do not, the string is not a palindrome unless the problem allows you to skip one character.",
        ],
      },
    ],
    checks: [
      check(
        "spal-1",
        "You are checking whether a string is a palindrome and the two ends differ. What do you do when the problem allows no edits?",
        ["Move only the left index", "The string is not a palindrome", "Sort the string and try again", "Ignore every vowel"],
        1,
        "With no skip allowed, one mismatch is enough to reject the string.",
      ),
    ],
  },
  {
    id: "string-windows",
    sheet: "patterns",
    group: "strings",
    order: 5,
    title: "Sliding window on strings",
    summary: "A window over characters: anagrams, repeats, and the shortest cover.",
    cue: "Keep a count of the characters inside the window and move the ends when the count breaks the rule.",
    minutes: 8,
    sections: [
      {
        h: "Remember the last place you saw a character",
        p: [
          "Store the last index of each character. When the right end repeats a character that is still inside the window, jump the left end to just after the previous copy. The length is right - left + 1.",
        ],
      },
    ],
    checks: [
      check(
        "sw-1",
        "The window is “abca” and you are about to include a second a. What happens to the left end?",
        [
          "It stays",
          "It moves past the previous a",
          "The whole string is rejected",
          "You sort the window",
        ],
        1,
        "The window may not contain two copies, so the left end jumps past the first a.",
      ),
    ],
  },
  {
    id: "binary-search",
    sheet: "patterns",
    group: "search",
    order: 6,
    title: "Classic binary search",
    summary: "A sorted array, and the question is whether a value is there.",
    cue: "Look at the middle and discard the half that cannot hold the target.",
    minutes: 10,
    sections: [
      {
        h: "The loop",
        p: [
          "Keep a low index and a high index. Look at the middle. If it is the target, return it. If the middle is too small, the target can only be to the right. If it is too large, look left.",
          "Use `low <= high` when the search range is inclusive and you might land on the last index. When low passes high, the value is absent.",
        ],
      },
    ],
    checks: [
      check(
        "bs-1",
        "The middle value is smaller than the target. Where do you look next?",
        ["Left of the middle", "Right of the middle", "Both sides", "You restart from index 0"],
        1,
        "Everything at or left of the middle is too small because the array is sorted.",
      ),
    ],
  },
  {
    id: "bounds",
    sheet: "patterns",
    group: "search",
    order: 7,
    title: "Lower and upper bound",
    summary: "The first or last index that still meets the condition.",
    cue: "When the middle qualifies, an earlier index might qualify too.",
    minutes: 8,
    sections: [
      {
        h: "Search for a boundary, not a value",
        p: [
          "Keep the range half-open: low is inclusive, high is exclusive. If the middle already satisfies “greater than or equal to target”, it might be the answer, so pull high down to mid. Otherwise push low to mid + 1.",
          "When the loop ends, low is the first index that satisfies the condition, or the length of the array if none does.",
        ],
      },
    ],
    checks: [
      check(
        "bound-1",
        "The middle already meets the condition. Why not return it immediately?",
        [
          "It might not be the first such index",
          "Binary search cannot return indexes",
          "The array is unsorted",
          "high must stay larger than the length",
        ],
        0,
        "An earlier index could also qualify. Shrink the right side and keep looking.",
      ),
    ],
  },
  {
    id: "search-answers",
    sheet: "patterns",
    group: "search",
    order: 8,
    title: "Binary search on the answer",
    summary: "The smallest or largest value that still works.",
    cue: "Search the possible answers. A check tells you whether this candidate is enough.",
    minutes: 10,
    sections: [
      {
        h: "Monotone yes and no",
        p: [
          "Sometimes you are not searching an array. You are searching possible answers. For eating bananas, a slower speed takes more hours. If a speed is fast enough, every faster speed also works. If it is too slow, every slower speed fails.",
          "Binary search that speed. The check is a normal loop that counts hours. The search only needs the check to flip from “no” to “yes” once.",
        ],
      },
    ],
    checks: [
      check(
        "ans-1",
        "What must be true before you binary-search the answer?",
        [
          "The input array is sorted",
          "Once an answer starts working, every larger candidate also works, or the mirror of that",
          "The answer is always the middle element",
          "You may only use it on strings",
        ],
        1,
        "The yes/no boundary has to move in one direction. That is the monotone property.",
      ),
    ],
  },
  {
    id: "monotonic-stack",
    sheet: "patterns",
    group: "stack",
    order: 9,
    title: "Monotonic stack",
    summary: "The next greater or smaller value, a span, or a rectangle.",
    cue: "Keep waiting indexes in order. Pop the ones the current value resolves.",
    minutes: 10,
    sections: [
      {
        h: "Indexes wait on the stack",
        p: [
          "Walk left to right. Before you push the current index, pop every index whose value loses to the current one. Each pop just found its next greater element. Each index is pushed once and popped once, so the walk is linear.",
        ],
      },
    ],
    checks: [
      check(
        "mono-1",
        "Why store indexes instead of the values alone?",
        [
          "Values cannot be compared",
          "The distance, or the answer slot, needs the earlier position",
          "Stacks cannot hold numbers",
          "Indexes use less memory than values",
        ],
        1,
        "“How many days later” is a difference of indexes. The value alone cannot tell you where it sat.",
      ),
    ],
  },
  {
    id: "monotonic-stack-ii",
    sheet: "patterns",
    group: "stack",
    order: 9.2,
    title: "Monotonic stack II",
    summary: "Spans, a greater value on either side, and a pop order a stack can actually produce.",
    cue: "One walk still answers each index once. The second question is what you do with the neighbor you just found.",
    minutes: 16,
    sections: [
      {
        h: "A small input, all the way through",
        p: [
          "Prices [100, 60, 70, 65, 80, 85]. A span is how many days, ending today, have a price less than or equal to today. 100 has nothing before it, so its span is 1. 60 is below 100, so its span is 1. 70 is above 60 and below 100, so it covers today and yesterday: span 2. 65 is below 70, so its span is 1. 80 is above 65, 70, and 60, and it stops when it meets 100, so its span is 4. 85 clears 80 and still stops at 100, so its span is 5. The spans are [1, 1, 2, 1, 4, 5].",
          "The stack holds the days that are still waiting, and their prices stay in decreasing order. When today is greater than or equal to the top, that older day is finished and comes off. The day left on top is the first price that is strictly above today. The span is the gap between those two indexes.",
        ],
      },
      {
        h: "The steps you repeat",
        p: [
          "Nearest greater on the left is the same decreasing stack, walking forward. Nearest greater on the right is the same walk backward. For the index sum, convert those positions to 1-based indexes, use -1 when a side is missing, and add the two numbers. For the closest greater value, compare the two distances and keep the left value when the distances match.",
          "Next smaller of the next greater is two rightward walks. First record the next strictly greater index. Then, from that index, record the next strictly smaller value. If either step is missing, the answer is -1.",
          "A palindrome pushes the first half of the string and pops it against the second half. An odd length skips the middle character. A push and pop pair is a simulation: push the next value, and pop while the top is the next value the pop list wants. If the pop list is not finished when the pushes run out, that order is not a stack order.",
        ],
      },
      {
        h: "What it costs",
        p: [
          "Each index is pushed once and popped once, so a span, a nearest greater, and the smaller-after-greater walk are all linear in the length of the row. The closest greater value is two linear walks plus one comparison per index.",
          "The palindrome and the stack-order check are one pass over the input. The extra memory is the stack, which is at most the length of the row.",
        ],
      },
      {
        h: "A miss this topic is built to catch",
        p: [
          "The index sum uses positions that start at 1. Returning the 0-based indexes shifts every found neighbor down by one, and the sample [-2, 0, 6, 1, 3] will not match. A missing side stays -1. It is not 0.",
          "Equal values are not greater. The second 5 does not answer the first 5. A span does count an equal price, because the rule is less than or equal. The other miss is popping a buried value: if 2 is sitting on 1, the next pop has to be 2.",
        ],
      },
    ],
    checks: [
      check(
        "mono2-1",
        "Prices are [100, 60, 70]. What is the span of 70?",
        ["1", "3", "2", "0"],
        2,
        "70 covers itself and 60. 100 is higher, so the span stops there.",
      ),
      check(
        "mono2-2",
        "In [5, 4, 1, 3, 2], 4 and 3 are the same distance from 1, and both are greater. Which value do you keep?",
        ["3, because it is on the right", "4, because a tie keeps the left value", "5, because it is the largest", "-1, because a tie cancels both"],
        1,
        "When the distances match, the value on the left is the one the problem asks for.",
      ),
      check(
        "mono2-3",
        "An element has no strictly greater value to its right. What is the next smaller of its next greater?",
        ["The element itself", "0", "The last element of the row", "-1"],
        3,
        "There is no next greater, so there is no smaller value after one. The answer is -1.",
      ),
      check(
        "mono2-4",
        "You pushed 1, then 2. The next requested pop is 1. What does the stack say?",
        ["Pop 1 and leave 2", "That order is not possible yet, because 2 is on top of 1", "Pop both", "The stack is already empty"],
        1,
        "2 was pushed later, so it has to come off before 1 can.",
      ),
    ],
  },
  {
    id: "parentheses",
    sheet: "patterns",
    group: "stack",
    order: 10,
    title: "Parentheses and scoring",
    summary: "Brackets that must close in the opposite order they opened.",
    cue: "Push an opener. A closer is valid only when it matches the latest opener.",
    minutes: 8,
    sections: [
      {
        h: "Last in, first out",
        p: [
          "Push opening brackets. On a closing bracket, the stack’s top must be its partner. If the stack is empty or the partner is wrong, the string is invalid. At the end the stack must be empty.",
          "That last-in, first-out rule is the definition of a stack. Expression decoding and undo lists are the same structure.",
        ],
      },
    ],
    checks: [
      check(
        "par-1",
        "Which string is valid?",
        ["([)]", "{[]}", "(]", "((())"],
        1,
        "{[]}: the square brackets close before the curly braces. The others close in the wrong order or not at all.",
      ),
    ],
  },
  {
    id: "matrix-search",
    sheet: "patterns",
    group: "search",
    order: 8.5,
    title: "Search in a matrix",
    summary: "A grid whose rows, or rows and columns, are already sorted.",
    cue: "Treat the grid as one sorted row, or start at a corner that can discard a line.",
    minutes: 8,
    sections: [
      {
        h: "The corner that can say no",
        p: [
          "If every row is sorted and the next row starts after the previous row ends, the grid is one long sorted list and ordinary binary search works.",
          "If each row and each column is sorted, but rows do not continue each other, start at the top-right. A larger target cannot be in that column. A smaller target cannot be in that row.",
        ],
      },
    ],
    checks: [
      check(
        "mx-1",
        "You are at the top-right of a grid sorted across each row and down each column. The cell is larger than the target. What can you discard?",
        ["That column", "That row", "The whole grid", "Only that cell"],
        0,
        "Everything below that cell is even larger, so the column cannot hide the target.",
      ),
    ],
  },
  {
    id: "expression-eval",
    sheet: "patterns",
    group: "stack",
    order: 9.4,
    title: "Expression evaluation",
    summary: "Numbers and operators, applied in the order the expression demands.",
    cue: "A stack holds the number waiting for the next operator, or the result outside a parenthesis.",
    minutes: 8,
    sections: [
      {
        h: "Defer the operator",
        p: [
          "Multiplication and division have to happen before the surrounding addition. Hold the previous number until you see the next operator, then apply the operator you were waiting on.",
          "Parentheses are the same idea one level up: push the result so far, evaluate the inside, then combine.",
        ],
      },
    ],
    checks: [
      check(
        "ex-1",
        "In 3 + 2 * 2, which operation happens first?",
        ["3 + 2", "2 * 2", "They happen left to right with no priority", "The spaces decide"],
        1,
        "The times binds tighter than the plus, so the 2 is multiplied before it is added to 3.",
      ),
    ],
  },
  {
    id: "stack-undo",
    sheet: "patterns",
    group: "stack",
    order: 9.6,
    title: "Undo on a stack",
    summary: "The last character is the one a backspace, a duplicate, or a pair can cancel.",
    cue: "Push a character. If it cancels the top, pop instead of keeping both.",
    minutes: 8,
    sections: [
      {
        h: "Cancel the latest character",
        p: [
          "A backspace removes the last character you kept. Two equal neighbors, or a letter and its opposite case, can cancel the same way. The stack is the text after every cancellation so far.",
        ],
      },
    ],
    checks: [
      check(
        "undo-1",
        "The stack holds a, b and the next character is #. What remains?",
        ["a, b, #", "a", "empty", "b, a"],
        1,
        "A backspace removes the latest kept character, which is b.",
      ),
    ],
  },
  {
    id: "stack-design",
    sheet: "patterns",
    group: "stack",
    order: 10.4,
    title: "Stack design",
    summary: "Build a stack, a queue, or a min-tracker out of the other structure.",
    cue: "Remember an extra value beside each push, or pour one stack into another when the front is needed.",
    minutes: 8,
    sections: [
      {
        h: "Store the extra fact at push time",
        p: [
          "The minimum so far can sit next to the value you push, so getMin does not scan the stack later.",
          "A queue made of two stacks pours the inbox onto the outbox only when the outbox is empty. The pour reverses the order once, which is what a queue needs.",
        ],
      },
    ],
    checks: [
      check(
        "des-1",
        "When can getMin answer without scanning every value?",
        [
          "If each push also stored the minimum at that moment",
          "Only if the stack is sorted first",
          "Never",
          "If the stack holds strings",
        ],
        0,
        "The minimum at each depth is known as soon as the value is pushed.",
      ),
    ],
  },
  {
    id: "stack-greedy",
    sheet: "patterns",
    group: "stack",
    order: 10.6,
    title: "Stack and a greedy choice",
    summary: "Drop a digit or a letter while a later one can still replace it.",
    cue: "Pop a larger digit while you still have removals left and a smaller digit is waiting.",
    minutes: 8,
    sections: [
      {
        h: "Remove while the future can do better",
        p: [
          "For the smallest number, a bigger digit in front of a smaller one is a mistake if you can still delete. Pop it. The same stack idea picks the smallest letter sequence when every letter must appear once and a later copy still exists.",
        ],
      },
    ],
    checks: [
      check(
        "sg-1",
        "You may delete one digit from 301. Which deletion gives the smallest number?",
        ["Delete 3, leaving 01", "Delete 0, leaving 31", "Delete 1, leaving 30", "Delete nothing"],
        0,
        "Leading 3 is larger than the next digit, so removing it leaves the smaller number. Leading zeroes are not part of the value.",
      ),
    ],
  },
  {
    id: "stack-recursive",
    sheet: "patterns",
    group: "stack",
    order: 10.8,
    title: "Recursive stack",
    summary: "Reach the bottom by holding the top aside, then put it back.",
    cue: "Pop the top, recurse on what remains, then decide where that saved value belongs.",
    minutes: 8,
    sections: [
      {
        h: "The top waits outside the call",
        p: [
          "To insert at the bottom, pop down to an empty stack, push the new value, then push the saved values on the way back. Reversing and deleting the middle are the same trip with a different decision on the way back.",
        ],
      },
    ],
    checks: [
      check(
        "rs-1",
        "Inserting at the bottom, when do you push the new value?",
        ["Before any pop", "When the stack is empty, then push the saved values on the way back", "Only if the value is larger", "After sorting"],
        1,
        "The empty stack is the bottom. The saved values go back on top of it.",
      ),
    ],
  },
  {
    id: "queue-intro",
    sheet: "patterns",
    group: "queue",
    order: 10.85,
    title: "Introduction to queues",
    summary: "The front leaves first. A limit, a pile beside the line, and a loop you can finish.",
    cue: "Add at the back. Take from the front. The first arrival is the first one served.",
    minutes: 16,
    sections: [
      {
        h: "A small input, all the way through",
        p: [
          "Start with an empty line. Add 2, then add 3. The line is [2, 3], and 2 is at the front because it arrived first. The first take returns 2 and leaves [3]. The next take returns 3. A take on an empty line records Empty.",
          "A line with a limit of 2 works the same way until it is full. Person 1 joins and is recorded. Person 2 joins and is recorded. Person 3 finds no free spot, so the record is -1 and the line stays [1, 2]. Serving the front returns 1, then 2. One more serve finds nobody, so it records -1.",
        ],
      },
      {
        h: "The steps you repeat",
        p: [
          "A queue is a line. New values join the back. The value you take is always the one at the front. A stack beside that line is a pile: the latest value sits on top. One operation lifts the front of the line and puts it on the pile. Reporting the front or the top records -1 when that side is empty.",
          "The first unique gift uses the same line. Each new letter is counted and joins the back. Letters whose count has passed 1 leave the front, and the letter that remains at the front is the first one that is still unique. When the line goes empty, the record is #.",
          "The loop of energy stops is the same idea of a running total. At each stop, add the energy and subtract the distance to the next stop. If the tank goes negative, no start in the stretch you just walked can finish, so the next stop becomes the candidate. The candidate works only when the energy of the whole loop covers the whole distance.",
        ],
      },
      {
        h: "What it costs",
        p: [
          "Each add and each take touches one end of the line, so a list of operations is linear in the number of operations. The unique-gift walk counts each letter a constant number of times. The loop of stops is one pass.",
          "The extra memory is the line itself, plus a count for each letter when you are tracking the first unique one.",
        ],
      },
      {
        h: "A miss this topic is built to catch",
        p: [
          "Taking from the back serves the latest arrival. That is a stack. The sample that adds 2 then 3 must return 2 first.",
          "A full line still records the refusal. Dropping that -1 makes the later serves look like they belong to the person who never joined. On the loop, a negative tank means you restart the candidate. Keeping the old start after the tank fails picks a stop that cannot reach the next one.",
        ],
      },
    ],
    checks: [
      check(
        "qintro-1",
        "The line is empty. You add 2, then 3. What does the first take from the front return?",
        ["3", "Empty", "2", "5"],
        2,
        "2 arrived first, so 2 is at the front.",
      ),
      check(
        "qintro-2",
        "The line already holds 2 people and its limit is 2. Person 3 tries to join. What is recorded?",
        ["3", "2", "Empty", "-1"],
        3,
        "The line is full, so person 3 does not join.",
      ),
      check(
        "qintro-3",
        "The line is 4, then 2. The pile holds 3. The front of the line moves onto the pile. What is on top?",
        ["2", "3", "4", "Empty"],
        2,
        "4 was at the front of the line, so 4 is the new top of the pile.",
      ),
      check(
        "qintro-4",
        "Every gift seen so far has already appeared more than once. What is recorded for this arrival?",
        ["the newest letter", "the first letter of the row", "#", "Empty"],
        2,
        "Nothing in the line is still unique, so the record is #.",
      ),
    ],
  },
  {
    id: "queues-ii",
    sheet: "patterns",
    group: "queue",
    order: 10.87,
    title: "Queues II",
    summary: "A line built from two piles, a pile built from two lines, and a few lines you can answer in one pass.",
    cue: "Pour one structure into the other when the end you need is buried.",
    minutes: 16,
    sections: [
      {
        h: "A small input, all the way through",
        p: [
          "A line built from two piles. Push 1, then 2, then 3. Each push lands on the first pile, then the whole pile is poured onto the second so the oldest value sits on top. After the three pushes the second pile reads 3, 2, 1 from bottom to top. A peek reads 1. A pop removes 1. The next peek reads 2.",
          "A pile built from two lines does the mirror. A new value goes to the front of the line, and the values that were already waiting are poured behind it. After 1, 2, and 3, the front is 3. A peek reads 3, a pop removes 3, and the next peek reads 2.",
        ],
      },
      {
        h: "The steps you repeat",
        p: [
          "For the line, the expensive step is the push: move the ready pile back, place the new value, and pour again so the front is on top. Peek and pop then touch only the top. For the pile, the expensive step is also the push: the new value becomes the front, and everyone else follows it. Peek and pop then take that front.",
          "Deleting an adjacent 01 or 10 removes one 0 and one 1. You can keep doing that until one of the two digits is gone, so the number of moves is the smaller count. The first player wins when that count is odd.",
          "A ride round takes a strictly taller prefix from the front and leaves the rest in order. Repeat until nobody is left. The ticket line has a closed form: people in front of the chosen person buy at most as many tickets as that person, and people behind buy at most one fewer, because the chosen person's last ticket ends the count.",
        ],
      },
      {
        h: "What it costs",
        p: [
          "Each value is poured from one structure to the other a constant number of times per push, so a push is linear in how many values are already stored. Peek and pop are constant once the end you need is at the front.",
          "The pair game, the ride rounds, and the ticket time are one pass over the input. The ride may walk the row once per round, and the number of rounds is at most the length of the row.",
        ],
      },
      {
        h: "A miss this topic is built to catch",
        p: [
          "A line that peeks the latest push is still a pile. After pushing 1, 2, and 3, the line's front is 1 and the pile's top is 3.",
          "On the ride, a person who is not taller than the one who just sat stays for a later round. Taking them in the same round breaks the strictly increasing rule. On the tickets, people behind the chosen person do not buy on the turn when that person buys their last ticket.",
        ],
      },
    ],
    checks: [
      check(
        "q2-1",
        "A line is built by pushing 1, then 2, then 3. What does a peek of the front return?",
        ["3", "2", "1", "Empty"],
        2,
        "1 was pushed first, so 1 is at the front of the line.",
      ),
      check(
        "q2-2",
        "A pile is built by pushing 1, then 2, then 3. What does a peek of the top return?",
        ["1", "3", "2", "Empty"],
        1,
        "3 was pushed last, so 3 is on top.",
      ),
      check(
        "q2-3",
        "The row is 1111. The only legal delete is an adjacent 01 or 10. Can the first player move?",
        ["Yes, and they win", "No. There is no 01 or 10 to delete", "Yes, by deleting the middle two", "Only if the row is reversed first"],
        1,
        "Every neighbor pair is 11. The first player has no move.",
      ),
      check(
        "q2-4",
        "Heights [1, 3, 2] board in strictly taller prefixes. How many rounds does that take?",
        ["1", "3", "2", "4"],
        2,
        "The first round takes 1 and 3. 2 is shorter than 3, so 2 waits for the second round.",
      ),
    ],
  },
  {
    id: "circular-queue",
    sheet: "patterns",
    group: "queue",
    order: 10.9,
    title: "Circular queue",
    summary: "A fixed ring of slots. The front and the rear wrap when they reach the end.",
    cue: "A full circle still has no room. An empty circle and a full one must not look the same.",
    minutes: 8,
    sections: [
      {
        h: "Front, rear, and a count",
        p: [
          "An array of fixed length plus a head index and a size is a queue. The next free slot is (head + size) modulo the length. Dequeue only moves the head.",
          "Size, not a comparison of the two indexes alone, tells empty from full. A circular deque uses the same ring and also allows an insert at the head.",
        ],
      },
    ],
    checks: [
      check(
        "cq-1",
        "The array has length 3 and already holds 3 values. What should the next enqueue do?",
        ["Wrap and overwrite the front", "Refuse the insert", "Grow the array", "Move the rear backwards"],
        1,
        "A circular queue has a fixed capacity. A full queue rejects the new value.",
      ),
    ],
  },
  {
    id: "queues",
    sheet: "patterns",
    group: "queue",
    order: 11,
    title: "Queue simulation",
    summary: "People are served in arrival order. The front leaves, or moves to the back.",
    cue: "Take the front. Either that person is done, or they join the rear and wait again.",
    minutes: 8,
    sections: [
      {
        h: "Front leaves, newcomers join the back",
        p: [
          "A stack undoes the latest action. A queue keeps arrival order. BFS on a graph later is a queue: you finish an entire distance before you look at the next distance.",
          "Some queue problems can be answered with a formula instead of a simulation. Time needed to buy tickets is one: each person in front of k buys at most tickets[k] times, and each person behind buys at most tickets[k] - 1 times.",
        ],
      },
    ],
    checks: [
      check(
        "q-1",
        "Which structure visits nodes in increasing distance from the start?",
        ["A stack", "A queue, used by BFS", "A sorted array of the edges only", "Recursion with no memory"],
        1,
        "BFS uses a queue so nodes discovered earlier are processed earlier.",
      ),
    ],
  },
  {
    id: "recursion",
    sheet: "patterns",
    group: "recursion",
    order: 12,
    title: "Linear recursion",
    summary: "Each call makes one smaller call, then finishes on the way back.",
    cue: "Shrink the input by one step. Stop when nothing is left to shrink.",
    minutes: 10,
    sections: [
      {
        h: "Base case, then the smaller call",
        p: [
          "Every recursive function needs a case that does not call itself. Factorial stops at 0 or 1. Without that stop, the calls never end.",
          "If the same smaller question is asked many times, recursion becomes slow. Fibonacci done naively recomputes the same n over and over. Store the answer, or rewrite the idea as a loop. That storage is the doorway into dynamic programming.",
        ],
      },
    ],
    checks: [
      check(
        "rec-1",
        "What is the base case of factorial?",
        ["n === 100", "n === 0 or n === 1, where the result is 1", "n is even", "There is no base case"],
        1,
        "0! and 1! are 1, and the recursion stops there.",
      ),
    ],
  },
  {
    id: "nonlinear-recursion",
    sheet: "patterns",
    group: "recursion",
    order: 12.2,
    title: "Branching recursion",
    summary: "One step splits into more than one smaller question.",
    cue: "Each call asks two or more smaller questions, then combines what they return.",
    minutes: 8,
    sections: [
      {
        h: "More than one call",
        p: [
          "Fibonacci asks for the two previous terms. A path on a grid asks for the path from above and the path from the left. The answers combine at the current cell.",
          "The same smaller question is often asked twice. Remembering it, or rewriting the walk as a loop, keeps the work proportional to the input.",
        ],
      },
    ],
    checks: [
      check(
        "nl-1",
        "Climbing one or two stairs, why does step n depend on two earlier answers?",
        [
          "The last move was either a single stair or a double stair",
          "The stairs must be sorted first",
          "Every step uses a stack",
          "n is always even",
        ],
        0,
        "A climb that ends on n arrived from n - 1 or from n - 2.",
      ),
    ],
  },
  {
    id: "divide-conquer",
    sheet: "patterns",
    group: "recursion",
    order: 12.4,
    title: "Divide and conquer",
    summary: "Split the input, solve the pieces, then combine them.",
    cue: "Halve the work, solve both halves, and merge the results on the way back.",
    minutes: 8,
    sections: [
      {
        h: "Split, solve, combine",
        p: [
          "Merge sort splits until each piece has one value, then merges sorted halves. Quick sort picks a pivot and puts smaller values on one side. Binary search throws away half of a sorted range.",
          "The combine step is the part that differs. Search combines by returning an index. Sort combines by merging or by partitioning.",
        ],
      },
    ],
    checks: [
      check(
        "dc-1",
        "Merge sort has two sorted halves. What is the combine step?",
        ["Sort them again from scratch", "Merge them with two indexes, always taking the smaller head", "Reverse both halves", "Pick a new pivot"],
        1,
        "Each half is already sorted, so the next output value is the smaller of the two heads.",
      ),
    ],
  },
  {
    id: "recursion-links",
    sheet: "patterns",
    group: "recursion",
    order: 12.6,
    title: "Recursion on a list or a stack",
    summary: "Hold the first value aside, recurse on the rest, then put it back in its new place.",
    cue: "The first or last element waits outside the call. The rest of the structure is the smaller problem.",
    minutes: 8,
    sections: [
      {
        h: "The head waits",
        p: [
          "To reverse a chain, reverse the tail first, then point the old head at the new tail. To reverse a stack, the top waits until the rest is reversed, then the saved value is inserted at the bottom.",
        ],
      },
    ],
    checks: [
      check(
        "rl-1",
        "Reversing a list recursively, when does the old head join the result?",
        ["Before the recursive call", "After the tail has been reversed", "Only if it is the largest value", "Never"],
        1,
        "The tail reversal produces the new front. The old head becomes the new end.",
      ),
    ],
  },
  {
    id: "subsequences",
    sheet: "patterns",
    group: "recursion",
    order: 12.8,
    title: "Subsequences",
    summary: "Every element is either kept or skipped.",
    cue: "At each index, branch into skip and keep, then stop at the end of the array.",
    minutes: 8,
    sections: [
      {
        h: "Two choices per element",
        p: [
          "A subsequence keeps relative order and may drop elements. At each index you either skip the value or append it, then move on. The end of the array is one finished subsequence.",
          "Subset sum and counting subsequences with a target are the same tree with a different question at the leaves.",
        ],
      },
    ],
    checks: [
      check(
        "sub-1",
        "For an array of n distinct values, how many subsequences are there, counting the empty one?",
        ["n", "n squared", "2 to the power n", "n factorial"],
        2,
        "Each element is in or out, so there are 2^n subsequences.",
      ),
    ],
  },
  {
    id: "ll-basics",
    sheet: "patterns",
    group: "linked",
    order: 13,
    title: "Basic operations",
    summary: "Find a value, or insert and delete at the head, the tail, or a numbered spot.",
    cue: "Rewire the one link that touches the node you add or remove.",
    minutes: 10,
    sections: [
      {
        h: "The head is the only handle",
        p: [
          "A node stores a value and a next link. There is no index. To reach the fifth node you follow next four times. Inserting at the head is one assignment: the new node points at the old head, and the head moves.",
          "A deletion in the middle needs the node before it. That previous node’s next link skips the removed node. If you only hold the node you want to delete, you cannot find the one that points at it.",
        ],
      },
    ],
    checks: [
      check(
        "llb-1",
        "Why does deleting a middle node need the previous node?",
        ["To sort the values", "The previous node’s link is what must skip the removed node", "The tail is always deleted", "Indexes start at 1"],
        1,
        "The list only moves forward, so the link you change lives on the node before the one you remove.",
      ),
    ],
  },
  {
    id: "ll-pointers",
    sheet: "patterns",
    group: "linked",
    order: 13.2,
    title: "Fast and slow pointers",
    summary: "Two walks on the same chain, one of them taking longer steps.",
    cue: "The fast walk finds a cycle, the middle, or a node counted from the end.",
    minutes: 10,
    sections: [
      {
        h: "Two speeds",
        p: [
          "The slow pointer moves one node. The fast pointer moves two. In a cycle they meet, because the fast one gains one node each step inside the loop. On a straight list, the fast pointer reaches the end when the slow pointer is at the middle.",
          "A fixed gap does the same job for the nth node from the end. Send one pointer n steps ahead. Then move both one step at a time. When the leader falls off, the trailer is standing on the node to remove.",
        ],
      },
    ],
    checks: [
      check(
        "llp-1",
        "On a straight list, where is the slow pointer when the fast pointer reaches the end?",
        ["At the head", "At the middle", "At the tail", "One node before the fast pointer"],
        1,
        "The fast pointer covers two nodes per slow step, so it finishes when the slow pointer has covered half.",
      ),
    ],
  },
  {
    id: "ll-reversal",
    sheet: "patterns",
    group: "linked",
    order: 13.4,
    title: "Reversal pattern",
    summary: "Turn a stretch of links around, then rejoin the ends.",
    cue: "Keep the node before the stretch, reverse inside it, and point the saved node at the new front.",
    minutes: 10,
    sections: [
      {
        h: "Three names",
        p: [
          "Reversing a chain needs previous, current, and next. Save next before you point current back at previous, or the rest of the list is gone. Then slide all three forward.",
          "A partial reverse, a pair swap, and a k-group reverse are the same walk with different start and stop points. The nodes outside the stretch stay linked to the new ends.",
        ],
      },
    ],
    checks: [
      check(
        "llr-1",
        "What do you save before pointing a node backward?",
        ["The head only", "The node that current.next used to name", "The length", "The largest value"],
        1,
        "Once next points backward, the old forward link is gone unless you kept it.",
      ),
    ],
  },
  {
    id: "ll-merge",
    sheet: "patterns",
    group: "linked",
    order: 13.6,
    title: "Merge / sort",
    summary: "Combine ordered chains, or split a chain, sort the halves, and merge them.",
    cue: "A list sort is a merge sort: cut at the middle, sort both sides, then merge.",
    minutes: 10,
    sections: [
      {
        h: "Always take the smaller head",
        p: [
          "Two sorted lists merge by comparing their heads and taking the smaller one. When one list ends, the other suffix is already sorted.",
          "Sorting one list uses that merge. Split at the middle with a fast and slow pointer, sort both halves, and merge them. The split is what makes the work logarithmic in the length.",
        ],
      },
    ],
    checks: [
      check(
        "llm-1",
        "While merging two sorted lists, which node do you take next?",
        ["The longer list’s head", "The smaller of the two current heads", "Always the left list", "The last node"],
        1,
        "The smaller head is the next value in the combined order. The other head waits.",
      ),
    ],
  },
  {
    id: "ll-stack-map",
    sheet: "patterns",
    group: "linked",
    order: 13.8,
    title: "Linked list with a stack or map",
    summary: "The next link only goes forward, so a stack or a map remembers what you already passed.",
    cue: "Digits, a random pointer, or the next greater value need memory of earlier nodes.",
    minutes: 10,
    sections: [
      {
        h: "Memory the list does not have",
        p: [
          "Adding numbers whose ones digit is at the tail means you want the end first. A stack, or a reverse, gives you that end. The next greater value is the same idea: indexes wait in a stack until a larger value arrives.",
          "A random pointer names some node, not necessarily the next one. A map from the original node to its copy lets the second pass wire those random links without searching the list again.",
        ],
      },
    ],
    checks: [
      check(
        "lls-1",
        "Why stack the digits when the highest digit is at the head?",
        ["Stacks sort numbers", "The ones place is at the tail, and a stack hands it back first", "The head is always zero", "A map cannot store digits"],
        1,
        "Addition starts at the ones place. The stack reverses the direction the links impose.",
      ),
    ],
  },
  {
    id: "dll-basics",
    sheet: "patterns",
    group: "doubly",
    order: 14,
    title: "Basic DLL operations",
    summary: "Each node has a link forward and a link back.",
    cue: "Every insert and delete updates both neighbors, or the head and the tail.",
    minutes: 10,
    sections: [
      {
        h: "Two links per node",
        p: [
          "A doubly linked node stores next and prev. You can walk back from the tail, and a deletion can start from the node itself because prev names the neighbor that must be updated.",
          "The bug is almost always one forgotten direction. After an insert, the new node points both ways and both neighbors point at the new node. After a delete, the two survivors point at each other.",
        ],
      },
    ],
    checks: [
      check(
        "dll-1",
        "What is different about deleting a node when you already hold that node?",
        ["You still cannot find the previous node", "prev gives you the previous node, so you can rewire both sides", "The tail cannot be deleted", "Doubly linked lists have indexes"],
        1,
        "The back link is the previous node. Both that node and the next node have to skip the one you remove.",
      ),
    ],
  },
  {
    id: "dll-reorder",
    sheet: "patterns",
    group: "doubly",
    order: 14.2,
    title: "Merge / sort / reorder",
    summary: "Merge, flatten a child list, or fold a sorted chain into a balanced tree.",
    cue: "When you move a node, set both next and prev, or the chain breaks in one direction.",
    minutes: 8,
    sections: [
      {
        h: "The back link follows the new order",
        p: [
          "Merging two sorted doubly linked lists chooses the smaller head, then sets that node’s prev to the node just placed. Flattening splices a child chain between a node and its old next, and clears the child pointer.",
          "A sorted chain becomes a balanced search tree by taking the middle node as the root and repeating on the two sides. The list order is the inorder walk of that tree.",
        ],
      },
    ],
    checks: [
      check(
        "dllr-1",
        "In a balanced tree built from a sorted list, which node is the root?",
        ["The head", "The tail", "The middle value", "The most frequent value"],
        2,
        "The middle splits the remaining values into two sides of nearly equal length.",
      ),
    ],
  },
  {
    id: "hash-frequency",
    sheet: "patterns",
    group: "hashmap",
    order: 15,
    title: "Frequency map",
    summary: "Count how often each value appears, then answer from those counts.",
    cue: "A map from value to count turns a nested scan into one pass plus a pass over the counts.",
    minutes: 8,
    sections: [
      {
        h: "Count, then decide",
        p: [
          "A frequency map stores how many times each value appears. Majority, the k most common values, and sorting characters by frequency are all that map plus a rule for reading it.",
          "The task scheduler uses the same counts. The most common task decides how many gaps you must leave, and the other tasks try to fill those gaps.",
        ],
      },
    ],
    checks: [
      check(
        "hf-1",
        "What does the map store for a frequency problem?",
        ["The index of every value", "How many times each value appears", "The sorted array", "Only the maximum"],
        1,
        "The key is the value and the stored number is its count. The later step reads those counts.",
      ),
    ],
  },
  {
    id: "hash-prefix",
    sheet: "patterns",
    group: "hashmap",
    order: 15.2,
    title: "Prefix sum with a map",
    summary: "Earlier prefix totals, stored by value, count the slices that hit a target.",
    cue: "If the current prefix minus k was seen before, each of those earlier prefixes is one slice.",
    minutes: 8,
    sections: [
      {
        h: "The difference is the slice",
        p: [
          "A prefix sum at index j is the total of every value up to j. The slice between an earlier prefix and this one sums to the difference. If that difference is k, the slice is one of the answers.",
          "A map counts how many times each prefix has occurred. At the current sum, the count of sum - k is the number of slices ending here. Store 0 once before you start, so a slice from the beginning is included.",
        ],
      },
    ],
    checks: [
      check(
        "hp-1",
        "Which earlier prefix makes a slice that sums to k?",
        ["The largest prefix", "A prefix equal to the current sum minus k", "The prefix at index 0 only", "Any prefix larger than k"],
        1,
        "current - earlier = k rearranges to earlier = current - k.",
      ),
    ],
  },
  {
    id: "tree-dfs",
    sheet: "patterns",
    group: "binary",
    order: 16,
    title: "DFS traversals",
    summary: "Walk every node by finishing one subtree before the other.",
    cue: "A visit order, a path sum, a mirrored tree, or a depth measured along the longest branch.",
    minutes: 10,
    sections: [
      {
        h: "The call stack is the path",
        p: [
          "A depth-first walk goes left, then right, and records the node before, between, or after the two children. That choice is preorder, inorder, or postorder.",
          "The same walk answers the harder questions. Two trees match when both children match. A path sum keeps the total on the way down and checks it at a leaf. The diameter is the best left-height plus right-height seen anywhere, counted in edges.",
        ],
      },
    ],
    checks: [
      check(
        "td-1",
        "When does an inorder walk record a node?",
        ["Before either child", "After the left subtree and before the right subtree", "After both children", "Only at the leaves"],
        1,
        "Inorder is left, node, right. Preorder records the node first. Postorder records it last.",
      ),
    ],
  },
  {
    id: "tree-bfs",
    sheet: "patterns",
    group: "binary",
    order: 16.2,
    title: "BFS and level order",
    summary: "A queue visits one level completely before the next.",
    cue: "A level, a side view, a column, or the widest row.",
    minutes: 10,
    sections: [
      {
        h: "One wave is one level",
        p: [
          "Put the root in a queue. Everything you pop in one round is the current level, and the children you push are the next level. Zigzag reverses every other level. The right side view is the last node of each level.",
          "A column index, decreased on the left and increased on the right, turns the same walk into a vertical view. The first node to claim a column is the top view. The last node to claim it is the bottom view.",
        ],
      },
    ],
    checks: [
      check(
        "tb-1",
        "Why does a queue give level order?",
        ["It sorts the values", "Children are pushed behind the rest of the current level", "The stack finishes the left subtree first", "Each node is stored twice"],
        1,
        "The nodes already in the queue are this level. Their children wait until that level has been fully popped.",
      ),
    ],
  },
  {
    id: "tree-lca",
    sheet: "patterns",
    group: "binary",
    order: 16.4,
    title: "Lowest common ancestor",
    summary: "The deepest node that still sits above both targets.",
    cue: "Two nodes, and the question is which ancestor covers both.",
    minutes: 8,
    sections: [
      {
        h: "Split or follow",
        p: [
          "In a plain binary tree, a node is the answer when one target is in the left subtree and the other is in the right, or when the node itself is a target and the other is below it.",
          "A binary search tree is cheaper. If both values are smaller, the ancestor is in the left subtree. If both are larger, it is in the right. The first node where they split is the ancestor.",
        ],
      },
    ],
    checks: [
      check(
        "tl-1",
        "In a binary search tree, both targets are smaller than the current node. Where is their ancestor?",
        ["In the right subtree", "In the left subtree", "The current node is always the ancestor", "There is no ancestor"],
        1,
        "Both values live to the left, so every common ancestor of the pair is in that subtree too.",
      ),
    ],
  },
  {
    id: "tree-build",
    sheet: "patterns",
    group: "binary",
    order: 16.6,
    title: "Serialization and construction",
    summary: "A traversal, or a flat list, is enough to rebuild the tree.",
    cue: "Invert, flatten, or rebuild a tree from the walks that recorded it.",
    minutes: 8,
    sections: [
      {
        h: "One walk is not enough. Two usually are.",
        p: [
          "Preorder says which node comes first, and inorder says which values belong to its left subtree. The matching stretch of the inorder list is the left child. Postorder says which node comes last, so the same split works from the other end.",
          "Serialization writes the level order, including the missing children, so the same queue that walks a tree can rebuild it.",
        ],
      },
    ],
    checks: [
      check(
        "tc-1",
        "Preorder gives the root. What does inorder give you next?",
        ["The height of the tree", "Which values sit in the left subtree", "The parent of every node", "The level of the root"],
        1,
        "Values before the root in the inorder list are the left subtree. Values after it are the right subtree.",
      ),
    ],
  },
  {
    id: "tree-bst",
    sheet: "patterns",
    group: "binary",
    order: 16.8,
    title: "Binary search tree",
    summary: "Every left value is smaller, and every right value is larger.",
    cue: "Search, insert, delete, the kth smallest, or a check that the ordering holds for the whole subtree.",
    minutes: 10,
    sections: [
      {
        h: "The ordering is the algorithm",
        p: [
          "Search and insert follow one child: smaller goes left, larger goes right. A valid tree is stronger than a parent check. Every node in the left subtree must stay below the node, and every node in the right subtree must stay above it.",
          "The inorder walk of a binary search tree is the sorted list. The kth smallest is the kth step of that walk. Deleting a node with two children replaces it with the next inorder value, which is the leftmost node of the right subtree.",
        ],
      },
    ],
    checks: [
      check(
        "ts-1",
        "A node is greater than its parent, but smaller than an ancestor. Is the tree valid?",
        ["Yes, the parent check passed", "No, a value must respect every ancestor", "Only the root matters", "Binary search trees allow this when the node is a left child"],
        1,
        "The whole left subtree of an ancestor must stay below that ancestor. A parent check is not enough.",
      ),
    ],
  },
  {
    id: "graph-bfs",
    sheet: "patterns",
    group: "graph",
    order: 17,
    title: "Breadth-first search",
    summary: "The first time a wave reaches a cell, that distance is shortest.",
    cue: "An unweighted shortest path, a rotting process, or a ladder of one-step changes.",
    minutes: 10,
    sections: [
      {
        h: "Nearer cells leave the queue first",
        p: [
          "On a grid or an unweighted graph, every edge costs one step. Breadth-first search expands cells in order of distance, so the first time you reach the goal you can stop.",
          "Several starts belong in the queue together. Every rotten orange, and every 0 in a distance grid, is a source at minute 0. The wave that follows is the next minute.",
        ],
      },
    ],
    checks: [
      check(
        "gb-1",
        "Why is the first visit to a cell the shortest path?",
        ["The queue sorts by node number", "Every earlier wave used fewer edges", "Depth-first search visits cells in the same order", "Blocked cells are visited first"],
        1,
        "The queue is ordered by distance. A later path to the same cell cannot be shorter.",
      ),
    ],
  },
  {
    id: "graph-dfs",
    sheet: "patterns",
    group: "graph",
    order: 17.2,
    title: "Connectivity",
    summary: "A search marks one whole piece, then starts again on what is left.",
    cue: "Islands, a cycle, a bridge, or a region that can reach the border.",
    minutes: 12,
    sections: [
      {
        h: "Mark what this walk owns",
        p: [
          "Flood fill, islands, and connected components are the same walk. Start at an unseen cell, mark everything it can reach, and each start is one region.",
          "A cycle, a bridge, and an articulation point need the search tree. A back edge to an ancestor is a cycle. An edge whose subtree cannot climb above it is a bridge. A node whose subtree cannot climb above it is an articulation point.",
        ],
      },
    ],
    checks: [
      check(
        "gd-1",
        "What does each fresh start of the search count?",
        ["One edge", "One connected piece", "The shortest path", "A bridge"],
        1,
        "The walk marks a whole component. The next unseen node belongs to a different component.",
      ),
    ],
  },
  {
    id: "graph-topo",
    sheet: "patterns",
    group: "graph",
    order: 17.4,
    title: "Topological sort",
    summary: "An order where every prerequisite comes before the thing that needs it.",
    cue: "A course order, a recipe that depends on another recipe, or letters sorted by the first difference.",
    minutes: 8,
    sections: [
      {
        h: "Ready means nothing is still waiting",
        p: [
          "An edge from A to B means A comes first. A node is ready when every incoming edge has been used. Taking it frees the nodes that were waiting on it.",
          "If a node is never ready, it sits on a cycle, or it can reach a cycle. A schedule, a safe node, and an alien alphabet all fail in that case.",
        ],
      },
    ],
    checks: [
      check(
        "gt-1",
        "A course still has an unused prerequisite. Can it be next?",
        ["Yes, if its number is smallest", "No, every prerequisite has to be taken first", "Yes, cycles are allowed", "Only when the graph is undirected"],
        1,
        "Topological order places a node after everything it depends on. A leftover incoming edge means it is not ready.",
      ),
    ],
  },
  {
    id: "graph-mst",
    sheet: "patterns",
    group: "graph",
    order: 17.6,
    title: "Spanning tree and union-find",
    summary: "The cheapest edges that connect every node, and the components those edges form.",
    cue: "A minimum connection, a redundant edge, or accounts that share an email.",
    minutes: 10,
    sections: [
      {
        h: "Add an edge only when it joins two components",
        p: [
          "Sort undirected edges by weight. If the two ends are already connected, the edge would close a cycle, so skip it. Otherwise unite them. After n - 1 unions the total weight is a minimum spanning tree.",
          "The same union-find answers the other questions. The first edge whose ends are already together is the redundant cable. Stones that share a row or a column are one component. Emails in one account are one person.",
        ],
      },
    ],
    checks: [
      check(
        "gm-1",
        "Kruskal is about to add an edge. When does it skip that edge?",
        ["The weight is the smallest", "The two ends are already in the same component", "The graph has a negative edge", "The edge is the last one in the input"],
        1,
        "An edge inside a component closes a cycle. A spanning tree never takes it.",
      ),
    ],
  },
  {
    id: "graph-dijkstra",
    sheet: "patterns",
    group: "graph",
    order: 17.8,
    title: "Dijkstra",
    summary: "Always expand the unsettled node whose distance is smallest.",
    cue: "Non-negative weights, a delay, a fare, or a path whose hardest step should be as small as possible.",
    minutes: 10,
    sections: [
      {
        h: "The next cheapest node is finished",
        p: [
          "With non-negative weights, the smallest tentative distance cannot be improved later. Pop that node, relax its edges, and push the neighbors back with their new distances.",
          "The same loop works when the cost of a path is the largest step on it. The key you order by is that running maximum, and the first time the goal is popped, the cost is best.",
        ],
      },
    ],
    checks: [
      check(
        "gj-1",
        "Which node does Dijkstra settle next?",
        ["The node with the smallest tentative distance", "The node with the most neighbors", "The largest numbered node", "Any node, because weights can be negative"],
        0,
        "Non-negative weights make the smallest tentative distance final. Negative edges break that claim.",
      ),
    ],
  },
  {
    id: "graph-bellman",
    sheet: "patterns",
    group: "graph",
    order: 18,
    title: "Bellman-Ford",
    summary: "Relax every edge, once per hop, and a leftover improvement is a negative cycle.",
    cue: "A negative weight, a cycle that can decrease forever, or a limit on the number of stops.",
    minutes: 8,
    sections: [
      {
        h: "One round is one more edge",
        p: [
          "Relaxing every edge once allows paths of one edge. Doing it n - 1 times allows a simple path to any node. If another round still improves a distance, some cycle has negative weight and the shortest path is not defined.",
          "A stop limit is the same loop with fewer rounds. Each round must read the previous distances, so one flight is not chained twice inside the same hop.",
        ],
      },
    ],
    checks: [
      check(
        "gbf-1",
        "After n - 1 full rounds, one more edge still gets cheaper. What does that mean?",
        ["The graph is a tree", "A negative cycle can be walked again", "Dijkstra should be used instead", "The source is disconnected"],
        1,
        "A simple path needs at most n - 1 edges. A further improvement means a cycle is reducing the cost.",
      ),
    ],
  },
  {
    id: "graph-floyd",
    sheet: "patterns",
    group: "graph",
    order: 18.2,
    title: "Floyd-Warshall",
    summary: "Every node takes a turn as the midpoint of every pair.",
    cue: "A distance between every pair, a negative diagonal, or the city that can reach the fewest neighbors.",
    minutes: 8,
    sections: [
      {
        h: "Allow one new midpoint at a time",
        p: [
          "Start with the direct edges. For each possible midpoint k, replace the distance from i to j when going through k is cheaper. After every midpoint has been allowed, the matrix holds all-pairs shortest paths.",
          "A negative number on the diagonal means a node can reach itself more cheaply than staying put, which is a negative cycle. Counting how many cities sit inside a distance threshold is then one pass over a row.",
        ],
      },
    ],
    checks: [
      check(
        "gf-1",
        "What does a negative dist[i][i] mean after Floyd-Warshall?",
        ["Node i is the source", "A negative cycle touches node i", "The graph is undirected", "The threshold is too small"],
        1,
        "The diagonal starts at 0. It becomes negative only when a walk from i back to i loses weight.",
      ),
    ],
  },
  {
    id: "heap-impl",
    sheet: "patterns",
    group: "heap",
    order: 19,
    title: "Implementation of a heap",
    summary: "A complete tree, stored in an array, that can surface the smallest or largest value.",
    cue: "Push, pop, and peek, when the next value is the extreme rather than the oldest.",
    minutes: 8,
    sections: [
      {
        h: "The root is the answer",
        p: [
          "A binary heap is a complete tree. The parent of index i is (i - 1) / 2, and the children are 2i + 1 and 2i + 2. In a min-heap every parent is smaller than its children, so the root is the next value to leave.",
          "Insert puts the value at the end and sifts it up. Extract moves the last value to the root and sifts it down. A max-heap uses the opposite comparison.",
        ],
      },
    ],
    checks: [
      check(
        "hi-1",
        "Where does a newly inserted value start?",
        ["At the root", "At the next open index at the end", "In the left child only", "In a separate sorted array"],
        1,
        "The shape stays complete by appending. Sifting then moves the value toward the root until the heap order holds.",
      ),
    ],
  },
  {
    id: "heap-topk",
    sheet: "patterns",
    group: "heap",
    order: 19.2,
    title: "Top-k elements",
    summary: "A heap of size k keeps the values that are still in the running answer.",
    cue: "The kth largest, the k most frequent, or a median that updates as values arrive.",
    minutes: 8,
    sections: [
      {
        h: "Keep only what can still win",
        p: [
          "The kth largest is the smallest of the k largest values. A min-heap of size k stores exactly those, and its root is the answer. A new value enters only when it beats the root.",
          "Frequency problems count first, then use the same selection on the counts. A median splits the stream into a lower max-heap and an upper min-heap, so the middle is always on top.",
        ],
      },
    ],
    checks: [
      check(
        "hk-1",
        "A min-heap holds the k largest values. What is its root?",
        ["The maximum", "The kth largest", "The median", "The oldest value"],
        1,
        "The heap has k values and its smallest one is the root. That smallest of the leaders is the kth largest overall.",
      ),
    ],
  },
  {
    id: "heap-merge",
    sheet: "patterns",
    group: "heap",
    order: 19.4,
    title: "Merge k sorted",
    summary: "The next value is the smallest head among the lists that still have one.",
    cue: "Several sorted lists, or pairs drawn from two sorted arrays.",
    minutes: 8,
    sections: [
      {
        h: "One head from each list",
        p: [
          "Each sorted list offers one candidate: its current head. The smallest of those candidates is the next output, and that list then offers its following value.",
          "A min-heap of the heads makes the choice cheap. The same frontier finds the k smallest pairs and the shortest range that still touches every list.",
        ],
      },
    ],
    checks: [
      check(
        "hm-1",
        "After you take the smallest head, what replaces it in the heap?",
        ["The head of a new list", "The next value of that same list", "The largest remaining value", "Nothing, the heap only shrinks"],
        1,
        "That list has moved forward by one. Its new head, if it has one, is the next candidate.",
      ),
    ],
  },
  {
    id: "heap-huffman",
    sheet: "patterns",
    group: "heap",
    order: 19.6,
    title: "Huffman joining",
    summary: "Combine the two smallest pieces, charge their sum, and put the sum back.",
    cue: "Sticks, ropes, files, or numbers that must be joined until one remains.",
    minutes: 6,
    sections: [
      {
        h: "The two shortest go first",
        p: [
          "Each join costs the sum of the two pieces, and that sum becomes a piece that may be joined again. Joining long pieces early makes them pay that cost inside every later join.",
          "A min-heap always hands you the two shortest pieces. Add their sum to the cost, push the sum, and repeat until one piece remains.",
        ],
      },
    ],
    checks: [
      check(
        "hh-1",
        "Which two pieces should the next join pick?",
        ["The two longest", "The two shortest", "The first and the last", "Any pair, the total is the same"],
        1,
        "A long piece that is joined early is added into later sums. Taking the two shortest delays that cost.",
      ),
    ],
  },
  {
    id: "bt-choice",
    sheet: "patterns",
    group: "backtrack",
    order: 20,
    title: "Choice-based backtracking",
    summary: "Try a choice, go deeper, then undo it and try the next choice.",
    cue: "All subsets, combinations, permutations, or matched parentheses.",
    minutes: 10,
    sections: [
      {
        h: "The path is the partial answer",
        p: [
          "A choice adds something to the path: a value, a parenthesis, or a cut. The recursive call explores what can follow. When it returns, the choice is removed so the next branch starts clean.",
          "Duplicates need one extra rule. After sorting, a repeated value is skipped at the same depth when taking it would rebuild a combination you already made.",
        ],
      },
    ],
    checks: [
      check(
        "bc-1",
        "Why remove the last choice before the next branch?",
        ["To sort the path", "So the next branch does not inherit a choice it did not make", "Because recursion cannot return", "To shrink the input array"],
        1,
        "The path is shared. Undoing the choice is what makes the next option start from the same prefix.",
      ),
    ],
  },
  {
    id: "bt-constraint",
    sheet: "patterns",
    group: "backtrack",
    order: 20.2,
    title: "Constraint-based backtracking",
    summary: "A choice is legal only when it still satisfies the rule.",
    cue: "Queens, colors, a knight's tour, or groups that must share one sum.",
    minutes: 10,
    sections: [
      {
        h: "Reject early",
        p: [
          "N-queens marks the column and both diagonals. A square that is already marked is not a candidate. Graph coloring does the same with the colors of the neighbors.",
          "Equal-sum groups have a numeric target. A branch stops when the running sum passes the target, and a finished group starts the next one.",
        ],
      },
    ],
    checks: [
      check(
        "bn-1",
        "A queen's column is already used. What should the search do?",
        ["Place her there anyway", "Skip that column", "Restart from row 0", "Reduce n"],
        1,
        "The constraint fails, so that branch is dead. The search tries the next column in the same row.",
      ),
    ],
  },
  {
    id: "bt-grid",
    sheet: "patterns",
    group: "backtrack",
    order: 20.4,
    title: "Grid and path backtracking",
    summary: "Step to a neighbor, mark the cell, and unmark it on the way back.",
    cue: "A maze, a sudoku blank, a word on a board, or gold collected without reuse.",
    minutes: 8,
    sections: [
      {
        h: "The cell remembers the visit",
        p: [
          "A path on a grid is the same undo pattern. Enter a cell, mark it so the path cannot return, try the four neighbors, then clear the mark.",
          "Sudoku fills the next blank with a digit that the row, column, and box do not already hold. A dead end removes the digit and tries the next one.",
        ],
      },
    ],
    checks: [
      check(
        "bg-1",
        "Why clear a cell's mark after its neighbors return?",
        ["The path failed, so another route may still use that cell", "The grid must end empty", "Neighbors are visited only once in the whole search", "The mark sorts the path"],
        0,
        "The mark belongs to this path only. A different branch is allowed to enter the same cell.",
      ),
    ],
  },
  {
    id: "bt-sequence",
    sheet: "patterns",
    group: "backtrack",
    order: 20.6,
    title: "Decision tree and sequences",
    summary: "Each step appends the next piece of a string, an expression, or a tree.",
    cue: "Phone letters, operators between digits, full binary trees, or a sentence of dictionary words.",
    minutes: 8,
    sections: [
      {
        h: "The index moves forward",
        p: [
          "A phone digit contributes one letter. An expression consumes the next number and chooses +, -, or *. A word break consumes a dictionary word that matches the upcoming slice.",
          "The search records an answer when the index reaches the end and the extra rule, such as the target value, still holds.",
        ],
      },
    ],
    checks: [
      check(
        "bs-1",
        "When does a word-break branch become a sentence?",
        ["When the first word matches", "When the index reaches the end of the string", "When the dictionary is sorted", "When a word is longer than the string"],
        1,
        "Every character has to be consumed. Reaching the end with a sequence of dictionary words is one sentence.",
      ),
    ],
  },
  {
    id: "greedy-intervals",
    sheet: "patterns",
    group: "greedyalg",
    order: 21,
    title: "Intervals and reach",
    summary: "Sort by an endpoint, then extend as far as the current choice allows.",
    cue: "Overlapping meetings, balloons, jumps, taps, or a car that must stay under capacity.",
    minutes: 10,
    sections: [
      {
        h: "The earliest finish leaves the most room",
        p: [
          "Intervals become easy after a sort. Merging walks by start time. Selecting the most activities, or bursting balloons with the fewest arrows, walks by end time and keeps the one that finishes first.",
          "A jump or a tap is the same idea on a line. From the range you can already reach, take the choice that extends farthest, and count one step each time that range is exhausted.",
        ],
      },
    ],
    checks: [
      check(
        "gi-1",
        "You want as many non-overlapping activities as possible. Which one do you take next?",
        ["The one that starts first", "The one that ends first among those that start in time", "The longest one", "The one that overlaps the most"],
        1,
        "An earlier finish leaves the largest remainder of the day for whatever comes next.",
      ),
    ],
  },
  {
    id: "greedy-sort",
    sheet: "patterns",
    group: "greedyalg",
    order: 21.2,
    title: "Sorting and a local choice",
    summary: "Sort by the quantity that the next choice should optimize, then take it.",
    cue: "A concatenation, a fraction of an item, candies on a slope, or the next permutation.",
    minutes: 8,
    sections: [
      {
        h: "The sort is the proof",
        p: [
          "Fractional knapsack takes the highest value per weight. The truck takes the boxes with the most units. Platforms and schedules become two pointers after the times are sorted.",
          "Some choices are local without a full sort of the answer. Candy needs a pass in each direction. The next permutation finds one descent from the right, swaps, and reverses the tail.",
        ],
      },
    ],
    checks: [
      check(
        "gs-1",
        "A fractional knapsack should take which item first?",
        ["The heaviest", "The one with the highest value per unit of weight", "The one with the smallest value", "The last item in the input"],
        1,
        "A fraction is allowed, so the dense item is always at least as good as spending that weight on a sparser one.",
      ),
    ],
  },
  {
    id: "dp-linear",
    sheet: "patterns",
    group: "dpalg",
    order: 22,
    title: "1D and linear DP",
    summary: "The next answer uses the last few answers, stored in a short row.",
    cue: "Stairs, a tribonacci term, or a line of houses you cannot rob back to back.",
    minutes: 8,
    sections: [
      {
        h: "Keep only the recent answers",
        p: [
          "Climbing stairs and tribonacci add the previous two or three terms. The whole table is unnecessary once those values are in hand.",
          "House robber makes a choice at each index: skip this house, or take it and the best result from two houses back. A circle splits into two ordinary lines, one without the first house and one without the last.",
        ],
      },
    ],
    checks: [
      check(
        "dl-1",
        "The last step onto stair n was a single stair. Which earlier answer do you add?",
        ["ways(n)", "ways(n - 1)", "ways(n - 3) only", "The stair height"],
        1,
        "A last step of 1 leaves a full climb of n - 1. A last step of 2 leaves a climb of n - 2. Add both.",
      ),
    ],
  },
  {
    id: "dp-grid",
    sheet: "patterns",
    group: "dpalg",
    order: 22.2,
    title: "2D and grid DP",
    summary: "A cell's answer comes from the cells you could have stepped from.",
    cue: "Paths across a grid, a falling path, cherries, or the health a dungeon still requires.",
    minutes: 10,
    sections: [
      {
        h: "The cell stores the best arrival",
        p: [
          "Right and down paths add the cell above and the cell to the left. An obstacle stores 0. A path sum stores the cheaper, or richer, arrival plus the cell itself.",
          "A falling path looks one row ahead, into the same column and its two neighbors. Working backward from the goal is the same idea when the question is the health you still need.",
        ],
      },
    ],
    checks: [
      check(
        "dg-1",
        "An open cell can be entered from the left and from above. What does it store for unique paths?",
        ["The larger of the two neighbors", "The sum of the two neighbors", "The cell's own cost only", "Zero, because two ways cancel"],
        1,
        "Every path into either neighbor can continue into this cell, so the counts add.",
      ),
    ],
  },
  {
    id: "dp-strings",
    sheet: "patterns",
    group: "dpalg",
    order: 22.4,
    title: "DP on strings",
    summary: "Two prefixes, or two ends of one string, share a smaller answer.",
    cue: "A common subsequence, a palindrome, an edit, or a pattern with a star.",
    minutes: 10,
    sections: [
      {
        h: "The last characters decide the step",
        p: [
          "If the current characters match, a common subsequence grows from the shorter prefixes. If they differ, one of them is dropped. Edit distance pays for an insert, a delete, or a replace instead.",
          "A palindrome looks at the two ends of a span. Matching ends wrap the answer from inside. The characters that cannot join a palindromic subsequence are the ones an insertion has to repair.",
        ],
      },
    ],
    checks: [
      check(
        "ds-1",
        "The current characters of the two prefixes match. How does the LCS change?",
        ["It stays the same", "It is one more than the LCS of the prefixes without those characters", "It becomes the full length", "Both characters are discarded"],
        1,
        "The match can be kept. The rest of the subsequence comes from the two shorter prefixes.",
      ),
    ],
  },
  {
    id: "dp-knapsack",
    sheet: "patterns",
    group: "dpalg",
    order: 22.6,
    title: "Knapsack and subset sum",
    summary: "Each item is taken or skipped, and the capacity remembers what is still possible.",
    cue: "A weight limit, two equal sums, coins, or plus and minus signs that must hit a target.",
    minutes: 10,
    sections: [
      {
        h: "One item, then the next",
        p: [
          "A 0-1 item updates capacities from high to low, so it is not used twice. Unlimited coins update from low to high, so a coin can be chosen again.",
          "Equal partitions, a given difference, and a target of pluses and minuses all become one subset-sum target: half the total, or (total + difference) / 2.",
        ],
      },
    ],
    checks: [
      check(
        "dk-1",
        "Why does a 0-1 knapsack walk capacities from high to low?",
        ["So the item can be counted twice", "So the update reads the previous item's answer, not one that already includes this item", "Because weights are sorted", "Low capacities are never used"],
        1,
        "The slot for a smaller capacity must still describe the items before this one. Updating downward protects that.",
      ),
    ],
  },
  {
    id: "dp-trees",
    sheet: "patterns",
    group: "dpalg",
    order: 22.8,
    title: "DP on trees",
    summary: "A node returns the answers its parent needs, after both children are known.",
    cue: "Robbing a tree, counting downward paths, or placing cameras.",
    minutes: 8,
    sections: [
      {
        h: "The children answer first",
        p: [
          "A post-order walk finishes both subtrees before it decides about the node. House robber returns the best if this node is taken and the best if it is skipped. A camera returns whether this node is uncovered, holding a camera, or already watched.",
          "Path sums use a prefix map on the way down and remove the prefix on the way back, so one branch does not leak into another.",
        ],
      },
    ],
    checks: [
      check(
        "dt-1",
        "You rob a node. Which child results can you add?",
        ["The results that also rob the children", "The results that skip the children", "Only the left child", "The sum of every node in the subtree"],
        1,
        "A robbed node forbids its children. The grandchildren are already included in the skip answers of those children.",
      ),
    ],
  },
  {
    id: "dp-intervals",
    sheet: "patterns",
    group: "dpalg",
    order: 23,
    title: "DP on intervals",
    summary: "A span is solved by trying the last split inside it.",
    cue: "Matrix chains, balloons, stone piles, stick cuts, or a boolean expression.",
    minutes: 10,
    sections: [
      {
        h: "The last operation names the split",
        p: [
          "Multiplying a chain, bursting a balloon, or cutting a stick all ask which index happens last inside a span. That choice costs the ends of the span plus the two smaller spans.",
          "Grow the span length from short to long, so the two sides are already known when you try a split.",
        ],
      },
    ],
    checks: [
      check(
        "di-1",
        "Why solve short spans before long ones?",
        ["The input is sorted", "A long span's split reads the answers of the two shorter sides", "Short spans are always zero", "The last cut is the first one you make"],
        1,
        "The recurrence adds two smaller answers. Those cells have to be filled first.",
      ),
    ],
  },
  {
    id: "dp-stocks",
    sheet: "patterns",
    group: "dpalg",
    order: 23.2,
    title: "DP on stocks",
    summary: "The state is whether you hold a share, and how many sales you have used.",
    cue: "One sale, unlimited sales, a fee, a cooldown, or a cap on the number of transactions.",
    minutes: 8,
    sections: [
      {
        h: "Holding or not holding",
        p: [
          "One transaction remembers the lowest price. Unlimited transactions add every rise. A fee is subtracted when you sell. A cooldown means a buy can use only the profit from the day before yesterday's sale.",
          "A cap of k transactions keeps a buy balance and a sell balance for each count. Buying the t-th share spends the profit from t - 1 sales.",
        ],
      },
    ],
    checks: [
      check(
        "dq-1",
        "You may trade only once. Which earlier price matters on a later day?",
        ["The first price", "The lowest price so far", "The average price", "Yesterday's price only"],
        1,
        "Any higher buy would make a smaller profit, so only the minimum seen so far can be the buy.",
      ),
    ],
  },
  {
    id: "linked-lists",
    sheet: "core",
    group: "lists",
    order: 1,
    title: "Linked lists",
    summary: "Each node holds a value and a link to the next node.",
    cue: "you must reverse, split, or walk a chain, and random access is not available",
    minutes: 10,
    sections: [
      {
        h: "No index, only a next link",
        p: [
          "An array gives you any index in constant time. A linked list gives you the head. To reach the fifth node you follow next four times. Inserting at the front is cheap because you only rewire one link.",
          "Reversing a list means turning every next pointer around. Keep three names: the node you have already reversed, the node you are on, and the next node so you do not lose the rest of the chain.",
        ],
        code: "let previous = null;\nlet current = head;\nwhile (current) {\n  const next = current.next;\n  current.next = previous;\n  previous = current;\n  current = next;\n}\nhead = previous;",
      },
      {
        h: "The practice on this site",
        p: [
          "The checker has no list class. The practice problem gives you the values in order and expects the reversed order. Walk the pointer story on paper, then implement the value reversal until that story is boring.",
        ],
      },
    ],
    checks: [
      check(
        "list-1",
        "Why save current.next before you overwrite it?",
        [
          "To sort the list",
          "Otherwise the rest of the chain is unreachable",
          "JavaScript requires three variables",
          "The head must stay first",
        ],
        1,
        "Once next points backward, the old forward link is gone unless you kept it.",
      ),
    ],
  },
  {
    id: "hashing",
    sheet: "core",
    group: "hash",
    order: 2,
    title: "Hash maps and sets",
    summary: "Trade memory for a fast “have I seen this?” test.",
    cue: "pairs, duplicates, frequencies, or an unsorted search you would otherwise repeat",
    minutes: 10,
    sections: [
      {
        h: "Expected constant-time lookup",
        p: [
          "A Map stores a value under a key. A Set stores keys alone. Checking either is expected O(1), so one pass over the array can replace a nested pair of loops.",
          "Two sum: for each number, ask whether target - number is already in the map. If it is, you have both indexes. If it is not, store the number you just saw.",
        ],
      },
    ],
    checks: [
      check(
        "hash-1",
        "Two sum on an unsorted array. Why a map instead of two pointers?",
        [
          "Two pointers need sorted order, and sorting would scramble the original indexes unless you carry them",
          "Maps are always slower",
          "Two pointers cannot add numbers",
          "The target must be zero",
        ],
        0,
        "The classic two-pointer pair needs sorted values. A map keeps the original index beside the value.",
      ),
    ],
  },
  {
    id: "trees",
    sheet: "core",
    group: "trees",
    order: 3,
    title: "Trees",
    summary: "A tree is a node with children, and no cycles.",
    cue: "hierarchy, left and right child, depth, or a root",
    minutes: 10,
    sections: [
      {
        h: "Depth is a walk level by level",
        p: [
          "A binary tree gives each node at most two children. In an array layout, the children of index i are at 2i + 1 and 2i + 2. null means that child is missing.",
          "Depth is how many levels you can walk before every branch ends. A queue visits one level at a time. Recursion does the same job: depth(node) = 1 + the larger depth of the two children.",
        ],
      },
    ],
    checks: [
      check(
        "tree-1",
        "In array layout, where is the left child of index 1?",
        ["2", "3", "4", "0"],
        1,
        "Left child is 2 * 1 + 1 = 3.",
      ),
    ],
  },
  {
    id: "graphs",
    sheet: "core",
    group: "graphs",
    order: 4,
    title: "Graphs",
    summary: "Nodes and edges. Grids are graphs whose edges are the steps you allow.",
    cue: "islands, shortest path, connections, or “cells that touch”",
    minutes: 12,
    sections: [
      {
        h: "DFS marks a region. BFS measures distance.",
        p: [
          "An island of land cells is a connected component. Depth-first search walks the whole component and a seen grid stops you from counting it twice.",
          "Shortest path on an unweighted grid is breadth-first search. The queue’s distance is the number of steps. The first time you reach the goal is the shortest path, because nearer cells were queued first.",
        ],
      },
    ],
    checks: [
      check(
        "graph-1",
        "Why mark cells as seen during island search?",
        [
          "To sort them",
          "So the same land cell does not start a second island or loop forever",
          "BFS cannot use a grid",
          "Seen cells become water",
        ],
        1,
        "Without a seen set, neighboring cells call each other forever, and one island can be counted many times.",
      ),
    ],
  },
  {
    id: "dynamic-programming",
    sheet: "core",
    group: "dp",
    order: 5,
    title: "Dynamic programming",
    summary: "Store the answer to each smaller subproblem and reuse it.",
    cue: "overlapping subproblems and an optimal bigger answer built from smaller ones",
    minutes: 12,
    sections: [
      {
        h: "The shape",
        p: [
          "Climbing stairs: ways(n) = ways(n - 1) + ways(n - 2), because the last step was a single stair or a double. House robber: at each house, skip it or take it plus the best result from two houses back. Coin change: the best way to make amount a uses one coin plus the best way to make a - coin.",
          "Write the recurrence in the note first. Then decide whether the table is one row, a full grid, or just two variables.",
        ],
      },
    ],
    checks: [
      check(
        "dp-1",
        "Why is naive recursive Fibonacci slow?",
        [
          "Addition is slow",
          "The same fib(k) is computed many times",
          "JavaScript cannot recurse",
          "The base case is wrong",
        ],
        1,
        "The call tree repeats identical subproblems. A table, or two rolling variables, computes each once.",
      ),
    ],
  },
  {
    id: "greedy",
    sheet: "core",
    group: "greedy",
    order: 6,
    title: "Greedy choices",
    summary: "Take the local choice that you can prove never ruins the global answer.",
    cue: "a single pass where waiting cannot help, such as best buy/sell or farthest jump",
    minutes: 10,
    sections: [
      {
        h: "Prove the choice or do not call it greedy",
        p: [
          "Best time to buy and sell once: the best sale on a day uses the cheapest earlier day. Remember the lowest price so far and the best difference. You never need a later, higher buy.",
          "Jump game: remember the farthest index you can reach. If the walk ever stands on an index beyond that reach, you are stuck. Greedy is safe here because extra reach never hurts.",
        ],
      },
    ],
    checks: [
      check(
        "gr-1",
        "For one buy and one sell, which earlier price matters on a given day?",
        ["The first price", "The lowest price seen so far", "The average price", "The previous day’s price only"],
        1,
        "Any higher earlier price would make a worse profit, so only the minimum matters.",
      ),
    ],
  },
];

export const groupInfo: Record<string, { title: string; blurb: string }> = {
  start: {
    title: "Start here",
    blurb: "The language, the values, and the control flow every later topic assumes.",
  },
  logic: {
    title: "Logic lab",
    blurb: "Short predictions and tiny programs until the steps feel ordinary.",
  },
  array: {
    title: "Array",
    blurb: "Values stored in order, so an index can reach any of them.",
  },
  strings: {
    title: "Strings",
    blurb: "A sequence of characters, checked from the ends or through a moving window.",
  },
  search: {
    title: "Binary search",
    blurb: "Discard half of a sorted range, or half of the answers that could still work.",
  },
  stack: {
    title: "Stack",
    blurb: "Last in, first out: the latest opener, the next greater value, or an undo.",
  },
  queue: {
    title: "Queue",
    blurb: "First in, first out. A fixed ring of slots, or a line that serves the front.",
  },
  recursion: {
    title: "Recursion",
    blurb: "A smaller copy of the same problem, one branch or many, until a base case stops it.",
  },
  linked: {
    title: "Linked List",
    blurb: "Nodes in a line. The only way forward is the link on the node you are holding.",
  },
  doubly: {
    title: "Double Linked List",
    blurb: "The same chain, plus a link that points back at the previous node.",
  },
  hashmap: {
    title: "HashMap",
    blurb: "A key finds its value in expected constant time, which turns counting and prefix sums into one pass.",
  },
  binary: {
    title: "Binary Tree",
    blurb: "A root and two children. Walks, levels, ancestors, and the ordering of a search tree.",
  },
  graph: {
    title: "Graph",
    blurb: "Nodes and edges. Distance, connectivity, order, and the cheapest way to connect them.",
  },
  heap: {
    title: "Heap",
    blurb: "A tree that keeps the smallest or largest value ready, for the next join or the top k.",
  },
  backtrack: {
    title: "Backtracking",
    blurb: "Build an answer one choice at a time, and undo a choice that cannot finish.",
  },
  greedyalg: {
    title: "Greedy",
    blurb: "Sort or scan once, and take the local choice that still leaves the best remainder.",
  },
  dpalg: {
    title: "Dynamic Programming",
    blurb: "A smaller answer, stored once, becomes the next row, cell, span, or choice.",
  },
  lists: {
    title: "Linked lists",
    blurb: "Values joined by links, when an index is not available.",
  },
  hash: {
    title: "Hashing",
    blurb: "Maps and sets for pairs, duplicates, and frequencies.",
  },
  trees: {
    title: "Trees",
    blurb: "A root, children, and no cycles.",
  },
  graphs: {
    title: "Graphs",
    blurb: "Connections, regions, and shortest paths.",
  },
  dp: {
    title: "Dynamic programming",
    blurb: "Reuse the best answer to each smaller subproblem.",
  },
  greedy: {
    title: "Greedy",
    blurb: "A local choice you can justify for the whole input.",
  },
};
