import type { Check, Section } from "./types";

export const extraSections: Record<string, Section[]> = {
  "two-pointers": [
    {
      "h": "A small input, all the way through",
      "p": [
        "Sorted row [2, 7, 11, 15], target 18. Ends 2 and 15 sum to 17, so the left end steps to 7. Ends 7 and 15 sum to 22, so the right end steps to 11. 7 + 11 is 18. Each step throws away only values that cannot join the answer, because the row is sorted.",
        "Two pointers is the habit for this shape. Pairs, a sorted row, or two indexes that move toward each other."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "Put one index at each end, or both at the start if they walk the same direction at different speeds.",
        "Move only the index whose move can still improve the comparison. Stop when they meet or the target is found."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "One pass is O(n) after the row is ordered, and the extra memory is O(1). Sorting, when you need it, is the expensive part at O(n log n)."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Moving both ends after one comparison skips pairs. Move the single end that can still improve the sum, the area, or the match."
      ]
    }
  ],
  "sliding-window": [
    {
      "h": "A small input, all the way through",
      "p": [
        "Array [1, 3, 2, 6, 4] and a window of three. The first window 1+3+2 is 6. Slide once: drop 1, add 6, the sum is 11. Slide again: drop 3, add 4, the sum is 12. A variable window grows the right end until the rule breaks, then shrinks the left end until the rule holds.",
        "Sliding window is the habit for this shape. A contiguous segment of fixed length, or the longest or shortest segment that still qualifies."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "Fix the rule the window must satisfy: a length, a sum, or a count of characters.",
        "Advance the right end one step and update the total. Move the left end forward while the window is illegal, or while a shorter legal window is better."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "Each index enters the window once and leaves once, so the whole array is O(n). The counts inside the window are O(1) for a fixed alphabet and O(k) when the window stores arbitrary values."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Recomputing the window from scratch each time throws away the O(n) bound. And a variable window that never shrinks the left end answers a prefix, not a window."
      ]
    }
  ],
  "prefix-sums": [
    {
      "h": "A small input, all the way through",
      "p": [
        "Array [1, 3, 2, 6]. The prefixes are 1, 4, 6, 12. The sum from index 1 through 3 is prefix[3] - prefix[0] = 12 - 1 = 11, which is 3+2+6. Build the prefixes once. Every later range is a subtraction.",
        "Prefix sums is the habit for this shape. Range sums and subarray totals you can answer from stored prefixes."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "Write prefix[i] as the sum of everything up to index i. Give the empty prefix the value 0.",
        "A range from l to r is prefix[r] - prefix[l - 1]. One subtraction replaces a fresh loop."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "Building the prefixes is O(n). Each range query after that is O(1). The extra array is O(n), or O(1) if you only need a running total and never look backward."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Forgetting the empty prefix of 0 makes the range that starts at index 0 a special case you will get wrong. Off-by-one on prefix[l - 1] is the other usual miss."
      ]
    }
  ],
  "kadane": [
    {
      "h": "A small input, all the way through",
      "p": [
        "Array [-2, 1, -3, 4]. The run starts at -2. At 1, continuing would be -1, so the run restarts at 1. At -3 the run is -2, and the best so far stays 1. At 4 a fresh run of 4 wins. The best ending here is either this value alone or this value glued to a positive run.",
        "Kadane’s algorithm is the habit for this shape. The best contiguous sum or product that ends at this index."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "At each index, the best run ending here is the value itself, or the value plus a positive run from the left.",
        "Keep a second variable for the best run seen anywhere. A product variant also tracks the worst product, because a negative can become the best after another negative."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "One pass, O(n) time and O(1) extra memory. The product version stores two running products and is still O(n) and O(1)."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Resetting only when the run is negative is right for sums. Forcing a reset on every negative element drops a run that could still recover, and an all-negative array must return the largest value rather than zero unless the problem allows an empty slice."
      ]
    }
  ],
  "string-palindrome": [
    {
      "h": "A small input, all the way through",
      "p": [
        "Check \"A man, a plan, a canal: Panama\" from the ends, skipping spaces and punctuation and ignoring case. The letters read the same inward. On \"abca\", the ends a and a match, then b and c do not, so it is not a palindrome. One allowed mismatch is a different problem: skip the left letter or the right letter, once, and both skips must still read as a palindrome.",
        "Two pointers on a string is the habit for this shape. Palindrome checks and reversals, comparing the string from both ends."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "Skip characters the problem tells you to ignore, then compare the ends.",
        "On a match, walk both ends inward. On a mismatch, either fail or spend the one deletion the problem allows."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "Two ends walk toward the middle once, so a check is O(n). Trying one deletion at the mismatch is still O(n), because each side is scanned a constant number of times."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Comparing indexes without skipping the characters the problem ignores rejects a palindrome that is valid. Spending the one allowed deletion on both sides at once accepts a string that needed two deletions."
      ]
    }
  ],
  "string-windows": [
    {
      "h": "A small input, all the way through",
      "p": [
        "Find the longest substring of \"abcabcbb\" with no repeat. The window grows through a, b, c. The next a repeats, so the left end moves past the previous a. The window is then b, c, a. The same counts answer an anagram cover: the window is valid when every required character has met its count, and you shrink while it stays valid.",
        "Sliding window on strings is the habit for this shape. A window over characters: anagrams, repeats, and the shortest cover."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "Store the required counts and the counts currently inside the window.",
        "Grow on the right. Shrink on the left when the window has a repeat or when it already covers every required character."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "Each character is added once and removed once, so the scan is O(n). Updating a count map is O(1) per step for letters."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Shrinking the window by only one character when a count is still illegal leaves a bad window in the answer. Keep shrinking while the rule is broken."
      ]
    }
  ],
  "binary-search": [
    {
      "h": "A small input, all the way through",
      "p": [
        "Sorted row [1, 3, 5, 8, 9, 12, 14], target 12. The middle is 8, which is too small, so the left half including 8 is finished. The new middle of the right half is 12. Found. If the middle is too big, the right half is finished instead. The loop ends when the two bounds cross.",
        "Classic binary search is the habit for this shape. A sorted array, and the question is whether a value is there."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "Keep a low and a high index on a sorted row.",
        "If the middle is the target, stop. If it is too small, the left half is finished. If it is too big, the right half is finished."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "Each step halves the range, so the search is O(log n) and uses O(1) extra memory. The row must already be sorted."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Setting mid with (low + high) / 2 is fine in this language for these sizes, but updating low to mid instead of mid + 1 when the middle is too small loops forever on two adjacent indexes."
      ]
    }
  ],
  "bounds": [
    {
      "h": "A small input, all the way through",
      "p": [
        "Sorted row [1, 2, 2, 2, 3], looking for the first 2. The middle 2 qualifies, but an earlier 2 might exist, so the right bound moves to the middle and the search continues left. The last 2 is the mirror: a qualifying middle keeps searching right. The answer is the bound you saved, not the first middle that happened to match.",
        "Lower and upper bound is the habit for this shape. The first or last index that still meets the condition."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "Decide whether you want the first index that qualifies or the last.",
        "When the middle qualifies and you want the first, keep searching left and remember this index. When you want the last, keep searching right."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "Still O(log n). You do not stop at the first match, but you still discard half the range every step."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Returning the first middle that matches gives you a 2, not necessarily the first 2 or the last 2. The bound you saved after the loop is the answer."
      ]
    }
  ],
  "search-answers": [
    {
      "h": "A small input, all the way through",
      "p": [
        "You need the smallest ship capacity that can carry weights [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] in 5 days. Capacity 15 is too small. Capacity 55 always works because it is the total. Binary search the capacities. A candidate works when a greedy packing stays within the day limit. The search keeps the smallest capacity that still passes the check.",
        "Binary search on the answer is the habit for this shape. The smallest or largest value that still works."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "Set the search range to the smallest and largest answers that could possibly work.",
        "For the middle candidate, run a yes-or-no check. If it works, try to go smaller or larger depending on which extreme you want. If it fails, discard that side."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "If the answer range has width W and the check costs C, the search is O(C log W). The check is usually a linear scan."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Searching the array indexes when the thing you can check is a capacity, a speed, or a day count solves a different problem. The search range is the answer space."
      ]
    }
  ],
  "monotonic-stack": [
    {
      "h": "A small input, all the way through",
      "p": [
        "Temperatures [73, 74, 75, 71]. 73 waits. 74 is warmer, so 73 is answered with one day and leaves the stack. 74 waits, then 75 answers it. 71 is cooler, so it waits under 75. The stack holds indexes whose answers are still in the future, and it stays decreasing so the next warmer day resolves a whole suffix at once.",
        "Monotonic stack is the habit for this shape. The next greater or smaller value, a span, or a rectangle."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "Walk left to right, or right to left if the next greater element is what you need.",
        "While the current value resolves the index on top of the stack, pop it and record the answer. Then push the current index."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "Each index is pushed once and popped once, so the pass is O(n) even though the inner loop looks nested."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Storing values and forgetting indexes loses the distance, which is the actual answer for a span or a warmer day. Push indexes."
      ]
    }
  ],
  "parentheses": [
    {
      "h": "A small input, all the way through",
      "p": [
        "\"([])\" pushes (, then [, then ] matches the latest opener and pops, then ) matches the remaining (. The stack ends empty, so the string is valid. \")(\" tries to close when the stack is empty, which is invalid. A score such as \"()()\" is the same stack: a matching pair adds its points when the closer arrives.",
        "Parentheses and scoring is the habit for this shape. Brackets that must close in the opposite order they opened."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "An opener is pushed. A closer must match the top, or the string is invalid.",
        "A score or a longest-valid span uses the same pops. The indexes left on the stack are the boundaries of the valid pieces."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "One pass, O(n) time, and the stack holds at most O(n) openers."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "A closer that matches some earlier opener, rather than the latest one, is still invalid. The top of the stack is the only legal match."
      ]
    }
  ],
  "matrix-search": [
    {
      "h": "A small input, all the way through",
      "p": [
        "A grid whose rows and columns increase, target 5, starting at the top-right. If that corner is larger than 5, the whole column is too big and you step left. If it is smaller, the whole row above is too small and you step down. Each step deletes a row or a column. A fully sorted grid can also be treated as one long sorted row and binary searched.",
        "Search in a matrix is the habit for this shape. A grid whose rows, or rows and columns, are already sorted."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "If every row is sorted and the first value of each row follows the last of the previous row, binary search the grid as one row.",
        "If rows and columns both increase, start at the top-right or bottom-left so one comparison can delete a whole line."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "Binary search on a fully sorted grid is O(log(rows · cols)). The corner walk deletes a row or a column each step and is O(rows + cols)."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Starting at the top-left of a row-and-column-sorted grid cannot discard a row or a column, because both larger and smaller values exist in both directions."
      ]
    }
  ],
  "expression-eval": [
    {
      "h": "A small input, all the way through",
      "p": [
        "\"3+2*2\". Read 3, see +, and hold 3 as the pending add. Read 2, see *, and the multiply must happen before the add, so 2*2 becomes 4 and then 3+4 is 7. Parentheses push the outside result and the pending operator, evaluate inside, then pop the outside back. The stack is the memory of work you are not allowed to finish yet.",
        "Expression evaluation is the habit for this shape. Numbers and operators, applied in the order the expression demands."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "Read numbers and operators left to right. Keep a pending operator and a running total.",
        "A multiply or divide is applied to the last number immediately. A parenthesis pushes the outside total and evaluates the inside as its own expression."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "Each character is read once. Nested parentheses add a stack frame per level, so the extra memory is the nesting depth."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Applying every operator immediately makes 3+2*2 into 10. Multiply and divide bind tighter, so they resolve against the last number before a later add."
      ]
    }
  ],
  "stack-undo": [
    {
      "h": "A small input, all the way through",
      "p": [
        "\"ab#c\" pushes a, pushes b, then # pops b, then pushes c. The stack holds \"ac\". A string of backspaces is the same machine. Duplicate removal \"abbaca\" pops when the new character equals the top: b cancels b, then a cancels a, leaving \"ca\".",
        "Undo on a stack is the habit for this shape. The last character is the one a backspace, a duplicate, or a pair can cancel."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "Walk the string once.",
        "If the current character cancels the top, pop. Otherwise push. The stack from bottom to top is the string that remains."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "One pass, O(n) time. The stack stores the characters that survive, which is O(n) in the worst case."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Popping when the stack is empty on a backspace should be ignored, not counted as an error, unless the problem says otherwise. A duplicate removal only cancels the top, not an earlier copy."
      ]
    }
  ],
  "stack-design": [
    {
      "h": "A small input, all the way through",
      "p": [
        "A min stack stores the value and the minimum of the stack underneath it. Push 3, the min is 3. Push 1, the min is 1. Pop 1, the previous min 3 is still sitting on the node below, so getMin is O(1). A queue made of two stacks pours the inbox into the outbox only when the outbox is empty, so the oldest value reaches the front.",
        "Stack design is the habit for this shape. Build a stack, a queue, or a min-tracker out of the other structure."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "Decide what extra fact each push must remember: the current minimum, or which stack is the inbox.",
        "A pop restores that fact from the node underneath, or pours one stack into the other only when the outbox is empty."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "Each push and pop is O(1) for a min stack. A queue of two stacks is O(1) per operation on average, because each value is poured from one stack to the other at most once."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Storing the minimum in a separate variable and updating it on pop loses the previous minimum. The minimum has to travel with the stack."
      ]
    }
  ],
  "stack-greedy": [
    {
      "h": "A small input, all the way through",
      "p": [
        "Remove 1 digit from 425 so the number is smallest. 4 is larger than 2 and a removal remains, so 4 is popped. 2 stays, 5 stays, the result is 25. \"Remove k digits\" and \"smallest subsequence of distinct letters\" are the same loop: pop a worse top while the later character can legally replace it.",
        "Stack and a greedy choice is the habit for this shape. Drop a digit or a letter while a later one can still replace it."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "Walk left to right, keeping the answer on a stack.",
        "While the top is worse than the current character and you are still allowed to drop it, pop. Then push. A final pass drops any removals you did not spend."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "Each character is pushed once and popped at most once, so removing k digits or building the smallest subsequence is O(n)."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Popping when no removal remains, or when the later digit is larger, makes the number bigger. Pop only while the top is larger and a removal is still available."
      ]
    }
  ],
  "stack-recursive": [
    {
      "h": "A small input, all the way through",
      "p": [
        "Reverse a stack [1, 2, 3] with the top on the right. Hold 3 aside, recurse to reverse [1, 2] into [2, 1], then insert 3 at the bottom by holding every other value aside again. No second stack is stored in a variable. The call stack is the memory.",
        "Recursive stack is the habit for this shape. Reach the bottom by holding the top aside, then put it back."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "Pop the top and hold it in a local variable.",
        "Recurse on the remaining stack. Insert the saved value where it belongs by another recursion that digs to the bottom or to the sorted position."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "Every value is held aside once and inserted once. Reversing is O(n²) if each insert walks to the bottom. The call stack is O(n) deep."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Inserting the saved value before the recursive call on the rest reverses nothing. The rest has to be in its final shape first."
      ]
    }
  ],
  "circular-queue": [
    {
      "h": "A small input, all the way through",
      "p": [
        "Capacity 3. Enqueue 4, enqueue 5, dequeue, enqueue 6. The front moves from 4 to 5, and 6 is written in the slot 4 vacated, which may be index 0 if the rear wrapped. Size 3 means full even when the rear index is numerically before the front. Size 0 means empty. Those two states need the size, not a comparison of the indexes alone.",
        "Circular queue is the habit for this shape. A fixed ring of slots. The front and the rear wrap when they reach the end."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "Store the buffer, the front index, and the number of filled slots.",
        "Enqueue writes at (front + size) mod capacity and increases size, unless size is already capacity. Dequeue advances front and decreases size, unless size is zero."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "Enqueue and dequeue are O(1). The buffer is the capacity you were given, whether or not it is full."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Treating front === rear as both empty and full corrupts the ring. Keep a size, or reserve one empty slot, so the two states differ."
      ]
    }
  ],
  "queues": [
    {
      "h": "A small input, all the way through",
      "p": [
        "People with ticket counts [2, 3, 2], and you care about person 2. Each second the front buys one ticket. If they still need more they join the back. The seconds run 1, 2, 3, 4, 5, 6, and on second 6 person 2 reaches zero. A lunch line is the same queue: the front student eats or rotates to the back.",
        "Queue simulation is the habit for this shape. People are served in arrival order. The front leaves, or moves to the back."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "The front of the queue is the person whose turn it is.",
        "If their action finishes, they leave. If the problem says they wait again, they join the rear. Repeat until the stop condition, such as a particular person reaching zero."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "Each person is moved a limited number of times. Ticket buying is O(sum of tickets). A rotation that stalls is cut off after one full pass of the remaining queue."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Serving a person and forgetting to place them at the back when they are not finished drops them from the line. The problem says whether they leave or rotate."
      ]
    }
  ],
  "recursion": [
    {
      "h": "A small input, all the way through",
      "p": [
        "Sum of [2, 4, 6]. The call on the whole array asks for 2 plus the sum of [4, 6]. That call asks for 4 plus the sum of [6]. The empty tail returns 0. Unwinding gives 6, then 10, then 12. One call, one smaller call. The base case is the input that needs no further call.",
        "Linear recursion is the habit for this shape. Each call makes one smaller call, then finishes on the way back."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "Write the base case first: the empty input, zero, or one.",
        "The recursive case uses the answer of the input with one piece removed, then adds the piece you held back."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "A linear recursion that does O(1) work per call is O(n) time and O(n) stack depth. Tail form can reuse the frame, but the simple version waits for the return."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "A recursive case that does not shrink the input never hits the base case. And a base case that returns the wrong type, such as null where a number is required, breaks every caller above it."
      ]
    }
  ],
  "nonlinear-recursion": [
    {
      "h": "A small input, all the way through",
      "p": [
        "Fibonacci of 5 asks for fib(4) and fib(3). Each of those asks for two smaller calls. The base cases fib(0) = 0 and fib(1) = 1 stop the split. The same shape draws a recursion tree for subsets or for the number of ways to climb stairs. Without memory, identical calls are repeated. The branching is still the idea.",
        "Branching recursion is the habit for this shape. One step splits into more than one smaller question."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "Write the base case that stops the split.",
        "Each call makes two or more smaller calls and combines them. If the same arguments appear many times, store the answer the first time you compute it."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "The time follows the recursion tree. Fibonacci without memory is exponential. With a table it becomes O(n). Draw the tree before you store anything, so you know which calls repeat."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Adding the two recursive results when the problem wanted the max, or the max when it wanted the sum, compiles and answers a different question. Name the combine before you code it."
      ]
    }
  ],
  "divide-conquer": [
    {
      "h": "A small input, all the way through",
      "p": [
        "Sort [4, 1, 3, 2] by splitting into [4, 1] and [3, 2], sorting those into [1, 4] and [2, 3], then merging: 1 then 2 then 3 then 4. The merge is the only new work. A closest pair or a majority on a range uses the same shape: solve the halves, then one combine step.",
        "Divide and conquer is the habit for this shape. Split the input, solve the pieces, then combine them."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "Split until the piece is small enough to answer directly.",
        "Solve the left half and the right half, then merge. The merge is where the real work of this pattern lives."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "A merge sort is O(n log n) time and O(n) extra memory for the merged runs. Halving is the log factor. The merge is the linear work at each level."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Merging by concatenation without taking the smaller head leaves the halves sorted and the whole array not. The combine step is the algorithm."
      ]
    }
  ],
  "recursion-links": [
    {
      "h": "A small input, all the way through",
      "p": [
        "Reverse the chain 1 → 2 → 3 by holding 1 aside and reversing 2 → 3 first. The smaller call returns 3 → 2. Then 1 is attached at the new tail. A stack sorted by recursion does the same: pop the top, sort the rest, then insert the saved value where the order demands it.",
        "Recursion on a list or a stack is the habit for this shape. Hold the first value aside, recurse on the rest, then put it back in its new place."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "Hold the head, the top, or the last node in a local variable.",
        "Recurse on the remainder. Attach or insert the saved value only after the smaller call returns."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "One call per node is O(n) time. The depth is the length of the chain, so a long list can overflow the call stack even though the work is linear."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Attaching the saved node before the recursive call walks off the old order. Wait for the smaller chain to come back."
      ]
    }
  ],
  "subsequences": [
    {
      "h": "A small input, all the way through",
      "p": [
        "Array [1, 2, 3]. At 1 you branch: skip it and solve [2, 3], or keep it and solve [2, 3] with 1 already chosen. The same choice hits 2 and then 3. The empty remainder is a finished subsequence. That tree produces [], [3], [2], [2, 3], [1], [1, 3], [1, 2], [1, 2, 3].",
        "Subsequences is the habit for this shape. Every element is either kept or skipped."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "At index i, make a call that skips nums[i] and a call that keeps it.",
        "When i reaches the end, record the choices you kept. Add pruning when the problem has a target sum or a length."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "Keeping or skipping each element is 2ⁿ leaves. Pruning by a target, or building the answer only when the sum matches, cuts branches but the worst case stays exponential."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "A subsequence does not have to be contiguous. If you also require the kept values to sit next to each other, you have switched to a substring or a subarray."
      ]
    }
  ],
  "ll-basics": [
    {
      "h": "A small input, all the way through",
      "p": [
        "Chain 1 → 2 → 3. Insert 9 at the head by pointing 9 at 1 and moving the head. Delete the tail by walking until the node whose next is the tail, then set that next to null. Insert at index 1 by stopping on the node before it, so you still hold the link you must rewire. Losing that previous node loses the chain.",
        "Basic operations is the habit for this shape. Find a value, or insert and delete at the head, the tail, or a numbered spot."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "For a change at the head, update the head pointer itself.",
        "For a change later, stop on the node before the spot, so you can rewire next. Deleting or inserting is one or two assignments of next."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "A head change is O(1). Finding the node before index i or before the tail is O(n). You cannot jump to the middle."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Rewiring current.next without holding the node before it drops the head of the chain on the floor. Stop one node early."
      ]
    }
  ],
  "ll-pointers": [
    {
      "h": "A small input, all the way through",
      "p": [
        "Chain 1 → 2 → 3 → 4 → 5. Slow steps one node, fast steps two. When fast reaches the end, slow is on 3, the middle. For a cycle, fast laps slow and they meet. For the kth node from the end, fast starts k steps ahead and then both step once, so when fast falls off, slow is on the answer.",
        "Fast and slow pointers is the habit for this shape. Two walks on the same chain, one of them taking longer steps."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "Slow moves one step, fast moves two, unless the problem gives fast a head start of k.",
        "A meeting means a cycle. Fast falling off the end means slow is at the middle or at the kth node from the end."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "Both walks together visit each node a constant number of times, so the pass is O(n) and the extra memory is O(1)."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Moving fast by two without a null check on fast.next crashes at the end of an even-length chain. Check fast and fast.next before the double step."
      ]
    }
  ],
  "ll-reversal": [
    {
      "h": "A small input, all the way through",
      "p": [
        "Reverse 1 → 2 → 3 in place. previous starts null, current is 1. Save 2, point 1 back at null, then step forward. Next, point 2 back at 1. Then point 3 back at 2. The head is the last previous, which is 3. A reversal of only a middle stretch saves the node before the stretch and the node after it, then splices those two ends back on.",
        "Reversal pattern is the habit for this shape. Turn a stretch of links around, then rejoin the ends."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "Save next before you overwrite it. Point current back at previous. Then step both forward.",
        "For a middle stretch, remember the node before it and the node after it, reverse between them, and reconnect both ends."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "Reversing a stretch visits each node in it once, so it is O(n) and O(1) extra memory besides the three walking pointers."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Overwriting current.next before saving it loses the rest of the chain. The saved next is the only way forward."
      ]
    }
  ],
  "ll-merge": [
    {
      "h": "A small input, all the way through",
      "p": [
        "Merge 1 → 4 with 2 → 3. Compare the heads, take 1, then compare 4 with 2 and take 2, then 4 with 3 and take 3, then the leftover 4. Merge sort on a chain cuts it at the middle with a slow and fast walk, sorts both halves, and uses this merge.",
        "Merge / sort is the habit for this shape. Combine ordered chains, or split a chain, sort the halves, and merge them."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "Compare the two heads and take the smaller, advancing only that chain.",
        "A sort cuts the chain in half, sorts both sides, and merges. The cut uses a slow and fast walk so you find the middle without a length."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "Merging two chains is O(n). Merge sort is O(n log n) comparisons and O(log n) stack depth for the splits."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Cutting a chain for merge sort without remembering the node before the cut leaves the left half still attached to the right. Sever the link."
      ]
    }
  ],
  "ll-stack-map": [
    {
      "h": "A small input, all the way through",
      "p": [
        "Add the numbers 2 → 4 and 5 → 6, which are the numbers 42 and 65 stored with the ones digit at the head. A stack, or just a carry walking both chains, adds 2+5, writes 7, then 4+6 writes 0 and carries 1. A random pointer needs a map from the original node to its copy so the copy can be wired on a second pass.",
        "Linked list with a stack or map is the habit for this shape. The next link only goes forward, so a stack or a map remembers what you already passed."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "If the chain is a number, walk both chains with a carry and build the result head or with a stack of digits.",
        "If a node points at a random node, copy every node first into a map, then wire next and random using the copies."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "Adding two numbers is O(n). Copying a list with random pointers is O(n) time and O(n) map space, or O(1) extra space if you weave the copies between the originals and then unweave them."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Wiring the random pointer during the first copy, before every node has a copy, points at a node you have not created. Copy all the nodes, then wire."
      ]
    }
  ],
  "dll-basics": [
    {
      "h": "A small input, all the way through",
      "p": [
        "A doubly linked chain 1 ⇄ 2 ⇄ 3. Insert 9 between 1 and 2 by pointing 9 both ways and then pointing 1's next and 2's prev at 9. Delete 2 by pointing 1's next at 3 and 3's prev at 1. Forgetting either direction leaves a node that can be walked one way and not the other.",
        "Basic DLL operations is the habit for this shape. Each node has a link forward and a link back."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "On insert, set the new node's next and prev, then update the two neighbors.",
        "On delete, point the left neighbor's next at the right neighbor and the right neighbor's prev at the left. Update head or tail when the end node is the one leaving."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "A known node is inserted or deleted in O(1), because both neighbors are reachable. Finding the node is still O(n)."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Updating next and forgetting prev makes the reverse walk skip or loop. Both directions change on every insert and delete."
      ]
    }
  ],
  "dll-reorder": [
    {
      "h": "A small input, all the way through",
      "p": [
        "Rotate 1 ⇄ 2 ⇄ 3 ⇄ 4 ⇄ 5 right by 2. The new order is 4 ⇄ 5 ⇄ 1 ⇄ 2 ⇄ 3. The back-links let you walk two steps from the tail to the new head, cut there, and join the old tail to the old head. k larger than the length repeats, so reduce k with the length first.",
        "Merge / sort / reorder is the habit for this shape. Merge, flatten a child list, or fold a sorted chain into a balanced tree."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "Find the cut using the length and the back-links, or a slow and fast walk.",
        "Move a whole suffix or a whole half, and write both next and prev on every edge you change, including the new head and the new tail."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "A rotation or a reorder walks the chain a constant number of times, so it is O(n). The back-links do not change that. They change which end you can start from."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Rotating by k without reducing k modulo the length walks off the end or spins. The useful shift is k mod n."
      ]
    }
  ],
  "hash-frequency": [
    {
      "h": "A small input, all the way through",
      "p": [
        "Row [1, 2, 2, 3, 1]. The counts are 1→2, 2→2, 3→1. The highest count is 2, and the shortest slice that still contains a value of that count is the two adjacent 2s, length 2. Most frequency questions are this shape: fill the map, then answer from the counts instead of scanning the row again for every value.",
        "Frequency map is the habit for this shape. Count how often each value appears, then answer from those counts."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "Walk once and add one to the count of each value.",
        "Answer from the map: the highest count, the first value whose count is one, or the values whose counts fill a capacity."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "Counting is O(n). Reading the map is proportional to the number of distinct values. Expected time per map operation is constant."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "A count of zero and a missing key are different only if you ask the map the wrong question. Decide whether absence means zero before you query it."
      ]
    }
  ],
  "hash-prefix": [
    {
      "h": "A small input, all the way through",
      "p": [
        "Row [1, 1, 1], target 2. Prefixes: 1, 2, 3. A slice ending at the second 1 has prefix 2, and 2-2 = 0 was seen once before the array, so one slice. A slice ending at the third 1 has prefix 3, and 3-2 = 1 was seen once, so another slice. The map stores how many times each prefix has occurred. Start it with 0 seen once.",
        "Prefix sum with a map is the habit for this shape. Earlier prefix totals, stored by value, count the slices that hit a target."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "Start the map with prefix 0 seen once. Walk left to right with a running sum.",
        "Add the count of (sum - k) to the answer, then add one to the count of the current sum. That order matters, or a slice of length zero is counted too early."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "One pass and a map, so expected O(n) time and O(n) extra memory for the prefixes."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Recording the current prefix before you look up sum - k counts a slice that has not finished. Look up first, then store."
      ]
    }
  ],
  "tree-dfs": [
    {
      "h": "A small input, all the way through",
      "p": [
        "Tree 1 with left 2 and right 3, and 2 has a left child 4. Preorder visits 1, 2, 4, 3: the node, then the left subtree, then the right. Inorder visits 4, 2, 1, 3. Postorder visits 4, 2, 3, 1, which is the order you need when a node must wait for both children, such as a height or a path sum.",
        "DFS traversals is the habit for this shape. Walk every node by finishing one subtree before the other."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "Choose the order: node then children, left then node then right, or children then node.",
        "A parent often needs the postorder pair of answers, such as height if this node is taken and height if it is skipped. Pass the parent value down when the question is about the path from the root."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "Every node is visited once, so the walk is O(n). The stack depth is the height, which is O(n) on a skewed tree and O(log n) on a balanced one."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "A preorder that also expects children to be finished will report a parent before its subtree exists. Use postorder when the node needs both children."
      ]
    }
  ],
  "tree-bfs": [
    {
      "h": "A small input, all the way through",
      "p": [
        "The same tree, level by level. The queue starts with 1. Pop it and push 2 and 3. That finishes level one. Pop 2, push 4, pop 3. That finishes level two. Pop 4. Recording the queue's size at the start of each round keeps the levels separate. The rightmost node of each level is the side view.",
        "BFS and level order is the habit for this shape. A queue visits one level completely before the next."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "Push the root. While the queue is not empty, record its size and pop exactly that many nodes. Those nodes are one level.",
        "Push the children as you pop. The last node of the round is the right side. A column index can be stored beside the node."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "Every node enters and leaves the queue once, so the walk is O(n). The queue holds one level at a time, up to O(n) on the widest row."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Pushing children without recording the queue size mixes two levels into one list. Snapshot the size before the inner loop."
      ]
    }
  ],
  "tree-lca": [
    {
      "h": "A small input, all the way through",
      "p": [
        "Tree 3 with left 5 and right 1, and 5 has children 6 and 2. The lowest ancestor of 6 and 2 is 5, because both sit in 5's subtree and no deeper node covers both. The lowest ancestor of 6 and 1 is 3, because one target is in each child. A search returns a node when it is a target or when both sides report a find.",
        "Lowest common ancestor is the habit for this shape. The deepest node that still sits above both targets."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "If the node is null or is one of the targets, return it.",
        "Ask both children. If both sides return a node, this node is the ancestor. If only one side returns a node, pass that node upward."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "One walk of the nodes that the search touches, O(n) in the worst case. The answers come back up the same calls, so no parent pointers are required."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Returning the first ancestor you see, rather than waiting until both targets have been found in different subtrees, stops too high or too low. Both sides must answer."
      ]
    }
  ],
  "tree-build": [
    {
      "h": "A small input, all the way through",
      "p": [
        "Preorder [1, 2, 4, 3] and inorder [4, 2, 1, 3]. The first preorder value, 1, is the root. Inorder says everything left of 1 is the left subtree, so [4, 2], and the rest is the right. Recurse. A level-order list with nulls rebuilds the same way a queue would walk the tree: the next two entries are the children.",
        "Serialization and construction is the habit for this shape. A traversal, or a flat list, is enough to rebuild the tree."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "The first value of a preorder, or the middle of an inorder span, tells you the root.",
        "Split the remaining values into the left subtree and the right subtree and recurse. A null in a level-order list means that child is missing and its descendants are not in the list."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "Each value is placed once, so construction from traversals is O(n) if the inorder index of each value is stored in a map. A naive scan of inorder at every node is O(n²)."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Using the same index for preorder and inorder swaps the left and right subtrees. The root's inorder position is the cut."
      ]
    }
  ],
  "tree-bst": [
    {
      "h": "A small input, all the way through",
      "p": [
        "Insert 5, then 3, then 7, then 4 into an empty tree. 5 is the root. 3 is smaller and goes left. 7 is larger and goes right. 4 is smaller than 5 but larger than 3, so it becomes 3's right child. Search follows one child. The inorder walk 3, 4, 5, 7 is sorted, which is the check that the whole tree, not just the direct children, is ordered.",
        "Binary search tree is the habit for this shape. Every left value is smaller, and every right value is larger."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "Search and insert follow one child: left when the value is smaller, right when it is larger.",
        "A validity check passes a lo and hi down. Every node must sit strictly inside the range it inherited, not merely on the correct side of its parent."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "Search, insert, and delete follow one path, so they are O(height). A balanced tree is O(log n). A sorted insertion order makes a line and becomes O(n)."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Checking only the parent, and not the inherited lo and hi, accepts a tree where a grandchild is on the correct side of its parent and the wrong side of the root."
      ]
    }
  ],
  "graph-bfs": [
    {
      "h": "A small input, all the way through",
      "p": [
        "Grid of open cells, start at the top-left, goal at the bottom-right, moving in four directions. The queue begins at distance 0. Each popped cell pushes its unvisited neighbors at distance + 1. The first time the goal is popped, that distance is shortest, because a closer path would have been queued earlier.",
        "Breadth-first search is the habit for this shape. The first time a wave reaches a cell, that distance is shortest."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "Push the start at distance 0 and mark it visited when you push, not when you pop, so it is not queued twice.",
        "Pop a cell and push its unvisited neighbors at distance + 1. The first time you pop the goal, stop."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "Each node and each edge is processed once, so an adjacency-list graph is O(nodes + edges). A grid is O(rows · cols)."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Marking a cell when you pop it, instead of when you push it, lets the same cell sit in the queue many times and destroys the shortest-path claim."
      ]
    }
  ],
  "graph-dfs": [
    {
      "h": "A small input, all the way through",
      "p": [
        "Grid with two islands of land. Start a search on the first land cell and mark every land cell you can reach. That is one island. Scan for the next unmarked land cell and start again. A cycle check on a directed graph is the same mark, with a second color for the path you are still on: a neighbor in that color is a back edge.",
        "Connectivity is the habit for this shape. A search marks one whole piece, then starts again on what is left."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "Mark the node, then visit every unmarked neighbor.",
        "Count one component each time you start a search on an unmarked node. A cycle uses a second mark for the current path."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "The same bound as BFS, O(nodes + edges), because each node is marked once and each edge is followed once."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Forgetting the seen mark revisits a neighbor forever. A grid search also has to check the bounds before it looks at a neighbor."
      ]
    }
  ],
  "graph-topo": [
    {
      "h": "A small input, all the way through",
      "p": [
        "Courses 0 → 1 and 0 → 2, meaning 0 must come first. Indegrees: 0 has 0, and 1 and 2 have 1. The queue starts with 0. Pop it and reduce its neighbors. 1 and 2 fall to 0 and join the queue. The order 0, 1, 2 is valid. If a node is never freed, a cycle remains and no full order exists.",
        "Topological sort is the habit for this shape. An order where every prerequisite comes before the thing that needs it."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "Count incoming edges. Queue every node whose count is zero.",
        "Pop a node, append it to the order, and decrease its neighbors. A neighbor that hits zero joins the queue. A short order means a cycle."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "Building the indegrees is O(nodes + edges). The queue then pops each node once. The whole sort is O(nodes + edges)."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Starting the queue with every node, rather than the nodes of indegree zero, emits an order that ignores prerequisites."
      ]
    }
  ],
  "graph-mst": [
    {
      "h": "A small input, all the way through",
      "p": [
        "Edges (0, 1, cost 1), (1, 2, cost 2), (0, 2, cost 4). Sort by cost. Take 0-1. Take 1-2. Skip 0-2 because 0 and 2 are already connected. The cost is 3. Union-find answers \"already connected\" in nearly constant time. A redundant edge is the first edge whose ends share a parent.",
        "Spanning tree and union-find is the habit for this shape. The cheapest edges that connect every node, and the components those edges form."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "Sort edges by weight, or add them in the order the problem gives if they are already sorted.",
        "Add an edge when its ends are in different components, and union those components. Stop when one component remains, or report the edge that fails the test if you are looking for a cycle."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "Sorting the edges is O(E log E). Each union and find is nearly O(1), so Kruskal after the sort is close to linear in the number of edges."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Adding an edge whose ends are already connected creates a cycle and is no longer a tree. The union-find test is the whole point of Kruskal."
      ]
    }
  ],
  "graph-dijkstra": [
    {
      "h": "A small input, all the way through",
      "p": [
        "Edges 0→1 weight 4, 0→2 weight 1, 2→1 weight 1. Distances start at 0 for the source and infinity elsewhere. Expand 0, set 1 to 4 and 2 to 1. The smallest unsettled distance is 2. Expand it, and 1 improves from 4 to 2. Expand 1. Non-negative weights are required, because an expanded node is never retried.",
        "Dijkstra is the habit for this shape. Always expand the unsettled node whose distance is smallest."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "Put the source in a min heap with distance 0.",
        "Pop the smallest distance. If that node was already settled, skip it. Otherwise relax its edges and push the improved distances. Stop when the goal is settled."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "With a binary heap, each edge can cause a push and the cost is O((nodes + edges) log nodes). A decrease-key heap improves the constant factors. Negative weights break the settled-node rule."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Using Dijkstra on a negative edge can settle a node before a cheaper path arrives. Switch to Bellman-Ford when a weight can be negative."
      ]
    }
  ],
  "graph-bellman": [
    {
      "h": "A small input, all the way through",
      "p": [
        "One edge 0→1 weight 1, and 1→2 weight -3, source 0. Relax every edge once: 1 becomes 1. Relax again: 2 becomes 1 + -3 = -2. With no negative cycle the distances settle within n-1 rounds. A further improvement means a cycle can decrease a distance forever. A hop limit stops the relaxations early.",
        "Bellman-Ford is the habit for this shape. Relax every edge, once per hop, and a leftover improvement is a negative cycle."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "Set the source distance to 0 and every other distance to infinity.",
        "Relax every edge once per round, for n - 1 rounds. Run one more round. An update in that round is a negative cycle."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "n - 1 rounds over every edge is O(nodes · edges). That is the price of allowing a negative weight. One extra round detects a negative cycle."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Stopping after one pass relaxes only the direct edges. A path of three edges needs three rounds. And skipping the extra round hides a negative cycle."
      ]
    }
  ],
  "graph-floyd": [
    {
      "h": "A small input, all the way through",
      "p": [
        "Three nodes, edge 0→1 weight 3, 1→2 weight 4, and no direct 0→2. Let every node be a midpoint. When the midpoint is 1, the path 0 to 2 becomes 3+4 = 7, which beats infinity. After every midpoint has had a turn, the table holds the best distance for every pair. A negative number on the diagonal is a negative cycle.",
        "Floyd-Warshall is the habit for this shape. Every node takes a turn as the midpoint of every pair."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "Start from the edge matrix. A missing edge is infinity. The diagonal is 0.",
        "For each midpoint k, and for every pair i, j, replace dist[i][j] when dist[i][k] + dist[k][j] is smaller."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "Three nested loops over the nodes, so O(n³) time and O(n²) memory for the distance table. It is the right tool when you need every pair, not one source."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Iterating the midpoint loop outside the pair loops is required. Updating pairs first and midpoints later uses midpoints that have not finished improving."
      ]
    }
  ],
  "heap-impl": [
    {
      "h": "A small input, all the way through",
      "p": [
        "Push 4, then 1, then 7 into a min heap stored as an array. After 4 the array is [4]. Push 1: [4, 1], then 1 swims past 4, so the array is [1, 4]. Push 7: [1, 4, 7], and 7 does not swim. Pop swaps the root with the last item and sinks it. Parent of index i is (i-1)/2. Children are 2i+1 and 2i+2.",
        "Implementation of a heap is the habit for this shape. A complete tree, stored in an array, that can surface the smallest or largest value."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "Store the heap in an array. The root is index 0.",
        "Push at the end and swim while the node is smaller than its parent, for a min heap. Pop swaps the root with the last item, removes the last item, and sinks the root."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "Swim and sink walk a path of the tree, so push and pop are O(log n). Peek is O(1). Building a heap from an array by sinking from the middle is O(n)."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Sinking by swapping with the larger child in a min heap sends the parent the wrong way. For a min heap, swap with the smaller child."
      ]
    }
  ],
  "heap-topk": [
    {
      "h": "A small input, all the way through",
      "p": [
        "Stream 4, 5, 8, 2 and k = 3. Keep a min heap of the three largest. After 4, 5, 8 the heap is those three and the smallest of them is 4. Then 2 is smaller than 4, so it is ignored. The kth largest so far is the root of that size-k heap. A frequency heap is the same idea with counts instead of raw values.",
        "Top-k elements is the habit for this shape. A heap of size k keeps the values that are still in the running answer."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "Keep a heap whose size never grows past k.",
        "A min heap of size k holds the k largest values seen so far. A new value enters only when it beats the root, and the root leaves."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "A heap of size k makes each of the n values cost O(log k). The whole pass is O(n log k), which beats sorting when k is much smaller than n."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "A max heap of size k tracks the k smallest, not the k largest. Pick the heap direction so the root is the next value you would evict."
      ]
    }
  ],
  "heap-merge": [
    {
      "h": "A small input, all the way through",
      "p": [
        "Lists [1, 4, 5], [1, 3, 4], [2, 6]. The heap starts with the three heads 1, 1, 2. Pop 1 and push that list's next value, 4. Pop the other 1 and push 3. The next pop is 2. Each pop is the smallest remaining head, so the merged row is sorted and you never scan every list from scratch.",
        "Merge k sorted is the habit for this shape. The next value is the smallest head among the lists that still have one."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "Push the head of each non-empty list, together with which list it came from.",
        "Pop the smallest, append it, and push the next value from that same list. Continue until the heap is empty."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "Each of the N values is pushed and popped once. With k lists the heap costs O(log k) per value, so the merge is O(N log k)."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Pushing every element up front is just a sort. Push heads only, and push a list's next value when its head is popped."
      ]
    }
  ],
  "heap-huffman": [
    {
      "h": "A small input, all the way through",
      "p": [
        "Sticks [1, 8, 3, 5]. Join the two smallest, 1 and 3, charge 4, and the pile is [4, 8, 5]. Join 4 and 5, charge 9, and the pile is [8, 9]. Join 8 and 9, charge 17. The total cost is 4+9+17 = 30. A heap keeps the next two smallest at the front. The same bill is the cost of joining ropes or files.",
        "Huffman joining is the habit for this shape. Combine the two smallest pieces, charge their sum, and put the sum back."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "Push every piece into a min heap.",
        "While more than one piece remains, pop two, charge their sum, and push the sum back. The total of the charges is the cost."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "Each join pops twice and pushes once. There are n - 1 joins, each O(log n), so the total is O(n log n)."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Joining the two largest pieces first builds a legal order and the wrong bill. The cost is defined by always joining the two smallest remaining pieces."
      ]
    }
  ],
  "bt-choice": [
    {
      "h": "A small input, all the way through",
      "p": [
        "Subsets of [1, 2]. Start empty. Choose to keep 1, then choose to keep 2: [1, 2]. Undo 2: [1]. Undo 1, then keep only 2: [2]. Undo 2: []. The undo is what makes it backtracking rather than a single path. Permutations swap the choice into the current slot and swap it back. Parentheses add an open or a close only while the counts still allow it.",
        "Choice-based backtracking is the habit for this shape. Try a choice, go deeper, then undo it and try the next choice."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "Choose the next unused candidate and append it to the partial answer.",
        "Recurse. Then remove that choice. Move to the next candidate. Record the partial answer when it is complete."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "The time follows the decision tree. Subsets are O(2ⁿ). Permutations are O(n!). The undo keeps the extra memory to the depth of the recursion, O(n), plus the space of the answers you store."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Forgetting to undo the choice makes every later branch inherit it. The pop after the recursive call is not optional."
      ]
    }
  ],
  "bt-constraint": [
    {
      "h": "A small input, all the way through",
      "p": [
        "Four queens. Place a queen in row 0, column 0. Row 1 cannot use column 0 or the diagonal, so try column 2. Continue. When a row has no legal column, undo the previous queen and try its next column. The constraint is checked before the recursive call, so illegal boards are never explored.",
        "Constraint-based backtracking is the habit for this shape. A choice is legal only when it still satisfies the rule."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "Generate the next candidate the same way.",
        "Before the recursive call, reject a candidate that shares a column, a diagonal, a color, or a sum with the choices already made."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "The same tree, with branches cut when the constraint fails. N queens is still exponential, but the pruning removes most placements before the last row."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Checking the constraint after placing every queen, instead of before the call, still finds the answers and wastes the rows that were already illegal."
      ]
    }
  ],
  "bt-grid": [
    {
      "h": "A small input, all the way through",
      "p": [
        "A maze of open cells. Step down, mark the cell visited, and continue. A dead end returns false, the mark is cleared, and the next direction is tried. Sudoku and word search are the same mark and unmark. The mark is the only thing that stops a path from using a cell twice.",
        "Grid and path backtracking is the habit for this shape. Step to a neighbor, mark the cell, and unmark it on the way back."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "From the current cell, try each neighbor that is in bounds and not marked.",
        "Mark the cell, recurse, then unmark it. The unmark is what lets a different path use the cell later."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "Each path marks cells and unmarks them. A maze can explore a large fraction of the paths through the open cells. The extra memory is the recursion depth, bounded by the number of cells."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Leaving a cell marked after a failed path blocks every later path from using it. Unmark on the way back, including the failure path."
      ]
    }
  ],
  "bt-sequence": [
    {
      "h": "A small input, all the way through",
      "p": [
        "Digits \"23\" on a phone. 2 offers a, b, c and 3 offers d, e, f. Choose a, then d, record \"ad\", undo d, try e, and so on. Expression builders do the same with an operator slot between digits. The sequence is the path from the root of the decision tree to a leaf.",
        "Decision tree and sequences is the habit for this shape. Each step appends the next piece of a string, an expression, or a tree."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "The position in the input decides which choices exist: a digit's letters, an operator, or a cut in a word.",
        "Append the choice, advance the position, recurse, and delete the choice on the way back."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "The branching factor is the number of choices at a position: 3 or 4 phone letters, or a handful of operators. The depth is the length of the input. Store an answer only at the leaves you accept."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Advancing the input index without appending, or appending without advancing, desynchronizes the decision from the string. Both happen together, and both are undone together."
      ]
    }
  ],
  "greedy-intervals": [
    {
      "h": "A small input, all the way through",
      "p": [
        "Intervals [1, 3], [2, 4], [5, 7]. Sort by end. Take [1, 3]. [2, 4] overlaps it, so it is skipped if you are counting non-overlapping meetings. [5, 7] starts after 3, so it is taken. Jump games and taps are the same greed on a line: from the current reach, extend as far as any interval you can still touch.",
        "Intervals and reach is the habit for this shape. Sort by an endpoint, then extend as far as the current choice allows."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "Sort by the endpoint the problem cares about, usually the end, sometimes the start.",
        "Take an interval when it does not conflict with the one you already took, or extend the current reach as far as this interval allows."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "Sorting by an endpoint is O(n log n). The scan that follows is O(n). The proof you need is that taking the earliest end never blocks a better later choice."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Sorting by start when the proof needs the earliest end makes you keep a long interval that blocks two later ones. Match the sort key to the proof."
      ]
    }
  ],
  "greedy-sort": [
    {
      "h": "A small input, all the way through",
      "p": [
        "Items with value and weight, capacity 50, and fractions allowed. Sort by value per weight. Fill the densest item completely, then the next, and split the last one that does not fit. A largest number formed by concatenating integers sorts by which string should come first, comparing a+b with b+a.",
        "Sorting and a local choice is the habit for this shape. Sort by the quantity that the next choice should optimize, then take it."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "Sort by the ratio, the concatenation order, or the other local key.",
        "Take the next item in that order while it still fits. If fractions are allowed, split the first item that does not fit and stop."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "Sorting is O(n log n). The scan is O(n), or O(n log n) again when each comparison of concatenations looks at the strings. A fraction, when it is allowed, happens once at the end."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Sorting numbers numerically and then concatenating is not the largest number. Compare the concatenations a+b and b+a."
      ]
    }
  ],
  "dp-linear": [
    {
      "h": "A small input, all the way through",
      "p": [
        "Climbing 4 stairs, steps of 1 or 2. ways(1) = 1, ways(2) = 2. ways(3) = ways(2)+ways(1) = 3. ways(4) = 3+2 = 5. House robber on [2, 7, 9, 3, 1] stores at each house the better of skipping it or taking it plus the answer from two houses back. Only the last two answers are required.",
        "1D and linear DP is the habit for this shape. The next answer uses the last few answers, stored in a short row."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "Write the answer for the smallest inputs by hand.",
        "Each later index is a sum or a max of the last one or two answers. Keep the whole row only if you need every index later. Otherwise two variables are enough."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "One row of length n is O(n) time. If only the last two answers matter, the extra memory is O(1)."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "A recurrence that reads the answer you just overwrote in the same loop uses one item twice. Walk backward, or keep the previous value in a variable."
      ]
    }
  ],
  "dp-grid": [
    {
      "h": "A small input, all the way through",
      "p": [
        "A 3 by 2 grid of open cells, moving only right or down. The top-left has 1 way. Each other cell adds the ways from the left and from above. The bottom-right ends at 3. A min path sum adds the cell's own cost to the cheaper neighbor. A falling path looks at the three cells above it.",
        "2D and grid DP is the habit for this shape. A cell's answer comes from the cells you could have stepped from."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "Fill the first row and the first column, where only one direction is possible.",
        "Every other cell reads the cells you could have come from, adds its own cost or its own ways, and stores the result."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "A grid of r rows and c columns is O(r · c) time. You can keep one previous row when each cell only reads the current row and the row above, which drops the extra memory to O(c)."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Filling the interior before the first row leaves cells reading an empty neighbor. The edges of the grid have only one legal direction."
      ]
    }
  ],
  "dp-strings": [
    {
      "h": "A small input, all the way through",
      "p": [
        "LCS of \"abcde\" and \"ace\". When the letters match, as the final e does, the answer is 1 plus the LCS of the prefixes without those letters. When they differ, drop one letter or the other and keep the larger. Edit distance pays 1 for a replace, insert, or delete instead of simply dropping. A palindrome span looks at its two ends the same way.",
        "DP on strings is the habit for this shape. Two prefixes, or two ends of one string, share a smaller answer."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "A cell (i, j) is the answer for the first i characters of one string and the first j of the other, or for a span from i to j.",
        "Matching characters extend the smaller answer. Differing characters take the best of the neighboring cells, plus a cost when the problem charges for an edit."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "Two strings of lengths n and m fill an (n+1) by (m+1) table, so the time and the extra memory are O(n · m). A palindrome span on one string is O(n²)."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "A match that adds 1 and still reads the cell in the same row double-counts the character. A match reads the diagonal: both prefixes shorter by one."
      ]
    }
  ],
  "dp-knapsack": [
    {
      "h": "A small input, all the way through",
      "p": [
        "Items weights and values (1, 1), (3, 4), (4, 5), capacity 4. A 0-1 walk updates capacities from high to low so an item is not used twice. Capacity 4 can take the third item for 5, which beats taking the first and the second. Unlimited coins update from low to high, so the same coin can be chosen again.",
        "Knapsack and subset sum is the habit for this shape. Each item is taken or skipped, and the capacity remembers what is still possible."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "Let the capacity axis run from 0 to the limit. Zero capacity holds nothing.",
        "For a 0-1 item, update capacities downward so you read the previous item's answers. For unlimited coins, update upward so the new answer can reuse the item."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "n items and capacity C cost O(n · C) time. The downward 0-1 update can reuse one array of size C. Unlimited coins use the same array updated upward."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Updating a 0-1 capacity from low to high lets the same item be chosen again inside that pass. High to low reads the previous item. Unlimited coins want the opposite direction."
      ]
    }
  ],
  "dp-trees": [
    {
      "h": "A small input, all the way through",
      "p": [
        "Houses in a tree: root 3, left 2, right 3, and the right child has a left 1. Rob the root and you must skip both children, then you may rob the grandchild. Skip the root and you may rob both children. Each node returns both numbers to its parent. Cameras use the same post-order, returning whether the node is uncovered, holding a camera, or already watched.",
        "DP on trees is the habit for this shape. A node returns the answers its parent needs, after both children are known."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "Return from the leaves first. A null child has a known answer, usually 0 or \"already covered\".",
        "Combine the two children into the pair of answers the parent needs: taken or skipped, watched or not. The root's better answer is the result."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "Each node is processed once after its children, so the walk is O(n). The extra memory is the recursion depth."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Returning only the robbed value, and not the skipped value, forces the parent to guess. Return both."
      ]
    }
  ],
  "dp-intervals": [
    {
      "h": "A small input, all the way through",
      "p": [
        "Burst balloons [3, 1, 5] with walls of 1 on the outside. The last balloon in a span is the one you try. If 1 is last between 3 and 5, the coins are 3*1*5 plus the two smaller spans, which are empty. Matrix chain and stick cuts are the same last-split loop. Short spans are filled before long ones, because a long span reads them.",
        "DP on intervals is the habit for this shape. A span is solved by trying the last split inside it."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "Sort the cuts or the dimensions if the problem requires an order. Add the outer walls the recurrence expects.",
        "For a span, try every index that could be the last split. The cost uses the two ends of the span plus the answers of the two smaller spans. Fill short spans first."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "A span of length n tries O(n) splits, and there are O(n²) spans, so the time is O(n³). Matrix chain, balloons, and stick cuts all land on that bound."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Trying splits on a long span before the shorter spans inside it reads answers that are still zero. Increase the span length one step at a time."
      ]
    }
  ],
  "dp-stocks": [
    {
      "h": "A small input, all the way through",
      "p": [
        "Prices [7, 1, 5, 3, 6, 4] and one sale. The lowest price so far becomes 1, and the best profit becomes 5 on the day of price 6. Unlimited sales add every rise: 1 to 5 is 4, and 3 to 6 is 3, total 7. A fee is subtracted on the sell. A cooldown means today's buy may use only the profit from the day before yesterday.",
        "DP on stocks is the habit for this shape. The state is whether you hold a share, and how many sales you have used."
      ]
    },
    {
      "h": "The steps you repeat",
      "p": [
        "Keep a held value and a cash value. Buying spends cash. Selling moves the profit into cash.",
        "One transaction only needs the lowest price so far. A fee is paid on the sell. A cooldown reads the cash from two days ago. k transactions keep one pair of states per trade count."
      ]
    },
    {
      "h": "What it costs",
      "p": [
        "One pass is O(n) for one transaction, unlimited transactions, a fee, or a cooldown. k transactions add a factor of k, so the time is O(n · k)."
      ]
    },
    {
      "h": "A miss this topic is built to catch",
      "p": [
        "Buying and selling on the same day, or buying during a cooldown day, inflates the profit. The state has to remember whether you hold a share and whether yesterday was a sale."
      ]
    }
  ]
};

export const extraChecks: Record<string, Check[]> = {
  "two-pointers": [
    {
      "id": "two-pointers-x2",
      "q": "You are applying Two pointers. Which move matches the method?",
      "choices": [
        "Move the index on the weaker side. That is the only side that can still improve the answer.",
        "Restart from the first index after every comparison",
        "Change both ends, both children, or both choices in the same step",
        "Skip the base case and keep going until the input wraps around"
      ],
      "answer": 0,
      "why": "Move the index on the weaker side. That is the only side that can still improve the answer."
    },
    {
      "id": "two-pointers-x3",
      "q": "Which bound fits Two pointers?",
      "choices": [
        "The method needs a second copy of the input for every index",
        "One pass is O(n) after the row is ordered, and the extra memory is O(1). Sorting, when you need it, is the expensive part at O(n log n).",
        "The work is always constant, no matter how long the input is",
        "Every step restarts from the beginning, so the cost is quadratic by definition"
      ],
      "answer": 1,
      "why": "One pass is O(n) after the row is ordered, and the extra memory is O(1). Sorting, when you need it, is the expensive part at O(n log n)."
    },
    {
      "id": "two-pointers-x4",
      "q": "Which mistake does Two pointers exist to catch?",
      "choices": [
        "Reading the input from left to right",
        "Stopping when the remaining input is empty",
        "Moving both ends after one comparison skips pairs. Move the single end that can still improve the sum, the area, or the match.",
        "Using a variable to hold the answer"
      ],
      "answer": 2,
      "why": "Moving both ends after one comparison skips pairs. Move the single end that can still improve the sum, the area, or the match."
    }
  ],
  "sliding-window": [
    {
      "id": "sliding-window-x2",
      "q": "You are applying Sliding window. Which move matches the method?",
      "choices": [
        "Change both ends, both children, or both choices in the same step",
        "Skip the base case and keep going until the input wraps around",
        "Add the new end and drop whatever falls outside the window.",
        "Restart from the first index after every comparison"
      ],
      "answer": 2,
      "why": "Add the new end and drop whatever falls outside the window."
    },
    {
      "id": "sliding-window-x3",
      "q": "Which bound fits Sliding window?",
      "choices": [
        "The work is always constant, no matter how long the input is",
        "Every step restarts from the beginning, so the cost is quadratic by definition",
        "The method needs a second copy of the input for every index",
        "Each index enters the window once and leaves once, so the whole array is O(n). The counts inside the window are O(1) for a fixed alphabet and O(k) when the window stores arbitrary values."
      ],
      "answer": 3,
      "why": "Each index enters the window once and leaves once, so the whole array is O(n). The counts inside the window are O(1) for a fixed alphabet and O(k) when the window stores arbitrary values."
    },
    {
      "id": "sliding-window-x4",
      "q": "Which mistake does Sliding window exist to catch?",
      "choices": [
        "Recomputing the window from scratch each time throws away the O(n) bound. And a variable window that never shrinks the left end answers a prefix, not a window.",
        "Using a variable to hold the answer",
        "Reading the input from left to right",
        "Stopping when the remaining input is empty"
      ],
      "answer": 0,
      "why": "Recomputing the window from scratch each time throws away the O(n) bound. And a variable window that never shrinks the left end answers a prefix, not a window."
    }
  ],
  "prefix-sums": [
    {
      "id": "prefix-sums-x2",
      "q": "You are applying Prefix sums. Which move matches the method?",
      "choices": [
        "Skip the base case and keep going until the input wraps around",
        "Build the prefix once. Any range is the difference of two prefixes.",
        "Restart from the first index after every comparison",
        "Change both ends, both children, or both choices in the same step"
      ],
      "answer": 1,
      "why": "Build the prefix once. Any range is the difference of two prefixes."
    },
    {
      "id": "prefix-sums-x3",
      "q": "Which bound fits Prefix sums?",
      "choices": [
        "Every step restarts from the beginning, so the cost is quadratic by definition",
        "The method needs a second copy of the input for every index",
        "Building the prefixes is O(n). Each range query after that is O(1). The extra array is O(n), or O(1) if you only need a running total and never look backward.",
        "The work is always constant, no matter how long the input is"
      ],
      "answer": 2,
      "why": "Building the prefixes is O(n). Each range query after that is O(1). The extra array is O(n), or O(1) if you only need a running total and never look backward."
    },
    {
      "id": "prefix-sums-x4",
      "q": "Which mistake does Prefix sums exist to catch?",
      "choices": [
        "Using a variable to hold the answer",
        "Reading the input from left to right",
        "Stopping when the remaining input is empty",
        "Forgetting the empty prefix of 0 makes the range that starts at index 0 a special case you will get wrong. Off-by-one on prefix[l - 1] is the other usual miss."
      ],
      "answer": 3,
      "why": "Forgetting the empty prefix of 0 makes the range that starts at index 0 a special case you will get wrong. Off-by-one on prefix[l - 1] is the other usual miss."
    }
  ],
  "kadane": [
    {
      "id": "kadane-x2",
      "q": "You are applying Kadane’s algorithm. Which move matches the method?",
      "choices": [
        "Change both ends, both children, or both choices in the same step",
        "Skip the base case and keep going until the input wraps around",
        "Extend the current run when it helps. Start a new run when it becomes a burden.",
        "Restart from the first index after every comparison"
      ],
      "answer": 2,
      "why": "Extend the current run when it helps. Start a new run when it becomes a burden."
    },
    {
      "id": "kadane-x3",
      "q": "Which bound fits Kadane’s algorithm?",
      "choices": [
        "The work is always constant, no matter how long the input is",
        "Every step restarts from the beginning, so the cost is quadratic by definition",
        "The method needs a second copy of the input for every index",
        "One pass, O(n) time and O(1) extra memory. The product version stores two running products and is still O(n) and O(1)."
      ],
      "answer": 3,
      "why": "One pass, O(n) time and O(1) extra memory. The product version stores two running products and is still O(n) and O(1)."
    },
    {
      "id": "kadane-x4",
      "q": "Which mistake does Kadane’s algorithm exist to catch?",
      "choices": [
        "Resetting only when the run is negative is right for sums. Forcing a reset on every negative element drops a run that could still recover, and an all-negative array must return the largest value rather than zero unless the problem allows an empty slice.",
        "Using a variable to hold the answer",
        "Reading the input from left to right",
        "Stopping when the remaining input is empty"
      ],
      "answer": 0,
      "why": "Resetting only when the run is negative is right for sums. Forcing a reset on every negative element drops a run that could still recover, and an all-negative array must return the largest value rather than zero unless the problem allows an empty slice."
    }
  ],
  "string-palindrome": [
    {
      "id": "string-palindrome-x2",
      "q": "You are applying Two pointers on a string. Which move matches the method?",
      "choices": [
        "Restart from the first index after every comparison",
        "Change both ends, both children, or both choices in the same step",
        "Skip the base case and keep going until the input wraps around",
        "Compare the ends and walk inward. One mismatch is sometimes allowed."
      ],
      "answer": 3,
      "why": "Compare the ends and walk inward. One mismatch is sometimes allowed."
    },
    {
      "id": "string-palindrome-x3",
      "q": "Which bound fits Two pointers on a string?",
      "choices": [
        "Two ends walk toward the middle once, so a check is O(n). Trying one deletion at the mismatch is still O(n), because each side is scanned a constant number of times.",
        "The work is always constant, no matter how long the input is",
        "Every step restarts from the beginning, so the cost is quadratic by definition",
        "The method needs a second copy of the input for every index"
      ],
      "answer": 0,
      "why": "Two ends walk toward the middle once, so a check is O(n). Trying one deletion at the mismatch is still O(n), because each side is scanned a constant number of times."
    },
    {
      "id": "string-palindrome-x4",
      "q": "Which mistake does Two pointers on a string exist to catch?",
      "choices": [
        "Stopping when the remaining input is empty",
        "Comparing indexes without skipping the characters the problem ignores rejects a palindrome that is valid. Spending the one allowed deletion on both sides at once accepts a string that needed two deletions.",
        "Using a variable to hold the answer",
        "Reading the input from left to right"
      ],
      "answer": 1,
      "why": "Comparing indexes without skipping the characters the problem ignores rejects a palindrome that is valid. Spending the one allowed deletion on both sides at once accepts a string that needed two deletions."
    }
  ],
  "string-windows": [
    {
      "id": "string-windows-x2",
      "q": "You are applying Sliding window on strings. Which move matches the method?",
      "choices": [
        "Change both ends, both children, or both choices in the same step",
        "Skip the base case and keep going until the input wraps around",
        "Keep a count of the characters inside the window and move the ends when the count breaks the rule.",
        "Restart from the first index after every comparison"
      ],
      "answer": 2,
      "why": "Keep a count of the characters inside the window and move the ends when the count breaks the rule."
    },
    {
      "id": "string-windows-x3",
      "q": "Which bound fits Sliding window on strings?",
      "choices": [
        "The work is always constant, no matter how long the input is",
        "Every step restarts from the beginning, so the cost is quadratic by definition",
        "The method needs a second copy of the input for every index",
        "Each character is added once and removed once, so the scan is O(n). Updating a count map is O(1) per step for letters."
      ],
      "answer": 3,
      "why": "Each character is added once and removed once, so the scan is O(n). Updating a count map is O(1) per step for letters."
    },
    {
      "id": "string-windows-x4",
      "q": "Which mistake does Sliding window on strings exist to catch?",
      "choices": [
        "Shrinking the window by only one character when a count is still illegal leaves a bad window in the answer. Keep shrinking while the rule is broken.",
        "Using a variable to hold the answer",
        "Reading the input from left to right",
        "Stopping when the remaining input is empty"
      ],
      "answer": 0,
      "why": "Shrinking the window by only one character when a count is still illegal leaves a bad window in the answer. Keep shrinking while the rule is broken."
    }
  ],
  "binary-search": [
    {
      "id": "binary-search-x2",
      "q": "You are applying Classic binary search. Which move matches the method?",
      "choices": [
        "Restart from the first index after every comparison",
        "Change both ends, both children, or both choices in the same step",
        "Skip the base case and keep going until the input wraps around",
        "Look at the middle and discard the half that cannot hold the target."
      ],
      "answer": 3,
      "why": "Look at the middle and discard the half that cannot hold the target."
    },
    {
      "id": "binary-search-x3",
      "q": "Which bound fits Classic binary search?",
      "choices": [
        "Each step halves the range, so the search is O(log n) and uses O(1) extra memory. The row must already be sorted.",
        "The work is always constant, no matter how long the input is",
        "Every step restarts from the beginning, so the cost is quadratic by definition",
        "The method needs a second copy of the input for every index"
      ],
      "answer": 0,
      "why": "Each step halves the range, so the search is O(log n) and uses O(1) extra memory. The row must already be sorted."
    },
    {
      "id": "binary-search-x4",
      "q": "Which mistake does Classic binary search exist to catch?",
      "choices": [
        "Stopping when the remaining input is empty",
        "Setting mid with (low + high) / 2 is fine in this language for these sizes, but updating low to mid instead of mid + 1 when the middle is too small loops forever on two adjacent indexes.",
        "Using a variable to hold the answer",
        "Reading the input from left to right"
      ],
      "answer": 1,
      "why": "Setting mid with (low + high) / 2 is fine in this language for these sizes, but updating low to mid instead of mid + 1 when the middle is too small loops forever on two adjacent indexes."
    }
  ],
  "bounds": [
    {
      "id": "bounds-x2",
      "q": "You are applying Lower and upper bound. Which move matches the method?",
      "choices": [
        "Change both ends, both children, or both choices in the same step",
        "Skip the base case and keep going until the input wraps around",
        "When the middle qualifies, an earlier index might qualify too.",
        "Restart from the first index after every comparison"
      ],
      "answer": 2,
      "why": "When the middle qualifies, an earlier index might qualify too."
    },
    {
      "id": "bounds-x3",
      "q": "Which bound fits Lower and upper bound?",
      "choices": [
        "The work is always constant, no matter how long the input is",
        "Every step restarts from the beginning, so the cost is quadratic by definition",
        "The method needs a second copy of the input for every index",
        "Still O(log n). You do not stop at the first match, but you still discard half the range every step."
      ],
      "answer": 3,
      "why": "Still O(log n). You do not stop at the first match, but you still discard half the range every step."
    },
    {
      "id": "bounds-x4",
      "q": "Which mistake does Lower and upper bound exist to catch?",
      "choices": [
        "Returning the first middle that matches gives you a 2, not necessarily the first 2 or the last 2. The bound you saved after the loop is the answer.",
        "Using a variable to hold the answer",
        "Reading the input from left to right",
        "Stopping when the remaining input is empty"
      ],
      "answer": 0,
      "why": "Returning the first middle that matches gives you a 2, not necessarily the first 2 or the last 2. The bound you saved after the loop is the answer."
    }
  ],
  "search-answers": [
    {
      "id": "search-answers-x2",
      "q": "You are applying Binary search on the answer. Which move matches the method?",
      "choices": [
        "Change both ends, both children, or both choices in the same step",
        "Skip the base case and keep going until the input wraps around",
        "Search the possible answers. A check tells you whether this candidate is enough.",
        "Restart from the first index after every comparison"
      ],
      "answer": 2,
      "why": "Search the possible answers. A check tells you whether this candidate is enough."
    },
    {
      "id": "search-answers-x3",
      "q": "Which bound fits Binary search on the answer?",
      "choices": [
        "The work is always constant, no matter how long the input is",
        "Every step restarts from the beginning, so the cost is quadratic by definition",
        "The method needs a second copy of the input for every index",
        "If the answer range has width W and the check costs C, the search is O(C log W). The check is usually a linear scan."
      ],
      "answer": 3,
      "why": "If the answer range has width W and the check costs C, the search is O(C log W). The check is usually a linear scan."
    },
    {
      "id": "search-answers-x4",
      "q": "Which mistake does Binary search on the answer exist to catch?",
      "choices": [
        "Searching the array indexes when the thing you can check is a capacity, a speed, or a day count solves a different problem. The search range is the answer space.",
        "Using a variable to hold the answer",
        "Reading the input from left to right",
        "Stopping when the remaining input is empty"
      ],
      "answer": 0,
      "why": "Searching the array indexes when the thing you can check is a capacity, a speed, or a day count solves a different problem. The search range is the answer space."
    }
  ],
  "monotonic-stack": [
    {
      "id": "monotonic-stack-x2",
      "q": "You are applying Monotonic stack. Which move matches the method?",
      "choices": [
        "Skip the base case and keep going until the input wraps around",
        "Keep waiting indexes in order. Pop the ones the current value resolves.",
        "Restart from the first index after every comparison",
        "Change both ends, both children, or both choices in the same step"
      ],
      "answer": 1,
      "why": "Keep waiting indexes in order. Pop the ones the current value resolves."
    },
    {
      "id": "monotonic-stack-x3",
      "q": "Which bound fits Monotonic stack?",
      "choices": [
        "Every step restarts from the beginning, so the cost is quadratic by definition",
        "The method needs a second copy of the input for every index",
        "Each index is pushed once and popped once, so the pass is O(n) even though the inner loop looks nested.",
        "The work is always constant, no matter how long the input is"
      ],
      "answer": 2,
      "why": "Each index is pushed once and popped once, so the pass is O(n) even though the inner loop looks nested."
    },
    {
      "id": "monotonic-stack-x4",
      "q": "Which mistake does Monotonic stack exist to catch?",
      "choices": [
        "Using a variable to hold the answer",
        "Reading the input from left to right",
        "Stopping when the remaining input is empty",
        "Storing values and forgetting indexes loses the distance, which is the actual answer for a span or a warmer day. Push indexes."
      ],
      "answer": 3,
      "why": "Storing values and forgetting indexes loses the distance, which is the actual answer for a span or a warmer day. Push indexes."
    }
  ],
  "parentheses": [
    {
      "id": "parentheses-x2",
      "q": "You are applying Parentheses and scoring. Which move matches the method?",
      "choices": [
        "Skip the base case and keep going until the input wraps around",
        "Push an opener. A closer is valid only when it matches the latest opener.",
        "Restart from the first index after every comparison",
        "Change both ends, both children, or both choices in the same step"
      ],
      "answer": 1,
      "why": "Push an opener. A closer is valid only when it matches the latest opener."
    },
    {
      "id": "parentheses-x3",
      "q": "Which bound fits Parentheses and scoring?",
      "choices": [
        "Every step restarts from the beginning, so the cost is quadratic by definition",
        "The method needs a second copy of the input for every index",
        "One pass, O(n) time, and the stack holds at most O(n) openers.",
        "The work is always constant, no matter how long the input is"
      ],
      "answer": 2,
      "why": "One pass, O(n) time, and the stack holds at most O(n) openers."
    },
    {
      "id": "parentheses-x4",
      "q": "Which mistake does Parentheses and scoring exist to catch?",
      "choices": [
        "Using a variable to hold the answer",
        "Reading the input from left to right",
        "Stopping when the remaining input is empty",
        "A closer that matches some earlier opener, rather than the latest one, is still invalid. The top of the stack is the only legal match."
      ],
      "answer": 3,
      "why": "A closer that matches some earlier opener, rather than the latest one, is still invalid. The top of the stack is the only legal match."
    }
  ],
  "matrix-search": [
    {
      "id": "matrix-search-x2",
      "q": "You are applying Search in a matrix. Which move matches the method?",
      "choices": [
        "Restart from the first index after every comparison",
        "Change both ends, both children, or both choices in the same step",
        "Skip the base case and keep going until the input wraps around",
        "Treat the grid as one sorted row, or start at a corner that can discard a line."
      ],
      "answer": 3,
      "why": "Treat the grid as one sorted row, or start at a corner that can discard a line."
    },
    {
      "id": "matrix-search-x3",
      "q": "Which bound fits Search in a matrix?",
      "choices": [
        "Binary search on a fully sorted grid is O(log(rows · cols)). The corner walk deletes a row or a column each step and is O(rows + cols).",
        "The work is always constant, no matter how long the input is",
        "Every step restarts from the beginning, so the cost is quadratic by definition",
        "The method needs a second copy of the input for every index"
      ],
      "answer": 0,
      "why": "Binary search on a fully sorted grid is O(log(rows · cols)). The corner walk deletes a row or a column each step and is O(rows + cols)."
    },
    {
      "id": "matrix-search-x4",
      "q": "Which mistake does Search in a matrix exist to catch?",
      "choices": [
        "Stopping when the remaining input is empty",
        "Starting at the top-left of a row-and-column-sorted grid cannot discard a row or a column, because both larger and smaller values exist in both directions.",
        "Using a variable to hold the answer",
        "Reading the input from left to right"
      ],
      "answer": 1,
      "why": "Starting at the top-left of a row-and-column-sorted grid cannot discard a row or a column, because both larger and smaller values exist in both directions."
    }
  ],
  "expression-eval": [
    {
      "id": "expression-eval-x2",
      "q": "You are applying Expression evaluation. Which move matches the method?",
      "choices": [
        "Skip the base case and keep going until the input wraps around",
        "A stack holds the number waiting for the next operator, or the result outside a parenthesis.",
        "Restart from the first index after every comparison",
        "Change both ends, both children, or both choices in the same step"
      ],
      "answer": 1,
      "why": "A stack holds the number waiting for the next operator, or the result outside a parenthesis."
    },
    {
      "id": "expression-eval-x3",
      "q": "Which bound fits Expression evaluation?",
      "choices": [
        "Every step restarts from the beginning, so the cost is quadratic by definition",
        "The method needs a second copy of the input for every index",
        "Each character is read once. Nested parentheses add a stack frame per level, so the extra memory is the nesting depth.",
        "The work is always constant, no matter how long the input is"
      ],
      "answer": 2,
      "why": "Each character is read once. Nested parentheses add a stack frame per level, so the extra memory is the nesting depth."
    },
    {
      "id": "expression-eval-x4",
      "q": "Which mistake does Expression evaluation exist to catch?",
      "choices": [
        "Using a variable to hold the answer",
        "Reading the input from left to right",
        "Stopping when the remaining input is empty",
        "Applying every operator immediately makes 3+2*2 into 10. Multiply and divide bind tighter, so they resolve against the last number before a later add."
      ],
      "answer": 3,
      "why": "Applying every operator immediately makes 3+2*2 into 10. Multiply and divide bind tighter, so they resolve against the last number before a later add."
    }
  ],
  "stack-undo": [
    {
      "id": "stack-undo-x2",
      "q": "You are applying Undo on a stack. Which move matches the method?",
      "choices": [
        "Change both ends, both children, or both choices in the same step",
        "Skip the base case and keep going until the input wraps around",
        "Push a character. If it cancels the top, pop instead of keeping both.",
        "Restart from the first index after every comparison"
      ],
      "answer": 2,
      "why": "Push a character. If it cancels the top, pop instead of keeping both."
    },
    {
      "id": "stack-undo-x3",
      "q": "Which bound fits Undo on a stack?",
      "choices": [
        "The work is always constant, no matter how long the input is",
        "Every step restarts from the beginning, so the cost is quadratic by definition",
        "The method needs a second copy of the input for every index",
        "One pass, O(n) time. The stack stores the characters that survive, which is O(n) in the worst case."
      ],
      "answer": 3,
      "why": "One pass, O(n) time. The stack stores the characters that survive, which is O(n) in the worst case."
    },
    {
      "id": "stack-undo-x4",
      "q": "Which mistake does Undo on a stack exist to catch?",
      "choices": [
        "Popping when the stack is empty on a backspace should be ignored, not counted as an error, unless the problem says otherwise. A duplicate removal only cancels the top, not an earlier copy.",
        "Using a variable to hold the answer",
        "Reading the input from left to right",
        "Stopping when the remaining input is empty"
      ],
      "answer": 0,
      "why": "Popping when the stack is empty on a backspace should be ignored, not counted as an error, unless the problem says otherwise. A duplicate removal only cancels the top, not an earlier copy."
    }
  ],
  "stack-design": [
    {
      "id": "stack-design-x2",
      "q": "You are applying Stack design. Which move matches the method?",
      "choices": [
        "Remember an extra value beside each push, or pour one stack into another when the front is needed.",
        "Restart from the first index after every comparison",
        "Change both ends, both children, or both choices in the same step",
        "Skip the base case and keep going until the input wraps around"
      ],
      "answer": 0,
      "why": "Remember an extra value beside each push, or pour one stack into another when the front is needed."
    },
    {
      "id": "stack-design-x3",
      "q": "Which bound fits Stack design?",
      "choices": [
        "The method needs a second copy of the input for every index",
        "Each push and pop is O(1) for a min stack. A queue of two stacks is O(1) per operation on average, because each value is poured from one stack to the other at most once.",
        "The work is always constant, no matter how long the input is",
        "Every step restarts from the beginning, so the cost is quadratic by definition"
      ],
      "answer": 1,
      "why": "Each push and pop is O(1) for a min stack. A queue of two stacks is O(1) per operation on average, because each value is poured from one stack to the other at most once."
    },
    {
      "id": "stack-design-x4",
      "q": "Which mistake does Stack design exist to catch?",
      "choices": [
        "Reading the input from left to right",
        "Stopping when the remaining input is empty",
        "Storing the minimum in a separate variable and updating it on pop loses the previous minimum. The minimum has to travel with the stack.",
        "Using a variable to hold the answer"
      ],
      "answer": 2,
      "why": "Storing the minimum in a separate variable and updating it on pop loses the previous minimum. The minimum has to travel with the stack."
    }
  ],
  "stack-greedy": [
    {
      "id": "stack-greedy-x2",
      "q": "You are applying Stack and a greedy choice. Which move matches the method?",
      "choices": [
        "Pop a larger digit while you still have removals left and a smaller digit is waiting.",
        "Restart from the first index after every comparison",
        "Change both ends, both children, or both choices in the same step",
        "Skip the base case and keep going until the input wraps around"
      ],
      "answer": 0,
      "why": "Pop a larger digit while you still have removals left and a smaller digit is waiting."
    },
    {
      "id": "stack-greedy-x3",
      "q": "Which bound fits Stack and a greedy choice?",
      "choices": [
        "The method needs a second copy of the input for every index",
        "Each character is pushed once and popped at most once, so removing k digits or building the smallest subsequence is O(n).",
        "The work is always constant, no matter how long the input is",
        "Every step restarts from the beginning, so the cost is quadratic by definition"
      ],
      "answer": 1,
      "why": "Each character is pushed once and popped at most once, so removing k digits or building the smallest subsequence is O(n)."
    },
    {
      "id": "stack-greedy-x4",
      "q": "Which mistake does Stack and a greedy choice exist to catch?",
      "choices": [
        "Reading the input from left to right",
        "Stopping when the remaining input is empty",
        "Popping when no removal remains, or when the later digit is larger, makes the number bigger. Pop only while the top is larger and a removal is still available.",
        "Using a variable to hold the answer"
      ],
      "answer": 2,
      "why": "Popping when no removal remains, or when the later digit is larger, makes the number bigger. Pop only while the top is larger and a removal is still available."
    }
  ],
  "stack-recursive": [
    {
      "id": "stack-recursive-x2",
      "q": "You are applying Recursive stack. Which move matches the method?",
      "choices": [
        "Skip the base case and keep going until the input wraps around",
        "Pop the top, recurse on what remains, then decide where that saved value belongs.",
        "Restart from the first index after every comparison",
        "Change both ends, both children, or both choices in the same step"
      ],
      "answer": 1,
      "why": "Pop the top, recurse on what remains, then decide where that saved value belongs."
    },
    {
      "id": "stack-recursive-x3",
      "q": "Which bound fits Recursive stack?",
      "choices": [
        "Every step restarts from the beginning, so the cost is quadratic by definition",
        "The method needs a second copy of the input for every index",
        "Every value is held aside once and inserted once. Reversing is O(n²) if each insert walks to the bottom. The call stack is O(n) deep.",
        "The work is always constant, no matter how long the input is"
      ],
      "answer": 2,
      "why": "Every value is held aside once and inserted once. Reversing is O(n²) if each insert walks to the bottom. The call stack is O(n) deep."
    },
    {
      "id": "stack-recursive-x4",
      "q": "Which mistake does Recursive stack exist to catch?",
      "choices": [
        "Using a variable to hold the answer",
        "Reading the input from left to right",
        "Stopping when the remaining input is empty",
        "Inserting the saved value before the recursive call on the rest reverses nothing. The rest has to be in its final shape first."
      ],
      "answer": 3,
      "why": "Inserting the saved value before the recursive call on the rest reverses nothing. The rest has to be in its final shape first."
    }
  ],
  "circular-queue": [
    {
      "id": "circular-queue-x2",
      "q": "You are applying Circular queue. Which move matches the method?",
      "choices": [
        "Change both ends, both children, or both choices in the same step",
        "Skip the base case and keep going until the input wraps around",
        "A full circle still has no room. An empty circle and a full one must not look the same.",
        "Restart from the first index after every comparison"
      ],
      "answer": 2,
      "why": "A full circle still has no room. An empty circle and a full one must not look the same."
    },
    {
      "id": "circular-queue-x3",
      "q": "Which bound fits Circular queue?",
      "choices": [
        "The work is always constant, no matter how long the input is",
        "Every step restarts from the beginning, so the cost is quadratic by definition",
        "The method needs a second copy of the input for every index",
        "Enqueue and dequeue are O(1). The buffer is the capacity you were given, whether or not it is full."
      ],
      "answer": 3,
      "why": "Enqueue and dequeue are O(1). The buffer is the capacity you were given, whether or not it is full."
    },
    {
      "id": "circular-queue-x4",
      "q": "Which mistake does Circular queue exist to catch?",
      "choices": [
        "Treating front === rear as both empty and full corrupts the ring. Keep a size, or reserve one empty slot, so the two states differ.",
        "Using a variable to hold the answer",
        "Reading the input from left to right",
        "Stopping when the remaining input is empty"
      ],
      "answer": 0,
      "why": "Treating front === rear as both empty and full corrupts the ring. Keep a size, or reserve one empty slot, so the two states differ."
    }
  ],
  "queues": [
    {
      "id": "queues-x2",
      "q": "You are applying Queue simulation. Which move matches the method?",
      "choices": [
        "Change both ends, both children, or both choices in the same step",
        "Skip the base case and keep going until the input wraps around",
        "Take the front. Either that person is done, or they join the rear and wait again.",
        "Restart from the first index after every comparison"
      ],
      "answer": 2,
      "why": "Take the front. Either that person is done, or they join the rear and wait again."
    },
    {
      "id": "queues-x3",
      "q": "Which bound fits Queue simulation?",
      "choices": [
        "The work is always constant, no matter how long the input is",
        "Every step restarts from the beginning, so the cost is quadratic by definition",
        "The method needs a second copy of the input for every index",
        "Each person is moved a limited number of times. Ticket buying is O(sum of tickets). A rotation that stalls is cut off after one full pass of the remaining queue."
      ],
      "answer": 3,
      "why": "Each person is moved a limited number of times. Ticket buying is O(sum of tickets). A rotation that stalls is cut off after one full pass of the remaining queue."
    },
    {
      "id": "queues-x4",
      "q": "Which mistake does Queue simulation exist to catch?",
      "choices": [
        "Serving a person and forgetting to place them at the back when they are not finished drops them from the line. The problem says whether they leave or rotate.",
        "Using a variable to hold the answer",
        "Reading the input from left to right",
        "Stopping when the remaining input is empty"
      ],
      "answer": 0,
      "why": "Serving a person and forgetting to place them at the back when they are not finished drops them from the line. The problem says whether they leave or rotate."
    }
  ],
  "recursion": [
    {
      "id": "recursion-x2",
      "q": "You are applying Linear recursion. Which move matches the method?",
      "choices": [
        "Restart from the first index after every comparison",
        "Change both ends, both children, or both choices in the same step",
        "Skip the base case and keep going until the input wraps around",
        "Shrink the input by one step. Stop when nothing is left to shrink."
      ],
      "answer": 3,
      "why": "Shrink the input by one step. Stop when nothing is left to shrink."
    },
    {
      "id": "recursion-x3",
      "q": "Which bound fits Linear recursion?",
      "choices": [
        "A linear recursion that does O(1) work per call is O(n) time and O(n) stack depth. Tail form can reuse the frame, but the simple version waits for the return.",
        "The work is always constant, no matter how long the input is",
        "Every step restarts from the beginning, so the cost is quadratic by definition",
        "The method needs a second copy of the input for every index"
      ],
      "answer": 0,
      "why": "A linear recursion that does O(1) work per call is O(n) time and O(n) stack depth. Tail form can reuse the frame, but the simple version waits for the return."
    },
    {
      "id": "recursion-x4",
      "q": "Which mistake does Linear recursion exist to catch?",
      "choices": [
        "Stopping when the remaining input is empty",
        "A recursive case that does not shrink the input never hits the base case. And a base case that returns the wrong type, such as null where a number is required, breaks every caller above it.",
        "Using a variable to hold the answer",
        "Reading the input from left to right"
      ],
      "answer": 1,
      "why": "A recursive case that does not shrink the input never hits the base case. And a base case that returns the wrong type, such as null where a number is required, breaks every caller above it."
    }
  ],
  "nonlinear-recursion": [
    {
      "id": "nonlinear-recursion-x2",
      "q": "You are applying Branching recursion. Which move matches the method?",
      "choices": [
        "Skip the base case and keep going until the input wraps around",
        "Each call asks two or more smaller questions, then combines what they return.",
        "Restart from the first index after every comparison",
        "Change both ends, both children, or both choices in the same step"
      ],
      "answer": 1,
      "why": "Each call asks two or more smaller questions, then combines what they return."
    },
    {
      "id": "nonlinear-recursion-x3",
      "q": "Which bound fits Branching recursion?",
      "choices": [
        "Every step restarts from the beginning, so the cost is quadratic by definition",
        "The method needs a second copy of the input for every index",
        "The time follows the recursion tree. Fibonacci without memory is exponential. With a table it becomes O(n). Draw the tree before you store anything, so you know which calls repeat.",
        "The work is always constant, no matter how long the input is"
      ],
      "answer": 2,
      "why": "The time follows the recursion tree. Fibonacci without memory is exponential. With a table it becomes O(n). Draw the tree before you store anything, so you know which calls repeat."
    },
    {
      "id": "nonlinear-recursion-x4",
      "q": "Which mistake does Branching recursion exist to catch?",
      "choices": [
        "Using a variable to hold the answer",
        "Reading the input from left to right",
        "Stopping when the remaining input is empty",
        "Adding the two recursive results when the problem wanted the max, or the max when it wanted the sum, compiles and answers a different question. Name the combine before you code it."
      ],
      "answer": 3,
      "why": "Adding the two recursive results when the problem wanted the max, or the max when it wanted the sum, compiles and answers a different question. Name the combine before you code it."
    }
  ],
  "divide-conquer": [
    {
      "id": "divide-conquer-x2",
      "q": "You are applying Divide and conquer. Which move matches the method?",
      "choices": [
        "Change both ends, both children, or both choices in the same step",
        "Skip the base case and keep going until the input wraps around",
        "Halve the work, solve both halves, and merge the results on the way back.",
        "Restart from the first index after every comparison"
      ],
      "answer": 2,
      "why": "Halve the work, solve both halves, and merge the results on the way back."
    },
    {
      "id": "divide-conquer-x3",
      "q": "Which bound fits Divide and conquer?",
      "choices": [
        "The work is always constant, no matter how long the input is",
        "Every step restarts from the beginning, so the cost is quadratic by definition",
        "The method needs a second copy of the input for every index",
        "A merge sort is O(n log n) time and O(n) extra memory for the merged runs. Halving is the log factor. The merge is the linear work at each level."
      ],
      "answer": 3,
      "why": "A merge sort is O(n log n) time and O(n) extra memory for the merged runs. Halving is the log factor. The merge is the linear work at each level."
    },
    {
      "id": "divide-conquer-x4",
      "q": "Which mistake does Divide and conquer exist to catch?",
      "choices": [
        "Merging by concatenation without taking the smaller head leaves the halves sorted and the whole array not. The combine step is the algorithm.",
        "Using a variable to hold the answer",
        "Reading the input from left to right",
        "Stopping when the remaining input is empty"
      ],
      "answer": 0,
      "why": "Merging by concatenation without taking the smaller head leaves the halves sorted and the whole array not. The combine step is the algorithm."
    }
  ],
  "recursion-links": [
    {
      "id": "recursion-links-x2",
      "q": "You are applying Recursion on a list or a stack. Which move matches the method?",
      "choices": [
        "Skip the base case and keep going until the input wraps around",
        "The first or last element waits outside the call. The rest of the structure is the smaller problem.",
        "Restart from the first index after every comparison",
        "Change both ends, both children, or both choices in the same step"
      ],
      "answer": 1,
      "why": "The first or last element waits outside the call. The rest of the structure is the smaller problem."
    },
    {
      "id": "recursion-links-x3",
      "q": "Which bound fits Recursion on a list or a stack?",
      "choices": [
        "Every step restarts from the beginning, so the cost is quadratic by definition",
        "The method needs a second copy of the input for every index",
        "One call per node is O(n) time. The depth is the length of the chain, so a long list can overflow the call stack even though the work is linear.",
        "The work is always constant, no matter how long the input is"
      ],
      "answer": 2,
      "why": "One call per node is O(n) time. The depth is the length of the chain, so a long list can overflow the call stack even though the work is linear."
    },
    {
      "id": "recursion-links-x4",
      "q": "Which mistake does Recursion on a list or a stack exist to catch?",
      "choices": [
        "Using a variable to hold the answer",
        "Reading the input from left to right",
        "Stopping when the remaining input is empty",
        "Attaching the saved node before the recursive call walks off the old order. Wait for the smaller chain to come back."
      ],
      "answer": 3,
      "why": "Attaching the saved node before the recursive call walks off the old order. Wait for the smaller chain to come back."
    }
  ],
  "subsequences": [
    {
      "id": "subsequences-x2",
      "q": "You are applying Subsequences. Which move matches the method?",
      "choices": [
        "At each index, branch into skip and keep, then stop at the end of the array.",
        "Restart from the first index after every comparison",
        "Change both ends, both children, or both choices in the same step",
        "Skip the base case and keep going until the input wraps around"
      ],
      "answer": 0,
      "why": "At each index, branch into skip and keep, then stop at the end of the array."
    },
    {
      "id": "subsequences-x3",
      "q": "Which bound fits Subsequences?",
      "choices": [
        "The method needs a second copy of the input for every index",
        "Keeping or skipping each element is 2ⁿ leaves. Pruning by a target, or building the answer only when the sum matches, cuts branches but the worst case stays exponential.",
        "The work is always constant, no matter how long the input is",
        "Every step restarts from the beginning, so the cost is quadratic by definition"
      ],
      "answer": 1,
      "why": "Keeping or skipping each element is 2ⁿ leaves. Pruning by a target, or building the answer only when the sum matches, cuts branches but the worst case stays exponential."
    },
    {
      "id": "subsequences-x4",
      "q": "Which mistake does Subsequences exist to catch?",
      "choices": [
        "Reading the input from left to right",
        "Stopping when the remaining input is empty",
        "A subsequence does not have to be contiguous. If you also require the kept values to sit next to each other, you have switched to a substring or a subarray.",
        "Using a variable to hold the answer"
      ],
      "answer": 2,
      "why": "A subsequence does not have to be contiguous. If you also require the kept values to sit next to each other, you have switched to a substring or a subarray."
    }
  ],
  "ll-basics": [
    {
      "id": "ll-basics-x2",
      "q": "You are applying Basic operations. Which move matches the method?",
      "choices": [
        "Restart from the first index after every comparison",
        "Change both ends, both children, or both choices in the same step",
        "Skip the base case and keep going until the input wraps around",
        "Rewire the one link that touches the node you add or remove."
      ],
      "answer": 3,
      "why": "Rewire the one link that touches the node you add or remove."
    },
    {
      "id": "ll-basics-x3",
      "q": "Which bound fits Basic operations?",
      "choices": [
        "A head change is O(1). Finding the node before index i or before the tail is O(n). You cannot jump to the middle.",
        "The work is always constant, no matter how long the input is",
        "Every step restarts from the beginning, so the cost is quadratic by definition",
        "The method needs a second copy of the input for every index"
      ],
      "answer": 0,
      "why": "A head change is O(1). Finding the node before index i or before the tail is O(n). You cannot jump to the middle."
    },
    {
      "id": "ll-basics-x4",
      "q": "Which mistake does Basic operations exist to catch?",
      "choices": [
        "Stopping when the remaining input is empty",
        "Rewiring current.next without holding the node before it drops the head of the chain on the floor. Stop one node early.",
        "Using a variable to hold the answer",
        "Reading the input from left to right"
      ],
      "answer": 1,
      "why": "Rewiring current.next without holding the node before it drops the head of the chain on the floor. Stop one node early."
    }
  ],
  "ll-pointers": [
    {
      "id": "ll-pointers-x2",
      "q": "You are applying Fast and slow pointers. Which move matches the method?",
      "choices": [
        "Skip the base case and keep going until the input wraps around",
        "The fast walk finds a cycle, the middle, or a node counted from the end.",
        "Restart from the first index after every comparison",
        "Change both ends, both children, or both choices in the same step"
      ],
      "answer": 1,
      "why": "The fast walk finds a cycle, the middle, or a node counted from the end."
    },
    {
      "id": "ll-pointers-x3",
      "q": "Which bound fits Fast and slow pointers?",
      "choices": [
        "Every step restarts from the beginning, so the cost is quadratic by definition",
        "The method needs a second copy of the input for every index",
        "Both walks together visit each node a constant number of times, so the pass is O(n) and the extra memory is O(1).",
        "The work is always constant, no matter how long the input is"
      ],
      "answer": 2,
      "why": "Both walks together visit each node a constant number of times, so the pass is O(n) and the extra memory is O(1)."
    },
    {
      "id": "ll-pointers-x4",
      "q": "Which mistake does Fast and slow pointers exist to catch?",
      "choices": [
        "Using a variable to hold the answer",
        "Reading the input from left to right",
        "Stopping when the remaining input is empty",
        "Moving fast by two without a null check on fast.next crashes at the end of an even-length chain. Check fast and fast.next before the double step."
      ],
      "answer": 3,
      "why": "Moving fast by two without a null check on fast.next crashes at the end of an even-length chain. Check fast and fast.next before the double step."
    }
  ],
  "ll-reversal": [
    {
      "id": "ll-reversal-x2",
      "q": "You are applying Reversal pattern. Which move matches the method?",
      "choices": [
        "Skip the base case and keep going until the input wraps around",
        "Keep the node before the stretch, reverse inside it, and point the saved node at the new front.",
        "Restart from the first index after every comparison",
        "Change both ends, both children, or both choices in the same step"
      ],
      "answer": 1,
      "why": "Keep the node before the stretch, reverse inside it, and point the saved node at the new front."
    },
    {
      "id": "ll-reversal-x3",
      "q": "Which bound fits Reversal pattern?",
      "choices": [
        "Every step restarts from the beginning, so the cost is quadratic by definition",
        "The method needs a second copy of the input for every index",
        "Reversing a stretch visits each node in it once, so it is O(n) and O(1) extra memory besides the three walking pointers.",
        "The work is always constant, no matter how long the input is"
      ],
      "answer": 2,
      "why": "Reversing a stretch visits each node in it once, so it is O(n) and O(1) extra memory besides the three walking pointers."
    },
    {
      "id": "ll-reversal-x4",
      "q": "Which mistake does Reversal pattern exist to catch?",
      "choices": [
        "Using a variable to hold the answer",
        "Reading the input from left to right",
        "Stopping when the remaining input is empty",
        "Overwriting current.next before saving it loses the rest of the chain. The saved next is the only way forward."
      ],
      "answer": 3,
      "why": "Overwriting current.next before saving it loses the rest of the chain. The saved next is the only way forward."
    }
  ],
  "ll-merge": [
    {
      "id": "ll-merge-x2",
      "q": "You are applying Merge / sort. Which move matches the method?",
      "choices": [
        "A list sort is a merge sort: cut at the middle, sort both sides, then merge.",
        "Restart from the first index after every comparison",
        "Change both ends, both children, or both choices in the same step",
        "Skip the base case and keep going until the input wraps around"
      ],
      "answer": 0,
      "why": "A list sort is a merge sort: cut at the middle, sort both sides, then merge."
    },
    {
      "id": "ll-merge-x3",
      "q": "Which bound fits Merge / sort?",
      "choices": [
        "The method needs a second copy of the input for every index",
        "Merging two chains is O(n). Merge sort is O(n log n) comparisons and O(log n) stack depth for the splits.",
        "The work is always constant, no matter how long the input is",
        "Every step restarts from the beginning, so the cost is quadratic by definition"
      ],
      "answer": 1,
      "why": "Merging two chains is O(n). Merge sort is O(n log n) comparisons and O(log n) stack depth for the splits."
    },
    {
      "id": "ll-merge-x4",
      "q": "Which mistake does Merge / sort exist to catch?",
      "choices": [
        "Reading the input from left to right",
        "Stopping when the remaining input is empty",
        "Cutting a chain for merge sort without remembering the node before the cut leaves the left half still attached to the right. Sever the link.",
        "Using a variable to hold the answer"
      ],
      "answer": 2,
      "why": "Cutting a chain for merge sort without remembering the node before the cut leaves the left half still attached to the right. Sever the link."
    }
  ],
  "ll-stack-map": [
    {
      "id": "ll-stack-map-x2",
      "q": "You are applying Linked list with a stack or map. Which move matches the method?",
      "choices": [
        "Digits, a random pointer, or the next greater value need memory of earlier nodes.",
        "Restart from the first index after every comparison",
        "Change both ends, both children, or both choices in the same step",
        "Skip the base case and keep going until the input wraps around"
      ],
      "answer": 0,
      "why": "Digits, a random pointer, or the next greater value need memory of earlier nodes."
    },
    {
      "id": "ll-stack-map-x3",
      "q": "Which bound fits Linked list with a stack or map?",
      "choices": [
        "The method needs a second copy of the input for every index",
        "Adding two numbers is O(n). Copying a list with random pointers is O(n) time and O(n) map space, or O(1) extra space if you weave the copies between the originals and then unweave them.",
        "The work is always constant, no matter how long the input is",
        "Every step restarts from the beginning, so the cost is quadratic by definition"
      ],
      "answer": 1,
      "why": "Adding two numbers is O(n). Copying a list with random pointers is O(n) time and O(n) map space, or O(1) extra space if you weave the copies between the originals and then unweave them."
    },
    {
      "id": "ll-stack-map-x4",
      "q": "Which mistake does Linked list with a stack or map exist to catch?",
      "choices": [
        "Reading the input from left to right",
        "Stopping when the remaining input is empty",
        "Wiring the random pointer during the first copy, before every node has a copy, points at a node you have not created. Copy all the nodes, then wire.",
        "Using a variable to hold the answer"
      ],
      "answer": 2,
      "why": "Wiring the random pointer during the first copy, before every node has a copy, points at a node you have not created. Copy all the nodes, then wire."
    }
  ],
  "dll-basics": [
    {
      "id": "dll-basics-x2",
      "q": "You are applying Basic DLL operations. Which move matches the method?",
      "choices": [
        "Change both ends, both children, or both choices in the same step",
        "Skip the base case and keep going until the input wraps around",
        "Every insert and delete updates both neighbors, or the head and the tail.",
        "Restart from the first index after every comparison"
      ],
      "answer": 2,
      "why": "Every insert and delete updates both neighbors, or the head and the tail."
    },
    {
      "id": "dll-basics-x3",
      "q": "Which bound fits Basic DLL operations?",
      "choices": [
        "The work is always constant, no matter how long the input is",
        "Every step restarts from the beginning, so the cost is quadratic by definition",
        "The method needs a second copy of the input for every index",
        "A known node is inserted or deleted in O(1), because both neighbors are reachable. Finding the node is still O(n)."
      ],
      "answer": 3,
      "why": "A known node is inserted or deleted in O(1), because both neighbors are reachable. Finding the node is still O(n)."
    },
    {
      "id": "dll-basics-x4",
      "q": "Which mistake does Basic DLL operations exist to catch?",
      "choices": [
        "Updating next and forgetting prev makes the reverse walk skip or loop. Both directions change on every insert and delete.",
        "Using a variable to hold the answer",
        "Reading the input from left to right",
        "Stopping when the remaining input is empty"
      ],
      "answer": 0,
      "why": "Updating next and forgetting prev makes the reverse walk skip or loop. Both directions change on every insert and delete."
    }
  ],
  "dll-reorder": [
    {
      "id": "dll-reorder-x2",
      "q": "You are applying Merge / sort / reorder. Which move matches the method?",
      "choices": [
        "Skip the base case and keep going until the input wraps around",
        "When you move a node, set both next and prev, or the chain breaks in one direction.",
        "Restart from the first index after every comparison",
        "Change both ends, both children, or both choices in the same step"
      ],
      "answer": 1,
      "why": "When you move a node, set both next and prev, or the chain breaks in one direction."
    },
    {
      "id": "dll-reorder-x3",
      "q": "Which bound fits Merge / sort / reorder?",
      "choices": [
        "Every step restarts from the beginning, so the cost is quadratic by definition",
        "The method needs a second copy of the input for every index",
        "A rotation or a reorder walks the chain a constant number of times, so it is O(n). The back-links do not change that. They change which end you can start from.",
        "The work is always constant, no matter how long the input is"
      ],
      "answer": 2,
      "why": "A rotation or a reorder walks the chain a constant number of times, so it is O(n). The back-links do not change that. They change which end you can start from."
    },
    {
      "id": "dll-reorder-x4",
      "q": "Which mistake does Merge / sort / reorder exist to catch?",
      "choices": [
        "Using a variable to hold the answer",
        "Reading the input from left to right",
        "Stopping when the remaining input is empty",
        "Rotating by k without reducing k modulo the length walks off the end or spins. The useful shift is k mod n."
      ],
      "answer": 3,
      "why": "Rotating by k without reducing k modulo the length walks off the end or spins. The useful shift is k mod n."
    }
  ],
  "hash-frequency": [
    {
      "id": "hash-frequency-x2",
      "q": "You are applying Frequency map. Which move matches the method?",
      "choices": [
        "Change both ends, both children, or both choices in the same step",
        "Skip the base case and keep going until the input wraps around",
        "A map from value to count turns a nested scan into one pass plus a pass over the counts.",
        "Restart from the first index after every comparison"
      ],
      "answer": 2,
      "why": "A map from value to count turns a nested scan into one pass plus a pass over the counts."
    },
    {
      "id": "hash-frequency-x3",
      "q": "Which bound fits Frequency map?",
      "choices": [
        "The work is always constant, no matter how long the input is",
        "Every step restarts from the beginning, so the cost is quadratic by definition",
        "The method needs a second copy of the input for every index",
        "Counting is O(n). Reading the map is proportional to the number of distinct values. Expected time per map operation is constant."
      ],
      "answer": 3,
      "why": "Counting is O(n). Reading the map is proportional to the number of distinct values. Expected time per map operation is constant."
    },
    {
      "id": "hash-frequency-x4",
      "q": "Which mistake does Frequency map exist to catch?",
      "choices": [
        "A count of zero and a missing key are different only if you ask the map the wrong question. Decide whether absence means zero before you query it.",
        "Using a variable to hold the answer",
        "Reading the input from left to right",
        "Stopping when the remaining input is empty"
      ],
      "answer": 0,
      "why": "A count of zero and a missing key are different only if you ask the map the wrong question. Decide whether absence means zero before you query it."
    }
  ],
  "hash-prefix": [
    {
      "id": "hash-prefix-x2",
      "q": "You are applying Prefix sum with a map. Which move matches the method?",
      "choices": [
        "Skip the base case and keep going until the input wraps around",
        "If the current prefix minus k was seen before, each of those earlier prefixes is one slice.",
        "Restart from the first index after every comparison",
        "Change both ends, both children, or both choices in the same step"
      ],
      "answer": 1,
      "why": "If the current prefix minus k was seen before, each of those earlier prefixes is one slice."
    },
    {
      "id": "hash-prefix-x3",
      "q": "Which bound fits Prefix sum with a map?",
      "choices": [
        "Every step restarts from the beginning, so the cost is quadratic by definition",
        "The method needs a second copy of the input for every index",
        "One pass and a map, so expected O(n) time and O(n) extra memory for the prefixes.",
        "The work is always constant, no matter how long the input is"
      ],
      "answer": 2,
      "why": "One pass and a map, so expected O(n) time and O(n) extra memory for the prefixes."
    },
    {
      "id": "hash-prefix-x4",
      "q": "Which mistake does Prefix sum with a map exist to catch?",
      "choices": [
        "Using a variable to hold the answer",
        "Reading the input from left to right",
        "Stopping when the remaining input is empty",
        "Recording the current prefix before you look up sum - k counts a slice that has not finished. Look up first, then store."
      ],
      "answer": 3,
      "why": "Recording the current prefix before you look up sum - k counts a slice that has not finished. Look up first, then store."
    }
  ],
  "tree-dfs": [
    {
      "id": "tree-dfs-x2",
      "q": "You are applying DFS traversals. Which move matches the method?",
      "choices": [
        "A visit order, a path sum, a mirrored tree, or a depth measured along the longest branch.",
        "Restart from the first index after every comparison",
        "Change both ends, both children, or both choices in the same step",
        "Skip the base case and keep going until the input wraps around"
      ],
      "answer": 0,
      "why": "A visit order, a path sum, a mirrored tree, or a depth measured along the longest branch."
    },
    {
      "id": "tree-dfs-x3",
      "q": "Which bound fits DFS traversals?",
      "choices": [
        "The method needs a second copy of the input for every index",
        "Every node is visited once, so the walk is O(n). The stack depth is the height, which is O(n) on a skewed tree and O(log n) on a balanced one.",
        "The work is always constant, no matter how long the input is",
        "Every step restarts from the beginning, so the cost is quadratic by definition"
      ],
      "answer": 1,
      "why": "Every node is visited once, so the walk is O(n). The stack depth is the height, which is O(n) on a skewed tree and O(log n) on a balanced one."
    },
    {
      "id": "tree-dfs-x4",
      "q": "Which mistake does DFS traversals exist to catch?",
      "choices": [
        "Reading the input from left to right",
        "Stopping when the remaining input is empty",
        "A preorder that also expects children to be finished will report a parent before its subtree exists. Use postorder when the node needs both children.",
        "Using a variable to hold the answer"
      ],
      "answer": 2,
      "why": "A preorder that also expects children to be finished will report a parent before its subtree exists. Use postorder when the node needs both children."
    }
  ],
  "tree-bfs": [
    {
      "id": "tree-bfs-x2",
      "q": "You are applying BFS and level order. Which move matches the method?",
      "choices": [
        "A level, a side view, a column, or the widest row.",
        "Restart from the first index after every comparison",
        "Change both ends, both children, or both choices in the same step",
        "Skip the base case and keep going until the input wraps around"
      ],
      "answer": 0,
      "why": "A level, a side view, a column, or the widest row."
    },
    {
      "id": "tree-bfs-x3",
      "q": "Which bound fits BFS and level order?",
      "choices": [
        "The method needs a second copy of the input for every index",
        "Every node enters and leaves the queue once, so the walk is O(n). The queue holds one level at a time, up to O(n) on the widest row.",
        "The work is always constant, no matter how long the input is",
        "Every step restarts from the beginning, so the cost is quadratic by definition"
      ],
      "answer": 1,
      "why": "Every node enters and leaves the queue once, so the walk is O(n). The queue holds one level at a time, up to O(n) on the widest row."
    },
    {
      "id": "tree-bfs-x4",
      "q": "Which mistake does BFS and level order exist to catch?",
      "choices": [
        "Reading the input from left to right",
        "Stopping when the remaining input is empty",
        "Pushing children without recording the queue size mixes two levels into one list. Snapshot the size before the inner loop.",
        "Using a variable to hold the answer"
      ],
      "answer": 2,
      "why": "Pushing children without recording the queue size mixes two levels into one list. Snapshot the size before the inner loop."
    }
  ],
  "tree-lca": [
    {
      "id": "tree-lca-x2",
      "q": "You are applying Lowest common ancestor. Which move matches the method?",
      "choices": [
        "Two nodes, and the question is which ancestor covers both.",
        "Restart from the first index after every comparison",
        "Change both ends, both children, or both choices in the same step",
        "Skip the base case and keep going until the input wraps around"
      ],
      "answer": 0,
      "why": "Two nodes, and the question is which ancestor covers both."
    },
    {
      "id": "tree-lca-x3",
      "q": "Which bound fits Lowest common ancestor?",
      "choices": [
        "The method needs a second copy of the input for every index",
        "One walk of the nodes that the search touches, O(n) in the worst case. The answers come back up the same calls, so no parent pointers are required.",
        "The work is always constant, no matter how long the input is",
        "Every step restarts from the beginning, so the cost is quadratic by definition"
      ],
      "answer": 1,
      "why": "One walk of the nodes that the search touches, O(n) in the worst case. The answers come back up the same calls, so no parent pointers are required."
    },
    {
      "id": "tree-lca-x4",
      "q": "Which mistake does Lowest common ancestor exist to catch?",
      "choices": [
        "Reading the input from left to right",
        "Stopping when the remaining input is empty",
        "Returning the first ancestor you see, rather than waiting until both targets have been found in different subtrees, stops too high or too low. Both sides must answer.",
        "Using a variable to hold the answer"
      ],
      "answer": 2,
      "why": "Returning the first ancestor you see, rather than waiting until both targets have been found in different subtrees, stops too high or too low. Both sides must answer."
    }
  ],
  "tree-build": [
    {
      "id": "tree-build-x2",
      "q": "You are applying Serialization and construction. Which move matches the method?",
      "choices": [
        "Change both ends, both children, or both choices in the same step",
        "Skip the base case and keep going until the input wraps around",
        "Invert, flatten, or rebuild a tree from the walks that recorded it.",
        "Restart from the first index after every comparison"
      ],
      "answer": 2,
      "why": "Invert, flatten, or rebuild a tree from the walks that recorded it."
    },
    {
      "id": "tree-build-x3",
      "q": "Which bound fits Serialization and construction?",
      "choices": [
        "The work is always constant, no matter how long the input is",
        "Every step restarts from the beginning, so the cost is quadratic by definition",
        "The method needs a second copy of the input for every index",
        "Each value is placed once, so construction from traversals is O(n) if the inorder index of each value is stored in a map. A naive scan of inorder at every node is O(n²)."
      ],
      "answer": 3,
      "why": "Each value is placed once, so construction from traversals is O(n) if the inorder index of each value is stored in a map. A naive scan of inorder at every node is O(n²)."
    },
    {
      "id": "tree-build-x4",
      "q": "Which mistake does Serialization and construction exist to catch?",
      "choices": [
        "Using the same index for preorder and inorder swaps the left and right subtrees. The root's inorder position is the cut.",
        "Using a variable to hold the answer",
        "Reading the input from left to right",
        "Stopping when the remaining input is empty"
      ],
      "answer": 0,
      "why": "Using the same index for preorder and inorder swaps the left and right subtrees. The root's inorder position is the cut."
    }
  ],
  "tree-bst": [
    {
      "id": "tree-bst-x2",
      "q": "You are applying Binary search tree. Which move matches the method?",
      "choices": [
        "Search, insert, delete, the kth smallest, or a check that the ordering holds for the whole subtree.",
        "Restart from the first index after every comparison",
        "Change both ends, both children, or both choices in the same step",
        "Skip the base case and keep going until the input wraps around"
      ],
      "answer": 0,
      "why": "Search, insert, delete, the kth smallest, or a check that the ordering holds for the whole subtree."
    },
    {
      "id": "tree-bst-x3",
      "q": "Which bound fits Binary search tree?",
      "choices": [
        "The method needs a second copy of the input for every index",
        "Search, insert, and delete follow one path, so they are O(height). A balanced tree is O(log n). A sorted insertion order makes a line and becomes O(n).",
        "The work is always constant, no matter how long the input is",
        "Every step restarts from the beginning, so the cost is quadratic by definition"
      ],
      "answer": 1,
      "why": "Search, insert, and delete follow one path, so they are O(height). A balanced tree is O(log n). A sorted insertion order makes a line and becomes O(n)."
    },
    {
      "id": "tree-bst-x4",
      "q": "Which mistake does Binary search tree exist to catch?",
      "choices": [
        "Reading the input from left to right",
        "Stopping when the remaining input is empty",
        "Checking only the parent, and not the inherited lo and hi, accepts a tree where a grandchild is on the correct side of its parent and the wrong side of the root.",
        "Using a variable to hold the answer"
      ],
      "answer": 2,
      "why": "Checking only the parent, and not the inherited lo and hi, accepts a tree where a grandchild is on the correct side of its parent and the wrong side of the root."
    }
  ],
  "graph-bfs": [
    {
      "id": "graph-bfs-x2",
      "q": "You are applying Breadth-first search. Which move matches the method?",
      "choices": [
        "Restart from the first index after every comparison",
        "Change both ends, both children, or both choices in the same step",
        "Skip the base case and keep going until the input wraps around",
        "An unweighted shortest path, a rotting process, or a ladder of one-step changes."
      ],
      "answer": 3,
      "why": "An unweighted shortest path, a rotting process, or a ladder of one-step changes."
    },
    {
      "id": "graph-bfs-x3",
      "q": "Which bound fits Breadth-first search?",
      "choices": [
        "Each node and each edge is processed once, so an adjacency-list graph is O(nodes + edges). A grid is O(rows · cols).",
        "The work is always constant, no matter how long the input is",
        "Every step restarts from the beginning, so the cost is quadratic by definition",
        "The method needs a second copy of the input for every index"
      ],
      "answer": 0,
      "why": "Each node and each edge is processed once, so an adjacency-list graph is O(nodes + edges). A grid is O(rows · cols)."
    },
    {
      "id": "graph-bfs-x4",
      "q": "Which mistake does Breadth-first search exist to catch?",
      "choices": [
        "Stopping when the remaining input is empty",
        "Marking a cell when you pop it, instead of when you push it, lets the same cell sit in the queue many times and destroys the shortest-path claim.",
        "Using a variable to hold the answer",
        "Reading the input from left to right"
      ],
      "answer": 1,
      "why": "Marking a cell when you pop it, instead of when you push it, lets the same cell sit in the queue many times and destroys the shortest-path claim."
    }
  ],
  "graph-dfs": [
    {
      "id": "graph-dfs-x2",
      "q": "You are applying Connectivity. Which move matches the method?",
      "choices": [
        "Restart from the first index after every comparison",
        "Change both ends, both children, or both choices in the same step",
        "Skip the base case and keep going until the input wraps around",
        "Islands, a cycle, a bridge, or a region that can reach the border."
      ],
      "answer": 3,
      "why": "Islands, a cycle, a bridge, or a region that can reach the border."
    },
    {
      "id": "graph-dfs-x3",
      "q": "Which bound fits Connectivity?",
      "choices": [
        "The same bound as BFS, O(nodes + edges), because each node is marked once and each edge is followed once.",
        "The work is always constant, no matter how long the input is",
        "Every step restarts from the beginning, so the cost is quadratic by definition",
        "The method needs a second copy of the input for every index"
      ],
      "answer": 0,
      "why": "The same bound as BFS, O(nodes + edges), because each node is marked once and each edge is followed once."
    },
    {
      "id": "graph-dfs-x4",
      "q": "Which mistake does Connectivity exist to catch?",
      "choices": [
        "Stopping when the remaining input is empty",
        "Forgetting the seen mark revisits a neighbor forever. A grid search also has to check the bounds before it looks at a neighbor.",
        "Using a variable to hold the answer",
        "Reading the input from left to right"
      ],
      "answer": 1,
      "why": "Forgetting the seen mark revisits a neighbor forever. A grid search also has to check the bounds before it looks at a neighbor."
    }
  ],
  "graph-topo": [
    {
      "id": "graph-topo-x2",
      "q": "You are applying Topological sort. Which move matches the method?",
      "choices": [
        "Change both ends, both children, or both choices in the same step",
        "Skip the base case and keep going until the input wraps around",
        "A course order, a recipe that depends on another recipe, or letters sorted by the first difference.",
        "Restart from the first index after every comparison"
      ],
      "answer": 2,
      "why": "A course order, a recipe that depends on another recipe, or letters sorted by the first difference."
    },
    {
      "id": "graph-topo-x3",
      "q": "Which bound fits Topological sort?",
      "choices": [
        "The work is always constant, no matter how long the input is",
        "Every step restarts from the beginning, so the cost is quadratic by definition",
        "The method needs a second copy of the input for every index",
        "Building the indegrees is O(nodes + edges). The queue then pops each node once. The whole sort is O(nodes + edges)."
      ],
      "answer": 3,
      "why": "Building the indegrees is O(nodes + edges). The queue then pops each node once. The whole sort is O(nodes + edges)."
    },
    {
      "id": "graph-topo-x4",
      "q": "Which mistake does Topological sort exist to catch?",
      "choices": [
        "Starting the queue with every node, rather than the nodes of indegree zero, emits an order that ignores prerequisites.",
        "Using a variable to hold the answer",
        "Reading the input from left to right",
        "Stopping when the remaining input is empty"
      ],
      "answer": 0,
      "why": "Starting the queue with every node, rather than the nodes of indegree zero, emits an order that ignores prerequisites."
    }
  ],
  "graph-mst": [
    {
      "id": "graph-mst-x2",
      "q": "You are applying Spanning tree and union-find. Which move matches the method?",
      "choices": [
        "Restart from the first index after every comparison",
        "Change both ends, both children, or both choices in the same step",
        "Skip the base case and keep going until the input wraps around",
        "A minimum connection, a redundant edge, or accounts that share an email."
      ],
      "answer": 3,
      "why": "A minimum connection, a redundant edge, or accounts that share an email."
    },
    {
      "id": "graph-mst-x3",
      "q": "Which bound fits Spanning tree and union-find?",
      "choices": [
        "Sorting the edges is O(E log E). Each union and find is nearly O(1), so Kruskal after the sort is close to linear in the number of edges.",
        "The work is always constant, no matter how long the input is",
        "Every step restarts from the beginning, so the cost is quadratic by definition",
        "The method needs a second copy of the input for every index"
      ],
      "answer": 0,
      "why": "Sorting the edges is O(E log E). Each union and find is nearly O(1), so Kruskal after the sort is close to linear in the number of edges."
    },
    {
      "id": "graph-mst-x4",
      "q": "Which mistake does Spanning tree and union-find exist to catch?",
      "choices": [
        "Stopping when the remaining input is empty",
        "Adding an edge whose ends are already connected creates a cycle and is no longer a tree. The union-find test is the whole point of Kruskal.",
        "Using a variable to hold the answer",
        "Reading the input from left to right"
      ],
      "answer": 1,
      "why": "Adding an edge whose ends are already connected creates a cycle and is no longer a tree. The union-find test is the whole point of Kruskal."
    }
  ],
  "graph-dijkstra": [
    {
      "id": "graph-dijkstra-x2",
      "q": "You are applying Dijkstra. Which move matches the method?",
      "choices": [
        "Change both ends, both children, or both choices in the same step",
        "Skip the base case and keep going until the input wraps around",
        "Non-negative weights, a delay, a fare, or a path whose hardest step should be as small as possible.",
        "Restart from the first index after every comparison"
      ],
      "answer": 2,
      "why": "Non-negative weights, a delay, a fare, or a path whose hardest step should be as small as possible."
    },
    {
      "id": "graph-dijkstra-x3",
      "q": "Which bound fits Dijkstra?",
      "choices": [
        "The work is always constant, no matter how long the input is",
        "Every step restarts from the beginning, so the cost is quadratic by definition",
        "The method needs a second copy of the input for every index",
        "With a binary heap, each edge can cause a push and the cost is O((nodes + edges) log nodes). A decrease-key heap improves the constant factors. Negative weights break the settled-node rule."
      ],
      "answer": 3,
      "why": "With a binary heap, each edge can cause a push and the cost is O((nodes + edges) log nodes). A decrease-key heap improves the constant factors. Negative weights break the settled-node rule."
    },
    {
      "id": "graph-dijkstra-x4",
      "q": "Which mistake does Dijkstra exist to catch?",
      "choices": [
        "Using Dijkstra on a negative edge can settle a node before a cheaper path arrives. Switch to Bellman-Ford when a weight can be negative.",
        "Using a variable to hold the answer",
        "Reading the input from left to right",
        "Stopping when the remaining input is empty"
      ],
      "answer": 0,
      "why": "Using Dijkstra on a negative edge can settle a node before a cheaper path arrives. Switch to Bellman-Ford when a weight can be negative."
    }
  ],
  "graph-bellman": [
    {
      "id": "graph-bellman-x2",
      "q": "You are applying Bellman-Ford. Which move matches the method?",
      "choices": [
        "Restart from the first index after every comparison",
        "Change both ends, both children, or both choices in the same step",
        "Skip the base case and keep going until the input wraps around",
        "A negative weight, a cycle that can decrease forever, or a limit on the number of stops."
      ],
      "answer": 3,
      "why": "A negative weight, a cycle that can decrease forever, or a limit on the number of stops."
    },
    {
      "id": "graph-bellman-x3",
      "q": "Which bound fits Bellman-Ford?",
      "choices": [
        "n - 1 rounds over every edge is O(nodes · edges). That is the price of allowing a negative weight. One extra round detects a negative cycle.",
        "The work is always constant, no matter how long the input is",
        "Every step restarts from the beginning, so the cost is quadratic by definition",
        "The method needs a second copy of the input for every index"
      ],
      "answer": 0,
      "why": "n - 1 rounds over every edge is O(nodes · edges). That is the price of allowing a negative weight. One extra round detects a negative cycle."
    },
    {
      "id": "graph-bellman-x4",
      "q": "Which mistake does Bellman-Ford exist to catch?",
      "choices": [
        "Stopping when the remaining input is empty",
        "Stopping after one pass relaxes only the direct edges. A path of three edges needs three rounds. And skipping the extra round hides a negative cycle.",
        "Using a variable to hold the answer",
        "Reading the input from left to right"
      ],
      "answer": 1,
      "why": "Stopping after one pass relaxes only the direct edges. A path of three edges needs three rounds. And skipping the extra round hides a negative cycle."
    }
  ],
  "graph-floyd": [
    {
      "id": "graph-floyd-x2",
      "q": "You are applying Floyd-Warshall. Which move matches the method?",
      "choices": [
        "Skip the base case and keep going until the input wraps around",
        "A distance between every pair, a negative diagonal, or the city that can reach the fewest neighbors.",
        "Restart from the first index after every comparison",
        "Change both ends, both children, or both choices in the same step"
      ],
      "answer": 1,
      "why": "A distance between every pair, a negative diagonal, or the city that can reach the fewest neighbors."
    },
    {
      "id": "graph-floyd-x3",
      "q": "Which bound fits Floyd-Warshall?",
      "choices": [
        "Every step restarts from the beginning, so the cost is quadratic by definition",
        "The method needs a second copy of the input for every index",
        "Three nested loops over the nodes, so O(n³) time and O(n²) memory for the distance table. It is the right tool when you need every pair, not one source.",
        "The work is always constant, no matter how long the input is"
      ],
      "answer": 2,
      "why": "Three nested loops over the nodes, so O(n³) time and O(n²) memory for the distance table. It is the right tool when you need every pair, not one source."
    },
    {
      "id": "graph-floyd-x4",
      "q": "Which mistake does Floyd-Warshall exist to catch?",
      "choices": [
        "Using a variable to hold the answer",
        "Reading the input from left to right",
        "Stopping when the remaining input is empty",
        "Iterating the midpoint loop outside the pair loops is required. Updating pairs first and midpoints later uses midpoints that have not finished improving."
      ],
      "answer": 3,
      "why": "Iterating the midpoint loop outside the pair loops is required. Updating pairs first and midpoints later uses midpoints that have not finished improving."
    }
  ],
  "heap-impl": [
    {
      "id": "heap-impl-x2",
      "q": "You are applying Implementation of a heap. Which move matches the method?",
      "choices": [
        "Restart from the first index after every comparison",
        "Change both ends, both children, or both choices in the same step",
        "Skip the base case and keep going until the input wraps around",
        "Push, pop, and peek, when the next value is the extreme rather than the oldest."
      ],
      "answer": 3,
      "why": "Push, pop, and peek, when the next value is the extreme rather than the oldest."
    },
    {
      "id": "heap-impl-x3",
      "q": "Which bound fits Implementation of a heap?",
      "choices": [
        "Swim and sink walk a path of the tree, so push and pop are O(log n). Peek is O(1). Building a heap from an array by sinking from the middle is O(n).",
        "The work is always constant, no matter how long the input is",
        "Every step restarts from the beginning, so the cost is quadratic by definition",
        "The method needs a second copy of the input for every index"
      ],
      "answer": 0,
      "why": "Swim and sink walk a path of the tree, so push and pop are O(log n). Peek is O(1). Building a heap from an array by sinking from the middle is O(n)."
    },
    {
      "id": "heap-impl-x4",
      "q": "Which mistake does Implementation of a heap exist to catch?",
      "choices": [
        "Stopping when the remaining input is empty",
        "Sinking by swapping with the larger child in a min heap sends the parent the wrong way. For a min heap, swap with the smaller child.",
        "Using a variable to hold the answer",
        "Reading the input from left to right"
      ],
      "answer": 1,
      "why": "Sinking by swapping with the larger child in a min heap sends the parent the wrong way. For a min heap, swap with the smaller child."
    }
  ],
  "heap-topk": [
    {
      "id": "heap-topk-x2",
      "q": "You are applying Top-k elements. Which move matches the method?",
      "choices": [
        "Restart from the first index after every comparison",
        "Change both ends, both children, or both choices in the same step",
        "Skip the base case and keep going until the input wraps around",
        "The kth largest, the k most frequent, or a median that updates as values arrive."
      ],
      "answer": 3,
      "why": "The kth largest, the k most frequent, or a median that updates as values arrive."
    },
    {
      "id": "heap-topk-x3",
      "q": "Which bound fits Top-k elements?",
      "choices": [
        "A heap of size k makes each of the n values cost O(log k). The whole pass is O(n log k), which beats sorting when k is much smaller than n.",
        "The work is always constant, no matter how long the input is",
        "Every step restarts from the beginning, so the cost is quadratic by definition",
        "The method needs a second copy of the input for every index"
      ],
      "answer": 0,
      "why": "A heap of size k makes each of the n values cost O(log k). The whole pass is O(n log k), which beats sorting when k is much smaller than n."
    },
    {
      "id": "heap-topk-x4",
      "q": "Which mistake does Top-k elements exist to catch?",
      "choices": [
        "Stopping when the remaining input is empty",
        "A max heap of size k tracks the k smallest, not the k largest. Pick the heap direction so the root is the next value you would evict.",
        "Using a variable to hold the answer",
        "Reading the input from left to right"
      ],
      "answer": 1,
      "why": "A max heap of size k tracks the k smallest, not the k largest. Pick the heap direction so the root is the next value you would evict."
    }
  ],
  "heap-merge": [
    {
      "id": "heap-merge-x2",
      "q": "You are applying Merge k sorted. Which move matches the method?",
      "choices": [
        "Change both ends, both children, or both choices in the same step",
        "Skip the base case and keep going until the input wraps around",
        "Several sorted lists, or pairs drawn from two sorted arrays.",
        "Restart from the first index after every comparison"
      ],
      "answer": 2,
      "why": "Several sorted lists, or pairs drawn from two sorted arrays."
    },
    {
      "id": "heap-merge-x3",
      "q": "Which bound fits Merge k sorted?",
      "choices": [
        "The work is always constant, no matter how long the input is",
        "Every step restarts from the beginning, so the cost is quadratic by definition",
        "The method needs a second copy of the input for every index",
        "Each of the N values is pushed and popped once. With k lists the heap costs O(log k) per value, so the merge is O(N log k)."
      ],
      "answer": 3,
      "why": "Each of the N values is pushed and popped once. With k lists the heap costs O(log k) per value, so the merge is O(N log k)."
    },
    {
      "id": "heap-merge-x4",
      "q": "Which mistake does Merge k sorted exist to catch?",
      "choices": [
        "Pushing every element up front is just a sort. Push heads only, and push a list's next value when its head is popped.",
        "Using a variable to hold the answer",
        "Reading the input from left to right",
        "Stopping when the remaining input is empty"
      ],
      "answer": 0,
      "why": "Pushing every element up front is just a sort. Push heads only, and push a list's next value when its head is popped."
    }
  ],
  "heap-huffman": [
    {
      "id": "heap-huffman-x2",
      "q": "You are applying Huffman joining. Which move matches the method?",
      "choices": [
        "Sticks, ropes, files, or numbers that must be joined until one remains.",
        "Restart from the first index after every comparison",
        "Change both ends, both children, or both choices in the same step",
        "Skip the base case and keep going until the input wraps around"
      ],
      "answer": 0,
      "why": "Sticks, ropes, files, or numbers that must be joined until one remains."
    },
    {
      "id": "heap-huffman-x3",
      "q": "Which bound fits Huffman joining?",
      "choices": [
        "The method needs a second copy of the input for every index",
        "Each join pops twice and pushes once. There are n - 1 joins, each O(log n), so the total is O(n log n).",
        "The work is always constant, no matter how long the input is",
        "Every step restarts from the beginning, so the cost is quadratic by definition"
      ],
      "answer": 1,
      "why": "Each join pops twice and pushes once. There are n - 1 joins, each O(log n), so the total is O(n log n)."
    },
    {
      "id": "heap-huffman-x4",
      "q": "Which mistake does Huffman joining exist to catch?",
      "choices": [
        "Reading the input from left to right",
        "Stopping when the remaining input is empty",
        "Joining the two largest pieces first builds a legal order and the wrong bill. The cost is defined by always joining the two smallest remaining pieces.",
        "Using a variable to hold the answer"
      ],
      "answer": 2,
      "why": "Joining the two largest pieces first builds a legal order and the wrong bill. The cost is defined by always joining the two smallest remaining pieces."
    }
  ],
  "bt-choice": [
    {
      "id": "bt-choice-x2",
      "q": "You are applying Choice-based backtracking. Which move matches the method?",
      "choices": [
        "Restart from the first index after every comparison",
        "Change both ends, both children, or both choices in the same step",
        "Skip the base case and keep going until the input wraps around",
        "All subsets, combinations, permutations, or matched parentheses."
      ],
      "answer": 3,
      "why": "All subsets, combinations, permutations, or matched parentheses."
    },
    {
      "id": "bt-choice-x3",
      "q": "Which bound fits Choice-based backtracking?",
      "choices": [
        "The time follows the decision tree. Subsets are O(2ⁿ). Permutations are O(n!). The undo keeps the extra memory to the depth of the recursion, O(n), plus the space of the answers you store.",
        "The work is always constant, no matter how long the input is",
        "Every step restarts from the beginning, so the cost is quadratic by definition",
        "The method needs a second copy of the input for every index"
      ],
      "answer": 0,
      "why": "The time follows the decision tree. Subsets are O(2ⁿ). Permutations are O(n!). The undo keeps the extra memory to the depth of the recursion, O(n), plus the space of the answers you store."
    },
    {
      "id": "bt-choice-x4",
      "q": "Which mistake does Choice-based backtracking exist to catch?",
      "choices": [
        "Stopping when the remaining input is empty",
        "Forgetting to undo the choice makes every later branch inherit it. The pop after the recursive call is not optional.",
        "Using a variable to hold the answer",
        "Reading the input from left to right"
      ],
      "answer": 1,
      "why": "Forgetting to undo the choice makes every later branch inherit it. The pop after the recursive call is not optional."
    }
  ],
  "bt-constraint": [
    {
      "id": "bt-constraint-x2",
      "q": "You are applying Constraint-based backtracking. Which move matches the method?",
      "choices": [
        "Restart from the first index after every comparison",
        "Change both ends, both children, or both choices in the same step",
        "Skip the base case and keep going until the input wraps around",
        "Queens, colors, a knight's tour, or groups that must share one sum."
      ],
      "answer": 3,
      "why": "Queens, colors, a knight's tour, or groups that must share one sum."
    },
    {
      "id": "bt-constraint-x3",
      "q": "Which bound fits Constraint-based backtracking?",
      "choices": [
        "The same tree, with branches cut when the constraint fails. N queens is still exponential, but the pruning removes most placements before the last row.",
        "The work is always constant, no matter how long the input is",
        "Every step restarts from the beginning, so the cost is quadratic by definition",
        "The method needs a second copy of the input for every index"
      ],
      "answer": 0,
      "why": "The same tree, with branches cut when the constraint fails. N queens is still exponential, but the pruning removes most placements before the last row."
    },
    {
      "id": "bt-constraint-x4",
      "q": "Which mistake does Constraint-based backtracking exist to catch?",
      "choices": [
        "Stopping when the remaining input is empty",
        "Checking the constraint after placing every queen, instead of before the call, still finds the answers and wastes the rows that were already illegal.",
        "Using a variable to hold the answer",
        "Reading the input from left to right"
      ],
      "answer": 1,
      "why": "Checking the constraint after placing every queen, instead of before the call, still finds the answers and wastes the rows that were already illegal."
    }
  ],
  "bt-grid": [
    {
      "id": "bt-grid-x2",
      "q": "You are applying Grid and path backtracking. Which move matches the method?",
      "choices": [
        "Skip the base case and keep going until the input wraps around",
        "A maze, a sudoku blank, a word on a board, or gold collected without reuse.",
        "Restart from the first index after every comparison",
        "Change both ends, both children, or both choices in the same step"
      ],
      "answer": 1,
      "why": "A maze, a sudoku blank, a word on a board, or gold collected without reuse."
    },
    {
      "id": "bt-grid-x3",
      "q": "Which bound fits Grid and path backtracking?",
      "choices": [
        "Every step restarts from the beginning, so the cost is quadratic by definition",
        "The method needs a second copy of the input for every index",
        "Each path marks cells and unmarks them. A maze can explore a large fraction of the paths through the open cells. The extra memory is the recursion depth, bounded by the number of cells.",
        "The work is always constant, no matter how long the input is"
      ],
      "answer": 2,
      "why": "Each path marks cells and unmarks them. A maze can explore a large fraction of the paths through the open cells. The extra memory is the recursion depth, bounded by the number of cells."
    },
    {
      "id": "bt-grid-x4",
      "q": "Which mistake does Grid and path backtracking exist to catch?",
      "choices": [
        "Using a variable to hold the answer",
        "Reading the input from left to right",
        "Stopping when the remaining input is empty",
        "Leaving a cell marked after a failed path blocks every later path from using it. Unmark on the way back, including the failure path."
      ],
      "answer": 3,
      "why": "Leaving a cell marked after a failed path blocks every later path from using it. Unmark on the way back, including the failure path."
    }
  ],
  "bt-sequence": [
    {
      "id": "bt-sequence-x2",
      "q": "You are applying Decision tree and sequences. Which move matches the method?",
      "choices": [
        "Skip the base case and keep going until the input wraps around",
        "Phone letters, operators between digits, full binary trees, or a sentence of dictionary words.",
        "Restart from the first index after every comparison",
        "Change both ends, both children, or both choices in the same step"
      ],
      "answer": 1,
      "why": "Phone letters, operators between digits, full binary trees, or a sentence of dictionary words."
    },
    {
      "id": "bt-sequence-x3",
      "q": "Which bound fits Decision tree and sequences?",
      "choices": [
        "Every step restarts from the beginning, so the cost is quadratic by definition",
        "The method needs a second copy of the input for every index",
        "The branching factor is the number of choices at a position: 3 or 4 phone letters, or a handful of operators. The depth is the length of the input. Store an answer only at the leaves you accept.",
        "The work is always constant, no matter how long the input is"
      ],
      "answer": 2,
      "why": "The branching factor is the number of choices at a position: 3 or 4 phone letters, or a handful of operators. The depth is the length of the input. Store an answer only at the leaves you accept."
    },
    {
      "id": "bt-sequence-x4",
      "q": "Which mistake does Decision tree and sequences exist to catch?",
      "choices": [
        "Using a variable to hold the answer",
        "Reading the input from left to right",
        "Stopping when the remaining input is empty",
        "Advancing the input index without appending, or appending without advancing, desynchronizes the decision from the string. Both happen together, and both are undone together."
      ],
      "answer": 3,
      "why": "Advancing the input index without appending, or appending without advancing, desynchronizes the decision from the string. Both happen together, and both are undone together."
    }
  ],
  "greedy-intervals": [
    {
      "id": "greedy-intervals-x2",
      "q": "You are applying Intervals and reach. Which move matches the method?",
      "choices": [
        "Overlapping meetings, balloons, jumps, taps, or a car that must stay under capacity.",
        "Restart from the first index after every comparison",
        "Change both ends, both children, or both choices in the same step",
        "Skip the base case and keep going until the input wraps around"
      ],
      "answer": 0,
      "why": "Overlapping meetings, balloons, jumps, taps, or a car that must stay under capacity."
    },
    {
      "id": "greedy-intervals-x3",
      "q": "Which bound fits Intervals and reach?",
      "choices": [
        "The method needs a second copy of the input for every index",
        "Sorting by an endpoint is O(n log n). The scan that follows is O(n). The proof you need is that taking the earliest end never blocks a better later choice.",
        "The work is always constant, no matter how long the input is",
        "Every step restarts from the beginning, so the cost is quadratic by definition"
      ],
      "answer": 1,
      "why": "Sorting by an endpoint is O(n log n). The scan that follows is O(n). The proof you need is that taking the earliest end never blocks a better later choice."
    },
    {
      "id": "greedy-intervals-x4",
      "q": "Which mistake does Intervals and reach exist to catch?",
      "choices": [
        "Reading the input from left to right",
        "Stopping when the remaining input is empty",
        "Sorting by start when the proof needs the earliest end makes you keep a long interval that blocks two later ones. Match the sort key to the proof.",
        "Using a variable to hold the answer"
      ],
      "answer": 2,
      "why": "Sorting by start when the proof needs the earliest end makes you keep a long interval that blocks two later ones. Match the sort key to the proof."
    }
  ],
  "greedy-sort": [
    {
      "id": "greedy-sort-x2",
      "q": "You are applying Sorting and a local choice. Which move matches the method?",
      "choices": [
        "Skip the base case and keep going until the input wraps around",
        "A concatenation, a fraction of an item, candies on a slope, or the next permutation.",
        "Restart from the first index after every comparison",
        "Change both ends, both children, or both choices in the same step"
      ],
      "answer": 1,
      "why": "A concatenation, a fraction of an item, candies on a slope, or the next permutation."
    },
    {
      "id": "greedy-sort-x3",
      "q": "Which bound fits Sorting and a local choice?",
      "choices": [
        "Every step restarts from the beginning, so the cost is quadratic by definition",
        "The method needs a second copy of the input for every index",
        "Sorting is O(n log n). The scan is O(n), or O(n log n) again when each comparison of concatenations looks at the strings. A fraction, when it is allowed, happens once at the end.",
        "The work is always constant, no matter how long the input is"
      ],
      "answer": 2,
      "why": "Sorting is O(n log n). The scan is O(n), or O(n log n) again when each comparison of concatenations looks at the strings. A fraction, when it is allowed, happens once at the end."
    },
    {
      "id": "greedy-sort-x4",
      "q": "Which mistake does Sorting and a local choice exist to catch?",
      "choices": [
        "Using a variable to hold the answer",
        "Reading the input from left to right",
        "Stopping when the remaining input is empty",
        "Sorting numbers numerically and then concatenating is not the largest number. Compare the concatenations a+b and b+a."
      ],
      "answer": 3,
      "why": "Sorting numbers numerically and then concatenating is not the largest number. Compare the concatenations a+b and b+a."
    }
  ],
  "dp-linear": [
    {
      "id": "dp-linear-x2",
      "q": "You are applying 1D and linear DP. Which move matches the method?",
      "choices": [
        "Restart from the first index after every comparison",
        "Change both ends, both children, or both choices in the same step",
        "Skip the base case and keep going until the input wraps around",
        "Stairs, a tribonacci term, or a line of houses you cannot rob back to back."
      ],
      "answer": 3,
      "why": "Stairs, a tribonacci term, or a line of houses you cannot rob back to back."
    },
    {
      "id": "dp-linear-x3",
      "q": "Which bound fits 1D and linear DP?",
      "choices": [
        "One row of length n is O(n) time. If only the last two answers matter, the extra memory is O(1).",
        "The work is always constant, no matter how long the input is",
        "Every step restarts from the beginning, so the cost is quadratic by definition",
        "The method needs a second copy of the input for every index"
      ],
      "answer": 0,
      "why": "One row of length n is O(n) time. If only the last two answers matter, the extra memory is O(1)."
    },
    {
      "id": "dp-linear-x4",
      "q": "Which mistake does 1D and linear DP exist to catch?",
      "choices": [
        "Stopping when the remaining input is empty",
        "A recurrence that reads the answer you just overwrote in the same loop uses one item twice. Walk backward, or keep the previous value in a variable.",
        "Using a variable to hold the answer",
        "Reading the input from left to right"
      ],
      "answer": 1,
      "why": "A recurrence that reads the answer you just overwrote in the same loop uses one item twice. Walk backward, or keep the previous value in a variable."
    }
  ],
  "dp-grid": [
    {
      "id": "dp-grid-x2",
      "q": "You are applying 2D and grid DP. Which move matches the method?",
      "choices": [
        "Skip the base case and keep going until the input wraps around",
        "Paths across a grid, a falling path, cherries, or the health a dungeon still requires.",
        "Restart from the first index after every comparison",
        "Change both ends, both children, or both choices in the same step"
      ],
      "answer": 1,
      "why": "Paths across a grid, a falling path, cherries, or the health a dungeon still requires."
    },
    {
      "id": "dp-grid-x3",
      "q": "Which bound fits 2D and grid DP?",
      "choices": [
        "Every step restarts from the beginning, so the cost is quadratic by definition",
        "The method needs a second copy of the input for every index",
        "A grid of r rows and c columns is O(r · c) time. You can keep one previous row when each cell only reads the current row and the row above, which drops the extra memory to O(c).",
        "The work is always constant, no matter how long the input is"
      ],
      "answer": 2,
      "why": "A grid of r rows and c columns is O(r · c) time. You can keep one previous row when each cell only reads the current row and the row above, which drops the extra memory to O(c)."
    },
    {
      "id": "dp-grid-x4",
      "q": "Which mistake does 2D and grid DP exist to catch?",
      "choices": [
        "Using a variable to hold the answer",
        "Reading the input from left to right",
        "Stopping when the remaining input is empty",
        "Filling the interior before the first row leaves cells reading an empty neighbor. The edges of the grid have only one legal direction."
      ],
      "answer": 3,
      "why": "Filling the interior before the first row leaves cells reading an empty neighbor. The edges of the grid have only one legal direction."
    }
  ],
  "dp-strings": [
    {
      "id": "dp-strings-x2",
      "q": "You are applying DP on strings. Which move matches the method?",
      "choices": [
        "Change both ends, both children, or both choices in the same step",
        "Skip the base case and keep going until the input wraps around",
        "A common subsequence, a palindrome, an edit, or a pattern with a star.",
        "Restart from the first index after every comparison"
      ],
      "answer": 2,
      "why": "A common subsequence, a palindrome, an edit, or a pattern with a star."
    },
    {
      "id": "dp-strings-x3",
      "q": "Which bound fits DP on strings?",
      "choices": [
        "The work is always constant, no matter how long the input is",
        "Every step restarts from the beginning, so the cost is quadratic by definition",
        "The method needs a second copy of the input for every index",
        "Two strings of lengths n and m fill an (n+1) by (m+1) table, so the time and the extra memory are O(n · m). A palindrome span on one string is O(n²)."
      ],
      "answer": 3,
      "why": "Two strings of lengths n and m fill an (n+1) by (m+1) table, so the time and the extra memory are O(n · m). A palindrome span on one string is O(n²)."
    },
    {
      "id": "dp-strings-x4",
      "q": "Which mistake does DP on strings exist to catch?",
      "choices": [
        "A match that adds 1 and still reads the cell in the same row double-counts the character. A match reads the diagonal: both prefixes shorter by one.",
        "Using a variable to hold the answer",
        "Reading the input from left to right",
        "Stopping when the remaining input is empty"
      ],
      "answer": 0,
      "why": "A match that adds 1 and still reads the cell in the same row double-counts the character. A match reads the diagonal: both prefixes shorter by one."
    }
  ],
  "dp-knapsack": [
    {
      "id": "dp-knapsack-x2",
      "q": "You are applying Knapsack and subset sum. Which move matches the method?",
      "choices": [
        "Skip the base case and keep going until the input wraps around",
        "A weight limit, two equal sums, coins, or plus and minus signs that must hit a target.",
        "Restart from the first index after every comparison",
        "Change both ends, both children, or both choices in the same step"
      ],
      "answer": 1,
      "why": "A weight limit, two equal sums, coins, or plus and minus signs that must hit a target."
    },
    {
      "id": "dp-knapsack-x3",
      "q": "Which bound fits Knapsack and subset sum?",
      "choices": [
        "Every step restarts from the beginning, so the cost is quadratic by definition",
        "The method needs a second copy of the input for every index",
        "n items and capacity C cost O(n · C) time. The downward 0-1 update can reuse one array of size C. Unlimited coins use the same array updated upward.",
        "The work is always constant, no matter how long the input is"
      ],
      "answer": 2,
      "why": "n items and capacity C cost O(n · C) time. The downward 0-1 update can reuse one array of size C. Unlimited coins use the same array updated upward."
    },
    {
      "id": "dp-knapsack-x4",
      "q": "Which mistake does Knapsack and subset sum exist to catch?",
      "choices": [
        "Using a variable to hold the answer",
        "Reading the input from left to right",
        "Stopping when the remaining input is empty",
        "Updating a 0-1 capacity from low to high lets the same item be chosen again inside that pass. High to low reads the previous item. Unlimited coins want the opposite direction."
      ],
      "answer": 3,
      "why": "Updating a 0-1 capacity from low to high lets the same item be chosen again inside that pass. High to low reads the previous item. Unlimited coins want the opposite direction."
    }
  ],
  "dp-trees": [
    {
      "id": "dp-trees-x2",
      "q": "You are applying DP on trees. Which move matches the method?",
      "choices": [
        "Robbing a tree, counting downward paths, or placing cameras.",
        "Restart from the first index after every comparison",
        "Change both ends, both children, or both choices in the same step",
        "Skip the base case and keep going until the input wraps around"
      ],
      "answer": 0,
      "why": "Robbing a tree, counting downward paths, or placing cameras."
    },
    {
      "id": "dp-trees-x3",
      "q": "Which bound fits DP on trees?",
      "choices": [
        "The method needs a second copy of the input for every index",
        "Each node is processed once after its children, so the walk is O(n). The extra memory is the recursion depth.",
        "The work is always constant, no matter how long the input is",
        "Every step restarts from the beginning, so the cost is quadratic by definition"
      ],
      "answer": 1,
      "why": "Each node is processed once after its children, so the walk is O(n). The extra memory is the recursion depth."
    },
    {
      "id": "dp-trees-x4",
      "q": "Which mistake does DP on trees exist to catch?",
      "choices": [
        "Reading the input from left to right",
        "Stopping when the remaining input is empty",
        "Returning only the robbed value, and not the skipped value, forces the parent to guess. Return both.",
        "Using a variable to hold the answer"
      ],
      "answer": 2,
      "why": "Returning only the robbed value, and not the skipped value, forces the parent to guess. Return both."
    }
  ],
  "dp-intervals": [
    {
      "id": "dp-intervals-x2",
      "q": "You are applying DP on intervals. Which move matches the method?",
      "choices": [
        "Matrix chains, balloons, stone piles, stick cuts, or a boolean expression.",
        "Restart from the first index after every comparison",
        "Change both ends, both children, or both choices in the same step",
        "Skip the base case and keep going until the input wraps around"
      ],
      "answer": 0,
      "why": "Matrix chains, balloons, stone piles, stick cuts, or a boolean expression."
    },
    {
      "id": "dp-intervals-x3",
      "q": "Which bound fits DP on intervals?",
      "choices": [
        "The method needs a second copy of the input for every index",
        "A span of length n tries O(n) splits, and there are O(n²) spans, so the time is O(n³). Matrix chain, balloons, and stick cuts all land on that bound.",
        "The work is always constant, no matter how long the input is",
        "Every step restarts from the beginning, so the cost is quadratic by definition"
      ],
      "answer": 1,
      "why": "A span of length n tries O(n) splits, and there are O(n²) spans, so the time is O(n³). Matrix chain, balloons, and stick cuts all land on that bound."
    },
    {
      "id": "dp-intervals-x4",
      "q": "Which mistake does DP on intervals exist to catch?",
      "choices": [
        "Reading the input from left to right",
        "Stopping when the remaining input is empty",
        "Trying splits on a long span before the shorter spans inside it reads answers that are still zero. Increase the span length one step at a time.",
        "Using a variable to hold the answer"
      ],
      "answer": 2,
      "why": "Trying splits on a long span before the shorter spans inside it reads answers that are still zero. Increase the span length one step at a time."
    }
  ],
  "dp-stocks": [
    {
      "id": "dp-stocks-x2",
      "q": "You are applying DP on stocks. Which move matches the method?",
      "choices": [
        "Restart from the first index after every comparison",
        "Change both ends, both children, or both choices in the same step",
        "Skip the base case and keep going until the input wraps around",
        "One sale, unlimited sales, a fee, a cooldown, or a cap on the number of transactions."
      ],
      "answer": 3,
      "why": "One sale, unlimited sales, a fee, a cooldown, or a cap on the number of transactions."
    },
    {
      "id": "dp-stocks-x3",
      "q": "Which bound fits DP on stocks?",
      "choices": [
        "One pass is O(n) for one transaction, unlimited transactions, a fee, or a cooldown. k transactions add a factor of k, so the time is O(n · k).",
        "The work is always constant, no matter how long the input is",
        "Every step restarts from the beginning, so the cost is quadratic by definition",
        "The method needs a second copy of the input for every index"
      ],
      "answer": 0,
      "why": "One pass is O(n) for one transaction, unlimited transactions, a fee, or a cooldown. k transactions add a factor of k, so the time is O(n · k)."
    },
    {
      "id": "dp-stocks-x4",
      "q": "Which mistake does DP on stocks exist to catch?",
      "choices": [
        "Stopping when the remaining input is empty",
        "Buying and selling on the same day, or buying during a cooldown day, inflates the profit. The state has to remember whether you hold a share and whether yesterday was a sale.",
        "Using a variable to hold the answer",
        "Reading the input from left to right"
      ],
      "answer": 1,
      "why": "Buying and selling on the same day, or buying during a cooldown day, inflates the profit. The state has to remember whether you hold a share and whether yesterday was a sale."
    }
  ]
};
