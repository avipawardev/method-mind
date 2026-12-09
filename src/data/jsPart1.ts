const by = (youtubeId: string, title: string) => ({ youtubeId, title, author: "Hitesh Choudhary", language: "English" });

export const concepts1 = [
  {
    id: "js-welcome-new", module: "start", order: 1, minutes: 6, title: "Welcome to the course",
    summary: "JavaScript is the program a browser can run. HTML holds the structure, CSS holds the look, and JavaScript holds the behaviour.",
    video: by("2md4HQNRqJA", "Welcome to new JavaScript course"),
    paragraphs: [
      "JavaScript started as the language a browser could run while a person was looking at a page. HTML names the pieces of that page, CSS decides how they look, and JavaScript decides what happens next: read a box, compare two values, or change the page.",
      "A file of JavaScript is a list of statements. The engine starts at the top and moves down. A later line does not go back and repair an earlier name that was never created. That is why the first programs in this course stay short: one statement, then the next, each one checkable.",
      "The lectures in this course follow one path: values and decisions, then functions, lists, objects, and loops, then the page itself, then the parts that show up when code gets larger. Each session on this site keeps that lecture, then adds notes, questions, and a problem you run here.",
    ],
    sample: "const language = \"JavaScript\";\nconsole.log(language);",
    mistake: "language = JavaScript, without quotes, looks for a variable named JavaScript. The word you want to store needs quotes.",
    checks: [
      q("js-welcome-new", 1, "What job does JavaScript do on a page?", ["It describes the behaviour", "It replaces every HTML tag", "It stores the font files", "It draws the page with no CSS"], 0, "HTML is structure and CSS is presentation. JavaScript is the program."),
      q("js-welcome-new", 2, "Where does the engine start reading a file?", ["At the first statement", "At the last line", "At the first comment only", "After the page is printed"], 0, "Statements run from top to bottom."),
      q("js-welcome-new", 3, "What does HTML hold?", ["The structure of the page", "The look of the page", "The behaviour of the page", "The engine itself"], 0, "HTML names the pieces. CSS is look. JavaScript is behaviour."),
      q("js-welcome-new", 4, "Why do the first programs stay short?", ["So each statement can be checked in order", "Because browsers refuse long files", "Because HTML cannot load scripts", "Because CSS replaces JavaScript"], 0, "A later line cannot repair an earlier name that was never created."),
    ],
  },
  {
    id: "js-welcome", module: "start", order: 2, minutes: 5, title: "A first line that runs",
    summary: "A value can be stored under a name, and console.log shows that value while you are learning.",
    video: by("papg2tsoFzg", "Welcome to Javascript Course"),
    paragraphs: [
      "The smallest useful program stores a value and shows it. const creates a name that will not be reassigned. let creates a name that can change later. The name is for you and for the next line; the engine does not care that the word looks like English.",
      "console.log sends a value to the console. It does not change the page. That is useful while a program is still a calculation: you can see the number or the text without building a button yet. Quotes mark text. A bare number is a number. true and false are the two boolean values.",
      "Semicolons end a statement. JavaScript will often insert them for you, and that kindness causes bugs when a line break falls in the wrong place. In this course, end the statement. One statement per line is enough until a line genuinely needs to wrap.",
    ],
    sample: "const topic = \"values\";\nlet step = 1;\nstep = step + 1;\nconsole.log(topic, step);",
    mistake: "const step = 1; step = 2; fails. const means the name will not be pointed at a new value. Use let when the number has to change.",
    checks: [
      q("js-welcome", 1, "Which declaration lets you assign a new value to the same name later?", ["let", "const", "console", "string"], 0, "let can be reassigned. const cannot."),
      q("js-welcome", 2, "What does console.log do?", ["It shows a value for you to inspect", "It saves the file", "It creates an HTML heading", "It stops the browser"], 0, "log writes to the console. It does not change the page by itself."),
      q("js-welcome", 3, "How do you mark text in the lesson?", ["With quotes", "With HTML tags", "With CSS classes", "With a browser extension"], 0, "Quotes mark a string."),
      q("js-welcome", 4, "Why end a statement with a semicolon here?", ["So a line break cannot split the statement the wrong way", "Because console.log requires two semicolons", "Because let is illegal without one", "Because browsers ignore every line without one"], 0, "This course ends the statement on purpose."),
    ],
  },
  {
    id: "js-engines", module: "start", order: 3, minutes: 10, title: "Engines",
    summary: "An engine turns JavaScript text into running work. The same language can run in a browser or in Node.",
    video: by("BMKWdLX9w3M", "What are Javascript engines"),
    paragraphs: [
      "The text you write is not what the processor runs. An engine reads that text, checks it, and turns it into instructions. Chrome and Node use V8. Firefox and Safari have their own engines. They agree on the language and differ in speed and in a few edges.",
      "A browser engine also gives your program the page: document, windows, and events. Node gives your program files, a network, and no page. A line that reads document works in the browser and fails in Node, because that name comes from the host, not from the language.",
      "When a result surprises you, separate those two layers. The language decides what 1 + \"1\" means. The host decides whether a button exists. This course uses the browser host for page problems and plain JavaScript for calculations.",
    ],
    sample: "const host = typeof document === \"undefined\" ? \"node\" : \"browser\";\nconsole.log(host);",
    mistake: "document.querySelector is not part of the language core. It exists when the host is a browser and the page has been built.",
    checks: [
      q("js-engines", 1, "What does a JavaScript engine do?", ["It turns the text of a program into running work", "It stores the HTML file", "It replaces CSS", "It is a second programming language"], 0, "The engine reads your source and runs it."),
      q("js-engines", 2, "Why can the same language fail on document in Node?", ["document is provided by the browser, not by the language", "Node cannot add numbers", "Browsers refuse const", "Node always has a page"], 0, "The host adds the page. Node is a host without a document."),
    ],
  },
  {
    id: "js-es", module: "start", order: 4, minutes: 6, title: "Which JavaScript to write",
    summary: "ES2015 is the line people still mean by modern JavaScript. Write let, const, and arrow functions, and know that an old browser may need a build step.",
    video: by("7z-VseyACaE", "What ES version of javascript is good for us"),
    paragraphs: [
      "ECMAScript is the standard. JavaScript is the language people write against that standard. ES5 was the long plateau. ES2015, still often called ES6, added let, const, arrow functions, classes, and promises. Later years add smaller tools, such as async/await, optional chaining, and nullish coalescing.",
      "Write the modern form. let and const tell the reader whether a name will change. Arrow functions are a short way to write a function value. You will meet the older forms, var and function, because they still run and because they behave differently. The difference is the lesson, not a reason to start with var.",
      "A current Chrome runs this syntax directly. A very old browser, or a build that targets one, may not. Tools such as a bundler can rewrite new syntax into older syntax. Until you are shipping to an old browser, write the clear modern line and run it here.",
    ],
    sample: "const year = 2015;\nconst modern = year >= 2015;\nconsole.log(modern);",
    mistake: "ES6 is not a different language. It is the 2015 edition of the same language. Old snippets that use var still run, and they follow the old scope rules.",
    checks: [
      q("js-es", 1, "Which edition added let, const, and arrow functions?", ["ES2015", "The first browser", "CSS3", "HTML 5 only"], 0, "Those forms arrived with ES2015, often nicknamed ES6."),
      q("js-es", 2, "Why might a new line fail in an old browser?", ["That browser's engine never learned the newer syntax", "const is illegal in every browser", "New syntax only runs in Node", "Browsers refuse numbers"], 0, "The engine has to know the syntax. Old engines stop at older editions."),
    ],
  },
  {
    id: "js-variables", module: "values", order: 5, minutes: 13, title: "Variables and types",
    summary: "A name points at a value, and every value has a type: string, number, boolean, undefined, null, object, or symbol.",
    video: by("ycLqC41TO1U", "Variable and datatypes in javascript"),
    paragraphs: [
      "A variable is a name bound to a value. The value has a type even though the name does not. typeof \"ada\" is \"string\". typeof 3 is \"number\". typeof true is \"boolean\". typeof undefined is \"undefined\". typeof null is \"object\", which is a long-standing mistake in the language, so test null with === null.",
      "Numbers are one type. There is no separate int. 0.1 + 0.2 is not exactly 0.3, because the value is a binary fraction. For money, keep integers of the smallest unit or round on purpose. NaN is a number that means the arithmetic failed. NaN === NaN is false, so Number.isNaN is the test.",
      "undefined means a name exists and nobody stored a value, or a missing property. null means someone stored an intentional empty. They are not the same. A string and a number that look alike are not the same either: \"3\" === 3 is false. === checks type and value. == will convert, and that conversion is a later session.",
    ],
    sample: "const title = \"Ada\";\nconst score = 10;\nconsole.log(typeof title, typeof score, title === \"Ada\");",
    mistake: "typeof null is \"object\". Do not use typeof to detect null. Use value === null.",
    checks: [
      q("js-variables", 1, "What does typeof null return?", ["\"object\"", "\"null\"", "\"undefined\"", "\"empty\""], 0, "null is a long-standing typeof bug. Compare with === null."),
      q("js-variables", 2, "What does === refuse to do?", ["Convert a string and a number so they can match", "Compare two strings", "Compare two numbers", "Read a const"], 0, "=== does not coerce. \"3\" === 3 is false."),
    ],
  },
  {
    id: "js-signup", module: "values", order: 6, minutes: 12, title: "A first signup line",
    summary: "Read a text box, keep the string, and write a sentence back onto the page.",
    video: by("Sb5_BIprKDs", "Our first User Signup"),
    paragraphs: [
      "A signup form is the first place a string leaves the program and comes from a person. The input's value is always a string, even when they type digits. If you need a number later, convert it on purpose with Number. An empty box is \"\", which is a real string of length 0.",
      "The page already has the box, the button, and the paragraph. JavaScript finds them, waits for the click, reads the name, and writes a sentence. querySelector returns the first match, or null when the selector matches nothing. Calling a method on null throws, so the id in the script and the id in the HTML have to be the same word.",
      "textContent writes text. It does not parse HTML. That is the right tool for a name a person typed: their characters show up as characters, not as markup. The assignment is that small loop: click, read, write.",
    ],
    sample: "const name = document.querySelector(\"#name\").value;\ndocument.querySelector(\"#welcome\").textContent = \"Hello, \" + name;",
    mistake: "input.value is a string. Number checks and greeting text are different steps. Do not expect the box to hand you a number.",
    checks: [
      q("js-signup", 1, "What type is the text inside an input?", ["string", "number", "boolean", "element"], 0, "A box always gives you a string, including \"\" and \"42\"."),
      q("js-signup", 2, "Why is textContent a safe way to show a person's name?", ["It writes characters, not markup", "It runs the name as code", "It sends the name to the server", "It converts the name to a number"], 0, "textContent does not interpret tags the person typed."),
    ],
  },
  {
    id: "js-operators", module: "values", order: 7, minutes: 11, title: "Operators and a discount",
    summary: "Arithmetic operators combine numbers. A discount is a multiply and a subtract, in an order you can read.",
    video: by("WxyFRb0_eUQ", "Operators in javascript | Calculate discount"),
    paragraphs: [
      "+ - * / and % are the everyday arithmetic operators. % is the remainder, not a percent sign. A 10 percent discount is not price % 10. It is price * 10 / 100, then subtract that amount from the price. Write the formula so a reader can see the percent.",
      "+ is also string concatenation. \"10\" + 2 is \"102\", because the string wins and the number is turned into text. \"10\" - 2 is 8, because minus does not concatenate and both sides become numbers. If a discount suddenly grows extra digits, one of the values was still a string.",
      "Assignment is an operator too. price = price - off stores the new number back into the name. += and *= are the short forms. They do not create the name. The name has to exist first.",
    ],
    sample: "function discount(price, percent) {\n  const off = price * percent / 100;\n  return price - off;\n}",
    mistake: "price % 10 is the remainder of dividing by 10. A percent is a fraction: percent / 100.",
    checks: [
      q("js-operators", 1, "What is 10 % 3?", ["1", "3", "0", "30"], 0, "Remainder: 10 is 3*3 with 1 left over."),
      q("js-operators", 2, "What is \"10\" + 2?", ["\"102\"", "12", "8", "NaN"], 0, "Plus concatenates when either side is a string."),
    ],
  },
  {
    id: "js-precedence", module: "values", order: 8, minutes: 6, title: "Precedence",
    summary: "Multiplication happens before addition. Parentheses are how you say the order out loud.",
    video: by("nvKktNrJXcY", "Type and Operator precedence in javascript"),
    paragraphs: [
      "The engine does not always run a line from left to right. * and / happen before + and -. So 2 + 3 * 4 is 14, not 20. Parentheses force a group: (2 + 3) * 4 is 20. When a discount formula is hard to read, add parentheses even if the precedence would have saved you.",
      "Comparison operators (==, ===, <, >) happen after the arithmetic. Logical && happens before ||. Assignment happens last, so score = 1 + 2 stores 3. A line with five operators is usually a line that should be two names.",
      "Unary operators sit tight against one value. -n negates. !flag flips a boolean. typeof n does not need parentheses, and typeof null is still the famous wrong answer. Precedence will not fix a bad type. Convert first, then calculate.",
    ],
    sample: "const total = 2 + 3 * 4;\nconst grouped = (2 + 3) * 4;",
    mistake: "Reading 2 + 3 * 4 from left to right gives 20. The engine multiplies first and the result is 14.",
    checks: [
      q("js-precedence", 1, "What is 2 + 3 * 4?", ["14", "20", "24", "9"], 0, "Multiplication happens before addition."),
      q("js-precedence", 2, "How do you force addition to happen first?", ["Put the addition in parentheses", "Write the plus on the next line", "Use a string", "Use const"], 0, "Parentheses are the explicit order."),
    ],
  },
  {
    id: "js-conditionals", module: "decisions", order: 9, minutes: 8, title: "Conditionals",
    summary: "if runs a block only when the test is true. else is the other road. else if is a third road with its own test.",
    video: by("gx7N3QGrVWE", "What are conditionals in javascript"),
    paragraphs: [
      "if (test) { ... } runs the block when the test is truthy. The parentheses around the test are required. The braces are optional for one statement and a trap as soon as you add a second line, so write the braces.",
      "else is not a second test. It is the path that runs when the if did not. else if (other) is a new test that runs only when the earlier tests failed. A later else if does not run after an earlier one already matched. Order the specific case before the broad one.",
      "The test should be a comparison you can read: age >= 18, status === \"ok\". Assigning inside the test, if (ready = true), stores true and the block always runs. That single = is the bug this session is trying to make visible.",
    ],
    sample: "function band(age) {\n  if (age >= 18) return \"adult\";\n  return \"minor\";\n}",
    mistake: "if (age = 18) assigns 18 and is truthy. The comparison is === or >=.",
    checks: [
      q("js-conditionals", 1, "When does an else block run?", ["When the matching if test was not true", "Always, after the if", "Only when the else has its own comparison", "When the file ends"], 0, "else is the path taken because the if did not run."),
      q("js-conditionals", 2, "What does if (ready = true) do?", ["It assigns true, and the block runs", "It compares ready with true", "It declares ready", "It skips the block"], 0, "A single = stores a value. The stored true is truthy."),
    ],
  },
  {
    id: "js-login", module: "decisions", order: 10, minutes: 5, title: "A login check",
    summary: "Two conditions both have to pass. && means and. || means or. The check stops as soon as the answer is known.",
    video: by("uT9n7iIxEw8", "Logical conditional Login in javascript"),
    paragraphs: [
      "A login is two comparisons joined by &&. Both the name and the secret have to match. If the name is wrong, JavaScript does not need to look at the secret: && stops. That short-circuit is useful and it is also why a later call might never run.",
      "|| is the other join. It stops when it already has a truthy value. A guest path is user === \"guest\" || role === \"admin\". Write the comparisons in full. user === \"ada\" || \"admin\" is almost always wrong, because the string \"admin\" is truthy on its own and the role is never compared.",
      "Keep the password comparison a normal string compare in this exercise. A real login does not store or compare the raw secret in page JavaScript. The shape of the condition is the lesson: both sides, same type, ===.",
    ],
    sample: "function allowed(user, secret) {\n  return user === \"ada\" && secret === \"tea\";\n}",
    mistake: "user === \"ada\" || \"admin\" is true whenever the first compare fails, because \"admin\" is a non-empty string.",
    checks: [
      q("js-login", 1, "When does && skip its right-hand side?", ["When the left-hand side is already falsy", "When the left-hand side is truthy", "Never", "Only inside a loop"], 0, "&& stops early on a falsy left side."),
      q("js-login", 2, "Why is role === \"admin\" || \"guest\" a bad test for the guest role?", ["The string \"guest\" is always truthy, so the role may never be read", "|| cannot compare strings", "=== refuses strings", "guest is a keyword"], 0, "The second operand is a string, not a comparison."),
    ],
  },
];

function q(id: string, n: number, question: string, choices: string[], answer: number, why: string) {
  return { id: `${id}-q${n}`, q: question, choices, answer, why };
}
