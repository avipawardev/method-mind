const by = (youtubeId: string, title: string) => ({ youtubeId, title, author: "Hitesh Choudhary", language: "English" });
const q = (id: string, n: number, question: string, choices: string[], answer: number, why: string) => ({
  id: `${id}-q${n}`, q: question, choices, answer, why,
});

export const concepts5 = [
  {
    id: "js-closure", module: "deeper", order: 42, minutes: 11, title: "Closures",
    summary: "A closure is a function plus the bindings it can still see after the outer call has returned.",
    video: by("bC-ilFHSt4s", "Closure in javascript"),
    paragraphs: [
      "When scale returns an inner function, the parameter factor stays alive because the inner function might still read it. That pairing is the closure. Calling the returned function later still sees factor. There is no lookup back into a finished stack frame. The binding itself was kept.",
      "Each call of the outer function makes a new binding. Two counters returned from two calls do not share a number. Two functions returned from the same call do share it. That is how a private count works without a class.",
      "The loop bug is a closure bug. If every button closes over the same let that the loop keeps changing, every button sees the final number. A new let per pass, which for (let i ...) gives you, gives each button its own number. The repair session later in the course builds that on the page.",
    ],
    sample: "function counter(start) {\n  let n = start;\n  return () => {\n    n += 1;\n    return n;\n  };\n}",
    mistake: "Returning the inner function does not copy the number. Later calls see the same n, including updates.",
    checks: [
      q("js-closure", 1, "What does a returned inner function keep?", ["The bindings it uses from the outer call", "A copy of the whole file", "Only this", "Nothing, once the outer call returns"], 0, "The needed outer bindings stay reachable."),
      q("js-closure", 2, "Do two calls of the outer function share one counter?", ["No. Each call has its own binding", "Yes. There is one n for the file", "Only if you use var", "Only in the browser"], 0, "Each outer call creates a fresh environment."),
    ],
  },
  {
    id: "js-bind", module: "deeper", order: 43, minutes: 15, title: "bind",
    summary: "bind returns a new function whose this is fixed. call and apply invoke immediately with a this you choose.",
    video: by("QoUboMfIemw", "Borrow a method using bind"),
    paragraphs: [
      "func.bind(receiver) does not call func. It returns a function that, when called, uses that receiver as this. That is how you hand a method to a listener and still see the original object. Arguments can be fixed too: func.bind(receiver, first).",
      "call and apply run the function now. call passes arguments one by one. apply passes them as an array. They are how you borrow a method: Array.prototype.slice.call(argumentsList) treats an array-like object as an array for one call.",
      "Borrowing works when the method only needs this to look like the object it expects. slice needs a length and indexes. A method that reaches for a property you do not have will return undefined. Bind the method that matches the data.",
    ],
    sample: "const user = { name: \"Ada\", hi() { return this.name; } };\nconst hi = user.hi.bind(user);\nhi();",
    mistake: "user.hi.bind(user) does not say hello yet. It returns a function. You still have to call it.",
    checks: [
      q("js-bind", 1, "What does bind return?", ["A new function with this fixed", "The return value of the original function", "undefined", "a copy of the object"], 0, "bind packages the call. It does not perform it."),
      q("js-bind", 2, "How do call and apply differ?", ["call takes arguments one by one. apply takes an array", "apply does not set this", "call returns a function", "They only work on strings"], 0, "Both call immediately. The argument shape is the difference."),
    ],
  },
  {
    id: "js-nodes", module: "nodes", order: 44, minutes: 6, title: "Node types",
    summary: "Elements, text, and comments are all nodes. Children include more than the elements you see in the inspector's element list.",
    video: by("fPBPlNABfpk", "Get to know node Elements in Javascript"),
    paragraphs: [
      "nodeType tells you what kind of node you have. 1 is an element. 3 is text. childNodes includes text nodes, including the whitespace between tags. children includes elements only. A loop over childNodes that expects buttons will also see the line breaks.",
      "nodeName for an element is the uppercase tag, such as \"P\" or \"BUTTON\". textContent walks descendant text. A paragraph's textContent includes the text of the tags inside it, concatenated.",
      "The assignment asks the script to copy an element's nodeName into a paragraph. That proves you found an element node and read a property of the node, not a string you typed beside it.",
    ],
    sample: "const node = document.querySelector(\"#note\");\ndocument.querySelector(\"#kind\").textContent = node.nodeName;",
    mistake: "childNodes is longer than children when the HTML has line breaks. Those line breaks are text nodes.",
    checks: [
      q("js-nodes", 1, "What does children contain that childNodes may not limit itself to?", ["Element children only", "Text nodes only", "Comments only", "The document type"], 0, "children is elements. childNodes is every node, including whitespace."),
      q("js-nodes", 2, "What is nodeName for a paragraph element?", ["P", "p", "#text", "paragraph"], 0, "Element nodeNames are uppercase tag names."),
    ],
  },
  {
    id: "js-create", module: "nodes", order: 45, minutes: 22, title: "Create an element",
    summary: "createElement makes a node that is not on the page yet. append puts it in the tree.",
    video: by("fEj0IsPa37M", "Generating elements and Text node in DOM"),
    paragraphs: [
      "document.createElement(\"li\") returns an element that has no parent. Setting textContent prepares it. parent.append(item) inserts it as the last child. Until append, the person cannot see it, and querySelector from the document cannot find it.",
      "createTextNode makes a text node when you need a node rather than a string assigned to textContent. For ordinary labels, textContent is enough and safer. innerHTML parses markup. Do not feed it text a person typed.",
      "The assignment adds one list item when the button is clicked. The item has to be created, given text, and appended to the ul that is already on the page. Creating it without appending leaves the list unchanged.",
    ],
    sample: "const item = document.createElement(\"li\");\nitem.textContent = \"New\";\nlist.append(item);",
    mistake: "createElement does not insert. The list stays empty until append, prepend, or a similar insertion.",
    checks: [
      q("js-create", 1, "Where is a node that createElement just returned?", ["In memory, with no parent", "Already at the end of body", "In the HTML file", "Inside querySelector"], 0, "You have to insert it before it appears."),
      q("js-create", 2, "Why avoid innerHTML for a person's text?", ["It parses markup, so their text can become elements", "It cannot set text", "It only works in Node", "It deletes the parent"], 0, "textContent writes characters. innerHTML interprets tags."),
    ],
  },
  {
    id: "js-loop-scope", module: "nodes", order: 46, minutes: 8, title: "One binding per pass",
    summary: "var in a loop is one binding. Every function created in the loop sees the final value. let creates a binding per pass.",
    video: by("r2YoiwVmAa0", "Solution of Scope problem in javascript"),
    paragraphs: [
      "A loop that builds functions is a closure test. for (var i = 0; i < 3; i++) fns.push(() => i) pushes three functions that all read the same i. When the loop ends, i is 3, and every function returns 3.",
      "for (let i = 0; i < 3; i++) creates a new i for each pass. Each arrow closes over its own i. The functions return 0, 1, and 2. The source looks almost identical. The declaration is the whole fix.",
      "The same bug appears with buttons created in a loop: every button alerts the last index. The repair is let in the for header, or a const inside the body that copies the number before the next pass. The problem asks for the let form.",
    ],
    sample: "const fns = [];\nfor (let i = 0; i < 3; i++) fns.push(() => i);\nfns.map((fn) => fn());",
    mistake: "var i in that loop is a single binding. The arrows do not remember the i of the pass. They read whatever i is later.",
    checks: [
      q("js-loop-scope", 1, "What do the functions return if the loop used var i?", ["The final value, three times", "0, 1, and 2", "undefined", "The array length as a string"], 0, "There is one i, and it has moved on by the time they run."),
      q("js-loop-scope", 2, "What does let in the for header change?", ["Each pass gets its own i", "The loop can no longer end", "var and let are the same here", "The functions run during the loop"], 0, "Each iteration has a fresh binding for the closure."),
    ],
  },
  {
    id: "js-templates", module: "modern", order: 47, minutes: 7, title: "Template literals",
    summary: "Backticks build a string, and ${ } drops an expression into it. Newlines in the backticks stay in the string.",
    video: by("vXhbV_xgkMo", "Template literals in javascript"),
    paragraphs: [
      "A template literal uses backticks. `Hello, ${name}` evaluates name and inserts the result. The expression can be a call or a calculation. It is still a string when you are done. Quotes inside the backticks do not end it.",
      "A newline between backticks is part of the string. That is handy for a small block of text and surprising when you indent the template, because the spaces are included too. For a one-line message, keep it on one line.",
      "Templates do not escape HTML. If the value is a person's name and you assign the string to innerHTML, you are back to parsing markup. Pair a template with textContent, or build elements, when the value is not yours.",
    ],
    sample: "function line(name, score) {\n  return `${name}: ${score}`;\n}",
    mistake: "`Hello, {name}` prints the braces and the word name. The dollar sign is what starts an expression.",
    checks: [
      q("js-templates", 1, "Which characters wrap a template literal?", ["Backticks", "Single quotes only", "Parentheses", "Square brackets"], 0, "Backticks start and end the template."),
      q("js-templates", 2, "What does ${score} do?", ["It inserts the value of score", "It looks up a CSS variable", "It comments the line out", "It converts the string to a number"], 0, "The expression runs and its result is turned into text."),
    ],
  },
  {
    id: "js-maps", module: "modern", order: 48, minutes: 9, title: "Map",
    summary: "A Map stores keys of any type and remembers insertion order. An object is still right when the keys are a fixed set of strings.",
    video: by("fMfMdE3wifs", "Maps in javascript"),
    paragraphs: [
      "new Map() has set, get, has, and delete. Keys are compared with SameValueZero, so a number 1 and a string \"1\" are different keys. An object used as a key is that object, not its contents. get returns undefined when the key is missing.",
      "Object keys are strings or symbols. A Map is the better bag when the key is an object, or when you are counting things and the missing key should not collide with a method name. size tells you how many entries there are. An object's key count does not include the prototype, but you have to ask Object.keys.",
      "for (const [key, value] of map) walks entries in insertion order. Do not use a Map when a plain record with name and city is clearer. Use it when the set of keys grows and shrinks with the data.",
    ],
    sample: "const scores = new Map();\nscores.set(\"Ada\", 10);\nscores.get(\"Ada\");",
    mistake: "map.Ada does not read the key Ada. Use map.get(\"Ada\"). Dot access is for objects.",
    checks: [
      q("js-maps", 1, "Can a Map use an object as a key?", ["Yes", "No. Keys must be strings", "Only in arrays", "Only after JSON.stringify"], 0, "Map keys keep their type. Objects are valid keys."),
      q("js-maps", 2, "What does get return for a missing key?", ["undefined", "null", "0", "a thrown error"], 0, "Missing keys are undefined. has is the boolean test."),
    ],
  },
  {
    id: "js-destructure", module: "modern", order: 49, minutes: 7, title: "Destructuring",
    summary: "Destructuring pulls properties or indexes into local names in the same line as the declaration.",
    video: by("brtUfHte9uc", "Destructure the data in javascript"),
    paragraphs: [
      "const { name, city } = user reads those properties. The local names match the keys. const { name: label } = user renames as it reads. A missing property is undefined, unless you write const { city = \"Pune\" } = user.",
      "Arrays use position. const [first, second] = items. You can skip a slot with a comma. The rest of a list is ...others. The same three dots in a parameter list collect the extra arguments.",
      "Function parameters can destructure too: function greet({ name }) . The caller still passes an object. A null caller throws, because there are no properties to read. Default the parameter when the object might be missing.",
    ],
    sample: "function cityOf({ city = \"Pune\" }) {\n  return city;\n}",
    mistake: "const { city } = user does not create a property named city on a new object. It creates a local binding.",
    checks: [
      q("js-destructure", 1, "What does const { name } = user require?", ["A property named name", "The first array index", "A method named name", "A Map"], 0, "Object patterns read properties by key."),
      q("js-destructure", 2, "What does const [first] = items read?", ["Index 0", "A property named first", "The length", "The prototype"], 0, "Array patterns follow position."),
    ],
  },
  {
    id: "js-spread", module: "modern", order: 50, minutes: 14, title: "Spread and rest",
    summary: "Spread expands a list or object into another. Rest collects the leftovers into an array.",
    video: by("DoIGxx7P-ps", "Spread and REST operators in Javascript"),
    paragraphs: [
      "In a call or an array literal, ...items spreads the values out. Math.max(...nums) passes each number as its own argument. [...a, ...b] concatenates. The originals are not changed. Nested objects are still shared: spread is shallow.",
      "In an object literal, ...user copies the own enumerable properties. A later property overwrites an earlier one. { ...user, city: \"Pune\" } is the usual update that does not edit user.",
      "Rest is the same dots in a different seat. function join(first, ...rest) puts every argument after the first into an array. A destructure const [head, ...tail] = items does the same for a list. Rest has to be last.",
    ],
    sample: "function join(a, b) {\n  return [...a, ...b];\n}",
    mistake: "Math.max(nums) does not spread. It receives one array. Math.max(...nums) receives the numbers.",
    checks: [
      q("js-spread", 1, "Does [...a, ...b] mutate a?", ["No", "Yes", "Only if a is const", "Only for objects"], 0, "Spread copies values into the new array."),
      q("js-spread", 2, "Where can a rest element sit?", ["Last", "First", "Anywhere", "Only in objects"], 0, "Rest collects what remains, so nothing can follow it."),
    ],
  },
  {
    id: "js-classes", module: "classes", order: 51, minutes: 14, title: "Classes and exports",
    summary: "class is a clearer constructor. A module exports the names other files are allowed to import.",
    video: by("dQCdwX0p_tc", "Classes and module exports in javascript"),
    paragraphs: [
      "class User { constructor(name) { this.name = name; } label() { return this.name; } } still uses prototypes. The constructor runs with new. Methods live on User.prototype. typeof User is \"function\". You still call new User(\"Ada\").",
      "A module is a file that imports and exports. export class User lets another file import { User }. The class is not a global. Default export is export default User and import User from \"./user.js\". Named exports are easier to search.",
      "In this course the problems live in one page, so you will not split files for the checker. The idea is the same: the class is the public shape, and the module is the boundary. The problem builds a small class and returns an instance property.",
    ],
    sample: "class User {\n  constructor(name) { this.name = name; }\n  label() { return this.name; }\n}\nnew User(\"Ada\").label();",
    mistake: "User(\"Ada\") without new throws for a class. class constructors must be called with new.",
    checks: [
      q("js-classes", 1, "Where do class methods live?", ["On the prototype", "As copied functions on every instance", "On Object.prototype only", "In the CSS file"], 0, "class methods are prototype methods with clearer syntax."),
      q("js-classes", 2, "What does a named export do?", ["It publishes a binding other modules can import", "It makes the name global", "It runs the class immediately", "It converts the file to HTML"], 0, "Imports name the binding the other file exported."),
    ],
  },
  {
    id: "js-getters", module: "classes", order: 52, minutes: 6, title: "Getters, setters, and private fields",
    summary: "A getter looks like a property and runs a function. A private field cannot be read from outside the class.",
    video: by("mGR2nH1HIR4", "Private props getters and setters in javascript"),
    paragraphs: [
      "get fahrenheit() { return this.celsius * 9 / 5 + 32; } is read as temp.fahrenheit, with no call parentheses. set celsius(value) { this._c = value; } runs on assignment. Getters should be cheap and should not surprise the reader by saving to a server.",
      "A hash name is private: #celsius. Code outside the class cannot read it. A convention underscore is only a warning. The hash is enforced. Private fields are created in the constructor, or declared at the top of the class.",
      "The problem uses a getter so the caller reads a property and receives a computed number. Do not make the caller call a method. The public surface is the property.",
    ],
    sample: "class Temp {\n  constructor(c) { this.c = c; }\n  get f() { return this.c * 9 / 5 + 32; }\n}",
    mistake: "temp.f() throws if f is a getter. Getters are read. They are not called.",
    checks: [
      q("js-getters", 1, "How do you read a getter?", ["Like a property, with no parentheses", "With new", "With bind", "With import"], 0, "The get syntax runs on read."),
      q("js-getters", 2, "Who can read a #field?", ["Code inside the class", "Any file that imports the instance", "The prototype chain", "JSON.stringify"], 0, "Private fields stay inside the class body."),
    ],
  },
  {
    id: "js-inheritance", module: "classes", order: 53, minutes: 9, title: "Inheritance",
    summary: "extends sets the prototype link. super calls the parent constructor or method.",
    video: by("FX2hGgUPbeY", "Inheritance in javascript"),
    paragraphs: [
      "class Member extends User { } makes Member.prototype's prototype User.prototype. A member can use methods written on User. instanceof walks that chain. A member is a User in that test, and a User is not a Member.",
      "If you write a constructor in the child, call super(...args) before you touch this. super() runs the parent constructor. super.label() calls the parent method even when the child replaced label. Forgetting super in a child constructor throws.",
      "Inheritance is for a real \"is a\" relationship. A button is not a user. Prefer a field that holds the other object when the relationship is \"has a\". The problem uses a child class that adds nothing but still constructs through super, so the parent property arrives.",
    ],
    sample: "class User {\n  constructor(name) { this.name = name; }\n}\nclass Member extends User {}\nnew Member(\"Ada\").name;",
    mistake: "Using this in a child constructor before super() throws. The parent has to finish building the object.",
    checks: [
      q("js-inheritance", 1, "What does extends set up?", ["The prototype chain from child to parent", "A copy of every parent field", "A second this", "A private field"], 0, "Methods are found by walking from the child prototype to the parent prototype."),
      q("js-inheritance", 2, "When is super() required?", ["In a child constructor, before this", "In every method", "Only for private fields", "Never, if you use extends"], 0, "A derived constructor must call super before touching this."),
    ],
  },
  {
    id: "js-event-loop", module: "async", order: 54, minutes: 10, title: "The event loop",
    summary: "JavaScript runs one call stack. Timers and promises wait, then run after the stack is empty.",
    video: by("WvTMIKHvPxU", "Event loop | Will javascript wait?"),
    paragraphs: [
      "One thread runs your JavaScript. A long loop blocks clicks, because the click handler cannot start until the loop returns. \"Asynchronous\" does not mean two functions run at once. It means some work is scheduled for later.",
      "The order is: finish the current stack, then promise reactions (microtasks), then a timer or a DOM event (macrotasks). Promise.resolve().then(...) runs before setTimeout(fn, 0), even though both feel immediate. The current function still finishes before either of them.",
      "If you push \"start\", schedule a promise, then push \"end\", the array at the return is [\"start\", \"end\"]. The promise has not run. The problem asks for that synchronous order. Do not wait for the callback if the question is what has already happened.",
    ],
    sample: "function order() {\n  const steps = [\"start\"];\n  Promise.resolve().then(() => steps.push(\"later\"));\n  steps.push(\"end\");\n  return steps;\n}",
    mistake: "A promise callback does not run between two lines of the function that scheduled it. The function finishes first.",
    checks: [
      q("js-event-loop", 1, "When does a promise then callback run?", ["After the current stack, before timers", "In the middle of the current line", "Before the function that scheduled it returns", "Only after one second"], 0, "Microtasks run after the stack clears and before the next timer."),
      q("js-event-loop", 2, "What does a long loop do to a click handler?", ["It delays the click until the loop returns", "It runs the click in parallel", "It cancels the click", "It speeds the loop up"], 0, "There is one call stack. The click waits."),
    ],
  },
  {
    id: "js-promises", module: "async", order: 55, minutes: 12, title: "Promises and async",
    summary: "A promise is a value that arrives later. async and await are syntax for reading that value without nesting then.",
    video: by("Gjbr21JLfgg", "Promise async and await in javascript"),
    paragraphs: [
      "A promise is pending, then fulfilled with a value, or rejected with a reason. then registers the success function. catch registers the failure. Both return new promises, which is how you chain. Forgetting to return a promise inside then drops the value.",
      "async function means the function returns a promise. await pauses that function until the promise settles, and then the next line sees the value. await does not pause the rest of the page. Other code runs while this function is waiting. A thrown error, or a rejected promise, rejects the async function.",
      "The page problem renders names after a promise fulfills. The data is already resolved for the checker, so you do not need a network. The shape is the real one: call the function, wait, then write the page.",
    ],
    sample: "async function names(load) {\n  const users = await load();\n  return users.map((user) => user.name);\n}",
    mistake: "await outside an async function is a syntax error in a normal script. The function that waits has to be async, or you use then.",
    checks: [
      q("js-promises", 1, "What does an async function return?", ["A promise", "The bare value, with no promise", "undefined always", "A callback"], 0, "async wraps the return value in a promise."),
      q("js-promises", 2, "Does await freeze the whole page?", ["No. Other code can run while this function waits", "Yes. JavaScript stops completely", "Only in Chrome", "Only for fetch"], 0, "Only that function pauses. The event loop keeps going."),
    ],
  },
  {
    id: "js-api", module: "async", order: 56, minutes: 16, title: "An API response",
    summary: "fetch asks another computer for data. The response body is a second promise. Then you draw it.",
    video: by("wjbsRjf8QN8", "How to Handle API in javascript"),
    paragraphs: [
      "fetch(url) returns a promise of a Response. response.ok is false for a 404, and fetch still fulfills. Check ok, then call response.json(), which is another promise of the parsed body. The body is not the response object. It is the data you parse.",
      "Draw after the data arrives, inside then or after await. A list that renders before the promise settles is empty, and the later data has nowhere to go if you already returned. One function loads. The next function takes the array and appends rows.",
      "This assignment uses a local function that returns a promise of users, so the exercise works without a network. Treat it as the body you would have received from json(). Each user becomes a list item.",
    ],
    sample: "loadUsers().then((users) => {\n  for (const user of users) {\n    const item = document.createElement(\"li\");\n    item.textContent = user.name;\n    list.append(item);\n  }\n});",
    mistake: "fetch does not hand you the JSON. You still have to read response.json(), and that read is asynchronous too.",
    checks: [
      q("js-api", 1, "What does response.json() return?", ["A promise of the parsed body", "The body, already an object", "The URL", "A status code"], 0, "Reading the body is a second async step."),
      q("js-api", 2, "Does a 404 make fetch reject?", ["No. The promise fulfills and ok is false", "Yes. Every error rejects", "Only for JSON", "Only offline"], 0, "Network failure rejects. An HTTP error status still fulfills."),
    ],
  },
  {
    id: "js-game-files", module: "project", order: 57, minutes: 6, title: "The game's files",
    summary: "A small game is still three files: structure, look, and rules. The score has a home in the HTML before the script talks about it.",
    video: by("ksV07bvCR3c", "Get to know game files"),
    paragraphs: [
      "Start by naming the nodes the rules will need. A score needs an element. A play control needs a button. A status line needs a place to say win or miss. If those nodes are missing, the script has nothing to write to.",
      "CSS can wait until the structure is real. A board that is a div with an id is enough to position later. Do not hide the score with display:none and then wonder why the checker cannot see it. The text can be plain.",
      "The assignment is the skeleton. The ids are the contract with the next session. Change an id only if you change the script in the same breath. The next lesson adds the rules on top of these nodes.",
    ],
    sample: "<p id=\"score\">0</p>\n<button id=\"play\" type=\"button\">Play</button>\n<p id=\"status\"></p>",
    mistake: "A button without type inside a form submits and reloads. type=\"button\" keeps the click on the page.",
    checks: [
      q("js-game-files", 1, "Why give the score an id before writing the rules?", ["The script needs a stable node to read and write", "Ids make JavaScript faster", "CSS requires an id on every tag", "The browser invents the score otherwise"], 0, "The rules look the node up. The structure has to be there."),
      q("js-game-files", 2, "What does type=\"button\" prevent?", ["The button submitting a form and reloading", "The click event", "CSS on the button", "Reading its text"], 0, "The default button type inside a form is submit."),
    ],
  },
  {
    id: "js-game-logic", module: "project", order: 58, minutes: 24, title: "The rules",
    summary: "Each play adds one to the score and writes it. The status changes when the score reaches the goal.",
    video: by("K0KQP7qfrYo", "Logic of game | javascript"),
    paragraphs: [
      "Keep the score in a let. The paragraph is the display. On click, add one, write the number, and if the number has reached 3, write a win message. The goal belongs in a named constant so the comparison is not a magic number scattered through the file.",
      "Read the win test after the increment. Testing the old score means the winning click does not announce the win until the next click. The person should see the result of the click they just made.",
      "Disable the button, or ignore further clicks, after the win if another point would be nonsense. For this exercise, reaching 3 and showing the message is the whole rule. Extra clicks may keep counting. The message has to be there on the third point.",
    ],
    sample: "let score = 0;\nconst goal = 3;\nplay.addEventListener(\"click\", () => {\n  score += 1;\n  scoreNode.textContent = String(score);\n  if (score >= goal) status.textContent = \"You win\";\n});",
    mistake: "Comparing the score before you add one announces the win a click late.",
    checks: [
      q("js-game-logic", 1, "Where should the win test sit relative to the increment?", ["After the score increases", "Before any click", "In the CSS file", "On page load only"], 0, "The click's new score is the one the person just earned."),
      q("js-game-logic", 2, "Why keep the score in a variable as well as in the paragraph?", ["The variable is a number. The paragraph is text", "The paragraph cannot change", "Variables are required by HTML", "The browser deletes textContent"], 0, "Arithmetic belongs on a number. The node shows it."),
    ],
  },
  {
    id: "js-game-bug", module: "project", order: 59, minutes: 4, title: "Fix the off-by-one",
    summary: "The win message uses a strict greater-than, so a score of 3 does not win. The repair is the comparison.",
    video: by("ZqOUYVjllVE", "Fixing the bug in game | Javascript"),
    paragraphs: [
      "An off-by-one is a correct program aimed at the wrong boundary. score > 3 is false when the score is 3. The person hit the goal and the message stayed blank. score >= 3 includes the goal.",
      "Reproduce the bug before changing it. Click until the score is 3 and watch the status. If you change several lines at once, you will not know which edit fixed it. Here the comparison is the only wrong piece.",
      "The same class of bug showed up in loops: i <= length walks one past the end. Boundaries are where programs lie. Write the boundary as a sentence, then as code. \"Win when the score reaches 3\" is >=, not >.",
    ],
    sample: "if (score >= 3) status.textContent = \"You win\";",
    mistake: "score > 3 waits for 4. The goal of 3 never matches.",
    checks: [
      q("js-game-bug", 1, "Which comparison is true when score is 3 and the goal is 3?", ["score >= 3", "score > 3", "score === 4", "score < 3"], 0, ">= includes the boundary. > starts after it."),
      q("js-game-bug", 2, "What should you do before editing a bug?", ["See the failure happen", "Rewrite the whole file", "Remove the tests", "Change the HTML ids"], 0, "A reproduction tells you the edit worked."),
    ],
  },
  {
    id: "js-2021", module: "later", order: 60, minutes: 16, title: "A few later additions",
    summary: "??, ?., and replaceAll arrived after the basics. Each one removes a specific old workaround.",
    video: by("YwHJCTXg6Es", "What is new in Javascript 2021"),
    paragraphs: [
      "?? returns the right side only when the left side is null or undefined. || also replaces 0 and \"\". A saved score of 0 should use ??. Optional chaining, user?.city, stops when user is null or undefined and returns undefined instead of throwing. It does not stop on 0.",
      "replace replaces the first match. replaceAll replaces every match. A split and join was the old way to replace all. replaceAll says what you mean. It does not use a global regular expression unless you pass one.",
      "These are small tools. They do not change the event loop or the prototype chain. Use them when the old line was compensating for a missing operator. The problem uses ?? so that 0 survives and null does not.",
    ],
    sample: "function scoreOr(value, fallback) {\n  return value ?? fallback;\n}",
    mistake: "value || fallback turns a real 0 into the fallback. value ?? fallback keeps the 0.",
    checks: [
      q("js-2021", 1, "What does user?.city do when user is null?", ["It returns undefined", "It throws", "It returns null.city", "It creates user"], 0, "Optional chaining stops on null or undefined."),
      q("js-2021", 2, "How is replaceAll different from replace?", ["It replaces every match, not only the first", "It only works on numbers", "It mutates the original string in place", "It is a CSS function"], 0, "Strings are immutable either way. replaceAll builds a string with every match changed."),
    ],
  },
  {
    id: "js-iife-interview", module: "later", order: 61, minutes: 13, title: "Why interviews ask for an IIFE",
    summary: "The question is usually about scope: hide a name, or freeze a loop index, in code that has no modules.",
    video: by("Ex652LPfUdA", "Why iife appears in javascript interviews"),
    paragraphs: [
      "Interview snippets are often written as one script without import. An IIFE is how that script gets a private scope. The question is rarely \"please run a function.\" It is \"what can the outside see?\" The answer is: only what the IIFE returns.",
      "The loop version wraps each pass: for (var i = 0; i < 3; i++) { (function (n) { fns.push(() => n); })(i); }. The parameter n is a new binding per call, so the old var loop can still capture 0, 1, and 2. let makes the wrapper unnecessary. Knowing both lets you read old code.",
      "Say the trade clearly. Modules replaced IIFEs for file scope. let replaced them for loop scope. You still recognize the pattern so a bundled file is not mysterious. The problem is the small form: call a function immediately and return its result.",
    ],
    sample: "const value = (function (n) {\n  return n * 2;\n})(4);",
    mistake: "An IIFE that does not return hands undefined to the const. The privacy is real, and the result still has to be returned.",
    checks: [
      q("js-iife-interview", 1, "What problem was an IIFE solving before modules?", ["A private scope in a file full of globals", "Faster arithmetic", "Replacing HTML", "Making const illegal"], 0, "The wrapper kept names off the global object."),
      q("js-iife-interview", 2, "How can an IIFE fix a var loop that builds functions?", ["Pass i into a new parameter on each pass", "Use var again inside the function", "Remove the parentheses", "Call the functions during the loop only"], 0, "The parameter is a fresh binding that does not move with i."),
    ],
  },
  {
    id: "js-quirks", module: "later", order: 62, minutes: 7, title: "Quirks worth recognizing",
    summary: "A few comparisons and typeof results are famous because they are wrong in a way the language will not change.",
    video: by("DlYlFpGEghQ", "Quirky Behaviour of javascript"),
    paragraphs: [
      "typeof null is \"object\". NaN !== NaN. [] == false is true because both sides become 0. These are not puzzles to use. They are shapes to avoid with ===, Number.isNaN, and Array.isArray.",
      "Object.is(NaN, NaN) is true, and Object.is treats -0 and 0 as different. === treats -0 and 0 as the same and NaN as different from itself. Pick the comparison that matches the question. For ordinary data, === is the one.",
      "The last session is a filter: when a result is absurd, ask whether a conversion happened. == converts. + converts. if converts. A program that stays on === and explicit Number calls does not trip on the museum pieces, and it can still recognize them in someone else's code.",
    ],
    sample: "function looselyFalse(value) {\n  return value == false;\n}",
    mistake: "value == false is true for \"\", \"0\", 0, and []. value === false is true only for false.",
    checks: [
      q("js-quirks", 1, "What is typeof null?", ["\"object\"", "\"null\"", "\"undefined\"", "\"number\""], 0, "The result is historical and still shipped."),
      q("js-quirks", 2, "What is [] == false?", ["true", "false", "a thrown error", "undefined"], 0, "Both sides convert, and the comparison becomes 0 == 0."),
    ],
  },
];
