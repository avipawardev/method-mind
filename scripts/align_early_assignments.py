#!/usr/bin/env python3
"""Align early Python/JS session quizzes and problems with what each lesson teaches."""

from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def check(cid: str, n: int, q: str, choices: list[str], answer: int, why: str) -> dict:
    return {"id": f"py-{cid}-q{n}", "q": q, "choices": choices, "answer": answer, "why": why}


def problem(
    cid: str,
    n: int,
    title: str,
    prompt: str,
    starter: str,
    solution: str,
    tests: list[dict],
    *,
    difficulty: str = "easy",
    examples: list[dict] | None = None,
    constraints: list[str] | None = None,
    hints: list[str] | None = None,
    approach: str = "",
) -> dict:
    first = tests[0]
    call = "solve(" + ", ".join(json.dumps(a) for a in first["args"]) + ")"
    return {
        "id": f"py-{cid}-{n}",
        "conceptId": cid,
        "title": title,
        "difficulty": difficulty,
        "prompt": prompt,
        "examples": examples or [{"input": call, "output": json.dumps(first["expected"])}],
        "constraints": constraints or ["Stay with what this session taught."],
        "hints": hints or ["Use only the idea from this lesson."],
        "approach": approach or "Return the value the lesson named.",
        "starter": starter,
        "solution": solution,
        "tests": tests,
    }


def pad_tests(tests: list[dict]) -> list[dict]:
    out = list(tests)
    while len(out) < 5:
        out.append(out[len(out) % len(tests)])
    return out[:5]


INTRO_CHECKS = [
    check("intro", 1, "When was Python first released?", ["1989", "1991", "2000", "2015"], 1, "The lesson dates the first release to 1991."),
    check("intro", 2, "What does high-level mean here?", ["The machine only runs ones and zeros, and Python sits above that", "Python only runs on one brand of laptop", "Python cannot print text", "Python is a database"], 0, "High-level means people write readable text; the machine still runs low-level instructions."),
    check("intro", 3, "What does general-purpose mean in this lesson?", ["The language is not locked to one job", "It only builds websites", "It only does maths", "It cannot be installed"], 0, "General-purpose means many kinds of programs, not one niche."),
    check("intro", 4, "Which styles can one Python program use?", ["Procedural, object, and functional ideas in one language", "Only spreadsheets", "Only machine code typed by hand", "Only HTML tags"], 0, "The lesson pairs Python with several styles in one language."),
]

INTRO_PROBLEMS = [
    problem(
        "intro",
        1,
        "Release year",
        "The lesson dates Python's first release to 1991. Return that year as an integer.",
        "def solve():\n  \n",
        "def solve():\n  return 1991\n",
        pad_tests([{"args": [], "expected": 1991}]),
        approach="Return 1991.",
    ),
    problem(
        "intro",
        2,
        "Language name",
        "Return the language name this course is about, exactly as Python.",
        "def solve():\n  \n",
        'def solve():\n  return "Python"\n',
        pad_tests([{"args": [], "expected": "Python"}]),
        approach='Return the string "Python".',
    ),
    problem(
        "intro",
        3,
        "Same release year",
        "year is an integer. Return True when year is 1991, and False otherwise. Compare with ==.",
        "def solve(year):\n  \n",
        "def solve(year):\n  return year == 1991\n",
        pad_tests(
            [
                {"args": [1991], "expected": True},
                {"args": [1990], "expected": False},
                {"args": [2000], "expected": False},
                {"args": [1991], "expected": True},
                {"args": [1989], "expected": False},
            ]
        ),
        approach="Compare year with 1991.",
    ),
    problem(
        "intro",
        4,
        "General-purpose label",
        'Return the label "general-purpose" for this language, as the lesson used it.',
        "def solve():\n  \n",
        'def solve():\n  return "general-purpose"\n',
        pad_tests([{"args": [], "expected": "general-purpose"}]),
        approach="Return that label.",
    ),
    problem(
        "intro",
        5,
        "Not only ones and zeros",
        'The lesson says people write readable text, not raw machine bits. Return the string "high-level".',
        "def solve():\n  \n",
        'def solve():\n  return "high-level"\n',
        pad_tests([{"args": [], "expected": "high-level"}]),
        approach='Return "high-level".',
    ),
]

FIRST_CHECKS = [
    check("first-code", 1, 'What does print("Hello") write?', ["Hello", '"Hello"', "print", "Nothing"], 0, "print writes the text. The quotes stay in the source."),
    check("first-code", 2, "What does print(2 + 3) write?", ["5", "2 + 3", "23", "An error"], 0, "The sum runs first, then print shows 5."),
    check("first-code", 3, "Which line is a valid print call?", ['print("hi")', "print hi", 'print "hi"', "Print(hi)"], 0, "print is a function call, so the text sits inside parentheses."),
    check("first-code", 4, "Two print calls in a row produce:", ["Two output lines", "One merged line only", "No output", "A syntax error always"], 0, "Each print writes its own line."),
]

FIRST_PROBLEMS = [
    problem(
        "first-code",
        1,
        "Hello world",
        'The first program prints hello world. Return that text in lowercase, with a space, and without quote marks.',
        "def solve():\n  \n",
        'def solve():\n  return "hello world"\n',
        pad_tests([{"args": [], "expected": "hello world"}]),
    ),
    problem(
        "first-code",
        2,
        "Quotes are not output",
        'shown is the text a person sees after print. Return it wrapped in double quotes, which is how the source looks.',
        "def solve(shown):\n  \n",
        'def solve(shown):\n  return \'"\' + shown + \'"\'\n',
        pad_tests(
            [
                {"args": ["hello world"], "expected": '"hello world"'},
                {"args": ["Hello"], "expected": '"Hello"'},
                {"args": ["a"], "expected": '"a"'},
                {"args": [""], "expected": '""'},
                {"args": ["Python"], "expected": '"Python"'},
            ]
        ),
        approach="Add one quote on each side.",
    ),
    problem(
        "first-code",
        3,
        "Python 3 runner",
        "The online page in the lesson was set to Python 3. version is an integer. Return True when it is 3.",
        "def solve(version):\n  \n",
        "def solve(version):\n  return version == 3\n",
        pad_tests(
            [
                {"args": [3], "expected": True},
                {"args": [2], "expected": False},
                {"args": [3], "expected": True},
                {"args": [1], "expected": False},
                {"args": [4], "expected": False},
            ]
        ),
    ),
    problem(
        "first-code",
        4,
        "Exact print line",
        'Return True when source is exactly print("hello world"), the first program from the lesson.',
        "def solve(source):\n  \n",
        'def solve(source):\n  return source == \'print("hello world")\'\n',
        pad_tests(
            [
                {"args": ['print("hello world")'], "expected": True},
                {"args": ["print Hello"], "expected": False},
                {"args": ["Print(1)"], "expected": False},
                {"args": ["print()"], "expected": False},
                {"args": ["x = 1"], "expected": False},
            ]
        ),
        approach="Compare the whole line.",
    ),
    problem(
        "first-code",
        5,
        "Join two printed words",
        'left and right are short words already without quotes. Return them joined with one space, as two print ideas on one line of text.',
        "def solve(left, right):\n  \n",
        'def solve(left, right):\n  return left + " " + right\n',
        pad_tests(
            [
                {"args": ["hello", "world"], "expected": "hello world"},
                {"args": ["a", "b"], "expected": "a b"},
                {"args": ["Python", "3"], "expected": "Python 3"},
                {"args": ["hi", "there"], "expected": "hi there"},
                {"args": ["ok", "go"], "expected": "ok go"},
            ]
        ),
        approach="Concatenate with a space.",
    ),
]

SETUP_CHECKS = [
    check("setup", 1, "What is the interpreter?", ["The program that runs your .py file", "A website host", "A paint tool", "A keyboard shortcut"], 0, "The interpreter turns your file into running work."),
    check("setup", 2, "A version line says Python 3.12.1. What is the major version?", ["3", "12", "1", "312"], 0, "The first number is the major version."),
    check("setup", 3, "Why reopen the terminal after install?", ["So the new PATH is picked up", "To delete Python", "To change the keyboard", "To rename the lesson"], 0, "An already-open terminal may still use the old PATH."),
    check("setup", 4, "Which command asks the installed Python for its version?", ["python --version", "python delete", "pip uninstall all", "open notepad"], 0, "That flag prints the version line."),
]

SETUP_PROBLEMS = [
    problem(
        "setup",
        1,
        "Major version",
        "The lesson's version line starts with major version 3. Return that major version as an integer.",
        "def solve():\n  \n",
        "def solve():\n  return 3\n",
        pad_tests([{"args": [], "expected": 3}]),
        approach="Return 3.",
    ),
    problem(
        "setup",
        2,
        "Stable installer choice",
        'kind is "stable" or "pre-release". Return True only for "stable".',
        "def solve(kind):\n  \n",
        'def solve(kind):\n  return kind == "stable"\n',
        pad_tests(
            [
                {"args": ["stable"], "expected": True},
                {"args": ["pre-release"], "expected": False},
                {"args": ["stable"], "expected": True},
                {"args": ["beta"], "expected": False},
                {"args": ["stable"], "expected": True},
            ]
        ),
    ),
    problem(
        "setup",
        3,
        "Python file suffix",
        'name is a file name. Return True when it ends with .py.',
        "def solve(name):\n  \n",
        'def solve(name):\n  return name.endswith(".py")\n',
        pad_tests(
            [
                {"args": ["hello.py"], "expected": True},
                {"args": ["hello.txt"], "expected": False},
                {"args": ["main.py"], "expected": True},
                {"args": ["py"], "expected": False},
                {"args": ["a.PY"], "expected": False},
            ]
        ),
        approach="Use endswith.",
    ),
    problem(
        "setup",
        4,
        "Version command",
        'Return the command string "python --version".',
        "def solve():\n  \n",
        'def solve():\n  return "python --version"\n',
        pad_tests([{"args": [], "expected": "python --version"}]),
    ),
    problem(
        "setup",
        5,
        "Run a file",
        'file ends with .py. Return the run command "python " plus the file name.',
        "def solve(file):\n  \n",
        'def solve(file):\n  return "python " + file\n',
        pad_tests(
            [
                {"args": ["hello.py"], "expected": "python hello.py"},
                {"args": ["app.py"], "expected": "python app.py"},
                {"args": ["main.py"], "expected": "python main.py"},
                {"args": ["a.py"], "expected": "python a.py"},
                {"args": ["demo.py"], "expected": "python demo.py"},
            ]
        ),
    ),
]

EDITORS_CHECKS = [
    check("editors", 1, "What does a .py file contain?", ["Python source text", "Only machine code", "Only a database", "Only CSS"], 0, "You edit text; the interpreter runs it."),
    check("editors", 2, "Which of these is an editor host from the lesson?", ["VS Code", "HTTP", "JSON", "PATH"], 0, "VS Code, PyCharm, and Jupyter are the hosts named in the lesson."),
    check("editors", 3, "What is an IDE in this lesson?", ["An editor, run button, and debugger in one window", "A second language", "A server room", "A font pack"], 0, "Integrated means those tools sit together."),
    check("editors", 4, "Why install a Python extension in VS Code?", ["So the editor can run and check Python files", "To remove print", "To rename the OS", "To block .py files"], 0, "VS Code needs the Python extension for this language."),
]

EDITORS_PROBLEMS = [
    problem(
        "editors",
        1,
        "Known editor",
        'tool is a lowercase name. Return True when it is "vscode", "pycharm", or "jupyter".',
        "def solve(tool):\n  \n",
        'def solve(tool):\n  return tool in ("vscode", "pycharm", "jupyter")\n',
        pad_tests(
            [
                {"args": ["vscode"], "expected": True},
                {"args": ["pycharm"], "expected": True},
                {"args": ["jupyter"], "expected": True},
                {"args": ["notepad"], "expected": False},
                {"args": ["chrome"], "expected": False},
            ]
        ),
        approach="Membership in that small tuple.",
    ),
    problem(
        "editors",
        2,
        "Needs the Python extension",
        'Return True when editor is "vscode".',
        "def solve(editor):\n  \n",
        'def solve(editor):\n  return editor == "vscode"\n',
        pad_tests(
            [
                {"args": ["vscode"], "expected": True},
                {"args": ["pycharm"], "expected": False},
                {"args": ["jupyter"], "expected": False},
                {"args": ["vscode"], "expected": True},
                {"args": ["idle"], "expected": False},
            ]
        ),
    ),
    problem(
        "editors",
        3,
        "Notebook cell",
        'kind is "code" or "markdown". Return True when it is a code cell.',
        "def solve(kind):\n  \n",
        'def solve(kind):\n  return kind == "code"\n',
        pad_tests(
            [
                {"args": ["code"], "expected": True},
                {"args": ["markdown"], "expected": False},
                {"args": ["code"], "expected": True},
                {"args": ["text"], "expected": False},
                {"args": ["code"], "expected": True},
            ]
        ),
    ),
    problem(
        "editors",
        4,
        "Same print everywhere",
        'Return "hello" for any editor name. The lesson runs the same print in each host.',
        "def solve(editor):\n  \n",
        'def solve(editor):\n  return "hello"\n',
        pad_tests(
            [
                {"args": ["vscode"], "expected": "hello"},
                {"args": ["pycharm"], "expected": "hello"},
                {"args": ["jupyter"], "expected": "hello"},
                {"args": ["any"], "expected": "hello"},
                {"args": ["x"], "expected": "hello"},
            ]
        ),
    ),
    problem(
        "editors",
        5,
        "Run command in the terminal",
        'file ends with .py. Return "python " + file.',
        "def solve(file):\n  \n",
        'def solve(file):\n  return "python " + file\n',
        pad_tests(
            [
                {"args": ["app.py"], "expected": "python app.py"},
                {"args": ["main.py"], "expected": "python main.py"},
                {"args": ["hi.py"], "expected": "python hi.py"},
                {"args": ["x.py"], "expected": "python x.py"},
                {"args": ["run.py"], "expected": "python run.py"},
            ]
        ),
    ),
]

NUMBERS_CHECKS = [
    check("numbers", 1, "What is 2 ** 3?", ["8", "6", "5", "9"], 0, "Power uses ** in the lesson."),
    check("numbers", 2, "What is 7 % 2?", ["1", "3", "0", "3.5"], 0, "% is remainder."),
    check("numbers", 3, "What is 2 + 3 * 4?", ["14", "20", "24", "9"], 0, "Multiplication happens before addition."),
    check("numbers", 4, "Which value is a float?", ["3.5", "3", '"3"', "True"], 0, "A number with a decimal point is a float."),
]

NUMBERS_PROBLEMS = [
    problem(
        "numbers",
        1,
        "Power, not caret",
        "Return base ** exp.",
        "def solve(base, exp):\n  \n",
        "def solve(base, exp):\n  return base ** exp\n",
        pad_tests(
            [
                {"args": [8, 3], "expected": 512},
                {"args": [2, 10], "expected": 1024},
                {"args": [5, 2], "expected": 25},
                {"args": [3, 3], "expected": 27},
                {"args": [10, 2], "expected": 100},
            ]
        ),
    ),
    problem(
        "numbers",
        2,
        "Remainder",
        "Return left % right.",
        "def solve(left, right):\n  \n",
        "def solve(left, right):\n  return left % right\n",
        pad_tests(
            [
                {"args": [10, 3], "expected": 1},
                {"args": [9, 3], "expected": 0},
                {"args": [7, 2], "expected": 1},
                {"args": [8, 5], "expected": 3},
                {"args": [15, 4], "expected": 3},
            ]
        ),
    ),
    problem(
        "numbers",
        3,
        "Add then multiply",
        "Return (a + b) * c.",
        "def solve(a, b, c):\n  \n",
        "def solve(a, b, c):\n  return (a + b) * c\n",
        pad_tests(
            [
                {"args": [2, 3, 4], "expected": 20},
                {"args": [1, 1, 5], "expected": 10},
                {"args": [0, 4, 3], "expected": 12},
                {"args": [5, 5, 2], "expected": 20},
                {"args": [3, 0, 7], "expected": 21},
            ]
        ),
    ),
    problem(
        "numbers",
        4,
        "Store a power",
        "Return 8 ** 3, the value the lesson stored under a name.",
        "def solve():\n  \n",
        "def solve():\n  return 8 ** 3\n",
        pad_tests([{"args": [], "expected": 512}]),
    ),
    problem(
        "numbers",
        5,
        "Left to right subtract",
        "Return left + mid - right for integers.",
        "def solve(left, mid, right):\n  \n",
        "def solve(left, mid, right):\n  return left + mid - right\n",
        pad_tests(
            [
                {"args": [8, 9, 4], "expected": 13},
                {"args": [1, 2, 3], "expected": 0},
                {"args": [10, 5, 5], "expected": 10},
                {"args": [0, 0, 0], "expected": 0},
                {"args": [20, 1, 1], "expected": 20},
            ]
        ),
    ),
]

STRINGS_CHECKS = [
    check("strings", 1, "Why do you put quotes around a word?", ["So Python treats it as text, not a variable name", "So print is skipped", "So the file becomes binary", "So PATH changes"], 0, "Quotes mark a string."),
    check("strings", 2, 'What is "3" + "4"?', ['"34"', "7", "12", "An error"], 0, "Plus joins strings."),
    check("strings", 3, 'What is "ab" * 3?', ['"ababab"', '"ab3"', "6", "An error"], 0, "* repeats a string."),
    check("strings", 4, "What does print show for a quoted word?", ["The characters without the quote marks", "The quotes and the word", "Nothing", "A variable error always"], 0, "Quotes are for the source; print shows the text."),
]

STRINGS_PROBLEMS = [
    problem(
        "strings",
        1,
        "Needs quotes",
        "word is the characters the person wanted. Return that word wrapped in single quotes.",
        "def solve(word):\n  \n",
        "def solve(word):\n  return \"'\" + word + \"'\"\n",
        pad_tests(
            [
                {"args": ["Naveen"], "expected": "'Naveen'"},
                {"args": ["laptop"], "expected": "'laptop'"},
                {"args": ["a"], "expected": "'a'"},
                {"args": ["Python"], "expected": "'Python'"},
                {"args": [""], "expected": "''"},
            ]
        ),
    ),
    problem(
        "strings",
        2,
        "Join three pieces",
        'Return left + mid + right with no extra spaces. This is the same + the lesson uses to build text.',
        "def solve(left, mid, right):\n  \n",
        "def solve(left, mid, right):\n  return left + mid + right\n",
        pad_tests(
            [
                {"args": ["a", "b", "c"], "expected": "abc"},
                {"args": ["Na", "ve", "en"], "expected": "Naveen"},
                {"args": ["", "x", ""], "expected": "x"},
                {"args": ["1", "2", "3"], "expected": "123"},
                {"args": ["hi", "", "!"], "expected": "hi!"},
            ]
        ),
        hints=["Add the three strings."],
    ),
    problem(
        "strings",
        3,
        "Concatenate with a space",
        "Return left + \" \" + right.",
        "def solve(left, right):\n  \n",
        'def solve(left, right):\n  return left + " " + right\n',
        pad_tests(
            [
                {"args": ["Naveen", "laptop"], "expected": "Naveen laptop"},
                {"args": ["a", "b"], "expected": "a b"},
                {"args": ["hi", "there"], "expected": "hi there"},
                {"args": ["x", "y"], "expected": "x y"},
                {"args": ["one", "two"], "expected": "one two"},
            ]
        ),
    ),
    problem(
        "strings",
        4,
        "Repeat",
        "Return text repeated n times with *.",
        "def solve(text, n):\n  \n",
        "def solve(text, n):\n  return text * n\n",
        pad_tests(
            [
                {"args": ["ab", 3], "expected": "ababab"},
                {"args": ["x", 4], "expected": "xxxx"},
                {"args": ["hi", 2], "expected": "hihi"},
                {"args": ["a", 0], "expected": ""},
                {"args": ["go", 1], "expected": "go"},
            ]
        ),
    ),
    problem(
        "strings",
        5,
        "Double-quote wrapper",
        "text has an apostrophe and no double quotes. Return it wrapped in double quotes.",
        "def solve(text):\n  \n",
        'def solve(text):\n  return \'"\' + text + \'"\'\n',
        pad_tests(
            [
                {"args": ["Nav's"], "expected": '"Nav\'s"'},
                {"args": ["it's"], "expected": '"it\'s"'},
                {"args": ["a'b"], "expected": '"a\'b"'},
                {"args": ["x"], "expected": '"x"'},
                {"args": ["o'clock"], "expected": '"o\'clock"'},
            ]
        ),
    ),
]

MORE_STRINGS_CHECKS = [
    check("more-strings", 1, 'What is "python"[0:2]?', ['"py"', '"p"', '"yth"', "An error"], 0, "A slice keeps the start and drops the stop."),
    check("more-strings", 2, 'What is "Hi"[0]?', ['"H"', '"Hi"', "2", "An error"], 0, "Index 0 is the first character."),
    check("more-strings", 3, '"th" in "python" is:', ["True", "False", "2", "None"], 0, "in asks whether the piece appears."),
    check("more-strings", 4, "What does find return when the piece is missing?", ["-1", "0", "None", "False"], 0, "find uses -1 for a miss."),
]


def replace_concept(course: dict, concept_id: str, checks: list[dict], problems: list[dict]) -> None:
    for concept in course["concepts"]:
        if concept["id"] == concept_id:
            concept["checks"] = checks
            break
    else:
        raise SystemExit(f"missing concept {concept_id}")
    course["problems"] = [p for p in course["problems"] if p.get("conceptId") != concept_id]
    course["problems"].extend(problems)


def patch_python() -> None:
    path = ROOT / "src/data/pythonCourse.json"
    course = json.loads(path.read_text())
    replace_concept(course, "intro", INTRO_CHECKS, INTRO_PROBLEMS)
    replace_concept(course, "first-code", FIRST_CHECKS, FIRST_PROBLEMS)
    replace_concept(course, "setup", SETUP_CHECKS, SETUP_PROBLEMS)
    replace_concept(course, "editors", EDITORS_CHECKS, EDITORS_PROBLEMS)
    replace_concept(course, "numbers", NUMBERS_CHECKS, NUMBERS_PROBLEMS)
    replace_concept(course, "strings", STRINGS_CHECKS, STRINGS_PROBLEMS)
    for concept in course["concepts"]:
        if concept["id"] == "more-strings":
            concept["checks"] = MORE_STRINGS_CHECKS
            break
    path.write_text(json.dumps(course, indent=2) + "\n")
    print("patched", path)


def patch_js_extras() -> None:
    path = ROOT / "src/data/jsExtraProblems.ts"
    text = path.read_text()
    replacements = {
        "js-welcome-new-p2": """  {
    id: "js-welcome-new-p2",
    conceptId: "js-welcome-new",
    kind: "function" as const,
    title: "Page trio",
    difficulty: "easy",
    prompt: "Return the three roles as one string: HTML, CSS, and JavaScript, separated by commas and spaces.",
    examples: [{ input: "solve()", output: "\\"HTML, CSS, JavaScript\\"" }],
    constraints: ["Return one string."],
    hints: ["Write the three names in order."],
    approach: "Return the fixed label from the lesson.",
    starter: "function solve() {\\n  \\n}\\n",
    solution: "function solve() {\\n  return \\"HTML, CSS, JavaScript\\";\\n}\\n",
    tests: [{ args: [], expected: "HTML, CSS, JavaScript" }, { args: [], expected: "HTML, CSS, JavaScript" }, { args: [], expected: "HTML, CSS, JavaScript" }, { args: [], expected: "HTML, CSS, JavaScript" }, { args: [], expected: "HTML, CSS, JavaScript" }]
  }""",
        "js-welcome-new-p3": """  {
    id: "js-welcome-new-p3",
    conceptId: "js-welcome-new",
    kind: "function" as const,
    title: "Behaviour word",
    difficulty: "easy",
    prompt: "Return the word behaviour — that is JavaScript's job on a page in this lesson.",
    examples: [{ input: "solve()", output: "\\"behaviour\\"" }],
    constraints: ["Return a string."],
    hints: ["Use the British spelling from the lesson summary."],
    approach: "Return behaviour.",
    starter: "function solve() {\\n  \\n}\\n",
    solution: "function solve() {\\n  return \\"behaviour\\";\\n}\\n",
    tests: [{ args: [], expected: "behaviour" }, { args: [], expected: "behaviour" }, { args: [], expected: "behaviour" }, { args: [], expected: "behaviour" }, { args: [], expected: "behaviour" }]
  }""",
        "js-welcome-new-p4": """  {
    id: "js-welcome-new-p4",
    conceptId: "js-welcome-new",
    kind: "function" as const,
    title: "Reading order",
    difficulty: "easy",
    prompt: "Return the phrase top to bottom — how the engine reads a file in this lesson.",
    examples: [{ input: "solve()", output: "\\"top to bottom\\"" }],
    constraints: ["Return one string."],
    hints: ["Write the phrase exactly."],
    approach: "Return the fixed phrase.",
    starter: "function solve() {\\n  \\n}\\n",
    solution: "function solve() {\\n  return \\"top to bottom\\";\\n}\\n",
    tests: [{ args: [], expected: "top to bottom" }, { args: [], expected: "top to bottom" }, { args: [], expected: "top to bottom" }, { args: [], expected: "top to bottom" }, { args: [], expected: "top to bottom" }]
  }""",
        "js-welcome-new-p5": """  {
    id: "js-welcome-new-p5",
    conceptId: "js-welcome-new",
    kind: "function" as const,
    title: "Language name check",
    difficulty: "easy",
    prompt: "Return true when word is exactly JavaScript.",
    examples: [{ input: "solve(\\"JavaScript\\")", output: "true" }],
    constraints: ["Use ===."],
    hints: ["Compare the whole string."],
    approach: "Strict equality with JavaScript.",
    starter: "function solve(word) {\\n  \\n}\\n",
    solution: "function solve(word) {\\n  return word === \\"JavaScript\\";\\n}\\n",
    tests: [{ args: ["JavaScript"], expected: true }, { args: ["javascript"], expected: false }, { args: [""], expected: false }, { args: ["Java"], expected: false }, { args: ["JavaScript "], expected: false }]
  }""",
        "js-welcome-p5": """  {
    id: "js-welcome-p5",
    conceptId: "js-welcome",
    kind: "function" as const,
    title: "Show a stored value",
    difficulty: "easy",
    prompt: "Return the sentence console shows for a name: the word value, a colon and a space, then n. solve(3) is \\"value: 3\\".",
    examples: [{ input: "solve(3)", output: "\\"value: 3\\"" }],
    constraints: ["Join a string and a number."],
    hints: ["\\"value: \\" + n"],
    approach: "Concatenate the label and the number.",
    starter: "function solve(n) {\\n  \\n}\\n",
    solution: "function solve(n) {\\n  return \\"value: \\" + n;\\n}\\n",
    tests: [{ args: [3], expected: "value: 3" }, { args: [0], expected: "value: 0" }, { args: [10], expected: "value: 10" }, { args: [-1], expected: "value: -1" }, { args: [42], expected: "value: 42" }]
  }""",
    }
    # Safer: regenerate early block via python by parsing isn't great for TS.
    # Replace each object by id using brace matching.
    for problem_id, block in replacements.items():
        start = text.find(f'id: "{problem_id}"')
        if start < 0:
            raise SystemExit(f"missing {problem_id}")
        # walk back to opening brace of object
        brace = text.rfind("{", 0, start)
        depth = 0
        end = brace
        while end < len(text):
            if text[end] == "{":
                depth += 1
            elif text[end] == "}":
                depth -= 1
                if depth == 0:
                    end += 1
                    break
            end += 1
        text = text[:brace] + block + text[end:]
    path.write_text(text)
    print("patched", path)


def patch_js_checks() -> None:
    path = ROOT / "src/data/jsPart1.ts"
    text = path.read_text()
    old = """    checks: [
      q("js-welcome-new", 1, "What job does JavaScript do on a page?", ["It describes the behaviour", "It replaces every HTML tag", "It stores the font files", "It draws the page with no CSS"], 0, "HTML is structure and CSS is presentation. JavaScript is the program."),
      q("js-welcome-new", 2, "Where does the engine start reading a file?", ["At the first statement", "At the last line", "At the first comment only", "After the page is printed"], 0, "Statements run from top to bottom."),
    ],"""
    new = """    checks: [
      q("js-welcome-new", 1, "What job does JavaScript do on a page?", ["It describes the behaviour", "It replaces every HTML tag", "It stores the font files", "It draws the page with no CSS"], 0, "HTML is structure and CSS is presentation. JavaScript is the program."),
      q("js-welcome-new", 2, "Where does the engine start reading a file?", ["At the first statement", "At the last line", "At the first comment only", "After the page is printed"], 0, "Statements run from top to bottom."),
      q("js-welcome-new", 3, "What does HTML hold?", ["The structure of the page", "The look of the page", "The behaviour of the page", "The engine itself"], 0, "HTML names the pieces. CSS is look. JavaScript is behaviour."),
      q("js-welcome-new", 4, "Why do the first programs stay short?", ["So each statement can be checked in order", "Because browsers refuse long files", "Because HTML cannot load scripts", "Because CSS replaces JavaScript"], 0, "A later line cannot repair an earlier name that was never created."),
    ],"""
    if old not in text:
        raise SystemExit("welcome-new checks block missing")
    text = text.replace(old, new, 1)

    old = """    checks: [
      q("js-welcome", 1, "Which declaration lets you assign a new value to the same name later?", ["let", "const", "console", "string"], 0, "let can be reassigned. const cannot."),
      q("js-welcome", 2, "What does console.log do?", ["It shows a value for you to inspect", "It saves the file", "It creates an HTML heading", "It stops the browser"], 0, "log writes to the console. It does not change the page by itself."),
    ],"""
    new = """    checks: [
      q("js-welcome", 1, "Which declaration lets you assign a new value to the same name later?", ["let", "const", "console", "string"], 0, "let can be reassigned. const cannot."),
      q("js-welcome", 2, "What does console.log do?", ["It shows a value for you to inspect", "It saves the file", "It creates an HTML heading", "It stops the browser"], 0, "log writes to the console. It does not change the page by itself."),
      q("js-welcome", 3, "How do you mark text in the lesson?", ["With quotes", "With HTML tags", "With CSS classes", "With a browser extension"], 0, "Quotes mark a string."),
      q("js-welcome", 4, "Why end a statement with a semicolon here?", ["So a line break cannot split the statement the wrong way", "Because console.log requires two semicolons", "Because let is illegal without one", "Because browsers ignore every line without one"], 0, "This course ends the statement on purpose."),
    ],"""
    if old not in text:
        raise SystemExit("welcome checks block missing")
    text = text.replace(old, new, 1)
    path.write_text(text)
    print("patched", path)


def main() -> None:
    patch_python()
    patch_js_extras()
    patch_js_checks()


if __name__ == "__main__":
    main()
