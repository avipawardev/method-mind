"""Build src/data/pythonCourse.json for the Telusko Python 2026 playlist."""

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "src" / "data" / "pythonCourse.json"

VIDEOS = [
    ("YZkyL-f-YXY", "Python Tutorial 2026"),
    ("koL06y7HpKo", "First Code in Python | 2"),
    ("KcBd4fyHJvg", "Python Setup | 3"),
    ("kBjlr-JHttY", "IDEs Installation in Python | 4"),
    ("ji56CpaOFf4", "Python IDLE and Exploring Number Operations | 5"),
    ("C6EHlfn6kv0", "Working With String in Python | 6"),
    ("z-RbovDmtW8", "More on String in Python | 7"),
    ("DeriNSJ7Ev0", "List in Python | 8"),
    ("TQqDBeHq7IU", "Tuple in Python | 9"),
    ("_-j9Q2PQvfM", "Set in Python | 10"),
    ("_vl4dNCS5bY", "Dictionary in Python | 11"),
    ("nEfoSZKp3S8", "Variable Storage in Python | 12"),
    ("pvJfQ1KiVpQ", "Data Types in Python | 13"),
    ("Q9VBfj_LzUI", "Operators in Python | 14"),
    ("T3j-YeVplE0", "Introduction to function in Python | 15"),
    ("vPLaFFNGe7A", "Working with Module with Math in Python | 16"),
    ("sioSarg0-nU", "Swapping of Variables in Python | 17"),
    ("Ye3vV4QQ_js", "User Input in Python | input() Function Explained | 18"),
    ("kcD_gClL95Q", "if in Python | 19"),
    ("iYC12nN6DVc", "else and Debugging in Python | 20"),
    ("gBwNFjZkJN0", "Nested if in Python | 21"),
    ("jY0MMsMxyX0", "elif in Python | 22"),
    ("02FucbYPpP0", "Match in Python | 23"),
    ("3xpPyxwiGTs", "While Loop in Python | 24"),
    ("b3w7GQ01HkY", "For Loop in Python | 25"),
    ("EkdB7IHY7cs", "Break Continue in Python | 26"),
    ("cdFZsos-v04", "Array in Python | 27"),
    ("SQAMEB-kRGM", "Array functions in Python | 28"),
    ("BuAp27fbLVg", "Arguments in Function Python | 29"),
    ("OxSdUxvWb9o", "Global vs Local Variables in Python | 30"),
    ("OZI7KqxsxjQ", "Factorial in Python | 31"),
    ("vGqt9j18_kY", "Recursion in Python | 32"),
    ("3DhXqquSaSM", "Factorial Using Recursion in Python | 33"),
    ("lkbgOf1jD8k", "Higher Order Function in Python | 34"),
    ("ElMx0m0nMgg", "Anonymous Function using Lambda in Python | 35"),
    ("VIC99LKNopg", "Filter Function in Python | 36"),
    ("5IbXBarcOjw", "Map Reduce Function in Python | 37"),
    ("BFSoFngd0UQ", "Inner Function in Python | 38"),
    ("vAFl6tvrxOo", "Decorators in Python | 39"),
    ("4ubEUFgnbLI", "Modules and Packages in Python | 40"),
    ("QjI-g_HRmMw", "Special Variable Name in Python | 41"),
    ("TvnweVJhSpM", "OOP in Python Introduction | 42"),
    ("8AScQuqLp9U", "Class and Object in Python | 43"),
    ("cx8Wjsbq9j8", "init Method in Python | 44"),
    ("fnDt3bAh5AY", "Constructor Using New Method in Python | 45"),
    ("mZd_XCxW0cw", "Types of Methods in Python | 46"),
    ("fAkjyuNEVxs", "Inheritance and MRO in Python | 47"),
    ("AyD2VfCDX2o", "init and super Method with Inheritance in Python | 48"),
    ("hysoJfB-f_Y", "Polymorphism and Duck Typing in Python | 49"),
    ("2YLoX7FSwYQ", "Operator Overloading in Python | 50"),
    ("Z5kiIP1Yq5w", "Method Overriding in Python | 51"),
    ("TUpwQ6zT1cI", "Abstract Class and Abstract Method in Python | 52"),
    ("K1n0YQlcPT0", "Exception Handling in Python | 53"),
    ("LxQBJdyOvfc", "Multithreading in Python | 54"),
]


def problem(title, difficulty, prompt, params, body, tests, hints, approach, constraints):
    lines = body.strip("\n").split("\n")
    indented = "\n".join(("    " + line) if line else "" for line in lines)
    solution = f"def solve({params}):\n{indented}\n"
    examples = []
    for test in tests[:2]:
        shown = ", ".join(json.dumps(arg) for arg in test["args"])
        examples.append({"input": f"solve({shown})", "output": json.dumps(test["expected"])})
    return {
            "title": title,
            "difficulty": difficulty,
            "prompt": prompt,
            "examples": examples,
            "constraints": constraints,
            "hints": hints,
            "approach": approach,
        "starter": f"def solve({params}):\n    pass\n",
            "solution": solution,
            "tests": tests,
        "_check": solution,
        }


def lesson(module, minutes, title, summary, paragraphs, sample, mistake, questions, problems):
    return {
        "module": module,
        "minutes": minutes,
        "title": title,
        "summary": summary,
        "paragraphs": paragraphs,
        "sample": sample,
        "mistake": mistake,
        "questions": questions,
        "problems": problems,
    }


def q(prompt, choices, answer, why):
    return {"q": prompt, "choices": choices, "answer": answer, "why": why}


def caption_for(line):
    text = line.strip()
    if not text:
        return "A blank line separates one part of the example from the next. Python does not run it."
    if text.startswith("#"):
        return "This line is a comment. Python skips it. It is a note for a person, not an instruction."
    if text.startswith("class "):
        return f"{text} describes a kind of object. Nothing is created until the class is called."
    if text.startswith("def "):
        return f"{text} stores a function or method. The indented body waits until something calls it."
    if text.startswith("@"):
        return f"{text} wraps the next function. The name below will refer to the wrapped version."
    if text.startswith("return "):
        return f"{text} hands that value back to the caller."
    if text.startswith("print"):
        return f"{text} writes a value where a person can read it."
    if text == "pass":
        return "pass does nothing. It keeps an otherwise empty block legal."
    return f"Python runs {text}."


def frames_for(sample, beats=None):
    lines = sample.split("\n")
    captions = [caption_for(line) for line in lines]
    if beats:
        if len(beats) == len(lines):
            captions = list(beats)
        else:
            indexes = [index for index, line in enumerate(lines) if line.strip()]
            if len(beats) == len(indexes):
                for index, beat in zip(indexes, beats):
                    captions[index] = beat
    frames = []
    for index, line in enumerate(lines):
        caption = captions[index]
        frames.append({
            "caption": caption,
            "code": [{"text": item, "on": item_index == index} for item_index, item in enumerate(lines)],
            "slots": [{"name": "line", "value": line.strip(), "hot": True}],
        })
    return frames


def build():
    from python_lessons_a import lessons as lessons_a
    from python_lessons_b import lessons as lessons_b
    from python_lessons_c import lessons as lessons_c

    from python_bank import problems_for
    from python_notes import NOTES

    rows = LESSONS + lessons_a(lesson, problem, q) + lessons_b(lesson, problem, q) + lessons_c(lesson, problem, q)
    if len(rows) != len(VIDEOS):
        raise SystemExit(f"Expected {len(VIDEOS)} lessons, got {len(rows)}")

    concepts = []
    problems = []
    for order, (row, video) in enumerate(zip(rows, VIDEOS), start=1):
        slug = [
            "intro", "first-code", "setup", "editors", "numbers", "strings", "more-strings", "lists", "tuples", "sets",
            "dicts", "storage", "types", "operators", "functions", "math-module", "swap", "input", "if", "else",
            "nested-if", "elif", "match", "while", "for", "break-continue", "arrays", "array-functions", "arguments", "scope",
            "factorial", "recursion", "factorial-recursion", "higher-order", "lambda", "filter", "map-reduce", "inner", "decorators", "modules",
            "name-main", "oop", "class-object", "init", "new", "methods", "inheritance", "super", "polymorphism", "overload",
            "override", "abstract", "exceptions", "threads",
        ][order - 1]
        note = NOTES.get(slug)
        if not note:
            raise SystemExit(f"Missing notes for {slug}")
        paragraphs = note["paragraphs"]
        if len(paragraphs) < 5 or any(len(item.strip()) < 80 for item in paragraphs):
            raise SystemExit(f"Notes for {slug} are too thin")
        row = {
            **row,
            "summary": note["summary"],
        "paragraphs": paragraphs,
            "sample": note["sample"],
            "mistake": note["mistake"],
            "problems": problems_for(slug, problem),
        }
        if not 5 <= len(row["problems"]) <= 10:
            raise SystemExit(f"{slug} has {len(row['problems'])} problems")
        checks = []
        for index, item in enumerate(row["questions"], start=1):
            if item["answer"] < 0 or item["answer"] >= len(item["choices"]):
                raise SystemExit(f"Bad answer index in {slug} question {index}")
            checks.append({
                "id": f"py-{slug}-q{index}",
                "q": item["q"],
                "choices": item["choices"],
                "answer": item["answer"],
                "why": item["why"],
            })
        concepts.append({
            "id": slug,
            "module": row["module"],
            "order": order,
            "minutes": row["minutes"],
            "title": row["title"],
            "summary": row["summary"],
            "video": {"youtubeId": video[0], "title": video[1], "author": "Telusko", "language": "English"},
            "paragraphs": row["paragraphs"],
            "sample": row["sample"],
            "mistake": row["mistake"],
            "frames": frames_for(row["sample"], note.get("beats")),
        "checks": checks,
        })
        for index, item in enumerate(row["problems"], start=1):
            namespace = {}
            exec(item["_check"], namespace)
            if len(item["tests"]) < 7:
                raise SystemExit(f"{slug} problem {index} {item['title']} has {len(item['tests'])} tests")
            for test in item["tests"]:
                got = namespace["solve"](*test["args"])
                if got != test["expected"]:
                    raise SystemExit(f"{slug} problem {index} {item['title']}: {got!r} != {test['expected']!r} for {test['args']!r}")
            problems.append({
                "id": f"py-{slug}-{index}",
                "conceptId": slug,
                "title": item["title"],
                "difficulty": item["difficulty"],
                "prompt": item["prompt"],
                "examples": item["examples"],
                "constraints": item["constraints"],
                "hints": item["hints"],
                "approach": item["approach"],
                "starter": item["starter"],
                "solution": item["solution"],
                "tests": item["tests"],
            })

    course = {
        "modules": [
            {"id": "start", "title": "Start", "blurb": "What Python is, the first program, the installer, and an editor."},
            {"id": "values", "title": "Values", "blurb": "Numbers, text, lists, tuples, sets, dictionaries, names, types, and operators."},
            {"id": "reuse", "title": "Functions and input", "blurb": "Functions, the math module, swapping names, and reading a line."},
            {"id": "control", "title": "Decisions and loops", "blurb": "if, else, elif, match, while, for, break, and continue."},
            {"id": "deeper", "title": "Arrays, arguments, and recursion", "blurb": "Typed arrays, parameters, scope, factorial, and functions that call themselves."},
            {"id": "functional", "title": "Functions as values", "blurb": "Higher-order functions, lambda, filter, map, reduce, closures, decorators, and modules."},
            {"id": "objects", "title": "Objects", "blurb": "Classes, construction, methods, inheritance, and the operators you define."},
            {"id": "runtime", "title": "Failures and threads", "blurb": "Catch an error on purpose, then do two pieces of work at once."},
        ],
        "concepts": concepts,
        "problems": problems,
    }
    OUT.write_text(json.dumps(course, indent=2) + "\n")
    print(f"concepts {len(concepts)} problems {len(problems)} checks {sum(len(item['checks']) for item in concepts)}")


# Each lesson follows one playlist video, in order.
LESSONS = [
    lesson(
        "start", 6, "What Python is",
        "Python is a language. A program is a list of statements that run from top to bottom.",
        [
            "A programming language is a precise way to tell a computer what to do. Python reads a file from the first line to the last. It does not fill in the steps you forgot. Each statement is one instruction: show a value, store a value, or decide something.",
            "You will see print in the first videos. print writes a value where a person can read it. Text belongs in quotes. A line that starts with # is a comment: Python skips it, because it is a note for a person, not an instruction.",
            "On this site the graded work lives in a function named solve. Returning a value is the same idea as print, except the checker can see the value. Watch the video for the tour of the language, then answer the questions before you write code.",
        ],
        "print(\"Hello\")\n# a note for a person\nprint(3)",
        "A comment is not printed. If you expect the words after # to appear, Python has already skipped that line.",
        [
            q("What does Python do with a line that starts with #?", ["It prints the line.", "It skips the line.", "It stores the line in a variable.", "It stops the program."], 1, "A comment is a note for a person. Python does not run it."),
            q("In what order does Python run statements?", ["Bottom to top.", "Only the last line.", "Top to bottom.", "Whichever line has print."], 2, "A program is a list. The first statement runs, then the next."),
            q("Which of these is text, not a name?", ["Hello", "\"Hello\"", "print", "# Hello"], 1, "Quotes make text. Without quotes, Hello is a name Python will look up."),
            q("Why do the assignments here use return instead of only print?", ["print is illegal in Python.", "The checker needs the value the function hands back.", "return skips the next line.", "return writes a file."], 1, "print is for a person. return hands a value back so the tests can compare it."),
        ],
        [
            problem("Comment or code", "easy", "text is one line. Return True when it is a comment, meaning the first non-space character is #. Otherwise return False.", "text",
                    "return text.lstrip().startswith(\"#\")",
                    [{"args": ["# note"], "expected": True}, {"args": ["print(1)"], "expected": False}, {"args": ["  # hi"], "expected": True}],
                    ["Look at the start of the line after spaces.", "startswith tells you the first characters."],
                    "Strip spaces, then test the first character.", ["A blank line is not a comment."]),
            problem("Two labels", "medium", "Return a list of two strings: the word code, then the word note. This is the order a person reads a program: the instruction, then the comment that explains it.", "",
                    "return [\"code\", \"note\"]",
                    [{"args": [], "expected": ["code", "note"]}, {"args": [], "expected": ["code", "note"]}],
                    ["A list keeps order.", "The first item is the instruction."],
                    "Build the list in reading order.", ["Both items are text, so they need quotes."]),
        ],
    ),
    lesson(
        "start", 4, "Your first program",
        "print sends a value to the screen. The first program is often one line that greets a person.",
        [
            "The smallest Python program that a person can see is a print call. print(\"Hello\") runs the function named print and hands it the text Hello. The parentheses are the call. The quotes mark the text.",
            "You can print a number without quotes: print(2 + 3) prints 5, because the arithmetic happens first and print receives the result. print(2 + 3) is not the same as print(\"2 + 3\"), which prints the characters 2 + 3.",
            "A file can hold many print calls. Each one writes its own line. That is the whole of this lecture: call print, pass it a value, and read what comes back.",
        ],
        "print(\"Hello\")\nprint(2 + 3)",
        "print Hello without parentheses is a syntax error. print is a function, so the value goes inside parentheses.",
        [
            q("What does print(\"Hello\") write?", ["The name print.", "Hello", "\"Hello\" including the quote marks.", "Nothing, until you save the file."], 1, "The quotes tell Python where the text starts and ends. They are not part of the output."),
            q("What does print(2 + 3) write?", ["2 + 3", "5", "23", "An error, because numbers need quotes."], 1, "Python adds the numbers first, then print receives 5."),
            q("Which line is a valid call?", ["print Hello", "print(\"Hello\")", "Hello(print)", "print = \"Hello\""], 1, "A function call needs parentheses around the value you pass."),
            q("Two print calls in a row produce:", ["One line with both values.", "Two lines.", "No output.", "A list."], 1, "Each print writes its own line."),
        ],
        [
            problem("Hello", "easy", "Return the text Hello.", "",
                    "return \"Hello\"",
                    [{"args": [], "expected": "Hello"}, {"args": [], "expected": "Hello"}],
                    ["Text needs quotes.", "return hands the text back."],
                    "Return the same text the first print would show.", ["Match the capital H."]),
            problem("Greet a name", "medium", "name is text. Return Hello, followed by a space and the name. solve(\"Ada\") is Hello, Ada.", "name",
                    "return \"Hello, \" + name",
                    [{"args": ["Ada"], "expected": "Hello, Ada"}, {"args": ["Sam"], "expected": "Hello, Sam"}, {"args": [""], "expected": "Hello, "}],
                    ["Join two pieces of text with +.", "The comma and the space belong in the first piece."],
                    "Add the fixed greeting to the name.", ["Do not add an extra space after the name."]),
        ],
    ),
    lesson(
        "start", 10, "Install Python",
        "Installing Python puts the python command on your computer. The version line tells you it worked.",
        [
            "The video installs Python on a computer. When it works, a terminal can run python or python3, and python --version prints a line such as Python 3.12.1. The first number is the major version. This course uses Python 3.",
            "pip is the tool that installs libraries later. It arrives with Python. You do not need a library for the first lectures. You need the interpreter, which is the program that reads your file and runs it.",
            "The coding assignments on this site run here, so you can practice even before the installer finishes. The questions check that you can read a version line and know what the installer was for.",
        ],
        "python --version\n# Python 3.12.1",
        "Python 2 and Python 3 are different languages in the details. If the version starts with 2, the later lectures will not match what you type.",
        [
            q("What is the interpreter?", ["A text editor.", "The program that reads Python and runs it.", "A Python file.", "A comment."], 1, "python is the program. Your file is the input you give it."),
            q("A version line says Python 3.12.1. What is the major version?", ["12", "1", "3", "3.12.1"], 2, "The major version is the first number. This course is Python 3."),
            q("What is pip for?", ["Running a .py file.", "Installing extra libraries.", "Writing comments.", "Checking spelling."], 1, "pip downloads libraries. The first lectures do not need one."),
            q("Which command asks the installed Python for its version?", ["python --version", "print(version)", "pip hello", "python install"], 0, "The version flag is how you confirm the installer worked."),
        ],
        [
            problem("Major version", "easy", "version is a line such as Python 3.12.1. Return the major version as an integer. The word Python and a space come first.", "version",
                    "number = version.split()[1]\nreturn int(number.split(\".\")[0])",
                    [{"args": ["Python 3.12.1"], "expected": 3}, {"args": ["Python 3.11.0"], "expected": 3}, {"args": ["Python 2.7.18"], "expected": 2}],
                    ["Split on spaces to get the number.", "Then split the number on dots."],
                    "Take the token after Python and the part before the first dot.", ["Return an int, not text."]),
            problem("Version command", "medium", "Return the command a person types to ask Python for its version.", "",
                    "return \"python --version\"",
                    [{"args": [], "expected": "python --version"}, {"args": [], "expected": "python --version"}],
                    ["It is the program name, then a flag.", "The flag starts with two dashes."],
                    "Return that command as text.", ["Include the space."]),
        ],
    ),
    lesson(
        "start", 14, "Editors for Python",
        "An editor is where you type the file. IDLE, VS Code, and PyCharm are different editors for the same language.",
        [
            "Python does not care which editor you use. A .py file is text. IDLE ships with Python and is enough for the first files. VS Code and PyCharm add a file tree, a terminal, and hints while you type.",
            "The editor and the interpreter are different programs. The editor saves main.py. The interpreter runs it. Installing an editor does not replace the Python you installed in the previous lecture.",
            "Pick one editor and stay with it while you learn. Switching editors does not change the language. The questions name the common choices. The code problem checks the file extension every Python file uses.",
        ],
        "# save this as hello.py\nprint(\"Hello\")",
        "Typing code into a chat box or a word processor does not give you a .py file. The interpreter runs a file, or the code you pass it on purpose.",
        [
            q("What does a .py file contain?", ["Only comments.", "Text that Python can run.", "The Python installer.", "A video."], 1, "A Python file is text. The interpreter reads that text."),
            q("Which of these is an editor, not the language?", ["Python", "print", "VS Code", "int"], 2, "VS Code is a program for editing files. Python is the language."),
            q("IDLE is:", ["A separate language.", "An editor that comes with Python.", "A kind of loop.", "The pip command."], 1, "IDLE is the simple editor installed beside Python."),
            q("Saving a file in a new editor means you must:", ["Reinstall Python.", "Learn a new language.", "Still run it with the same Python.", "Stop using print."], 2, "Editors change. The interpreter and the language stay."),
        ],
        [
            problem("Python file name", "easy", "name is a file name without an extension, such as hello. Return it with .py on the end.", "name",
                    "return name + \".py\"",
                    [{"args": ["hello"], "expected": "hello.py"}, {"args": ["main"], "expected": "main.py"}, {"args": ["app"], "expected": "app.py"}],
                    ["The extension is the characters .py.", "Add them to the name."],
                    "Concatenate the name and the extension.", ["Do not add a space."]),
            problem("Known editor", "medium", "tool is a name. Return True when it is idle, vscode, or pycharm, ignoring capital letters. Otherwise return False.", "tool",
                    "return tool.lower() in {\"idle\", \"vscode\", \"pycharm\"}",
                    [{"args": ["VSCode"], "expected": True}, {"args": ["PyCharm"], "expected": True}, {"args": ["Word"], "expected": False}],
                    ["Compare a lowercase copy.", "A set is a good list of allowed names."],
                    "Normalize the text, then test membership.", ["Idle and IDLE are the same tool here."]),
        ],
    ),
]


if __name__ == "__main__":
    build()
