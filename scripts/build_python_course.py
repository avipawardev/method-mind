"""Build and check the Python course, then write src/data/pythonCourse.json.

Run: python3 scripts/build_python_course.py
"""

from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "src" / "data" / "pythonCourse.json"


def T(*pairs):
    return [{"args": list(args), "expected": expected} for args, expected in pairs]


def add(bucket, concept, slug, title, difficulty, prompt, params, body, tests, hints, approach, constraints):
    lines = body.strip("\n").split("\n")
    indented = "\n".join(("    " + line) if line.strip() else "" for line in lines)
    solution = f"def solve({params}):\n{indented}\n"
    starter = f"def solve({params}):\n    pass\n"
    examples = []
    for test in tests[:2]:
        call = ", ".join(json.dumps(arg) for arg in test["args"])
        examples.append({"input": f"solve({call})", "output": json.dumps(test["expected"])})
    bucket.append(
        {
            "id": f"py-{concept}-{slug}",
            "conceptId": concept,
            "title": title,
            "difficulty": difficulty,
            "prompt": prompt,
            "examples": examples,
            "constraints": constraints,
            "hints": hints,
            "approach": approach,
            "starter": starter,
            "solution": solution,
            "tests": tests,
        }
    )


def frame(caption, code, slots):
    return {
        "caption": caption,
        "code": [{"text": text, "on": on} for text, on in code],
        "slots": [{"name": name, "value": value, "hot": hot} for name, value, hot in slots],
    }


def q(concept, n, question, choices, answer, why):
    return {
        "id": f"py-{concept}-q{n}",
        "q": question,
        "choices": choices,
        "answer": answer,
        "why": why,
    }


problems = []

# --- program ---
add(problems, "program", "hello", "Greet by name", "easy",
    "Return the text Hello, followed by a space and the name. solve('Ada') returns Hello, Ada.",
    "name", 'return "Hello, " + name',
    T((("Ada",), "Hello, Ada"), (("Sam",), "Hello, Sam"), (("Lin",), "Hello, Lin")),
    ["Join two strings with +.", "The comma and space are part of the first string."],
    "Build one string from the fixed greeting and the name.",
    ["name is a string", "Return a string"])
add(problems, "program", "excited", "Add excitement", "easy",
    "Return the word with an exclamation mark stuck to the end.",
    "word", 'return word + "!"',
    T((("go",), "go!"), (("yes",), "yes!"), (("Python",), "Python!")),
    ["The mark is a one-character string.", "Concatenate, do not insert a space."],
    "Add '!' onto the word.",
    ["word has no trailing space"])
add(problems, "program", "label", "Label a value", "easy",
    "Return label, then a colon, then a space, then the value. solve('age', '12') returns age: 12.",
    "label, value", 'return label + ": " + value',
    T((("age", "12"), "age: 12"), (("city", "Pune"), "city: Pune"), (("lang", "Python"), "lang: Python")),
    ["Both pieces are already strings.", "The separator is colon + space."],
    "Concatenate three strings: label, ': ', and value.",
    ["value is text, not a number"])
add(problems, "program", "lines", "Two lines", "easy",
    "Return both lines in one string, with a newline between them. The newline character is \\n.",
    "first, second", 'return first + "\\n" + second',
    T((("a", "b"), "a\nb"), (("hi", "there"), "hi\nthere"), (("1", "2"), "1\n2")),
    ["\\n is one character, written inside the quotes.", "Do not add spaces around the newline."],
    "Join the two strings with a newline.",
    ["Return one string, not two prints"])
add(problems, "program", "tidy", "Trim the edges", "easy",
    "Return the text with spaces removed from both ends. The middle stays as it is.",
    "text", "return text.strip()",
    T((("  hi  ",), "hi"), (("\ncode\n",), "code"), (("  a b  ",), "a b")),
    ["Strings have a strip method.", "strip removes ends only."],
    "Call strip on the text.",
    ["Do not remove the space between words"])
add(problems, "program", "join", "Three words", "easy",
    "Return the three words separated by single spaces. solve('read', 'the', 'error') returns read the error.",
    "a, b, c", 'return a + " " + b + " " + c',
    T((("read", "the", "error"), "read the error"), (("one", "two", "three"), "one two three"), (("a", "b", "c"), "a b c")),
    ["A space is a string of length 1.", "There are two gaps between three words."],
    "Concatenate the words with a space between each pair.",
    ["No space before the first word or after the last"])

# --- variables ---
add(problems, "variables", "rebind", "Update a total", "easy",
    "Start from score. Add 5, then double the result, and return that. solve(10) returns 30.",
    "score", "score = score + 5\nreturn score * 2",
    T(((10,), 30), ((0,), 10), ((3,), 16)),
    ["A name can be pointed at a new value.", "Double after the add, not before."],
    "Rebind score, then multiply.",
    ["score is an integer"])
add(problems, "variables", "swap", "Swap two values", "easy",
    "Return a list of the two numbers in the opposite order. solve(3, 8) returns [8, 3].",
    "a, b", "return [b, a]",
    T(((3, 8), [8, 3]), ((1, 1), [1, 1]), ((0, 4), [4, 0])),
    ["You can return the names in the other order.", "Return a list, not two separate values."],
    "Build a two-item list with b first.",
    ["Do not print"])
add(problems, "variables", "fullname", "Full name", "easy",
    "Return the first name, a space, and the last name.",
    "first, last", 'return first + " " + last',
    T((("Ada", "Lovelace"), "Ada Lovelace"), (("Grace", "Hopper"), "Grace Hopper"), (("Lin", "Yu"), "Lin Yu")),
    ["Store the joined text in a name if that makes the return clearer.", "One space, not two."],
    "Join the two names with a space.",
    ["Both inputs are strings"])
add(problems, "variables", "delta", "Apply a change", "easy",
    "Return the score after adding delta. delta may be negative.",
    "score, delta", "next_score = score + delta\nreturn next_score",
    T(((10, 4), 14), ((10, -3), 7), ((0, 0), 0)),
    ["Give the new number its own name.", "Adding a negative number subtracts."],
    "Add the two numbers and return the sum.",
    ["Use integers only"])
add(problems, "variables", "copy", "Two names, one value", "easy",
    "Point a second name at the same number, then return both names in a list. solve(5) returns [5, 5].",
    "n", "alias = n\nreturn [n, alias]",
    T(((5,), [5, 5]), ((0,), [0, 0]), ((-2,), [-2, -2])),
    ["alias = n copies the number into a new name.", "Return both names."],
    "Assign alias, then return a list of n and alias.",
    ["Do not add the number to itself"])
add(problems, "variables", "gap", "Distance between", "easy",
    "Return how far apart the two numbers are, as a non-negative integer. solve(3, 10) returns 7.",
    "a, b", "gap = a - b\nif gap < 0:\n    gap = -gap\nreturn gap",
    T(((3, 10), 7), ((10, 3), 7), ((4, 4), 0)),
    ["Subtract, then make the result positive if you need to.", "A name can be rebound inside if."],
    "Store the difference and flip its sign when it is negative.",
    ["The order of a and b must not matter"])

# --- numbers ---
add(problems, "numbers", "sum", "Add two numbers", "easy",
    "Return the sum of a and b.",
    "a, b", "return a + b",
    T(((2, 3), 5), ((0, 8), 8), ((-4, 4), 0)),
    ["+ on two integers adds them.", "Return the number, do not convert it to text."],
    "Add the inputs.",
    ["Inputs are integers"])
add(problems, "numbers", "product", "Multiply", "easy",
    "Return the product of a and b.",
    "a, b", "return a * b",
    T(((6, 7), 42), ((0, 9), 0), ((-3, 4), -12)),
    ["* is multiplication.", "Zero times anything is zero."],
    "Multiply the inputs.",
    ["Inputs are integers"])
add(problems, "numbers", "floordiv", "Whole batches", "easy",
    "Return how many whole times b fits into a. solve(7, 2) returns 3.",
    "a, b", "return a // b",
    T(((7, 2), 3), ((8, 2), 4), ((1, 3), 0)),
    ["// is floor division.", "The leftover is not part of the answer."],
    "Use floor division.",
    ["b is never 0"])
add(problems, "numbers", "mod", "Leftover", "easy",
    "Return the remainder when a is divided by b. solve(7, 2) returns 1.",
    "a, b", "return a % b",
    T(((7, 2), 1), ((8, 2), 0), ((5, 5), 0)),
    ["% is the remainder operator.", "An exact fit leaves 0."],
    "Use the remainder operator.",
    ["b is never 0"])
add(problems, "numbers", "power", "Power", "easy",
    "Return a to the power b. solve(2, 5) returns 32.",
    "a, b", "return a ** b",
    T(((2, 5), 32), ((9, 1), 9), ((5, 0), 1)),
    ["** is exponentiation.", "Any non-zero number to the power 0 is 1."],
    "Use the power operator.",
    ["b is a small non-negative integer"])
add(problems, "numbers", "expr", "Parentheses first", "medium",
    "Return (a + b) * c - b. solve(2, 3, 4) returns 17.",
    "a, b, c", "return (a + b) * c - b",
    T(((2, 3, 4), 17), ((1, 1, 1), 1), ((5, 0, 2), 10)),
    ["Parentheses run before multiplication.", "Subtract b at the end."],
    "Add a and b, multiply by c, then subtract b.",
    ["Use integer arithmetic"])

# --- strings ---
add(problems, "strings", "first", "First character", "easy",
    "Return the first character. The string is never empty.",
    "text", "return text[0]",
    T((("Python",), "P"), (("code",), "c"), (("A",), "A")),
    ["Indexes start at 0.", "One pair of brackets grabs one character."],
    "Index the string at 0.",
    ["text has at least one character"])
add(problems, "strings", "last", "Last character", "easy",
    "Return the last character.",
    "text", "return text[-1]",
    T((("Python",), "n"), (("code",), "e"), (("Z",), "Z")),
    ["-1 means the last index.", "You do not need len for this."],
    "Use a negative index.",
    ["text is never empty"])
add(problems, "strings", "slice", "Middle slice", "easy",
    "Return the slice from index start up to, but not including, stop.",
    "text, start, stop", "return text[start:stop]",
    T((("Python", 1, 4), "yth"), (("abcdef", 0, 3), "abc"), (("hi", 0, 2), "hi")),
    ["A slice is written start:stop inside brackets.", "stop is excluded."],
    "Slice the string.",
    ["start and stop are valid for the string"])
add(problems, "strings", "upper", "Shout", "easy",
    "Return the text in uppercase.",
    "text", "return text.upper()",
    T((("python",), "PYTHON"), (("Ada",), "ADA"), (("OK",), "OK")),
    ["upper is a method, so it needs parentheses.", "It returns a new string."],
    "Call upper.",
    ["Digits and spaces stay as they are"])
add(problems, "strings", "count", "Count a character", "easy",
    "Return how many times ch appears in text.",
    "text, ch", "return text.count(ch)",
    T((("banana", "a"), 3), (("banana", "n"), 2), (("banana", "z"), 0)),
    ["count is a string method.", "A missing character returns 0."],
    "Call count with the character.",
    ["ch is one character"])
add(problems, "strings", "replace", "Replace a word", "medium",
    "Return text with every old piece swapped for new. solve('a-b-a', '-', '+') returns a+b+a.",
    "text, old, new", "return text.replace(old, new)",
    T((("a-b-a", "-", "+"), "a+b+a"), (("cat", "c", "b"), "bat"), (("aaa", "a", ""), "")),
    ["replace returns a new string.", "It replaces every match, not just the first."],
    "Call replace.",
    ["old may be more than one character"])

# --- decisions ---
add(problems, "decisions", "max2", "Larger of two", "easy",
    "Return the larger of a and b. If they are equal, return either.",
    "a, b", "if a >= b:\n    return a\nreturn b",
    T(((3, 8), 8), ((8, 3), 8), ((4, 4), 4)),
    ["if chooses one branch.", "Compare with >= so equals still return a number."],
    "Return a when it is greater or equal, otherwise b.",
    ["Inputs are integers"])
add(problems, "decisions", "sign", "Sign label", "easy",
    "Return negative, zero, or positive.",
    "n", 'if n < 0:\n    return "negative"\nif n == 0:\n    return "zero"\nreturn "positive"',
    T(((-2,), "negative"), ((0,), "zero"), ((5,), "positive")),
    ["Check the three cases in order.", "== compares, = assigns."],
    "Use if / if for the first two cases and a final return.",
    ["Match the labels exactly"])
add(problems, "decisions", "abs", "Absolute value", "easy",
    "Return n if it is already positive or zero, otherwise return its opposite.",
    "n", "if n < 0:\n    return -n\nreturn n",
    T(((-7,), 7), ((0,), 0), ((4,), 4)),
    ["The opposite of a negative number is positive.", "Zero stays zero."],
    "Flip the sign only when n is below zero.",
    ["Do not call abs"])
add(problems, "decisions", "parity", "Even or odd", "easy",
    "Return even when n is divisible by 2, otherwise odd.",
    "n", 'if n % 2 == 0:\n    return "even"\nreturn "odd"',
    T(((4,), "even"), ((7,), "odd"), ((0,), "even")),
    ["A remainder of 0 means it divides evenly.", "0 is even."],
    "Test n % 2.",
    ["Labels are lowercase"])
add(problems, "decisions", "fizz", "One fizz number", "medium",
    "Return FizzBuzz if n is divisible by 3 and 5, Fizz if only by 3, Buzz if only by 5, otherwise the digits of n as text.",
    "n",
    'if n % 15 == 0:\n    return "FizzBuzz"\nif n % 3 == 0:\n    return "Fizz"\nif n % 5 == 0:\n    return "Buzz"\nreturn str(n)',
    T(((15,), "FizzBuzz"), ((9,), "Fizz"), ((10,), "Buzz"), ((7,), "7")),
    ["Check the combined case before the single cases.", "str turns the number into text."],
    "Branch on 15, then 3, then 5.",
    ["n is a positive integer"])
add(problems, "decisions", "grade", "Grade band", "medium",
    "Return A for 90 or more, B for 80 or more, C for 70 or more, otherwise D.",
    "score",
    'if score >= 90:\n    return "A"\nif score >= 80:\n    return "B"\nif score >= 70:\n    return "C"\nreturn "D"',
    T(((95,), "A"), ((80,), "B"), ((70,), "C"), ((69,), "D")),
    ["Check the high band first.", ">= includes the boundary."],
    "Walk the cutoffs from high to low.",
    ["score is an integer from 0 to 100"])

# --- loops ---
add(problems, "loops", "sumto", "Sum up to n", "easy",
    "Return the sum of 1 + 2 + ... + n. solve(4) returns 10. solve(0) returns 0.",
    "n", "total = 0\nfor i in range(1, n + 1):\n    total = total + i\nreturn total",
    T(((4,), 10), ((1,), 1), ((0,), 0)),
    ["range(1, n + 1) stops before n + 1, so n is included.", "Keep a running total."],
    "Loop from 1 through n and add.",
    ["n is a non-negative integer"])
add(problems, "loops", "fact", "Factorial", "easy",
    "Return n!. By definition 0! is 1.",
    "n", "result = 1\nfor i in range(1, n + 1):\n    result = result * i\nreturn result",
    T(((5,), 120), ((0,), 1), ((1,), 1), ((3,), 6)),
    ["Start the product at 1.", "Multiply by each integer through n."],
    "Accumulate a product in a loop.",
    ["n is a small non-negative integer"])
add(problems, "loops", "evens", "Count evens", "easy",
    "Return how many numbers in the list are even.",
    "nums", "count = 0\nfor n in nums:\n    if n % 2 == 0:\n        count = count + 1\nreturn count",
    T((([1, 2, 3, 4],), 2), (([],), 0), (([2, 2, 2],), 3)),
    ["for walks every item.", "Increase a counter only on evens."],
    "Loop and test each item with % 2.",
    ["The list contains integers"])
add(problems, "loops", "reverse", "Reverse with a loop", "medium",
    "Return the characters of text in reverse order. Build the result in a loop. solve('cat') returns tac.",
    "text", "out = \"\"\nfor ch in text:\n    out = ch + out\nreturn out",
    T((("cat",), "tac"), (("",), ""), (("ab",), "ba")),
    ["Putting the new character in front reverses the order.", "Start from an empty string."],
    "Prepend each character onto the result.",
    ["Do not call a reverse helper"])
add(problems, "loops", "maxn", "Largest in a list", "medium",
    "Return the largest number. The list is never empty.",
    "nums", "best = nums[0]\nfor n in nums:\n    if n > best:\n        best = n\nreturn best",
    T((([3, 9, 2],), 9), (([-5, -1],), -1), (([4],), 4)),
    ["Start with the first item, not with 0.", "Replace best only when you see something larger."],
    "Track the best value while looping.",
    ["The list has at least one integer"])
add(problems, "loops", "repeat", "Repeat a word", "easy",
    "Return word repeated times times, with no separator. solve('ab', 3) returns ababab.",
    "word, times", "out = \"\"\nfor _ in range(times):\n    out = out + word\nreturn out",
    T((("ab", 3), "ababab"), (("z", 1), "z"), (("no", 0), "")),
    ["range(times) runs that many times.", "Zero repeats is an empty string."],
    "Append the word inside a counted loop.",
    ["times is a non-negative integer"])

# --- lists ---
add(problems, "lists", "second", "Second item", "easy",
    "Return the item at index 1.",
    "items", "return items[1]",
    T((([10, 20, 30],), 20), ((["a", "b"],), "b"), (([0, 7, 7],), 7)),
    ["Index 1 is the second item.", "The list has at least two items."],
    "Index the list.",
    ["Do not return index 0"])
add(problems, "lists", "last", "Last item", "easy",
    "Return the last item of the list.",
    "items", "return items[-1]",
    T((([1, 2, 3],), 3), ((["only"],), "only"), (([4, 9],), 9)),
    ["-1 works on lists the same way it works on strings.", "The list is never empty."],
    "Use a negative index.",
    ["Do not remove the item"])
add(problems, "lists", "sum", "Sum a list", "easy",
    "Return the sum of the numbers. An empty list sums to 0.",
    "nums", "total = 0\nfor n in nums:\n    total = total + n\nreturn total",
    T((([1, 2, 3],), 6), (([],), 0), (([-2, 5],), 3)),
    ["A loop can add every item.", "You may also use the built-in sum."],
    "Add every number into a total.",
    ["Items are integers"])
add(problems, "lists", "has", "Contains", "easy",
    "Return True when target is in items, otherwise False.",
    "items, target", "return target in items",
    T((([1, 2, 3], 2), True), (([1, 2, 3], 9), False), (([], 0), False)),
    ["in checks membership.", "The result is a boolean."],
    "Use the in operator.",
    ["Compare whole items, not indexes"])
add(problems, "lists", "unique", "How many distinct", "medium",
    "Return how many different values are in the list. solve([1, 1, 2]) returns 2.",
    "items", "return len(set(items))",
    T((([1, 1, 2],), 2), (([],), 0), ((["a", "b", "a"],), 2)),
    ["A set drops duplicates.", "len counts what remains."],
    "Build a set and take its length.",
    ["Order does not matter"])
add(problems, "lists", "copyrev", "A reversed copy", "medium",
    "Return a new list with the items in reverse order. Leave the original idea alone: build a new list.",
    "items", "out = []\nfor item in items:\n    out = [item] + out\nreturn out",
    T((([1, 2, 3],), [3, 2, 1]), (([],), []), ((["a"],), ["a"])),
    ["Putting each new item at the front reverses the list.", "Start from an empty list."],
    "Build a new list by prepending.",
    ["Return a list"])

# --- dicts ---
add(problems, "dicts", "get", "Lookup with a default", "easy",
    "Return the value for key. If the key is missing, return fallback.",
    "data, key, fallback", "return data.get(key, fallback)",
    T((({"a": 1}, "a", 0), 1), (({"a": 1}, "b", 0), 0), (({}, "a", "no"), "no")),
    ["dict.get takes a key and a fallback.", "A missing key should not raise."],
    "Use get.",
    ["Do not change the dict"])
add(problems, "dicts", "size", "How many keys", "easy",
    "Return the number of keys.",
    "data", "return len(data)",
    T((({"a": 1, "b": 2},), 2), (({},), 0), (({"x": 0},), 1)),
    ["len on a dict counts keys.", "An empty dict has length 0."],
    "Call len.",
    ["Values do not add extra length"])
add(problems, "dicts", "freq", "Letter counts", "medium",
    "Return a dict of how many times each character appears. solve('aab') returns {\"a\": 2, \"b\": 1}.",
    "text",
    "counts = {}\nfor ch in text:\n    counts[ch] = counts.get(ch, 0) + 1\nreturn counts",
    T((("aab",), {"a": 2, "b": 1}), (("",), {}), (("ccc",), {"c": 3})),
    ["get(ch, 0) handles the first time you see a character.", "Assign the increased count back into the dict."],
    "Walk the string and update a dict.",
    ["Keys are single characters"])
add(problems, "dicts", "invert", "Swap keys and values", "medium",
    "Return a new dict with keys and values swapped. Values are unique strings.",
    "data", "out = {}\nfor key in data:\n    out[data[key]] = key\nreturn out",
    T((({"a": "x", "b": "y"},), {"x": "a", "y": "b"}), (({},), {}), (({"x": "y"},), {"y": "x"})),
    ["Loop over keys.", "The old value becomes the new key."],
    "Build a new dict.",
    ["Values can be used as keys"])
add(problems, "dicts", "put", "Add a pair", "easy",
    "Return a new dict that has every pair from data plus key mapped to value. Do not change the input dict.",
    "data, key, value", "out = dict(data)\nout[key] = value\nreturn out",
    T((({"a": 1}, "b", 2), {"a": 1, "b": 2}), (({}, "a", 1), {"a": 1}), (({"a": 1}, "a", 9), {"a": 9})),
    ["dict(data) copies the pairs.", "Assigning the key writes the new pair."],
    "Copy, then assign.",
    ["A repeated key replaces the old value"])
add(problems, "dicts", "sumvals", "Sum the values", "easy",
    "Return the sum of the values. Values are integers. An empty dict sums to 0.",
    "data", "return sum(data.values())",
    T((({"a": 1, "b": 4},), 5), (({},), 0), (({"x": -2, "y": 2},), 0)),
    ["values() gives the numbers.", "sum adds them."],
    "Sum data.values().",
    ["Keys are not added"])

# --- functions ---
add(problems, "functions", "area", "Rectangle area", "easy",
    "Return width times height. Write the math in solve, which is the function the checker calls.",
    "width, height", "return width * height",
    T(((3, 4), 12), ((0, 5), 0), ((7, 1), 7)),
    ["A function returns its result.", "Multiply the two parameters."],
    "Return the product.",
    ["Both inputs are non-negative integers"])
add(problems, "functions", "clamp", "Keep it in range", "medium",
    "Return n, but not below lo and not above hi. solve(12, 0, 10) returns 10.",
    "n, lo, hi", "if n < lo:\n    return lo\nif n > hi:\n    return hi\nreturn n",
    T(((12, 0, 10), 10), ((-3, 0, 10), 0), ((4, 0, 10), 4)),
    ["Check the low end and the high end.", "A value already inside the range is returned as it is."],
    "Branch on the two boundaries.",
    ["lo is less than or equal to hi"])
add(problems, "functions", "greet", "Default friend", "easy",
    "Return Hello, name. When name is an empty string, use the word friend instead.",
    "name", 'if name == "":\n    name = "friend"\nreturn "Hello, " + name',
    T((("Ada",), "Hello, Ada"), (("",), "Hello, friend"), (("Sam",), "Hello, Sam")),
    ["An empty string is written \"\".", "Rebind name before you build the greeting."],
    "Replace an empty name, then concatenate.",
    ["Do not add extra spaces"])
add(problems, "functions", "pal", "Palindrome word", "medium",
    "Return True when text reads the same forwards and backwards. solve('level') returns True.",
    "text", "return text == text[::-1]",
    T((("level",), True), (("python",), False), (("",), True), (("ab",), False)),
    ["A slice with step -1 reverses a string.", "Compare the text to its reverse."],
    "Compare text with its reverse.",
    ["Case matters: 'A' and 'a' differ"])
add(problems, "functions", "mean", "Whole-number mean", "easy",
    "Return the integer mean of nums: the sum divided by the count, dropping the remainder. The list is never empty.",
    "nums", "return sum(nums) // len(nums)",
    T((([2, 3, 4],), 3), (([5],), 5), (([1, 2],), 1)),
    ["sum and len are functions.", "// drops the fraction."],
    "Divide the sum by the length with floor division.",
    ["The list has at least one integer"])
add(problems, "functions", "helper", "A helper inside", "medium",
    "Inside solve, define double(x) that returns x * 2. Return double(n) + double(n + 1). solve(3) returns 14.",
    "n", "def double(x):\n    return x * 2\nreturn double(n) + double(n + 1)",
    T(((3,), 14), ((0,), 2), ((4,), 18)),
    ["A function can be defined inside another function.", "Call it twice and add."],
    "Define double, then add the two calls.",
    ["Return a number"])

# --- scope ---
add(problems, "scope", "local", "A local step", "easy",
    "Return one more than n. The parameter n itself should still be the original number if you stored the new number in a different name. Return only the new number.",
    "n", "step = n + 1\nreturn step",
    T(((4,), 5), ((0,), 1), ((-1,), 0)),
    ["step is local to solve.", "n + 1 does not change n."],
    "Store the new number in a local name.",
    ["Return an integer"])
add(problems, "scope", "shadow", "Inner name hides outer", "medium",
    "Define inner(n) that returns n * 10. Return a list [inner(2), n] so the parameter of solve is still visible. solve(5) returns [20, 5].",
    "n", "def inner(n):\n    return n * 10\nreturn [inner(2), n]",
    T(((5,), [20, 5]), ((0,), [20, 0]), ((2,), [20, 2])),
    ["The n inside inner is a different local name.", "solve's n is still the argument you were given."],
    "Call inner with 2, and also return the outer n.",
    ["Return a two-item list"])
add(problems, "scope", "enclose", "Enclosing value", "medium",
    "Define add() inside solve with no parameters. add returns base + extra, using the names from solve. Return add().",
    "base, extra", "def add():\n    return base + extra\nreturn add()",
    T(((10, 4), 14), ((0, 0), 0), ((3, -1), 2)),
    ["An inner function can read names from the function that wraps it.", "Call add and return what it returns."],
    "Read the enclosing names from the inner function.",
    ["Do not pass base into add"])
add(problems, "scope", "both", "Original and copy", "easy",
    "Copy n into other, add 1 to other, and return [n, other]. solve(5) returns [5, 6].",
    "n", "other = n\nother = other + 1\nreturn [n, other]",
    T(((5,), [5, 6]), ((0,), [0, 1]), ((8,), [8, 9])),
    ["Assigning other does not rebind n.", "Return both so the difference is visible."],
    "Rebind only the copy.",
    ["Return a list"])
add(problems, "scope", "builtin", "Use the built-in", "easy",
    "Return the smallest number in nums. The list is never empty. Use the built-in min.",
    "nums", "return min(nums)",
    T((([3, 1, 4],), 1), (([-2, -8],), -8), (([6],), 6)),
    ["min lives in the built-in scope.", "Do not name your own min."],
    "Call min on the list.",
    ["The list has at least one integer"])
add(problems, "scope", "counter", "Local counter", "medium",
    "Return how many items are greater than limit. Keep the count in a local name.",
    "nums, limit", "count = 0\nfor n in nums:\n    if n > limit:\n        count = count + 1\nreturn count",
    T((([1, 5, 3], 3), 1), (([1, 2], 9), 0), (([4, 4], 3), 2)),
    ["count exists only inside solve.", "Compare each item with limit."],
    "Increment a local counter in the loop.",
    ["Return an integer"])

# --- modules ---
add(problems, "modules", "fact", "Factorial from math", "easy",
    "Import math and return math.factorial(n).",
    "n", "import math\nreturn math.factorial(n)",
    T(((5,), 120), ((0,), 1), ((1,), 1)),
    ["import can sit inside the function.", "factorial is a function on the math module."],
    "Import math and call factorial.",
    ["n is a small non-negative integer"])
add(problems, "modules", "gcd", "Greatest common divisor", "easy",
    "Return the greatest common divisor of a and b using math.gcd.",
    "a, b", "import math\nreturn math.gcd(a, b)",
    T(((12, 18), 6), ((7, 1), 1), ((9, 6), 3)),
    ["math.gcd takes two integers.", "Order does not change the answer."],
    "Call math.gcd.",
    ["Inputs are non-negative integers"])
add(problems, "modules", "isqrt", "Integer square root", "easy",
    "Return the greatest integer whose square is still <= n. Use math.isqrt.",
    "n", "import math\nreturn math.isqrt(n)",
    T(((15,), 3), ((16,), 4), ((0,), 0)),
    ["isqrt is integer square root.", "It does not return a float."],
    "Call math.isqrt.",
    ["n is a non-negative integer"])
add(problems, "modules", "ceil", "Batches needed", "medium",
    "Return how many groups of size b are needed to hold a items. solve(7, 2) returns 4. Use math.ceil.",
    "a, b", "import math\nreturn math.ceil(a / b)",
    T(((7, 2), 4), ((8, 2), 4), ((1, 3), 1)),
    ["a / b is ordinary division.", "ceil rounds up to an integer."],
    "Divide, then call math.ceil.",
    ["b is a positive integer"])
add(problems, "modules", "prod", "Product of a list", "easy",
    "Return the product of the numbers using math.prod. An empty list returns 1.",
    "nums", "import math\nreturn math.prod(nums)",
    T((([2, 3, 4],), 24), (([],), 1), (([5],), 5)),
    ["math.prod multiplies every item.", "The empty product is 1."],
    "Call math.prod.",
    ["Items are integers"])
add(problems, "modules", "comb", "Choose k", "medium",
    "Return how many ways to choose k items from n, using math.comb. solve(5, 2) returns 10.",
    "n, k", "import math\nreturn math.comb(n, k)",
    T(((5, 2), 10), ((4, 0), 1), ((6, 1), 6)),
    ["math.comb(n, k) is the binomial coefficient.", "Choosing nothing is 1 way."],
    "Call math.comb.",
    ["0 <= k <= n"])

# --- errors ---
add(problems, "errors", "div", "Safe division", "easy",
    "Return a // b. When b is 0, return None instead of crashing.",
    "a, b", "if b == 0:\n    return None\nreturn a // b",
    T(((7, 2), 3), ((7, 0), None), ((0, 5), 0)),
    ["Check the bad case before you divide.", "None is the quiet failure value for this problem."],
    "Guard the zero, then use floor division.",
    ["Return None, not a string"])
add(problems, "errors", "parse", "Parse a whole number", "medium",
    "Return int(text) when text is a non-negative whole number such as '12'. Otherwise return None. A leading minus is not accepted.",
    "text", "if not text.isdigit():\n    return None\nreturn int(text)",
    T((("12",), 12), (("no",), None), (("0",), 0), (("-3",), None)),
    ["isdigit is False for an empty string and for '-3'.", "Convert only after the check."],
    "Test isdigit, then call int.",
    ["Do not raise"])
add(problems, "errors", "first", "First or nothing", "easy",
    "Return the first item, or None when the list is empty.",
    "items", "if len(items) == 0:\n    return None\nreturn items[0]",
    T((([4, 5],), 4), (([],), None), ((["a"],), "a")),
    ["Indexing an empty list raises IndexError.", "Check the length first."],
    "Guard the empty list.",
    ["Do not catch an exception you can avoid with a check, though try would also work"])
add(problems, "errors", "key", "Key or missing", "easy",
    "Return data[key]. If the key is missing, return the string missing.",
    "data, key", "try:\n    return data[key]\nexcept KeyError:\n    return \"missing\"",
    T((({"a": 1}, "a"), 1), (({"a": 1}, "b"), "missing"), (({}, "a"), "missing")),
    ["A missing key raises KeyError.", "except names the error you expect."],
    "Use try / except KeyError.",
    ["Return the string missing, not None"])
add(problems, "errors", "avg", "Mean or nothing", "medium",
    "Return sum(nums) // len(nums). If nums is empty, return None.",
    "nums", "if len(nums) == 0:\n    return None\nreturn sum(nums) // len(nums)",
    T((([2, 4],), 3), (([],), None), (([5],), 5)),
    ["Dividing by a length of 0 is the failure.", "Check before you divide."],
    "Return None for an empty list.",
    ["Use floor division"])
add(problems, "errors", "positive", "Require a positive", "medium",
    "Return n when n > 0. Otherwise return None. This is the guard you would write instead of letting a later step fail.",
    "n", "if n <= 0:\n    return None\nreturn n",
    T(((3,), 3), ((0,), None), ((-1,), None)),
    ["Zero is not positive.", "None signals 'do not continue'."],
    "Reject numbers that are not greater than zero.",
    ["Return the original number when it passes"])

# --- files ---
add(problems, "files", "lines", "Count lines", "easy",
    "text is the full contents of a text file. Return how many lines it has. A trailing newline still belongs to the last line split. solve('a\\nb') returns 2.",
    "text", "return len(text.splitlines())",
    T((("a\nb",), 2), (("",), 0), (("only\n",), 1)),
    ["splitlines breaks a file into lines.", "It does not keep the newline characters."],
    "Split into lines and take the length.",
    ["Do not open a real file. The checker already read it for you."])
add(problems, "files", "nonempty", "Skip blank lines", "easy",
    "Return how many lines are not blank after stripping spaces.",
    "text", "count = 0\nfor line in text.splitlines():\n    if line.strip() != \"\":\n        count = count + 1\nreturn count",
    T((("a\n\nb\n",), 2), (("   \n",), 0), (("hi",), 1)),
    ["strip each line before you test it.", "An empty file has no lines."],
    "Count lines whose stripped form is not empty.",
    ["text is the file contents"])
add(problems, "files", "sumlines", "Sum a numbers file", "medium",
    "Each line is an integer. Return their sum. An empty file sums to 0.",
    "text", "total = 0\nfor line in text.splitlines():\n    if line.strip() == \"\":\n        continue\n    total = total + int(line)\nreturn total",
    T((("1\n2\n3\n",), 6), (("",), 0), (("10\n-4",), 6)),
    ["int converts a line.", "Skip a blank line."],
    "Convert each non-blank line and add.",
    ["Lines contain integers"])
add(problems, "files", "first", "First line", "easy",
    "Return the first line with surrounding space removed. If there is no line, return an empty string.",
    "text", "lines = text.splitlines()\nif len(lines) == 0:\n    return \"\"\nreturn lines[0].strip()",
    T((("  hi\nthere\n",), "hi"), (("",), ""), (("x",), "x")),
    ["Index 0 is the first line.", "Guard the empty file."],
    "Split, then strip the first line.",
    ["Return a string"])
add(problems, "files", "last", "Last line", "easy",
    "Return the last line, stripped. If there is no line, return an empty string.",
    "text", "lines = text.splitlines()\nif len(lines) == 0:\n    return \"\"\nreturn lines[-1].strip()",
    T((("a\n b \n",), "b"), (("",), ""), (("only",), "only")),
    ["-1 is the last line.", "strip removes the leftover spaces."],
    "Take the last split line and strip it.",
    ["Return a string"])
add(problems, "files", "words", "Words in a file", "medium",
    "Return how many words are in the file. Words are separated by whitespace, including newlines.",
    "text", "return len(text.split())",
    T((("one two\nthree\n",), 3), (("   \n",), 0), (("solo",), 1)),
    ["split with no argument splits on any whitespace.", "It also drops empty pieces."],
    "Call split and take the length.",
    ["Punctuation stays attached to a word in this problem"])

# --- classes ---
add(problems, "classes", "email", "Employee email", "easy",
    "Define a class Employee whose initializer stores first and last. Give it a method email that returns first.last@team.test in lowercase. Return Employee(first, last).email().",
    "first, last",
    "class Employee:\n    def __init__(self, first, last):\n        self.first = first\n        self.last = last\n    def email(self):\n        return (self.first + \".\" + self.last + \"@team.test\").lower()\nreturn Employee(first, last).email()",
    T((("Ada", "Lovelace"), "ada.lovelace@team.test"), (("Grace", "Hopper"), "grace.hopper@team.test"), (("Lin", "Yu"), "lin.yu@team.test")),
    ["self is the instance.", "Call the method on the instance you constructed."],
    "Store both names and build the address in a method.",
    ["The domain is exactly @team.test"])
add(problems, "classes", "rect", "Rectangle method", "easy",
    "Define Rectangle with width and height and a method area. Return the area of Rectangle(width, height).",
    "width, height",
    "class Rectangle:\n    def __init__(self, width, height):\n        self.width = width\n        self.height = height\n    def area(self):\n        return self.width * self.height\nreturn Rectangle(width, height).area()",
    T(((3, 4), 12), ((0, 5), 0), ((2, 2), 4)),
    ["area uses the attributes saved on self.", "Construct, then call the method."],
    "Multiply the two attributes inside area.",
    ["Inputs are non-negative integers"])
add(problems, "classes", "bank", "Deposit", "medium",
    "Define Account(balance) with deposit(amount) that adds amount and returns the new balance. Return the balance after one deposit.",
    "balance, amount",
    "class Account:\n    def __init__(self, balance):\n        self.balance = balance\n    def deposit(self, amount):\n        self.balance = self.balance + amount\n        return self.balance\nreturn Account(balance).deposit(amount)",
    T(((100, 25), 125), ((0, 0), 0), ((40, -5), 35)),
    ["Update self.balance.", "Return the attribute after the update."],
    "Add the amount onto the stored balance.",
    ["amount may be negative, which is a withdrawal in this problem"])
add(problems, "classes", "ticks", "Counter ticks", "easy",
    "Define Counter that starts at 0 and has tick() which adds 1 and returns the new value. Return the value after calling tick n times.",
    "n",
    "class Counter:\n    def __init__(self):\n        self.value = 0\n    def tick(self):\n        self.value = self.value + 1\n        return self.value\ncounter = Counter()\nlast = 0\nfor _ in range(n):\n    last = counter.tick()\nreturn last",
    T(((3,), 3), ((1,), 1), ((0,), 0)),
    ["The same instance remembers value.", "Zero ticks should return 0, the starting value."],
    "Call tick in a loop on one counter.",
    ["n is a non-negative integer"])
add(problems, "classes", "passmark", "Did they pass", "easy",
    "Define Student(name, score) with passed() that returns True when score is at least 40. Return that boolean.",
    "name, score",
    "class Student:\n    def __init__(self, name, score):\n        self.name = name\n        self.score = score\n    def passed(self):\n        return self.score >= 40\nreturn Student(name, score).passed()",
    T((("Ada", 40), True), (("Sam", 39), False), (("Lin", 100), True)),
    ["40 is a pass.", "The method returns a boolean."],
    "Compare the stored score with 40.",
    ["name is stored even if you do not use it in passed"])
add(problems, "classes", "move", "Move a point", "medium",
    "Define Point(x, y) with move(dx, dy) that changes the point and returns [x, y] afterwards. Return that list.",
    "x, y, dx, dy",
    "class Point:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n    def move(self, dx, dy):\n        self.x = self.x + dx\n        self.y = self.y + dy\n        return [self.x, self.y]\nreturn Point(x, y).move(dx, dy)",
    T(((1, 2, 3, 4), [4, 6]), ((0, 0, 0, 0), [0, 0]), ((5, 5, -1, 2), [4, 7])),
    ["Change both attributes.", "Return a list, not the point object."],
    "Add the deltas and return the new coordinates.",
    ["Coordinates are integers"])

# --- inheritance ---
add(problems, "inheritance", "speak", "A dog speaks", "easy",
    "Animal.speak returns '...'. Dog(Animal) overrides speak to return the name plus ' says woof'. Return Dog(name).speak().",
    "name",
    "class Animal:\n    def __init__(self, name):\n        self.name = name\n    def speak(self):\n        return \"...\"\nclass Dog(Animal):\n    def speak(self):\n        return self.name + \" says woof\"\nreturn Dog(name).speak()",
    T((("Fido",), "Fido says woof"), (("Ada",), "Ada says woof"), (("x",), "x says woof")),
    ["Dog(name) still uses Animal's initializer if Dog does not define one.", "Override speak on Dog."],
    "Subclass Animal and replace speak.",
    ["There is one space around says"])
add(problems, "inheritance", "square", "Square from rectangle", "medium",
    "Rectangle stores width and height and area multiplies them. Square(Rectangle) takes one side and passes it as both width and height using super. Return Square(side).area().",
    "side",
    "class Rectangle:\n    def __init__(self, width, height):\n        self.width = width\n        self.height = height\n    def area(self):\n        return self.width * self.height\nclass Square(Rectangle):\n    def __init__(self, side):\n        super().__init__(side, side)\nreturn Square(side).area()",
    T(((4,), 16), ((0,), 0), ((5,), 25)),
    ["super().__init__ calls the parent initializer.", "A square is a rectangle with equal sides."],
    "Pass side twice into the parent.",
    ["Do not rewrite area"])
add(problems, "inheritance", "manager", "Extra pay", "medium",
    "Employee stores pay. Manager(Employee) also stores bonus, and total returns pay + bonus. Return Manager(pay, bonus).total().",
    "pay, bonus",
    "class Employee:\n    def __init__(self, pay):\n        self.pay = pay\nclass Manager(Employee):\n    def __init__(self, pay, bonus):\n        super().__init__(pay)\n        self.bonus = bonus\n    def total(self):\n        return self.pay + self.bonus\nreturn Manager(pay, bonus).total()",
    T(((100, 15), 115), ((0, 0), 0), ((80, 20), 100)),
    ["Call super before you store bonus.", "total uses both attributes."],
    "Extend the employee with a bonus.",
    ["Both numbers are integers"])
add(problems, "inheritance", "label", "Shared name", "easy",
    "Named stores name. Tag(Named) does not define __init__. label on Tag returns '[' + name + ']'. Return Tag(name).label().",
    "name",
    "class Named:\n    def __init__(self, name):\n        self.name = name\nclass Tag(Named):\n    def label(self):\n        return \"[\" + self.name + \"]\"\nreturn Tag(name).label()",
    T((("bug",), "[bug]"), (("ok",), "[ok]"), (("a",), "[a]")),
    ["A child inherits the initializer.", "self.name was set by Named."],
    "Add a method on the subclass.",
    ["Include the brackets"])
add(problems, "inheritance", "chorus", "Several animals", "medium",
    "Using Animal and Dog from the speak problem, also define Cat whose speak returns the name plus ' says meow'. names is a list of pairs [kind, name] where kind is 'dog' or 'cat'. Return the list of speak() results in order.",
    "names",
    "class Animal:\n    def __init__(self, name):\n        self.name = name\nclass Dog(Animal):\n    def speak(self):\n        return self.name + \" says woof\"\nclass Cat(Animal):\n    def speak(self):\n        return self.name + \" says meow\"\nout = []\nfor kind, name in names:\n    if kind == \"dog\":\n        out.append(Dog(name).speak())\n    else:\n        out.append(Cat(name).speak())\nreturn out",
    T(([[["dog", "Fido"], ["cat", "Ada"]]], ["Fido says woof", "Ada says meow"]), (([],), []), (([["cat", "M"]],), ["M says meow"])),
    ["Each pair builds one animal.", "Append the string the method returns."],
    "Choose Dog or Cat, then call speak.",
    ["kind is either dog or cat"])
add(problems, "inheritance", "who", "Which implementation", "medium",
    "Parent.kind returns 'parent'. Child overrides kind to return 'child'. If which is 'child', return Child().kind(), otherwise return Parent().kind().",
    "which",
    "class Parent:\n    def kind(self):\n        return \"parent\"\nclass Child(Parent):\n    def kind(self):\n        return \"child\"\nif which == \"child\":\n    return Child().kind()\nreturn Parent().kind()",
    T((("child",), "child"), (("parent",), "parent"), (("other",), "parent")),
    ["The class you construct decides which method runs.", "Child() needs parentheses."],
    "Construct the class the argument names.",
    ["Anything other than child uses Parent"])

# --- comprehensions ---
add(problems, "comprehensions", "squares", "Squares", "easy",
    "Return a list of squares from 1 through n. solve(3) returns [1, 4, 9]. solve(0) returns []. Use a list comprehension.",
    "n", "return [i * i for i in range(1, n + 1)]",
    T(((3,), [1, 4, 9]), ((0,), []), ((1,), [1])),
    ["range(1, n + 1) includes n.", "The expression comes before for."],
    "Write a comprehension over the range.",
    ["Return a list"])
add(problems, "comprehensions", "evens", "Keep the evens", "easy",
    "Return a new list of the even numbers, in the same order. Use a comprehension with a condition.",
    "nums", "return [n for n in nums if n % 2 == 0]",
    T((([1, 2, 3, 4],), [2, 4]), (([],), []), (([1, 3],), [])),
    ["The if goes after the for.", "The original order stays."],
    "Filter inside the comprehension.",
    ["Do not sort"])
add(problems, "comprehensions", "lengths", "Word lengths", "medium",
    "Return a dict mapping each word to its length. Words are unique. Use a dict comprehension.",
    "words", "return {word: len(word) for word in words}",
    T(((["cat", "a"],), {"cat": 3, "a": 1}), (([],), {}), ((["python"],), {"python": 6})),
    ["Dict comprehensions use curly braces and a colon.", "len gives the length."],
    "Map each word to len(word).",
    ["Words are unique"])
add(problems, "comprehensions", "upper", "Uppercase each", "easy",
    "Return a new list where each word is uppercase.",
    "words", "return [word.upper() for word in words]",
    T(((["a", "b"],), ["A", "B"]), (([],), []), ((["Ok"],), ["OK"])),
    ["Call upper on each word inside the comprehension.", "The result is a list."],
    "Transform each word.",
    ["Do not join them into one string"])
add(problems, "comprehensions", "flat", "Flatten once", "medium",
    "pairs is a list of two-item lists. Return one list of all the items, left then right, row by row. solve([[1, 2], [3, 4]]) returns [1, 2, 3, 4].",
    "pairs", "return [item for pair in pairs for item in pair]",
    T(([[[1, 2], [3, 4]]], [1, 2, 3, 4]), (([],), []), (([[9]],), [9])),
    ["Two for clauses flatten one level.", "The outer for comes first."],
    "Use a comprehension with two for clauses.",
    ["Each inner list has items you should copy, not wrap"])
add(problems, "comprehensions", "positives", "Positive squares", "medium",
    "Return the squares of the positive numbers only, in order.",
    "nums", "return [n * n for n in nums if n > 0]",
    T((([-2, 3, 0, 4],), [9, 16]), (([-1],), []), (([2],), [4])),
    ["Filter with if n > 0.", "Square the numbers that remain."],
    "Combine a condition and a transformation.",
    ["Zero is not positive"])

# --- generators ---
add(problems, "generators", "squares", "Yield squares", "easy",
    "Define a generator squares that yields 1*1, 2*2, ... n*n. Return list(squares()). solve(3) returns [1, 4, 9].",
    "n",
    "def squares():\n    i = 1\n    while i <= n:\n        yield i * i\n        i = i + 1\nreturn list(squares())",
    T(((3,), [1, 4, 9]), ((0,), []), ((1,), [1])),
    ["yield produces one value and pauses.", "list pulls every yielded value."],
    "Yield inside a loop, then list the generator.",
    ["n is a non-negative integer"])
add(problems, "generators", "down", "Count down", "easy",
    "Yield start, start-1, ... down to 1. Return them as a list. solve(3) returns [3, 2, 1]. solve(0) returns [].",
    "start",
    "def down():\n    i = start\n    while i >= 1:\n        yield i\n        i = i - 1\nreturn list(down())",
    T(((3,), [3, 2, 1]), ((1,), [1]), ((0,), [])),
    ["Stop when i drops below 1.", "Yield before you subtract."],
    "Yield a decreasing counter.",
    ["Do not include 0"])
add(problems, "generators", "evens", "Even yields", "easy",
    "Yield the even numbers from 0 up to and including n if n is even. Return them as a list. solve(5) returns [0, 2, 4].",
    "n",
    "def evens():\n    i = 0\n    while i <= n:\n        yield i\n        i = i + 2\nreturn list(evens())",
    T(((5,), [0, 2, 4]), ((0,), [0]), ((1,), [0])),
    ["Start at 0 and step by 2.", "Include n when it is even because the loop checks <= n."],
    "Yield every second integer.",
    ["n is a non-negative integer"])
add(problems, "generators", "running", "Running totals", "medium",
    "Yield the running total after each number. solve([1, 2, 3]) returns [1, 3, 6]. Return a list.",
    "nums",
    "def totals():\n    total = 0\n    for n in nums:\n        total = total + n\n        yield total\nreturn list(totals())",
    T((([1, 2, 3],), [1, 3, 6]), (([],), []), (([4],), [4])),
    ["Add before you yield.", "The generator closes over nums."],
    "Yield the updated total on each item.",
    ["Return a list of the yielded totals"])
add(problems, "generators", "fib", "First Fibonacci numbers", "medium",
    "Yield the first n Fibonacci numbers starting from 0, 1. Return them as a list. solve(6) returns [0, 1, 1, 2, 3, 5].",
    "n",
    "def fibs():\n    a = 0\n    b = 1\n    count = 0\n    while count < n:\n        yield a\n        a, b = b, a + b\n        count = count + 1\nreturn list(fibs())",
    T(((6,), [0, 1, 1, 2, 3, 5]), ((1,), [0]), ((0,), [])),
    ["Yield a, then advance the pair.", "Stop after n yields."],
    "Keep two running numbers inside the generator.",
    ["n is a small non-negative integer"])
add(problems, "generators", "long", "Long words", "medium",
    "Yield each word whose length is greater than 3, in order. Return them as a list.",
    "words",
    "def long_words():\n    for word in words:\n        if len(word) > 3:\n            yield word\nreturn list(long_words())",
    T(((["cat", "python", "code"],), ["python", "code"]), ((["a"],), []), (([],), [])),
    ["yield only inside the if.", "list keeps the order."],
    "Yield words that pass the length test.",
    ["3 itself is not enough; the word must be longer"])

# --- decorators ---
add(problems, "decorators", "double", "Double the return", "medium",
    "Define a decorator double that multiplies a function's result by 2. Use it on inc(x), which returns x + 1. Return inc(n). solve(3) returns 8.",
    "n",
    "def double(fn):\n    def inner(x):\n        return fn(x) * 2\n    return inner\n@double\ndef inc(x):\n    return x + 1\nreturn inc(n)",
    T(((3,), 8), ((0,), 2), ((10,), 22)),
    ["A decorator takes a function and returns a function.", "@double replaces inc with inner."],
    "Wrap the call and double whatever it returns.",
    ["Return a number"])
add(problems, "decorators", "plus", "Add one after", "medium",
    "Define a decorator plus that adds 1 to a function's result. Use it on value(x), which returns x. Return value(n). solve(4) returns 5.",
    "n",
    "def plus(fn):\n    def inner(x):\n        return fn(x) + 1\n    return inner\n@plus\ndef value(x):\n    return x\nreturn value(n)",
    T(((4,), 5), ((0,), 1), ((-2,), -1)),
    ["Call fn(x) inside the wrapper.", "Add after the call."],
    "Return the wrapped result plus one.",
    ["Return a number"])
add(problems, "decorators", "shout", "Uppercase the return", "medium",
    "Define a decorator shout that uppercases a function's string result. Use it on greet(name), which returns Hello, name. Return greet(name).",
    "name",
    "def shout(fn):\n    def inner(who):\n        return fn(who).upper()\n    return inner\n@shout\ndef greet(who):\n    return \"Hello, \" + who\nreturn greet(name)",
    T((("ada",), "HELLO, ADA"), (("Sam",), "HELLO, SAM"), (("x",), "HELLO, X")),
    ["upper applies to the string the function returned.", "The wrapper must accept the same argument."],
    "Call the original function and uppercase its result.",
    ["There is a comma and a space after Hello"])
add(problems, "decorators", "floor0", "No negative result", "medium",
    "Define a decorator at_least_zero. If the wrapped function returns a negative number, the wrapper returns 0. Otherwise it returns the number. Use it on same(x), which returns x. Return same(n).",
    "n",
    "def at_least_zero(fn):\n    def inner(x):\n        result = fn(x)\n        if result < 0:\n            return 0\n        return result\n    return inner\n@at_least_zero\ndef same(x):\n    return x\nreturn same(n)",
    T(((3,), 3), ((-4,), 0), ((0,), 0)),
    ["Store the inner result before you decide.", "Zero stays zero."],
    "Replace only negative results.",
    ["Return an integer"])
add(problems, "decorators", "twice", "Call twice and add", "hard",
    "Define a decorator two_sum that calls the wrapped function twice on the same argument and returns the sum of the two results. Use it on inc(x), which returns x + 1. Return inc(n). solve(3) returns 8.",
    "n",
    "def two_sum(fn):\n    def inner(x):\n        return fn(x) + fn(x)\n    return inner\n@two_sum\ndef inc(x):\n    return x + 1\nreturn inc(n)",
    T(((3,), 8), ((0,), 2), ((5,), 12)),
    ["Call fn(x) two times.", "Add those two numbers."],
    "The wrapper adds a pair of calls.",
    ["inc itself only adds 1 once per call"])
add(problems, "decorators", "exclaim", "Stamp a mark", "medium",
    "Define a decorator exclaim that appends ! to a string result. Use it on word(text), which returns text unchanged. Return word(text).",
    "text",
    "def exclaim(fn):\n    def inner(value):\n        return fn(value) + \"!\"\n    return inner\n@exclaim\ndef word(value):\n    return value\nreturn word(text)",
    T((("go",), "go!"), (("ok",), "ok!"), (("",), "!")),
    ["The wrapper receives the original argument.", "Add the mark to the returned string."],
    "Concatenate '!' after the wrapped call.",
    ["No extra space"])


def check_all():
    for problem in problems:
        ns = {}
        exec(problem["solution"], ns)
        solve = ns["solve"]
        for index, test in enumerate(problem["tests"], start=1):
            got = solve(*test["args"])
            if got != test["expected"]:
                raise SystemExit(
                    f"{problem['id']} test {index}: got {got!r} expected {test['expected']!r}"
                )
        if not (5 <= 6 <= 10):
            raise SystemExit("range")
        if len(problem["hints"]) < 2:
            raise SystemExit(problem["id"] + " hints")


MODULES = [
    {"id": "basics", "title": "Basics", "blurb": "What a program is, then names, numbers, and text."},
    {"id": "control", "title": "Decisions and loops", "blurb": "Choose a path, then repeat it on purpose."},
    {"id": "collections", "title": "Collections", "blurb": "Lists, sets, and dictionaries."},
    {"id": "functions", "title": "Functions", "blurb": "Named work, scope, and the standard library."},
    {"id": "robust", "title": "Failure and files", "blurb": "Expect bad input, then read text the way a file gives it to you."},
    {"id": "objects", "title": "Objects", "blurb": "Classes, methods, and inheritance."},
    {"id": "advanced", "title": "Advanced Python", "blurb": "Comprehensions, generators, and decorators."},
]


def concept(cid, module, order, minutes, title, summary, video, paragraphs, sample, mistake, frames, checks):
    return {
        "id": cid,
        "module": module,
        "order": order,
        "minutes": minutes,
        "title": title,
        "summary": summary,
        "video": video,
        "paragraphs": paragraphs,
        "sample": sample,
        "mistake": mistake,
        "frames": frames,
        "checks": checks,
    }


concepts = [
    concept(
        "program", "basics", 1, 20, "What a Python program is",
        "A program is a list of statements Python runs from top to bottom. print shows a value. A comment is a note for a person.",
        {"youtubeId": "hEgO047GxaQ", "title": "Introduction to Python", "author": "Telusko", "language": "English"},
        [
            "Python reads your file from the first line to the last. A statement is one instruction: show this, store this, decide this. When you practice here, solve is the function that receives the inputs and returns the answer. Returning is the graded form of the print you see in the video.",
            "print(value) writes a line on the screen. Text belongs in quotes. A line that starts with # is a comment: Python skips it. Blank lines do not change the order. The next session gives those values names so you can use them again.",
        ],
        'print("Hello, Ada")\n# a comment is skipped\nprint("Next line")',
        "Writing print Hello without quotes is a request to print a name, not the word Hello. Text needs quotes.",
        [
            frame("Python starts at the first statement.", [("print(\"Hello, Ada\")", True), ("# a comment is skipped", False), ("print(\"Next line\")", False)], [("screen", "", False)]),
            frame("The first print writes a line. The comment is skipped.", [("print(\"Hello, Ada\")", False), ("# a comment is skipped", False), ("print(\"Next line\")", False)], [("screen", "Hello, Ada", True)]),
            frame("The next real statement runs. Nothing jumped ahead.", [("print(\"Hello, Ada\")", False), ("# a comment is skipped", False), ("print(\"Next line\")", True)], [("screen", "Hello, Ada", False), ("screen", "Next line", True)]),
            frame("On this site, solve returns the line you would have printed.", [("def solve(name):", True), ("    return \"Hello, \" + name", True)], [("returns", "Hello, Ada", True)]),
        ],
        [
            q("program", 1, "What does Python do with a line that starts with #?", ["Runs it as code", "Skips it as a comment", "Prints it", "Stores it in a variable"], 1, "A comment is a note. The runner ignores it."),
            q("program", 2, "Which line prints the word hi?", ["print(hi)", "print(\"hi\")", "hi print", "show hi"], 1, "The quotes make hi text. Without them, Python looks for a name called hi."),
            q("program", 3, "In what order do statements run?", ["Bottom to top", "Alphabetical", "Top to bottom, skipping comments", "Only the last line"], 2, "Execution follows the file downward. Comments are not statements."),
            q("program", 4, "What does the checker call when you press Run tests?", ["print", "main", "solve", "start"], 2, "Every coding problem on this course is a function named solve."),
            q("program", 5, "Which character starts a comment?", ["//", "#", "/*", "--"], 1, "Python comments start with #."),
        ],
    ),
    concept(
        "variables", "basics", 2, 25, "Variables and names",
        "A variable is a name attached to a value. Assignment points the name at a value. You can point it somewhere else later.",
        {"youtubeId": "cQT33yu9pY8", "title": "Python Variables", "author": "Programming with Mosh", "language": "English"},
        [
            "A name is how you keep a value. score = 10 means: when I write score, use 10. A later line score = score + 1 reads the current 10, adds 1, and points score at 11. The old 10 is not edited. The name moves.",
            "Names use letters, digits, and underscores, and they cannot start with a digit. Python cares about spelling and case: Score and score are different. Choose names that say what the value is for. The next session is the arithmetic you will store in those names.",
        ],
        "score = 10\nscore = score + 5\nprint(score)",
        "Writing score + 5 on its own computes 15 and throws it away. The name changes only if you assign.",
        [
            frame("The name score is attached to 10.", [("score = 10", True), ("score = score + 5", False)], [("score", "10", True)]),
            frame("Python reads the current score, which is 10.", [("score = 10", False), ("score = score + 5", True)], [("score", "10", True), ("score + 5", "15", False)]),
            frame("Assignment points score at the new value. 10 is no longer what the name means.", [("score = score + 5", True)], [("score", "15", True)]),
            frame("A second name can point at the same number without changing the first.", [("alias = score", True)], [("score", "15", False), ("alias", "15", True)]),
        ],
        [
            q("variables", 1, "After a = 1 and then a = a + 2, what is a?", ["1", "2", "3", "a + 2"], 2, "The second assignment reads 1, adds 2, and stores 3."),
            q("variables", 2, "Which name is legal?", ["2nd", "user_name", "class", "first-name"], 1, "user_name starts with a letter and uses an underscore. class is a keyword, 2nd starts with a digit, and the hyphen is subtraction."),
            q("variables", 3, "What is true about Score and score?", ["They are the same name", "They are different names", "Score is illegal", "score overwrites Score automatically"], 1, "Python names are case-sensitive."),
            q("variables", 4, "What does alias = score do?", ["Deletes score", "Points alias at the current value of score", "Adds the two names", "Prints score"], 1, "Assignment attaches the name on the left to the value on the right."),
            q("variables", 5, "Which line actually changes score from 10 to 15?", ["score + 5", "print(score + 5)", "score = score + 5", "score == 15"], 2, "Only assignment rebinds the name. == compares."),
        ],
    ),
    concept(
        "numbers", "basics", 3, 25, "Numbers and operators",
        "Integers and floats are different kinds of numbers. +, -, *, /, //, %, and ** each do one job, and parentheses decide what happens first.",
        {"youtubeId": "khKv-8q7YmY", "title": "Integers and Floats - Working with Numeric Data", "author": "Corey Schafer", "language": "English"},
        [
            "An integer has no fractional part: 7. A float does: 7.0. Addition and multiplication work on both. The operator / always produces a float. // throws away the fractional part toward negative infinity and is the operator you want for 'how many whole groups'. % is the leftover. ** is power.",
            "Python evaluates ** before *, /, //, and %, and those before + and -. Same-strength operators run left to right. Parentheses are how you say 'this first' without memorizing the table. Comparisons such as < come later and produce True or False, which the next decision session uses.",
        ],
        "print(7 // 2)  # 3\nprint(7 % 2)   # 1\nprint((2 + 3) * 4)",
        "7 / 2 is 3.5, not 3. If you wanted whole groups, use //.",
        [
            frame("7 divided into groups of 2.", [("groups = 7 // 2", True)], [("7", "7", False), ("groups", "3", True)]),
            frame("The leftover is a different operator.", [("left = 7 % 2", True)], [("groups", "3", False), ("left", "1", True)]),
            frame("Parentheses pull the addition in front of the multiplication.", [("(2 + 3) * 4", True)], [("2 + 3", "5", True), ("result", "20", False)]),
            frame("The multiply runs on the parenthesized 5.", [("(2 + 3) * 4", True)], [("result", "20", True)]),
        ],
        [
            q("numbers", 1, "What is 7 // 2?", ["3.5", "3", "4", "1"], 1, "Floor division keeps the whole groups."),
            q("numbers", 2, "What is 7 % 2?", ["3.5", "3", "1", "0"], 2, "The remainder after removing groups of 2 is 1."),
            q("numbers", 3, "What is 2 ** 3?", ["5", "6", "8", "9"], 2, "2 to the power 3 is 8."),
            q("numbers", 4, "What kind of value does 4 / 2 produce?", ["An integer 2", "A float 2.0", "A string", "None"], 1, "The / operator produces a float even when the division is exact."),
            q("numbers", 5, "What is (2 + 3) * 4?", ["14", "20", "24", "9"], 1, "The parentheses make 5, then 5 * 4 is 20."),
        ],
    ),
    concept(
        "strings", "basics", 4, 30, "Strings",
        "A string is a sequence of characters. You can index it, slice it, and ask it for a new string with a method. The original string does not change.",
        {"youtubeId": "k9TUPpGqYTo", "title": "Strings - Working with Textual Data", "author": "Corey Schafer", "language": "English"},
        [
            "Indexes start at 0. text[0] is the first character and text[-1] is the last. A slice text[start:stop] includes start and excludes stop. text[::-1] steps backward through the whole string. len(text) is the number of characters.",
            "Methods such as upper, strip, count, and replace return a new string. If you want to keep the new one, assign it. Strings and numbers do not add to each other: \"age: \" + 12 is an error, while \"age: \" + str(12) is text. Lists, next, use the same index idea on a sequence of values.",
        ],
        'word = "Python"\nprint(word[0])\nprint(word[1:4])\nprint(word.upper())',
        "word[1:4] is yth, not ytho. The stop index is not included.",
        [
            frame("Each character has an index. 0 is the first.", [("word = \"Python\"", True)], [("0", "P", True), ("1", "y", False), ("2", "t", False), ("5", "n", False)]),
            frame("A slice keeps start and stops before stop. 1:4 is y, t, h.", [("word[1:4]", True)], [("slice", "yth", True)]),
            frame("upper builds a new string. word itself is still Python.", [("shout = word.upper()", True)], [("word", "Python", False), ("shout", "PYTHON", True)]),
            frame("-1 walks in from the end.", [("word[-1]", True)], [("last", "n", True)]),
        ],
        [
            q("strings", 1, "What is \"Python\"[0]?", ["P", "y", "n", "Python"], 0, "The first index is 0."),
            q("strings", 2, "What is \"Python\"[1:4]?", ["Pyt", "yth", "ytho", "thon"], 1, "Start at 1 and stop before 4: y, t, h."),
            q("strings", 3, "What does \"hi\".upper() return?", ["hi", "HI", "Hi", "It changes nothing and returns None"], 1, "upper returns a new uppercase string."),
            q("strings", 4, "Which expression gets the last character of word?", ["word[len]", "word[-1]", "word[1]", "word.last"], 1, "Negative indexes count from the end. -1 is the last character."),
            q("strings", 5, "Why does \"age: \" + 12 fail?", ["+ cannot join text and a number", "12 is too small", "Quotes are illegal", "upper must be called first"], 0, "Convert the number with str, or print them as separate arguments."),
        ],
    ),
    concept(
        "decisions", "control", 5, 25, "Decisions",
        "if, elif, and else choose one path. The condition is an expression that is true or false.",
        {"youtubeId": "DZwmZ8Usvnk", "title": "Conditionals and Booleans - If, Else, and Elif", "author": "Corey Schafer", "language": "English"},
        [
            "A condition uses comparison operators: ==, !=, <, <=, >, >=. They produce True or False. and, or, and not combine conditions. if runs its block only when the condition is true. elif tries another condition when earlier ones were false. else runs when nothing matched. The blocks are indented.",
            "Order matters. Check the special case before the general one: divisible by 15 before divisible by 3. == asks 'are these equal?'. = assigns and is a syntax error inside a condition. After decisions, loops repeat a block you already know how to write.",
        ],
        'if score >= 90:\n    band = "A"\nelif score >= 80:\n    band = "B"\nelse:\n    band = "keep going"',
        "Using = inside if tries to assign. Comparison is ==.",
        [
            frame("score is 85. The first test asks if that is at least 90.", [("score = 85", False), ("if score >= 90", True), ("elif score >= 80", False), ("else", False)], [("score", "85", True), ("path", "not this one", False)]),
            frame("90 fails, so Python tries elif. 85 is at least 80.", [("if score >= 90", False), ("elif score >= 80", True)], [("path", "B", True)]),
            frame("else does not run. One branch won.", [("else", False)], [("band", "B", True)]),
            frame("A combined test uses and: both sides must be true.", [("n % 3 == 0 and n % 5 == 0", True)], [("n", "15", True), ("result", "both", True)]),
        ],
        [
            q("decisions", 1, "Which operator asks whether two values are equal?", ["=", "==", "!=", ":="], 1, "= assigns. == compares."),
            q("decisions", 2, "When does else run?", ["Always", "When the if was true", "When no earlier condition was true", "Before if"], 2, "else is the leftover path."),
            q("decisions", 3, "score is 85. Which band does the sample choose?", ["A", "B", "keep going", "It crashes"], 1, "85 fails >= 90 and passes >= 80, so the elif runs."),
            q("decisions", 4, "What is True and False?", ["True", "False", "None", "An error"], 1, "and is true only when both sides are true."),
            q("decisions", 5, "Why check 'divisible by 15' before 'divisible by 3'?", ["15 is larger, so it is faster", "A multiple of 15 is also a multiple of 3, so the special case must come first", "elif is illegal after if", "15 is odd"], 1, "If the general test comes first, the special case never gets a turn."),
        ],
    ),
    concept(
        "loops", "control", 6, 30, "Loops",
        "A loop repeats a block. for walks a sequence. while repeats until a condition becomes false. range counts.",
        {"youtubeId": "6iF8Xb7Z3wQ", "title": "Loops and Iterations - For/While Loops", "author": "Corey Schafer", "language": "English"},
        [
            "for item in items: runs the block once per item, with item pointing at the current one. range(n) produces 0, 1, ... n-1. range(1, n + 1) includes n. A while loop needs a condition and a step that moves toward making that condition false. If the step is missing, the loop never ends, and the checker stops it.",
            "break leaves the loop early. continue skips to the next item. A total or a counter usually lives outside the loop and is updated inside it. Start a 'largest so far' with the first item, not with 0, or a list of negative numbers will look empty. Lists are the sequences you will loop over next.",
        ],
        "total = 0\nfor i in range(1, 5):\n    total = total + i\n# total is 10",
        "range(1, 5) stops before 5. It is 1, 2, 3, 4, and the sum is 10, not 15.",
        [
            frame("range(1, 5) is about to hand over 1. total starts at 0.", [("for i in range(1, 5):", True), ("    total = total + i", False)], [("i", "1", True), ("total", "0", False)]),
            frame("Add 1. total becomes 1.", [("    total = total + i", True)], [("i", "1", False), ("total", "1", True)]),
            frame("The loop continues through 2, 3, and 4. 5 is not produced.", [("for i in range(1, 5):", True)], [("i", "4", True), ("total", "10", True)]),
            frame("After the loop, total is the whole sum.", [("print(total)", True)], [("total", "10", True)]),
        ],
        [
            q("loops", 1, "Which numbers does range(1, 5) produce?", ["1, 2, 3, 4, 5", "1, 2, 3, 4", "0, 1, 2, 3, 4", "5"], 1, "The stop value is excluded."),
            q("loops", 2, "What does break do?", ["Skips to the next item", "Leaves the loop", "Restarts the program", "Deletes the list"], 1, "break exits the loop. continue skips one item."),
            q("loops", 3, "Where should a running total be created?", ["Inside the loop, so it resets every time", "Before the loop", "After the loop", "Inside range"], 1, "If you create it inside, each pass starts over."),
            q("loops", 4, "A while loop never ends when:", ["The condition starts true and the body never makes it false", "You use for instead", "The list is empty", "You indent the body"], 0, "Something in the body has to move the condition toward false."),
            q("loops", 5, "Why is 0 a bad starting 'largest' for [-5, -1]?", ["0 is not in the list and is larger than both items", "Negative numbers cannot be compared", "Loops skip negatives", "0 is illegal"], 0, "Start from the first item, then replace it when you see a larger one."),
        ],
    ),
    concept(
        "lists", "collections", 7, 30, "Lists, tuples, and sets",
        "A list keeps items in order and lets you change them. A tuple keeps items in order and does not. A set keeps each value once, with no indexes.",
        {"youtubeId": "W8KRzm-HUcc", "title": "Lists, Tuples, and Sets", "author": "Corey Schafer", "language": "English"},
        [
            "A list is written with square brackets. Indexing and slicing work as they did for strings. append adds to the end. Because lists can change, two names can refer to the same list: if you append through one name, the other sees it. A slice or the list() function builds a new list when you need a copy.",
            "A tuple uses parentheses and cannot be appended to. That makes it a good record of fixed pieces, such as a coordinate. A set uses curly braces, drops duplicates, and does not keep order you can index. len(set(items)) is the number of distinct values. Dictionaries, next, also use curly braces, but they store pairs.",
        ],
        'scores = [10, 20, 30]\nscores.append(40)\nunique = {1, 1, 2}\npoint = (3, 4)',
        "unique = {1, 1, 2} has two items, not three. A set keeps 1 only once.",
        [
            frame("A list stores items at indexes.", [("scores = [10, 20, 30]", True)], [("0", "10", True), ("1", "20", False), ("2", "30", False)]),
            frame("append adds at the end. Existing indexes stay put.", [("scores.append(40)", True)], [("3", "40", True)]),
            frame("A set collapses duplicates. There is no index 0 to ask for.", [("unique = {1, 1, 2}", True)], [("set", "1, 2", True)]),
            frame("A tuple packs a fixed pair. You can read it. You cannot append.", [("point = (3, 4)", True)], [("x", "3", True), ("y", "4", True)]),
        ],
        [
            q("lists", 1, "What is [10, 20, 30][1]?", ["10", "20", "30", "1"], 1, "Index 1 is the second item."),
            q("lists", 2, "What does append do?", ["Inserts at the start", "Adds one item at the end", "Sorts the list", "Deletes duplicates"], 1, "append grows the end of the list."),
            q("lists", 3, "How many items are in {1, 1, 2}?", ["3", "2", "1", "0"], 1, "A set stores each distinct value once."),
            q("lists", 4, "Which collection refuses append?", ["A list", "A tuple", "Both", "Neither"], 1, "Tuples are ordered and fixed."),
            q("lists", 5, "Two names refer to the same list. You append through one. What does the other see?", ["The original list", "The list with the new item", "An error", "A set"], 1, "Both names point at one list object."),
        ],
    ),
    concept(
        "dicts", "collections", 8, 30, "Dictionaries",
        "A dictionary maps a key to a value. Lookup is by key, not by position.",
        {"youtubeId": "daefaLgNkw0", "title": "Dictionaries - Working with Key-Value Pairs", "author": "Corey Schafer", "language": "English"},
        [
            "data[\"age\"] gets the value stored under that key, or raises KeyError if the key is absent. data.get(\"age\", 0) returns 0 instead of crashing. Assigning data[key] = value adds the pair or replaces the old value for that key. Keys are unique. Values do not have to be.",
            "Looping over a dict visits its keys. data.values() visits the values, and data.items() visits pairs. A frequency table is the pattern you will use constantly: counts[ch] = counts.get(ch, 0) + 1. Build a new dict when the problem says not to change the input. Functions, next, are how you name that pattern and reuse it.",
        ],
        'counts = {}\nfor ch in "aab":\n    counts[ch] = counts.get(ch, 0) + 1',
        "counts[ch] = counts[ch] + 1 crashes the first time ch appears, because there is no value to read yet. get supplies the 0.",
        [
            frame("The dict starts empty. The first character has no key yet.", [("counts = {}", True), ("ch = \"a\"", False)], [("counts", "{}", True)]),
            frame("get returns 0, then we store 1 under a.", [("counts[\"a\"] = 0 + 1", True)], [("a", "1", True)]),
            frame("The second a reads the 1 and stores 2.", [("counts[\"a\"] = 1 + 1", True)], [("a", "2", True)]),
            frame("b is new, so it starts at 1. Keys stay unique.", [("counts[\"b\"] = 1", True)], [("a", "2", False), ("b", "1", True)]),
        ],
        [
            q("dicts", 1, "What does data.get(\"z\", 0) return when z is missing?", ["It raises KeyError", "0", "None", "\"z\""], 1, "The second argument is the fallback."),
            q("dicts", 2, "What does data[\"z\"] do when z is missing?", ["Returns 0", "Returns None", "Raises KeyError", "Creates the key"], 2, "Bracket lookup does not invent a missing key."),
            q("dicts", 3, "Assigning data[\"a\"] = 9 when a already exists will:", ["Add a second a", "Replace the old value", "Crash", "Delete the dict"], 1, "A key appears once. Assignment updates its value."),
            q("dicts", 4, "Looping for key in data visits:", ["Values", "Keys", "Indexes", "Only missing keys"], 1, "A dict iterates over its keys."),
            q("dicts", 5, "What does len(data) count?", ["Keys", "Values plus keys", "Only integers", "The longest value"], 0, "Each pair contributes one to the length."),
        ],
    ),
    concept(
        "functions", "functions", 9, 30, "Functions",
        "A function names a piece of work. Parameters are the inputs. return sends a value back. Without return, the result is None.",
        {"youtubeId": "9Os0o3wzS_I", "title": "Functions", "author": "Corey Schafer", "language": "English"},
        [
            "def solve(width, height): defines the function the checker calls. The names width and height receive the arguments for that call. return hands a value back and leaves the function immediately. Code after a return in the same block does not run. If you forget return, the function hands back None, and the tests fail even when you computed the right number.",
            "A function can call another function, including one defined inside it. That inner function is useful when a helper only makes sense for this problem. Parameters are local: assigning to a parameter rebinds the local name and does not change the caller's variable, unless the value is a mutable object and you mutate it. Scope is the next session, and it is mostly about this rule.",
        ],
        "def area(width, height):\n    return width * height\n\nprint(area(3, 4))",
        "Printing the area shows it and still returns None. The caller only receives what you return.",
        [
            frame("A call passes arguments into the parameters, in order.", [("area(3, 4)", True)], [("width", "3", True), ("height", "4", True)]),
            frame("return computes the value and hands it back.", [("return width * height", True)], [("returns", "12", True)]),
            frame("The call's result is 12. The parameters no longer exist.", [("print(area(3, 4))", True)], [("screen", "12", True)]),
            frame("A missing return hands back None, even if you printed the right number.", [("print(width * height)", True), ("# no return", True)], [("returns", "None", True)]),
        ],
        [
            q("functions", 1, "What does a function return if it has no return statement?", ["0", "False", "None", "The last print"], 2, "The default result is None."),
            q("functions", 2, "What are parameters?", ["The values the caller receives", "Names that receive the arguments", "Global variables", "Comments"], 1, "Arguments are the values. Parameters are the names that catch them."),
            q("functions", 3, "What happens to code placed after return in the same block?", ["It runs next", "It does not run", "It becomes a parameter", "It loops"], 1, "return leaves the function."),
            q("functions", 4, "Which keyword defines a function?", ["function", "def", "fun", "lambda only"], 1, "def name(...): starts a function."),
            q("functions", 5, "Why do the coding problems insist on the name solve?", ["Python requires that name", "The checker calls solve with each test", "print is illegal", "Other names are slower"], 1, "You can define helpers with any name. The entry the checker calls is solve."),
        ],
    ),
    concept(
        "scope", "functions", 10, 25, "Scope",
        "A name is visible in the region where it was bound. Python looks outward: local, then enclosing, then global, then built-in.",
        {"youtubeId": "QVdf0LgmICw", "title": "Variable Scope - Understanding the LEGB rule", "author": "Corey Schafer", "language": "English"},
        [
            "A name assigned inside a function is local to that function. The parameter n in an inner function is a different n from the parameter n outside it. An inner function can read a name from the function that encloses it, as long as the inner function does not assign to that name. That outward search is the LEGB rule: Local, Enclosing, Global, Built-in.",
            "Built-ins such as min, len, and sum live in the last place Python looks. If you define your own min, you hide the built-in inside that region. global and nonlocal exist so you can assign to an outer name, and they are rarely the tool you want. Prefer returning a value. The next session uses names that live in modules: math.gcd is a name you imported, not one you assigned.",
        ],
        "def solve(n):\n    def inner(n):\n        return n * 10\n    return [inner(2), n]",
        "If the inner function assigns to total and you expected it to change the outer total, it created a new local instead. Read freely. Assign only when you mean a new local, or declare nonlocal.",
        [
            frame("solve is called with 5. Its local n is 5.", [("def solve(n):", True)], [("solve.n", "5", True)]),
            frame("inner is called with 2. Its own n hides the outer one.", [("def inner(n):", True), ("    return n * 10", True)], [("inner.n", "2", True), ("returns", "20", True)]),
            frame("Back in solve, n was never replaced.", [("return [inner(2), n]", True)], [("list", "[20, 5]", True)]),
            frame("Python looks outward only when the local region has no assignment to that name.", [("LEGB", True)], [("1 local", "inner.n", True), ("2 enclosing", "solve.n", False), ("3 global", "module", False), ("4 built-in", "min, len", False)]),
        ],
        [
            q("scope", 1, "What does LEGB stand for?", ["List, Element, Group, Boolean", "Local, Enclosing, Global, Built-in", "Loop, Else, Global, Break", "Local, Export, Global, Binding"], 1, "That is the order Python searches."),
            q("scope", 2, "In the sample, what does solve(5) return?", ["[50, 5]", "[20, 5]", "[20, 2]", "[10, 5]"], 1, "inner(2) uses the inner n. The outer n stays 5."),
            q("scope", 3, "An inner function can read a name from the enclosing function when:", ["It also assigns to that name", "It does not assign to that name", "The name is a built-in", "The name starts with _"], 1, "An assignment makes the name local to the inner function for the whole function."),
            q("scope", 4, "What happens if you define your own function named min?", ["The built-in min is deleted everywhere forever", "Your min hides the built-in in that region", "Python rejects the name", "min starts meaning maximum"], 1, "The local or global name is found before the built-in."),
            q("scope", 5, "Which tool should you prefer when a function needs to hand a number back?", ["global", "return", "nonlocal", "print"], 1, "Return a value. Reach for global only when you truly mean a module-level name."),
        ],
    ),
    concept(
        "modules", "functions", 11, 25, "Modules and the standard library",
        "A module is a file of names. import math lets you call math.gcd. The standard library is the set of modules that ship with Python.",
        {"youtubeId": "CqvZ3vGoGs0", "title": "Import Modules and Exploring The Standard Library", "author": "Corey Schafer", "language": "English"},
        [
            "import math loads the module and binds the name math. You then use math.factorial, math.gcd, math.isqrt, math.prod, math.comb, and math.ceil. The prefix is the point: factorial clearly comes from math, not from your own function. from math import gcd binds gcd directly. That is convenient and easier to confuse with a name you wrote.",
            "You do not need to install these. They are already in the Python that runs your solution. Read the name before you reimplement it: a product, a greatest common divisor, and an integer square root are already there. After this, we deal with the moment a call fails.",
        ],
        "import math\nprint(math.gcd(12, 18))\nprint(math.isqrt(15))",
        "import math.gcd is not the syntax. Import the module, then use the dot, or use from math import gcd.",
        [
            frame("import binds the module to a name.", [("import math", True)], [("math", "the math module", True)]),
            frame("The dot looks up a function inside that module.", [("math.gcd(12, 18)", True)], [("gcd", "6", True)]),
            frame("isqrt stays in integers. 15 is not a perfect square.", [("math.isqrt(15)", True)], [("isqrt", "3", True)]),
            frame("from math import gcd binds the function itself.", [("from math import gcd", True), ("gcd(12, 18)", True)], [("gcd", "6", True)]),
        ],
        [
            q("modules", 1, "What does import math bind?", ["Every math function as a global", "The name math to the module", "A calculator window", "Only gcd"], 1, "You reach functions through the module name."),
            q("modules", 2, "Which call is legal after import math?", ["math.gcd(12, 18)", "gcd(12, 18)", "math(gcd, 12, 18)", "import math.gcd(12, 18)"], 0, "The function is an attribute of the module."),
            q("modules", 3, "What does from math import gcd do?", ["Copies the number 12", "Binds the name gcd to that function", "Deletes math", "Imports every module"], 1, "The name gcd now refers to the function, with no prefix."),
            q("modules", 4, "math.isqrt(15) returns:", ["3.872", "3", "4", "15"], 1, "Integer square root rounds down and stays an int."),
            q("modules", 5, "Where do math, json, and random come from?", ["You must write them yourself", "The standard library that ships with Python", "A website you call at runtime", "Only from pip"], 1, "This course's runner already has the standard library."),
        ],
    ),
    concept(
        "errors", "robust", 12, 25, "Errors and guards",
        "Some failures you prevent with a check. Some you catch with try and except. Name the error you expect.",
        {"youtubeId": "NIWwJbo-9_8", "title": "Using Try/Except Blocks for Error Handling", "author": "Corey Schafer", "language": "English"},
        [
            "int(\"no\") raises ValueError. data[\"missing\"] raises KeyError. A bare except catches everything, including bugs you wanted to see. Write except KeyError when that is the failure you designed for. Sometimes a check is clearer than a catch: if b == 0: return None before dividing.",
            "None is a useful answer for 'there is no result', and it is different from 0, from an empty string, and from the string \"missing\". The problem statement tells you which one to use. Catching an error does not fix the value. The except block has to return a deliberate result. Next we read text in the shape a file would give you.",
        ],
        "try:\n    return data[key]\nexcept KeyError:\n    return \"missing\"",
        "except: with no name hides typos in your own code. Catch the error you mean.",
        [
            frame("The lookup runs. a exists, so nothing fails.", [("try: return data[key]", True)], [("key", "a", True), ("returns", "1", True)]),
            frame("A missing key raises KeyError inside the try.", [("try: return data[\"b\"]", True)], [("error", "KeyError", True)]),
            frame("except catches that error and returns the planned value.", [("except KeyError:", True), ("    return \"missing\"", True)], [("returns", "missing", True)]),
            frame("A check can avoid the error entirely.", [("if b == 0: return None", True)], [("b", "0", True), ("returns", "None", True)]),
        ],
        [
            q("errors", 1, "Which error does a missing dict key raise?", ["ValueError", "KeyError", "TypeError", "IndexError"], 1, "Bracket lookup on a missing key raises KeyError."),
            q("errors", 2, "Why avoid a bare except?", ["It is slower", "It also catches bugs you did not plan for", "It cannot catch KeyError", "It returns None automatically"], 1, "Name the error so unexpected failures stay visible."),
            q("errors", 3, "What should you do before dividing by b when b might be 0?", ["Catch every error", "Check for 0 and return a deliberate result", "Convert b to a string", "Use a set"], 1, "A guard is clearer when the bad case is easy to test."),
            q("errors", 4, "None means:", ["Zero", "Empty string", "No result", "False only"], 2, "None is its own value. Do not confuse it with 0 or \"\"."),
            q("errors", 5, "int(\"12\") returns:", ["\"12\"", "12", "None", "12.0"], 1, "int converts a digit string into an integer. int(\"no\") raises ValueError."),
        ],
    ),
    concept(
        "files", "robust", 13, 25, "Text and files",
        "A text file is a string of lines. splitlines and split are the tools. The problems hand you the file text so you practice the reading, not a folder on your computer.",
        {"youtubeId": "Uh2ebFW8OYM", "title": "File Objects - Reading and Writing to Files", "author": "Corey Schafer", "language": "English"},
        [
            "In a normal program you write with open(path) as handle: and then handle.read() or loop over the handle. The with closes the file even if something fails. read() returns one string. A for loop over the handle yields one line at a time, and each line still ends with a newline unless you strip it.",
            "Here, solve receives that string, because the checker should not depend on a file living on your machine. text.splitlines() is the list of lines without their newlines. text.split() is the list of words, split on any whitespace. strip each line before you decide it is blank. The same habits apply when you later call read() yourself. Classes come next: a file handle is an object with methods, and you are about to build your own.",
        ],
        "with open(\"scores.txt\") as handle:\n    text = handle.read()\nlines = text.splitlines()",
        "for line in text walks characters, not lines. Split into lines first, or loop over the file handle itself.",
        [
            frame("open asks the operating system for the file. with will close it.", [("with open(\"scores.txt\") as handle:", True)], [("file", "scores.txt", True)]),
            frame("read pulls the whole file into one string.", [("text = handle.read()", True)], [("text", "10\\n20\\n", True)]),
            frame("splitlines gives one string per line, without the newline.", [("lines = text.splitlines()", True)], [("0", "10", True), ("1", "20", False)]),
            frame("On this site the checker passes that string straight into solve.", [("def solve(text):", True), ("    return len(text.splitlines())", True)], [("returns", "2", True)]),
        ],
        [
            q("files", 1, "What does with open(path) as handle guarantee?", ["The file is deleted", "The file is closed when the block ends", "The file is a list", "The path is created as a dict"], 1, "with closes the handle, including when an error happens."),
            q("files", 2, "What does handle.read() return?", ["A list of lines", "One string of the whole file", "An integer", "A dict of words"], 1, "You split that string if you want lines or words."),
            q("files", 3, "What does \"a\\nb\".splitlines() return?", ["[\"a\\nb\"]", "[\"a\", \"b\"]", "[\"a\", \"b\", \"\"]", "\"a\" and \"b\" printed"], 1, "splitlines breaks on newlines and drops them."),
            q("files", 4, "What does \"a  b\\nc\".split() return?", ["[\"a\", \"b\", \"c\"]", "[\"a  b\", \"c\"]", "Three characters", "An error"], 0, "split with no arguments splits on any whitespace and drops empties."),
            q("files", 5, "Why do these problems pass you the text instead of a path?", ["Python cannot open files", "The reading practice should not depend on a file on your computer", "splitlines is illegal on real files", "with is deprecated"], 1, "The lesson shows open. The checker supplies the string open would have read."),
        ],
    ),
    concept(
        "classes", "objects", 14, 35, "Classes and instances",
        "A class is a blueprint. An instance is one object built from it. Attributes are the data. Methods are functions that receive the instance as self.",
        {"youtubeId": "ZDa-Z5JzLYM", "title": "Classes and Instances", "author": "Corey Schafer", "language": "English"},
        [
            "class Rectangle: defines the blueprint. Rectangle(3, 4) calls __init__(self, width, height). Python passes the new instance as self. self.width = width stores the value on that instance, so a second rectangle can have different numbers. A method is a function defined in the class. When you write box.area(), Python calls area(box).",
            "Returning self from a method lets the caller chain, but these problems ask you to return a number, a string, or a list so the checker can compare it. Two instances of the same class do not share instance attributes. If you want a value shared by every instance, that is a class attribute, and the inheritance session is where sharing behavior becomes the main idea.",
        ],
        "class Rectangle:\n    def __init__(self, width, height):\n        self.width = width\n        self.height = height\n    def area(self):\n        return self.width * self.height",
        "Forgetting self in the method definition makes Python pass the instance as width. The first parameter of a method is the instance.",
        [
            frame("The class is a blueprint. Nothing is stored yet.", [("class Rectangle:", True)], [("blueprint", "Rectangle", True)]),
            frame("Calling Rectangle(3, 4) runs __init__ and stores the numbers on this instance.", [("box = Rectangle(3, 4)", True)], [("box.width", "3", True), ("box.height", "4", True)]),
            frame("area receives that same instance as self.", [("box.area()", True)], [("self.width * self.height", "12", True)]),
            frame("A second instance has its own attributes.", [("other = Rectangle(2, 2)", True)], [("box", "3 by 4", False), ("other", "2 by 2", True)]),
        ],
        [
            q("classes", 1, "What is self?", ["The class itself", "The instance the method was called on", "A required string", "The parent class"], 1, "box.area() calls area with box as self."),
            q("classes", 2, "When does __init__ run?", ["When the class is defined", "When you construct an instance", "When you call any method", "Never, it is a comment"], 1, "Rectangle(3, 4) runs __init__."),
            q("classes", 3, "Two Rectangle instances:", ["Always share width", "Each has its own width and height", "Cannot exist at the same time", "Become tuples"], 1, "Instance attributes belong to the instance."),
            q("classes", 4, "What does a method return if you compute the area and do not return it?", ["The area", "None", "self", "0"], 1, "Methods follow the same return rule as other functions."),
            q("classes", 5, "Which is an instance?", ["class Rectangle", "Rectangle", "Rectangle(3, 4)", "def area"], 2, "The call builds an object. The class is the blueprint."),
        ],
    ),
    concept(
        "inheritance", "objects", 15, 30, "Inheritance",
        "A subclass reuses a parent and replaces the parts that differ. super() calls the parent version.",
        {"youtubeId": "RSl87lqOXDE", "title": "Inheritance - Creating Subclasses", "author": "Corey Schafer", "language": "English"},
        [
            "class Dog(Animal) says Dog is an Animal. Dog inherits __init__ and any methods it does not override. If Dog defines speak, Dog().speak() runs Dog's version. If Dog defines __init__ and still wants the parent's setup, it calls super().__init__(...). A Square can be a Rectangle whose width and height were both set to the same side.",
            "Inheritance is for 'this is a kind of that', not for 'this has a that'. A Manager is an Employee with an extra bonus. A Company is not a list of employees; it has employees. Override a method when the behavior changes. Call super when the parent behavior is still part of the story. Comprehensions, next, are a compact way to build the lists of results these objects return.",
        ],
        "class Square(Rectangle):\n    def __init__(self, side):\n        super().__init__(side, side)",
        "Rewriting area on Square is unnecessary if the parent area already multiplies width and height. Reuse it.",
        [
            frame("Dog inherits Animal's initializer. The name is stored.", [("class Dog(Animal):", True), ("fido = Dog(\"Fido\")", True)], [("fido.name", "Fido", True)]),
            frame("Dog overrides speak. Animal's speak is not used.", [("def speak(self):", True)], [("speak", "Fido says woof", True)]),
            frame("Square asks Rectangle to store the side as both dimensions.", [("super().__init__(side, side)", True)], [("width", "4", True), ("height", "4", True)]),
            frame("area was not rewritten. The parent method still works.", [("square.area()", True)], [("area", "16", True)]),
        ],
        [
            q("inheritance", 1, "class Dog(Animal) means:", ["Dog copies Animal's source file", "Dog is a subclass of Animal", "Animal is a subclass of Dog", "Dog cannot have methods"], 1, "The parent is named in the parentheses."),
            q("inheritance", 2, "A method defined on both Dog and Animal: which one runs for a Dog?", ["Animal's", "Dog's", "Both, concatenated", "Neither"], 1, "The subclass override wins."),
            q("inheritance", 3, "What is super().__init__(side, side) for?", ["It deletes the parent", "It runs the parent initializer", "It creates a second class", "It returns None"], 1, "super reaches the parent version."),
            q("inheritance", 4, "A Square that does not define area:", ["Cannot be constructed", "Uses Rectangle.area", "Returns the side", "Raises AttributeError always"], 1, "Methods that are not overridden are inherited."),
            q("inheritance", 5, "Which relationship fits inheritance?", ["A Manager is an Employee", "A Company is a list", "A filename is a file handle", "A key is a dict"], 0, "Use inheritance for a kind-of relationship."),
        ],
    ),
    concept(
        "comprehensions", "advanced", 16, 25, "Comprehensions",
        "A comprehension builds a list, set, or dict in one expression: the output, the loop, and an optional filter.",
        {"youtubeId": "3dt4OGnU5sM", "title": "Comprehensions - How they work and why you should be using them", "author": "Corey Schafer", "language": "English"},
        [
            "[n * n for n in nums] is the list of squares. [n for n in nums if n % 2 == 0] keeps the evens. The if filters. It does not have an else in that position. {word: len(word) for word in words} builds a dict. A set comprehension uses curly braces without a colon and drops duplicates.",
            "Two for clauses flatten one level: [item for pair in pairs for item in pair]. Read it as a loop written left to right, with the outer loop first. A comprehension that no longer fits in your head should become an ordinary loop. Generators, next, look similar and produce values one at a time instead of building the whole list.",
        ],
        "squares = [i * i for i in range(1, 4)]\nevens = [n for n in nums if n % 2 == 0]",
        "[n if n > 0 for n in nums] is a syntax error. The filter if comes after for. An if/else expression can sit before for, and that is a different tool.",
        [
            frame("The comprehension walks 1, 2, 3.", [("[i * i for i in range(1, 4)]", True)], [("i", "1", True), ("out", "[]", False)]),
            frame("Each value is squared and collected.", [("[i * i for i in range(1, 4)]", True)], [("out", "[1, 4, 9]", True)]),
            frame("A trailing if drops the items that fail.", [("[n for n in nums if n % 2 == 0]", True)], [("nums", "1, 2, 3, 4", False), ("out", "[2, 4]", True)]),
            frame("A dict comprehension writes key: value for each item.", [("{word: len(word) for word in words}", True)], [("cat", "3", True), ("a", "1", True)]),
        ],
        [
            q("comprehensions", 1, "What does [i * i for i in range(1, 4)] produce?", ["[1, 2, 3]", "[1, 4, 9]", "[1, 4, 9, 16]", "[0, 1, 4]"], 1, "range stops before 4, and each i is squared."),
            q("comprehensions", 2, "Where does a filter if belong?", ["Before for", "After for", "Inside range only", "It is illegal"], 1, "The form is output for item in items if condition."),
            q("comprehensions", 3, "Which builds a dict of word lengths?", ["[word: len(word) for word in words]", "{word: len(word) for word in words}", "(word: len(word) for word in words)", "{len(word) for word in words}"], 1, "Curly braces and a colon make a dict comprehension."),
            q("comprehensions", 4, "A set comprehension:", ["Keeps duplicates and order", "Drops duplicates", "Requires a colon", "Returns a tuple"], 1, "Sets store each value once."),
            q("comprehensions", 5, "In [item for pair in pairs for item in pair], which loop is outer?", ["for item in pair", "for pair in pairs", "They run at the same time", "Neither, it is a filter"], 1, "The left for is the outer loop."),
        ],
    ),
    concept(
        "generators", "advanced", 17, 30, "Generators",
        "A generator yields one value at a time and pauses. list() pulls them all. Nothing is built until you ask.",
        {"youtubeId": "bD05uGo_sVI", "title": "Generators - How to use them and the benefits you receive", "author": "Corey Schafer", "language": "English"},
        [
            "yield is a pause. The function keeps its local variables and continues after the yield on the next request. That is why a running total inside a generator works: total survives between yields. A generator function returns a generator object, not the list. list(squares()) asks for every value and builds the list the checker compares.",
            "Use a generator when the sequence could be long and the caller might stop early, or when you want the logic of a loop without assembling every step yourself. A generator expression, (i * i for i in range(n)), is the comprehension form. These problems use yield so the pause is visible. Decorators, last, also wrap functions, but they change a call instead of pausing one.",
        ],
        "def down(start):\n    i = start\n    while i >= 1:\n        yield i\n        i = i - 1\nprint(list(down(3)))",
        "Returning a list from the generator function skips the point. yield the items, and let the caller list them if a list is needed.",
        [
            frame("The first next() runs until yield and hands back 3.", [("yield i  # i is 3", True)], [("paused", "3", True)]),
            frame("The next request continues after the yield. i is now 2.", [("i = i - 1", False), ("yield i", True)], [("paused", "2", True)]),
            frame("One more request yields 1. The following request ends the generator.", [("yield i", True)], [("paused", "1", True)]),
            frame("list() does those requests for you and collects them.", [("list(down(3))", True)], [("list", "[3, 2, 1]", True)]),
        ],
        [
            q("generators", 1, "What does yield do?", ["Returns a list and exits forever", "Produces one value and pauses", "Deletes local variables", "Imports a module"], 1, "The function resumes after the yield on the next request."),
            q("generators", 2, "What does calling a generator function return?", ["The first yielded value", "A generator object", "A list", "None"], 1, "You pull values with next, a for loop, or list."),
            q("generators", 3, "What is list(down(3)) for the sample?", ["[3, 2, 1]", "[1, 2, 3]", "3", "[3]"], 0, "The yields are 3, then 2, then 1."),
            q("generators", 4, "Local variables between yields:", ["Reset every time", "Stay as they were", "Become global", "Are forbidden"], 1, "That memory is why a running total works."),
            q("generators", 5, "A generator is a good fit when:", ["You always need every value stored twice", "The caller may only need some of a long sequence", "You cannot use a loop", "You need a class"], 1, "Values are produced on request instead of all at once."),
        ],
    ),
    concept(
        "decorators", "advanced", 18, 35, "Decorators",
        "A decorator is a function that takes a function and returns a new one. The @ line replaces the original name with the wrapped version.",
        {"youtubeId": "FsAPt_9Bf3U", "title": "Decorators - Dynamically Alter The Functionality Of Your Functions", "author": "Corey Schafer", "language": "English"},
        [
            "def double(fn): defines the decorator. Inside it, def inner(x): is the function people will actually call. inner calls fn(x), changes the result, and returns it. double returns inner. Writing @double above inc is the same as writing inc = double(inc) after the definition. The name inc now means inner.",
            "The wrapper must accept the arguments the original function accepted. If you want the original function's name and docstring to survive, functools.wraps does that. These problems care about the result, so a plain wrapper is enough. This is the last Python session in the path. The same shape, a function that receives a function, is what you will meet again when you write your own testing tools.",
        ],
        "def double(fn):\n    def inner(x):\n        return fn(x) * 2\n    return inner\n\n@double\ndef inc(x):\n    return x + 1",
        "@double does not call inc. It replaces inc with the wrapper. The call happens later, when you write inc(3).",
        [
            frame("@double takes inc and returns inner. The name inc now points at inner.", [("@double", True), ("def inc(x):", False)], [("inc", "inner", True)]),
            frame("inc(3) enters inner. x is 3.", [("def inner(x):", True)], [("x", "3", True)]),
            frame("inner calls the original function. 3 + 1 is 4.", [("fn(x)", True)], [("original", "4", True)]),
            frame("The wrapper doubles that result and returns it.", [("return fn(x) * 2", True)], [("returns", "8", True)]),
        ],
        [
            q("decorators", 1, "@double above def inc is equivalent to:", ["inc = double(inc) after the definition", "inc = double() before the definition", "double = inc", "return inc"], 0, "The decorator is called with the function, and the name is rebound to the result."),
            q("decorators", 2, "What must double return?", ["A number", "A function", "None", "The argument x"], 1, "The replacement needs to be callable."),
            q("decorators", 3, "In the sample, inc(3) returns:", ["4", "6", "8", "3"], 2, "The original returns 4, and the wrapper doubles it."),
            q("decorators", 4, "When does the original function run?", ["When Python sees @double", "When the wrapped name is called", "When the file is imported, always twice", "Never"], 1, "Decorating wraps the function. Calling the wrapper runs the original."),
            q("decorators", 5, "The wrapper's parameters should:", ["Always be empty", "Match the arguments the original expects", "Be named self", "Be * only"], 1, "inc(3) must arrive inside inner as x."),
        ],
    ),
]


def main():
    check_all()
    by_concept = {}
    for problem in problems:
        by_concept.setdefault(problem["conceptId"], []).append(problem)
    if len(concepts) != 18:
        raise SystemExit(f"concepts {len(concepts)}")
    for item in concepts:
        found = by_concept.get(item["id"], [])
        if len(found) < 5 or len(found) > 10:
            raise SystemExit(f"{item['id']} has {len(found)} problems")
        if len(item["checks"]) != 5:
            raise SystemExit(f"{item['id']} checks")
        if len(item["frames"]) < 3:
            raise SystemExit(f"{item['id']} frames")
        ids = [check["id"] for check in item["checks"]]
        if len(set(ids)) != len(ids):
            raise SystemExit("duplicate check")
    ids = [problem["id"] for problem in problems]
    if len(set(ids)) != len(ids):
        raise SystemExit("duplicate problem id")
    payload = {"modules": MODULES, "concepts": concepts, "problems": problems}
    OUT.write_text(json.dumps(payload, indent=2) + "\n")
    print(f"concepts {len(concepts)} problems {len(problems)} checks {sum(len(c['checks']) for c in concepts)}")


if __name__ == "__main__":
    main()
