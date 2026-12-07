"""Study notes for the Telusko Python 2026 playlist.

These are original explanations of what each video teaches. They are not a transcript.
"""


def N(summary, paragraphs, sample, mistake, beats):
    return {
        "summary": summary,
        "paragraphs": paragraphs,
        "sample": sample,
        "mistake": mistake,
        "beats": beats,
    }


NOTES = {
    "intro": N(
        "Python is a high-level, general-purpose language from 1991. One language can be used in a procedural, object, or functional style.",
        [
            "A computer only follows binary, the ones and zeros of the machine. Assembly was one step up: you still named the machine's operations, such as adding the contents of two places. C and C++ let people build large programs, but they ask you to manage a lot of the machine yourself. Python, first released in 1991, sits closer to English. Something else, an interpreter, turns that English-like text into what the machine can run.",
            "High-level means you describe the result in words a person can read. You do not list the registers and memory moves. That distance from the hardware is the point of the lecture: a beginner can read a Python line and guess what it is asking for. The cost is that a program still has to be precise. Python will not invent the step you left out.",
            "General-purpose means the same language is not locked to one job. The lecture lists a calculator on your machine, a web application, and an AI application as things people build with it. Python.org groups the same idea into web work, scientific and numeric work, ordinary software, and system administration. The libraries differ. The language does not.",
            "A paradigm is a style of organising a program. Procedural code is a list of procedures, which is the style C made famous. Object-oriented code puts data and behaviour on objects, the style associated with Java. Functional code treats functions as the main tool, which the lecture illustrates with JavaScript. Python is multi-paradigm: it will let you use all of those styles in one language.",
            "The lecture's reasons for Python's popularity are practical. Guido van Rossum designed it so that programming would not be reserved for a small group, so the first programs stay short. A large community then produced libraries for almost every field, and a lot of the modern AI tooling is written in Python. The downloadable tools live on the official Python site. The next session is where the first line of code actually runs.",
        ],
        "print(\"high-level\")\n# released in 1991\nprint(1991)",
        "A line that starts with # is a note to a person. Python skips it, so the year on that line is never printed.",
        [
            "print sends the words high-level out. The quote marks tell Python where the text starts and ends. They are not part of what a person sees.",
            "This line is a comment. Python does not run it. It is a reminder that the lecture dates the first release to 1991.",
            "A number does not need quotes. print receives 1991 and writes that year.",
        ],
    ),
    "first-code": N(
        "The first program is print of the text hello world. An online runner is enough to see it before anything is installed.",
        [
            "Before a file exists on your computer, the lecture tries the same program in an online runner. The page can run several languages. Selecting C or Java shows a long ceremony of includes, classes, and a main method, all to write one greeting. Python 3 on that page is the opposite: a comment on the first line, then one call that prints hello world.",
            "print is a function. The parentheses are the call, and the text goes inside them, wrapped in quotes. Clicking run sends the file to a server, which turns it into machine instructions and sends the output back. The output appears on a dark panel. That darkness is the console, not a broken page. Later, a web page or a window can present the same result. The language lesson is the value, not the colour of the panel.",
            "Python 2 and Python 3 are not the same language in the details. The runner in the lecture is Python 3, and that is the line this course follows. The comment above the print is ignored. Only the print runs, and the panel shows hello world on its own line.",
            "An online runner is a fair place to see the first result, and it is also a place you do not control. The file lives on someone else's computer, the editor is whatever the site provides, and a longer program is awkward to keep. The lecture's next move is to install the interpreter locally so the same print can run on your machine.",
            "The shape to remember is small. Text in quotes, a function call around it, and an output line that contains the text without the quotes. Everything after this session is the same idea with more values, more decisions, and more functions of your own.",
        ],
        "# first program\nprint(\"hello world\")",
        "print hello world without parentheses is not a call. print is a function, so the text belongs inside parentheses.",
        [
            "The hash starts a comment. The online runner skips this line, just as a local Python would.",
            "This is the whole program the lecture runs. The panel shows hello world, without the quote marks.",
        ],
    ),
    "setup": N(
        "Install the stable interpreter from python.org, tick Add python.exe to PATH, then reopen the terminal and ask for the version.",
        [
            "The lecture is specific about where the installer comes from. Download it from the official Python site, not from a random mirror. On the downloads page, pick the installer that matches the machine: Windows or Mac, and on Windows the 64-bit installer for a typical Intel or AMD chip, or the ARM installer when the chip is ARM. Prefer the stable release. A pre-release can contain features that are not finished, and then a failure is hard to blame on your code or on the installer.",
            "Before installing, the terminal can tell you whether Python is already there. python --version, and also python3 --version, either print a version line or say the command was not found. After a successful install, that command is how you confirm the work. The lecture's own check failed in a terminal that was already open. Installers update the command lookup for new terminals. Close the terminal, open it again, and run the version command a second time.",
            "The first screen of the Windows installer has a checkbox, Add python.exe to PATH. Turn it on. Python is stored in one folder and your files live in another. PATH is the list of folders the terminal searches when you type a command. Without that box, python is installed and the terminal still cannot see it. If python does nothing but python3 does, the install worked and the short name is just different on that machine.",
            "Typing python and pressing Enter with no file opens the prompt. The lecture shows a version banner and a >>> marker. That marker means the prompt is waiting for one statement. print(\"Hello\") then writes Hello underneath. exit() leaves the prompt and returns you to the ordinary terminal. The prompt is a good place for one line. It is a poor place for a hundred lines, because there is no file to edit, save, and run again.",
            "A longer program belongs in a file. The lecture types the print in a plain editor, saves it, and runs python plus the file name from the folder that contains the file. A .txt file can still be executed, and the lecture does that once. The extension you want is .py. Later sessions import files, and editors only treat a file as Python when the name ends in .py. demo.py, run from its own folder, is the setup the rest of the course assumes.",
        ],
        "python --version\npython\nprint(\"Hello\")\nexit()",
        "An installer can succeed while an already-open terminal still says Python was not found. Open a new terminal before you decide the install failed.",
        [
            "This is the check, typed in a terminal, not inside Python. A line such as Python 3.13.0 means the interpreter is on PATH.",
            "python with no file opens the prompt. You should see a version banner and >>>.",
            "At the >>> prompt this is one statement. It writes Hello and waits for another line.",
            "exit() closes the prompt and returns you to the terminal, where you can run a .py file.",
        ],
    ),
    "editors": N(
        "An IDE puts the editor, the run button, and the debugger in one window. VS Code, PyCharm, and Jupyter are three hosts for the same Python.",
        [
            "Notepad plus a terminal is enough to run a file, and it splits the work. You edit in one program, run in another, and hunt a bug by reading the terminal. An IDE, an integrated development environment, pulls those jobs together: edit, run, debug, and enough project tools to keep a folder of files. Debugging here means finding why a program does the wrong thing. The language does not change when the window does.",
            "VS Code is the editor the lecture uses most. It is a general editor, not a Python-only one, so a fresh install does not know how to run Python until you add the Python extension from the extensions panel. The left edge of the window is the map: the file explorer, search, source control, run and debug, and extensions. Open the folder that holds your .py files, create a file, type print, and save. A terminal inside the window can run python and the file name, and a run button appears once the extension is installed.",
            "PyCharm, from JetBrains, is built around Python. The lecture contrasts the paid Pro tools with the free Community edition, and notes that a student or teacher email can unlock the paid tools. A new project asks for a project name and the Python version you installed, such as 3.13. A new Python file already ends in .py. The run control executes it and shows the output in a console beside the editor. The code you type is the same code you would type in VS Code.",
            "Jupyter is the third option, and the lecture tries it in the browser rather than installing it. A notebook is a stack of cells. A code cell can hold print(\"Hello\") and a run control, and the output appears under that cell. A markdown cell holds notes instead of code. That mix is useful for short experiments and for charts later. A large application still fits more naturally in VS Code or PyCharm, where files and folders are the unit of work.",
            "Pick one and stay with it while you learn the language. The lecture's advice is to know that the others exist so you are not stuck when a project uses them, and not to treat the editor as the subject. Extensions, themes, and font size are comfort. print is still print.",
        ],
        "print(\"Hello\")\n# run from the editor terminal\n# python demo.py",
        "A new editor does not replace the interpreter. If python runs in a system terminal but not inside the editor, the editor is looking at a different Python, or its Python extension is not installed.",
        [
            "This is the program. The editor is only the place you type it.",
            "Comments can record how you ran the file. Python does not read them.",
            "From the editor's terminal, python and the file name is the same command you used after the install.",
        ],
    ),
    "numbers": N(
        "The Python prompt is a calculator with grammar. Power is **, remainder is %, and a name stores a value without printing it.",
        [
            "This session stays in the prompt that python opens, which the lecture also calls IDLE's style of prompt. The ordinary terminal is a shell. In that shell, echo prints a word. That is a shell command, not Python. Typing python first changes the rules: the next lines are Python, and a calculation such as 2 + 3 answers 5 immediately because the prompt displays the value of an expression.",
            "The prompt is strict about form. 8 + 9 - 4 is a complete expression and runs. Leaving the 4 off is not a different number. It is invalid syntax, the lecture's name for a line that does not fit the grammar. You can clear the line and try again. The prompt is not guessing what you meant.",
            "Power looks like it should be the caret, and the caret does something else. The lecture shows ^ as a bitwise operation and leaves that for later. The power operator is two asterisks: 8 ** 3 is 512. Remainder uses the percent sign, also called mod. 10 % 3 is 1, the leftover after division. Multiplication, division, addition, and subtraction use the signs you already know.",
            "A variable is a name on a box. num1 = 8 ** 3 stores 512 in num1. The equals sign is assignment, not a question. The prompt does not print 512, because you did not ask it to show the value. You stored it. Typing num1 on the next line asks for the value, and then 512 appears. Later videos separate this further: the name refers to an object, and the object is the box.",
            "Order matters inside one line, and so do parentheses when you want a sum done first. The prompt is the right place to try a single expression. When the expression is wrong, read the syntax error as a grammar complaint, fix the line, and run it again. The same operators work later inside a file. Only the echoing of bare expressions is special to the prompt.",
        ],
        "8 + 9 - 4\n8 ** 3\nnum1 = 8 ** 3\nnum1",
        "The caret ^ is not power in Python. 8 ^ 3 does a bitwise operation. Power is 8 ** 3.",
        [
            "The prompt evaluates a finished expression. 8 + 9 is 17, then minus 4 leaves 13.",
            "Two asterisks mean power. 8 ** 3 is 8 times 8 times 8, which is 512.",
            "Assignment stores 512 under the name num1. The prompt stays quiet, because storing is not the same as showing.",
            "Writing the name asks for the stored value. Now the prompt shows 512.",
        ],
    ),
    "strings": N(
        "Text is a string. Quotes mark it so Python does not look for a variable, print shows the text without the quotes, and * repeats it.",
        [
            "A bare 45 in the prompt is a number, because the prompt tries to read what you typed as a value. A bare word such as a name is not text. Python looks for a variable with that name, fails, and reports an error. Quotes switch the reading: 'Naveen' is a string, a piece of text, not a lookup. Single quotes and double quotes both start a string. They must match at the end.",
            "Typing the string at the prompt shows it with the quotes still visible, because the prompt is showing you the value's form. print of the same string writes the characters only. In a file you almost always want print, or later return. The quotes are instructions to Python, not characters you meant to display.",
            "A string that opens and never closes is an unterminated string literal. The lecture hits this while trying to print a sentence that itself contains an apostrophe. The apostrophe ends the string early, and the rest of the line is nonsense to the grammar. Two repairs work. Wrap the whole string in double quotes if the inside mark is a single quote, or put a backslash before the inner quote so it is treated as a character, not as an ending.",
            "Strings join with +, the same sign that adds numbers. The lecture's word for joining text is concatenation. The space you want has to be inside one of the strings. Python will not insert it. Repeating is the * sign: a short string times 10 builds the line of ten copies without typing it ten times.",
            "A Windows-style path is the trap at the end of the lecture. A backslash inside quotes can start an escape, so a folder path written with backslashes may not be the text you see on the screen. The lecture's practical warning is to notice that the backslash is a special character inside a string. You will meet escapes again. For now, if the printed path looks wrong, the quotes and the backslashes are the first place to look.",
        ],
        "name = \"Naveen\"\nprint(name)\nprint(name + \" laptop\")\nprint(\"ha\" * 3)",
        "An apostrophe inside a single-quoted string ends the string early. Use double quotes around it, or a backslash before the apostrophe.",
        [
            "Quotes make Naveen a string and store it under name. Without quotes, Naveen would be a variable lookup.",
            "print writes the characters. The quote marks stay behind in the source.",
            "Plus concatenates. The space before laptop is part of the second string, so the output reads Naveen laptop.",
            "Star repeats a string. Three copies of ha become hahaha.",
        ],
    ),
    "more-strings": N(
        "A string is a row of characters indexed from 0. Slices copy a stretch, negative indexes count from the end, and you cannot replace a character in place.",
        [
            "The lecture keeps using a short word so the positions stay visible. Take the word telusko. Index 0 is t, index 1 is e, index 2 is l, and the last letter o sits at index 6. People count the letters as first through seventh. Indexes count from zero, so the last index is the length minus one. That off-by-one is the mistake the lecture expects, and it gets easier only with practice.",
            "A negative index counts backward. Index -1 is the last character, -2 the one before it. The lecture prefers -1 when the goal is the last letter, because you do not have to compute the length and then subtract one. Both styles name the same character. They are two addresses for one place.",
            "A slice copies a stretch. The form is start, colon, stop. The start index is included. The stop index is not. From index 2 up to but not including 5 takes three characters. If you want the copy to run through the end, leave the stop empty: from 2 onward. A stop past the end, even 100, does not crash a slice. It stops at the last character. That is different from reading one index that does not exist, which is an error.",
            "Strings are immutable. The lecture tries to replace one character with an assignment such as word[0] = something else, and Python refuses: a string does not support item assignment. You can rebind the name word to a brand-new string. You cannot edit the characters inside the string you already have. The next sessions use this word, immutable, as a property other types either have or do not have.",
            "Searching is the last tool the lecture reaches for. find looks for a smaller string and returns the index where it starts, or -1 when it is absent. Combined with slices, that is enough to take a word apart without counting on your fingers every time. Build a new string when you need a change. The old one stays as it was.",
        ],
        "word = \"telusko\"\nprint(word[0])\nprint(word[-1])\nprint(word[2:])",
        "word[0] = \"T\" does not capitalise the string. Item assignment is rejected. Build a new string and store it under the name.",
        [
            "The whole word is one string. Nothing is printed yet. The name word refers to it.",
            "Index 0 is the first character, t. The second character is index 1, not index 2.",
            "Index -1 is the last character. For telusko that is o, and you never compute the length.",
            "A slice with an empty stop copies from index 2 through the end: lusko.",
        ],
    ),
    "lists": N(
        "A list holds many values in order, inside square brackets. It can mix types, nest other lists, and unlike a string it can be changed in place.",
        [
            "The lecture leaves the bare terminal prompt and opens IDLE, the editor and prompt that arrive with Python. The language is the same. IDLE is only a more comfortable place to keep a longer example on screen. A list is written with square brackets, and the values are separated by commas. nums[0] reads the first item, the same zero-based index a string uses. The brackets are the part to memorise: square brackets build the list and also pick an item.",
            "The items do not have to share a type. A list can hold a name, the integer 67, and the float 6.5 together. A list can also hold another list. If names[1] is itself a list, then names[1][2] walks into that inner list and takes its third item. The lecture's example pulls a short name back out this way. Two indexes, two levels.",
            "Plus joins lists the way it joins strings. mix = nums + names builds one new list with the items of both, in that order. It does not glue them into a nested list. Nesting is when you put a list in as one item. Concatenation is when you lay the items out in a single row.",
            "Lists are mutable, which is the point of contrast with the previous session. insert(1, 55) puts 55 at index 1 and shifts the later items right. append adds one item at the end. extend takes another list and adds each of its items, which is different from append of a list, because append would nest that list as a single item. remove deletes by value. After a series of removals the lecture's long list is down to two items. The same name, nums, now sees the shorter list, because the object was edited, not replaced.",
            "Choose the method by what you have. One value at a chosen index is insert. One value at the end is append. Several values from another list is extend. Reading still uses the index, and a missing index is an error. The next session stores many values too, and then refuses to let you edit them.",
        ],
        "nums = [45, 56, 99]\nnums.insert(1, 55)\nnums.append(14)\nnums.extend([23, 36])",
        "append of a list nests it as one item. extend walks that list and adds each item on its own.",
        [
            "Square brackets create the list. Index 0 is 45, index 1 is 56, index 2 is 99.",
            "insert(1, 55) puts 55 at index 1. 56 and 99 shift right. The list is now 45, 55, 56, 99.",
            "append adds a single value at the end. 14 becomes the last item.",
            "extend adds each value from the other list. 23 and 36 follow 14. The list was changed in place.",
        ],
    ),
    "tuples": N(
        "A tuple is an ordered row like a list, written with parentheses or even with commas alone. It cannot be edited, and it can be unpacked into names.",
        [
            "The lecture's tuple is a row such as 23, 45, 67, 43. Parentheses around it are the usual way to write one. Leaving the parentheses off, when the commas are there, still builds a tuple. type of that value reports tuple. Square brackets would have made a list. The comma is doing more work than the parentheses.",
            "Reading looks like a list. Index 0 is the first item. min and max walk the numbers and return the smallest and the largest, 23 and 67 in the lecture's row. A tuple can be passed around as one value, which is why it shows up later as a function result and as a dictionary key. Order is kept. Duplicates are allowed. Those are the ways it still behaves like a list.",
            "Assignment into an index fails. The error says the tuple does not support item assignment. That is immutability again, the same rule as a string and the opposite of a list. The lecture's reason to care is practical: some later tools only accept values that cannot change underneath them. If you need to change an item, you wanted a list.",
            "Unpacking is the feature the lecture spends time on. Writing num, name, other = row stores item 0 in num, item 1 in name, and item 2 in other, in one statement. The count of names on the left has to match the count of items. This is also the clean way to hand back several results from a function without building a list you then edit.",
            "A tuple can hold a list. The tuple's slots stay fixed, so you cannot replace that list with a different object. The list inside is still mutable. The lecture changes an item of the inner list, and the tuple, printed afterwards, shows the new item. You did not edit the tuple. You edited the list it points at. That distinction becomes the whole subject of the storage session.",
        ],
        "row = (23, 45, 67)\nprint(min(row))\nnum, name, other = (2, \"Naveen\", 6.5)\nprint(name)",
        "Parentheses are not what makes a tuple. A comma-separated row is a tuple. A single item needs a trailing comma, otherwise the parentheses are only grouping.",
        [
            "Parentheses and commas build a tuple. The items stay in the order you wrote.",
            "min reads the items and returns 23. max would return 67. The tuple itself is unchanged.",
            "Three names on the left unpack three items. num is 2, name is Naveen, other is 6.5.",
            "The middle name is the string. Unpacking saved the indexes.",
        ],
    ),
    "sets": N(
        "A set keeps unique values and does not promise order. Curly braces with no colons build one, except that an empty {} is a dictionary.",
        [
            "The lecture defines a set the way a maths class does, then adds a programming rule: a collection of unique elements, and unordered. Writing {23, 21, 56, 78, 56} does not store 56 twice. After the line runs, 56 appears once. The printed order also need not match the order you typed. It is not sorted either. There is a reason inside the implementation, and the lecture's point is that you must not rely on that reason. If order matters, use a list.",
            "Membership is the in word. 21 in the set is true, 22 in the set is false. len reports how many unique items are stored, so a value you inserted twice does not raise the length. count would be the wrong tool. A set does not keep a tally of repeats, because the repeat was dropped on the way in.",
            "Empty braces are the trap. {} looks like an empty set and is a dictionary. type says dict. An empty set is set(), the function call with no arguments. A non-empty set can use braces because the items inside are plain values, not key-colon-value pairs. When you are unsure, ask for the type.",
            "The lecture then uses the set operations from a Venn diagram. Difference is the minus sign: items in the first set and not in the second. Intersection is &, the items in both. Union is |, the items in either, still with duplicates removed. Symmetric difference is ^, the items that are in one set or the other but not in both. The lecture's letter sets show a shared letter disappearing under ^ and surviving under &.",
            "Sets answer 'is this already here?' quickly, and they throw away order to do it. Build one from a list when you want the unique items. Sort the result yourself if you need a stable order for display. Do not index a set. It does not offer positions.",
        ],
        "nums = {23, 21, 56, 78, 56}\nprint(21 in nums)\nempty = set()\npresent = {\"a\", \"p\"} & {\"p\", \"d\"}",
        "{} is an empty dictionary, not an empty set. The empty set is set().",
        [
            "Braces with values build a set. The second 56 is discarded, and the printed order is not a promise.",
            "in asks a membership question. 21 was stored, so this prints True.",
            "set() with no arguments is the empty set. {} would have been a dictionary.",
            "& is intersection. p is in both sets, so the result holds p. a is only on the left, so it is left out.",
        ],
    ),
    "dicts": N(
        "A dictionary stores values under keys you choose. Looking up a missing key fails, get can return a default, and a repeated key keeps the later value.",
        [
            "A list forces you to remember indexes. A phone book does not work that way: you know the person's name and you want the number. A dictionary is that shape. It is written with curly braces and colon pairs, key then value. data[\"Harsh\"] returns the value stored under the key Harsh. Using a number as the key is allowed, and then data[2] looks a bit like a list. The lecture's point is that 2 here is a key you chose, not a position. A key that was never stored raises an error.",
            "get is the careful lookup. data.get(\"Harsh\") returns the same value as the brackets when the key exists. data.get(\"Gaurav\", \"not found\") returns the second argument when Gaurav is absent, instead of crashing. Use brackets when a missing key is a bug you want to see. Use get when a missing key is a normal case you want to answer.",
            "Keys are unique. The lecture builds the same dictionary and then repeats the key Harsh with a new number. The later pair wins, and the earlier value for Harsh is gone. There are not two Harsh entries. If you needed both numbers, the value should have been a list, and Harsh should have appeared once.",
            "zip pairs two rows. A list of names and a list of numbers, passed to zip, produce pairs in order. dict of that zip result is the dictionary. The rows should be the same length. zip stops at the shorter one. This is the lecture's way to build a dictionary when the keys and the values arrive separately.",
            "Values can themselves be dictionaries or lists. The lecture stores editors under a language name: one language maps to a string, another maps to a list of editors, and a nested dictionary can group modules under a language. You read them in steps, key by key. The outer lookup returns the inner dictionary, and the next lookup reads that.",
        ],
        "data = {\"Navin\": 34, \"Harsh\": 67}\nprint(data.get(\"Gaurav\", \"not found\"))\nkeys = [\"JS\", \"Python\"]\ndata = dict(zip(keys, [\"VS Code\", \"PyCharm\"]))",
        "A missing key in square brackets raises KeyError. get returns a default instead of raising, which is what you want when absence is normal.",
        [
            "Two keys, two values. Navin maps to 34 and Harsh maps to 67. Order of writing is kept, and the keys are the lookup names.",
            "Gaurav was never stored. get returns the default text not found instead of raising.",
            "The keys are ready in a list. They are not a dictionary yet.",
            "zip pairs JS with VS Code and Python with PyCharm, and dict turns those pairs into a dictionary.",
        ],
    ),
    "storage": N(
        "A name refers to an object. id shows the object's address. Small integers and short strings are reused, and an object nobody names can be collected.",
        [
            "a = 5 looks like a box named a that contains 5. The lecture takes that picture apart. The 5 is an object in memory. The name a is a reference to that object. id(a) prints a number that identifies the object. Two names can refer to one object, and one name can be pointed at a different object later. The object does not rename itself.",
            "b = 5 after a = 5 does not create a second 5. The lecture prints id(a) and id(b) and they match. CPython keeps a pool of small integers and reuses them, so every plain 5 in the program is the same object. b = 6 does create a different object, and id(b) changes. a still refers to 5. Assigning to b never edited the 5. It moved the name b.",
            "The same reuse happens with short strings. name = \"Naveen\" and name1 = \"Naveen\" can share one object, and the ids match. A long, unusual sentence may not be reused. The lecture's rule of thumb is that interning is for small words, not for every string you will ever write, because the pool is not a place to store the whole program. Do not build logic that needs two equal strings to be the same object. Compare them with ==.",
            "Rebinding can leave an object with no names. Start with a and b on 5, move b to 6, and also point another name k at 5. The 6 is still referenced by b. If you then move every name off some other object, nothing refers to it. That object is garbage. Python's garbage collector reclaims it. You do not call free. You drop the last reference.",
            "This is why the string session and the tuple session felt picky. You cannot edit those objects, so a 'change' is always a new object and a moved name. A list can be edited, and every name that refers to it sees the edit. id is how you check which story you are in. Same id means same object. Equal values can still be different objects.",
        ],
        "a = 5\nb = 5\nprint(id(a) == id(b))\nb = 6\nprint(id(a) == id(b))",
        "a = 5 and then a = 6 does not change a 5-object into a 6. The name a moves to a different object. Anyone still referring to the old object sees 5.",
        [
            "The name a now refers to the integer object 5.",
            "b refers to that same small integer. The next line checks the identity, not the printed value.",
            "This prints True. For a small integer, both names share one object.",
            "b moves to a different object, 6. a is still on 5.",
            "The ids differ now, so this prints False. Equal names are not required to share an object after a rebinding.",
        ],
    ),
    "types": N(
        "Every value has a type. int, float, complex, bool, and None are the scalars, and range builds a sequence of integers on demand.",
        [
            "type asks a value what it is. x = 10 makes an int. A number with a decimal point makes a float. You already used both inside lists. This session names them and shows the conversions. int(3.9) is 3. The fractional part is dropped, not rounded. float(3) is 3.0, an integer promoted to a float. The conversion you pick is the one that matches what the next operation expects.",
            "A complex number is written with j, not i. 6 + 8j is a complex value, and type reports complex. The letter i is a name lookup, so 6 + 8i is an error unless you happen to have a variable i. You can also build one with complex(2, 3) from two numbers you already stored. The lecture's warning is small and easy to miss: the imaginary unit's spelling in Python is j.",
            "A comparison produces a bool. True and False are the only two values, and they are capitalised. 3 > 2 is True. The lecture deliberately predicts the wrong result once, prints False, and treats that as the type doing its job. A bool is not the string \"True\". It is its own type, which later sessions use as the condition of if.",
            "None is the value that means no value. Other languages call a similar idea null. A name set to None, printed, shows None. The lecture also shows a lookup that was never assigned, which fails, and then an explicit assignment of None, which succeeds. Functions that do not return anything hand back None. You will see that the moment a function prints and you try to use its result.",
            "range is a sequence of integers that does not build a list until you ask. range(10) starts at 0 and stops before 10, so the last integer is 9. range(11) includes 10. set(range(10)) or list(range(10)) forces the values out so you can see them. The range object itself is the recipe. That recipe is what a later for-loop walks.",
        ],
        "x = 10\nprint(type(x))\nk = int(3.9)\nc = 6 + 8j\nflag = 3 > 2",
        "int(3.9) is 3, not 4. The fractional part is discarded. Round first if you wanted the nearest integer.",
        [
            "10 with no decimal point is an int. The name x refers to it.",
            "type reports the class of the value. For x that is int.",
            "int drops the fraction. k is 3, and its type is int.",
            "j marks the imaginary part. c is a complex number. The letter i would not mean that.",
            "A comparison's result is a bool. 3 > 2 stores True in flag.",
        ],
    ),
    "operators": N(
        "Operators are arithmetic, assignment, unary, relational, and logical. == compares, = stores, and and is true only when both sides are true.",
        [
            "The lecture starts from two names, a = 3 and b = 2, and the arithmetic you already used in the prompt: addition, subtraction, multiplication, division, the power **, and the remainder %. Writing the expression stores or prints a new value. a and b stay 3 and 2 until an assignment changes them. Division of integers can produce a float. That is a type change, not a new operator.",
            "Assignment is the single equals sign. a = a + 2 is the long form of 'make a bigger by 2'. The shorthand is a += 2. There are matching forms for the other arithmetic operators. The lecture calls these assignment operators, and shorthand in other languages. The name on the left is updated. A unary operator has one operand: -a is the negation of a, and printing it shows the negated number while a itself is unchanged, because you did not assign.",
            "Relational operators compare two values and return a bool. <, >, <=, >=, ==, and != cover less, greater, less or equal, greater or equal, equal, and not equal. The lecture's trap is the single equals sign. a = b stores b into a. a == b asks whether they are equal. One character changes a question into a write.",
            "Logical operators combine those bools. The lecture's picture is an umbrella. You take it when it is a weekday and it is raining. Both conditions have to be true, which is and. or is true when at least one side is true. not flips one bool. The lecture writes the truth table: and is true only for true-true, or is false only for false-false.",
            "You can mix them. A comparison first, then and or or between comparisons. Parentheses make the grouping obvious when a line has both. None of these operators replace if. They produce the bool that if will later test. This session is the vocabulary. The next ones are the decisions.",
        ],
        "a = 3\nb = 2\na += 2\nprint(a == b)\nprint(a > 4 and b < 3)",
        "a = b assigns. a == b compares. Using one equals sign inside a condition stores a value when you meant to ask a question.",
        [
            "a stores 3. This is assignment, not a comparison.",
            "b stores 2.",
            "+= adds 2 to a and stores the result. a is now 5. b is still 2.",
            "== asks whether 5 equals 2. The print is False. a was not changed by the question.",
            "Both sides are true: 5 > 4, and 2 < 3. and of two trues is True.",
        ],
    ),
    "functions": N(
        "A function packages lines under a name. The lines are indented, parameters bring in values, and return hands a value back. Without return the result is None.",
        [
            "The lecture moves out of the prompt and into VS Code for this session. print, int, and float were functions you called. A function of your own is the same shape with your name on it. The reason is length. A file of a thousand copied lines is hard to change. A named block can be called three times, or a thousand, and the lines exist once.",
            "def starts the definition. The name comes next, then parentheses, then a colon. The colon says the following indented lines belong to the function. The lecture uses one tab, which is four spaces in a normal editor setting, and insists you stay consistent. A body that mixes a tab and spaces is the same visual indent and a different amount of space, and Python will reject it. Everything indented under the def runs only when the function is called, not when it is defined.",
            "The first version in the lecture adds two numbers that are written inside the function, so every call prints 9. Parameters fix that. def add(a, b) names two inputs. A call add(2, 7) stores 2 in a and 7 in b for that call. The next call can pass different numbers. The names a and b belong to the call. They are not the names you happen to use outside.",
            "print inside the function shows a person the sum. It does not give the sum back to the caller. The lecture stores the call in result and prints it, and the print says None. None is what a function returns when it has no return statement. return a + b makes the call's value the sum. Then the caller can print it, store it, or pass it on. A function that only prints is closer to what other languages call a procedure.",
            "Call and definition are different moments. You can define add and never call it, and nothing is added. You can call it many times. The assignment problems on this site are functions: solve is the name, the parameters are the inputs, and return is how the tests see your answer. print can help you look, and return is what counts.",
        ],
        "def add(a, b):\n    return a + b\n\nresult = add(2, 7)\nprint(result)",
        "A function that prints the sum and does not return it gives back None. The caller cannot add that None to anything.",
        [
            "def stores the function under the name add. These lines do not add anything yet.",
            "return hands a + b back to the caller. The four spaces mark the line as the body.",
            "Blank lines are allowed between the definition and the call. They do not end the function once the indent has ended.",
            "The call passes 2 and 7. result receives whatever add returns, which is 9.",
            "print shows 9. If add had no return, result would be None and this line would show None.",
        ],
    ),
    "math-module": N(
        "A module is a file of related tools. import math loads it, math.sqrt(25) is 5, and from math import sqrt brings one name in.",
        [
            "The lecture's real subject is the module, and math is the example. You could write your own square root. You do not have to, because a module is a collection of functions someone has already written, grouped because they belong to one job. Calculations belong together. Login and logout would belong together in a different module. The grouping is the idea. math is a module that ships with Python.",
            "sqrt is not a builtin the way print and int are. Those are always available. Square root is specific, so it stays in math until you ask. import math loads the module. math.sqrt(25) then calls one of its functions, and the result is 5. The dot means 'the sqrt that belongs to math'. After a plain import, the bare name sqrt still does not exist. You did not bring it in on its own.",
            "If you only want one function, from math import sqrt binds the name sqrt directly. The call is then sqrt(25). Importing the name you need keeps the file honest about what it uses. import math is better when you use several of its tools, because every call shows the module it came from.",
            "The lecture also uses floor, ceil, and pow. floor(59.4) is 59, the integer at or below the value. ceil(59.4) is 60, the smallest integer that is not less than the value. The lecture's memory is a floor and a ceiling: floor falls, ceil always rises, even when the fraction is 0.4 and ordinary rounding would fall. math.pow(5, 3) is 125.0, five cubed, the same idea as ** with a float result.",
            "help(math) prints the module's documentation, and help(math.ceil) prints one function's. That is how you look up a function without leaving the prompt. This session is the pattern you will reuse when a later video builds a module of its own: import the module, use the dot, or import the single name you need.",
        ],
        "import math\nprint(math.sqrt(25))\nprint(math.floor(59.4))\nprint(math.ceil(59.4))",
        "sqrt(25) after import math is a NameError. The name in the file is math.sqrt, unless you used from math import sqrt.",
        [
            "import loads the math module. No square root has been computed yet.",
            "math.sqrt(25) is 5.0. The dot selects the function that belongs to the module.",
            "floor goes down. 59.4 becomes 59.",
            "ceil goes up. 59.4 becomes 60, even though 0.4 would round down in ordinary rounding.",
        ],
    ),
    "swap": N(
        "Swapping two names by writing a = b and then b = a loses a value. A temporary name, arithmetic, or a, b = b, a all work.",
        [
            "The lecture starts with a = 5 and b = 6 and prints them so the before-state is visible. The obvious two lines are a = b and then b = a. After the first line both names refer to 6, because the 5 that a held was overwritten. The second line copies 6 back into b. Nothing in the program still holds 5. The swap failed because a value was destroyed before it was copied.",
            "A temporary name fixes it. c = a keeps 5, a = b stores 6 in a, and b = c stores the saved 5 in b. The lecture prints the pair afterwards to show the exchange. The cost is the extra name. The lecture treats that as a real cost only when memory is tight. For two integers it is the clearest correct code.",
            "Arithmetic can avoid the extra name. a = a + b makes a hold 11. b = a - b subtracts the original b from that sum, so b becomes 5. a = a - b subtracts the new b, so a becomes 6. It works for these numbers, and the lecture points out the weakness: the sum can be a bigger value than either input, so it is a poor trick for large numbers. XOR is mentioned as another no-extra-name trick from other languages. You do not need it.",
            "Python's own form is one statement: a, b = b, a. The right side is a tuple of the current values, built before either name changes. The left side unpacks that tuple back into the two names. Nothing is overwritten early, and no third name appears in your code. This is the form to use.",
            "The lecture's closing judgement is that none of the working methods is universally best. Extra memory favours the temporary name when the values are large and the machine is small. The one-line unpack is the one you will read in Python code, and it is the one that does not depend on the values being numbers.",
        ],
        "a = 5\nb = 6\nc = a\na = b\nb = c",
        "a = b followed by b = a makes both names equal to the old b. Save the old a first, or unpack with a, b = b, a.",
        [
            "a starts at 5.",
            "b starts at 6. Both original values are still available.",
            "c keeps 5. If this line were missing, the next assignment would destroy it.",
            "a takes 6. c still holds 5, which is why the swap can finish.",
            "b takes the saved 5. The names have exchanged values.",
        ],
    ),
    "input": N(
        "input reads a line from the person running the program and returns a string. A prompt string tells them what to type. Numbers have to be converted with int.",
        [
            "Every value so far was written into the file. A program other people use cannot work that way. input() pauses, waits for a line, and returns that line as a string. The lecture wires it into the swap: two input calls fill a and b, and the swap exchanges whatever was typed. The first run is correct and confusing, because the terminal just sits there. The person at the keyboard does not know the program is waiting.",
            "The cure is the argument to input. input(\"enter the first number \") prints that prompt, including the space at the end, and then waits. A second call asks for the second number. The lecture types 5 and 6 and the swap completes. The prompt is part of the program's output. Without it, a waiting input looks like a frozen terminal.",
            "The return value is text, even when the person types digits. The lecture adds the two inputs and prints 57 instead of 12, because \"5\" + \"7\" concatenates strings. Nothing in the addition is wrong. The types are wrong. int(a) and int(b) convert the strings to integers, and the same inputs then print 12. Convert at the boundary, as soon as you know the line was supposed to be a number.",
            "A single character is still a string of length one. input does not have a separate character mode. If you need a number, convert. If you need the text, leave it. int of a line that is not a number raises ValueError. Later, the exception session is about catching that. Here, the lesson is to expect it when the prompt says 'number' and the person types a word.",
            "The graded problems cannot pause for a keyboard. They pass you the line input() would have returned, already a string, and you convert it the way the lecture converts it. That is the same skill without the waiting.",
        ],
        "line = input(\"enter a number \")\na = int(line)\nb = int(input(\"enter another \"))\nprint(a + b)",
        "input returns a string. Adding two inputs concatenates them, so 5 and 7 become 57. Wrap each one in int before you do arithmetic.",
        [
            "input prints the prompt and waits. The name line receives a string, never an int.",
            "int converts that string. A line of 12 becomes the integer 12. A line of hello raises ValueError.",
            "The second input is converted immediately. b is an int. The prompt's trailing space keeps the cursor off the word.",
            "a + b is numeric addition. With 5 and 7 this prints 12, not 57.",
        ],
    ),
}

from python_notes_more import MORE

NOTES.update(MORE)
