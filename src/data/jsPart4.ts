const by = (youtubeId: string, title: string) => ({ youtubeId, title, author: "Hitesh Choudhary", language: "English" });
const q = (id: string, n: number, question: string, choices: string[], answer: number, why: string) => ({
  id: `${id}-q${n}`, q: question, choices, answer, why,
});

export const concepts4 = [
  {
    id: "js-dom", module: "browser", order: 31, minutes: 11, title: "The DOM",
    summary: "The DOM is the live tree of the page. JavaScript reads and changes that tree. It does not edit the HTML file.",
    video: by("GkXAGe7SLm0", "What is DOM"),
    paragraphs: [
      "The browser reads HTML and builds a tree of nodes. That tree is the document object model. document is the root you are allowed to touch. Changing a node's text updates what the person sees, immediately. Saving the HTML file is a different step, for the next load.",
      "Elements are nodes that have tags. Text inside them is a text node. document.documentElement is the html element. document.body is the body. Most of the work happens on the elements you gave ids and classes.",
      "The tree is the page's state. If two scripts both write the same paragraph, the later write wins. There is one body, not a copy per script. That is why a selector should name the node you mean, and why a missing node is a bug to handle rather than a second page.",
    ],
    sample: "const title = document.querySelector(\"h1\");\ntitle.textContent = \"MethodMind\";",
    mistake: "Assigning to an HTML string in a variable does not change the page. You have to write to a node that is already in the document.",
    checks: [
      q("js-dom", 1, "What does the DOM represent?", ["The live tree of the page", "The CSS file on disk", "The JavaScript source", "The browser's bookmarks"], 0, "The DOM is the document the browser built from the HTML."),
      q("js-dom", 2, "When does a textContent write show up?", ["Immediately, on the live tree", "The next time the file is saved", "Only after a form post", "When CSS reloads"], 0, "You are editing the tree the browser is already showing."),
    ],
  },
  {
    id: "js-grab", module: "browser", order: 32, minutes: 9, title: "Grab an element",
    summary: "querySelector takes a CSS selector and returns the first match, or null.",
    video: by("nkOL-mZjq60", "How to grab web elements in javascript"),
    paragraphs: [
      "document.querySelector(\"#title\") finds the element with that id. querySelector(\".card\") finds the first element with that class. querySelectorAll returns a list of every match. The list looks like an array and is not one: it has length and indexes, and it does not have map unless you spread it.",
      "getElementById(\"title\") is the older id lookup. It does not want a hash. querySelector wants the CSS form, with the hash. Mixing those two up returns null, and the next line throws when you read textContent.",
      "Search from the node you already have when the page has two lists. list.querySelector(\"li\") looks inside that list. document.querySelector(\"li\") looks from the top and may find a different list. The assignment copies one heading into another node, so the selector and the id have to name the heading you can see.",
    ],
    sample: "const title = document.querySelector(\"#title\");\nconst copy = document.querySelector(\"#copy\");\ncopy.textContent = title.textContent;",
    mistake: "getElementById(\"#title\") looks for an id that includes the hash character. The hash belongs to querySelector, not to getElementById.",
    checks: [
      q("js-grab", 1, "What does querySelector return when nothing matches?", ["null", "undefined", "an empty string", "the document"], 0, "No match is null. Reading a property of null throws."),
      q("js-grab", 2, "Which call finds an element by id using CSS syntax?", ["document.querySelector(\"#title\")", "document.querySelector(\"title\")", "document.getElementById(\"#title\")", "document.title"], 0, "The hash is the CSS id selector. getElementById takes the bare id."),
    ],
  },
  {
    id: "js-counter", module: "browser", order: 33, minutes: 14, title: "A counter",
    summary: "A number on the page is text. Read it, turn it into a number, add one, and write the text back.",
    video: by("eUm1evTJ2Z8", "A counter project in javascript"),
    paragraphs: [
      "The paragraph shows 0, but textContent is the string \"0\". Adding 1 with + concatenates and the page becomes \"01\". Number(text) or parseInt(text, 10) makes a number you can add. Then write the result back with textContent.",
      "Keep the number in a let as well, if you own the count. The page is the display. The variable is the value. One click adds one to the variable and writes that variable. You do not have to parse the paragraph if you never let another script change it.",
      "The button needs a listener before the click can do anything. The HTML button does not know about your function until addEventListener connects them. The assignment is that connection: each click shows the next integer.",
    ],
    sample: "let count = 0;\nbutton.addEventListener(\"click\", () => {\n  count += 1;\n  label.textContent = String(count);\n});",
    mistake: "label.textContent += 1 turns 0 into \"01\" because textContent is a string.",
    checks: [
      q("js-counter", 1, "Why does textContent + 1 mangle a counter?", ["textContent is a string, so + concatenates", "Browsers cannot add", "click events are strings", "1 is not a number"], 0, "\"0\" + 1 is \"01\"."),
      q("js-counter", 2, "What connects a button to a function?", ["addEventListener", "textContent", "querySelectorAll by itself", "const"], 0, "The listener is the link. Selecting the button does not run the function."),
    ],
  },
  {
    id: "js-computed", module: "browser", order: 34, minutes: 12, title: "Computed style",
    summary: "getComputedStyle reads the style the browser actually used, after CSS, not the style attribute you typed.",
    video: by("NONbkVx5FAM", "Get Computed properties in javascript"),
    paragraphs: [
      "element.style.color reads only the inline style. A color that came from a stylesheet is invisible there, even when the text is clearly green. getComputedStyle(element).color reads the used value. Colors come back as rgb(...), not as the hex you wrote in the file.",
      "The object you get is a snapshot of resolved values. Reading width gives pixels. Reading a custom property needs getPropertyValue(\"--green\"). Setting a value is a different operation: element.style.color = \"black\" writes an inline style, which then wins over the stylesheet.",
      "Read the computed color when the script has to react to the look. Do not parse your CSS file as text. The browser has already done the cascade. The assignment writes that computed color into a second element so you can see the rgb form.",
    ],
    sample: "const color = getComputedStyle(swatch).color;\nout.textContent = color;",
    mistake: "swatch.style.color is empty when the color lives in a class. getComputedStyle is the read that sees the class.",
    checks: [
      q("js-computed", 1, "What does element.style.color miss?", ["Colors that came from a stylesheet", "Inline colors", "The element itself", "Text content"], 0, "style only reflects the style attribute."),
      q("js-computed", 2, "How does a hex color often come back from getComputedStyle?", ["As rgb(...)", "As the same hex", "As a class name", "As undefined"], 0, "The used color is reported in rgb form."),
    ],
  },
  {
    id: "js-events", module: "browser", order: 35, minutes: 12, title: "Events",
    summary: "An event is a message that something happened. A listener is the function that should run.",
    video: by("aBnsO6QWGEY", "Event listener in javascript"),
    paragraphs: [
      "addEventListener(type, listener) registers a function for one kind of event on one node. \"click\", \"input\", and \"submit\" are types. The listener receives an event object. event.target is the node that was actually hit. event.currentTarget is the node you attached the listener to.",
      "A form's submit reloads the page unless you call event.preventDefault(). A button inside a form can submit too. For a button that should only run your function, type=\"button\" keeps it from submitting. The click still fires.",
      "Listeners stack. Two clicks handlers both run, in registration order. removeEventListener needs the same function reference you added, not a newly written lookalike. The assignment uses one click to change the paragraph's text.",
    ],
    sample: "button.addEventListener(\"click\", () => {\n  message.textContent = \"Saved\";\n});",
    mistake: "button.onclick = first; button.onclick = second; keeps only second. addEventListener keeps both.",
    checks: [
      q("js-events", 1, "What is event.target?", ["The node that was actually hit", "The file that registered the listener", "The return value", "The CSS class list as a string"], 0, "target is the origin of the event. currentTarget is where you listened."),
      q("js-events", 2, "How do you stop a form submit from reloading the page?", ["event.preventDefault()", "return false from querySelector", "textContent = \"\"", "const"], 0, "preventDefault cancels the browser's default action."),
    ],
  },
  {
    id: "js-new", module: "prototypes", order: 36, minutes: 13, title: "new",
    summary: "new runs a function as a constructor: a fresh object, this pointing at it, and that object returned.",
    video: by("Uhp9xPCILno", "New keyword in Javascript"),
    paragraphs: [
      "function User(name) { this.name = name; } is a constructor when you call it with new. new creates an object, sets this to that object, runs the body, and returns the object unless you explicitly return a different object. User(\"Ada\") without new, in strict mode, throws or writes nowhere useful, because this is undefined.",
      "Capital names are a convention, not a rule the engine enforces. The rule is the call. new User(\"Ada\") gives you an object whose name is Ada. The constructor's prototype becomes the new object's internal parent, which is the next session.",
      "A constructor that returns a primitive still returns the new object. A constructor that returns another object returns that other object instead. Do not return a value from a constructor unless you mean to replace the object new just made.",
    ],
    sample: "function User(name) {\n  this.name = name;\n}\nconst ada = new User(\"Ada\");",
    mistake: "User(\"Ada\") without new does not give you a User. In strict mode this is undefined and this.name throws.",
    checks: [
      q("js-new", 1, "What does new do before the constructor body runs?", ["It creates an object and points this at it", "It copies the source file", "It calls the function twice", "It freezes the arguments"], 0, "new allocates the object, then runs the body with that this."),
      q("js-new", 2, "What do you get if the constructor does not return anything?", ["The new object", "undefined", "null", "the function itself"], 0, "new returns the object it created when you do not return another object."),
    ],
  },
  {
    id: "js-proto", module: "prototypes", order: 37, minutes: 7, title: "Prototype",
    summary: "Every object has an internal link to another object. Property lookup walks that link.",
    video: by("w9CaKd2bq-E", "What is proto in javascript"),
    paragraphs: [
      "When you read user.toString and user has no toString of its own, JavaScript looks on the object user is linked to. Ordinary objects link to Object.prototype, which is why toString exists. Arrays link to Array.prototype, which is why map exists.",
      "Object.getPrototypeOf(user) returns that parent. The property __proto__ is the older way to see the same link. Prefer getPrototypeOf. Replacing the prototype of a live object is legal and confusing. Set up the link when you create the object.",
      "A method on the prototype is shared. All users can call it, and this is still the user you called it on. A property stored on the instance belongs to that one object. Shared behaviour goes on the prototype. Data that differs per user goes on the object.",
    ],
    sample: "const user = { name: \"Ada\" };\nObject.getPrototypeOf(user) === Object.prototype;",
    mistake: "user.map is undefined. map lives on Array.prototype. A plain object is not an array.",
    checks: [
      q("js-proto", 1, "Where does a plain object's toString come from?", ["Object.prototype", "The variable name", "The HTML file", "Array.prototype"], 0, "Ordinary objects delegate to Object.prototype."),
      q("js-proto", 2, "What should you use to read the parent object?", ["Object.getPrototypeOf", "typeof", "JSON.parse", "document.body"], 0, "getPrototypeOf reads the internal link. typeof does not."),
    ],
  },
  {
    id: "js-chain", module: "prototypes", order: 38, minutes: 7, title: "The prototype chain",
    summary: "Lookup walks parent, then grandparent, and stops at null. An own property wins over an inherited one.",
    video: by("ko5tv0tP6XA", "Better code with object chain in javascript"),
    paragraphs: [
      "Object.create(parent) makes a new object whose prototype is parent. Reading child.role finds parent.role when child does not have its own role. Writing child.role = \"admin\" stores role on the child and hides the parent. The parent is unchanged.",
      "The walk ends at null. Object.prototype's prototype is null. A missing property becomes undefined after the walk, it does not throw. A typo and a genuinely missing key look the same, which is why a known set of keys is easier to debug.",
      "hasOwnProperty, or Object.hasOwn(child, \"role\"), tells you whether the key is on the child rather than inherited. Use that when you are copying an object's own fields and do not want methods from the prototype in the copy.",
    ],
    sample: "const parent = { role: \"member\" };\nconst child = Object.create(parent);\nchild.role;",
    mistake: "child.role = \"admin\" does not edit parent.role. It creates an own property that hides the inherited one.",
    checks: [
      q("js-chain", 1, "What does a read do when the property is missing on the object?", ["It looks up the prototype chain", "It throws immediately", "It creates the property", "It returns 0"], 0, "Lookup walks parents until it finds the key or runs out."),
      q("js-chain", 2, "What does assigning child.role do if role already exists on the parent?", ["It stores an own property on child and leaves parent alone", "It edits the parent", "It deletes the chain", "It throws"], 0, "Assignment writes to the object on the left, not to the prototype."),
    ],
  },
  {
    id: "js-mdn", module: "prototypes", order: 39, minutes: 9, title: "Read the method on MDN",
    summary: "MDN is the reference for a method you did not memorize: what it returns, what it mutates, and which values it accepts.",
    video: by("IH7TJla_rwY", "Objects from MDN docs"),
    paragraphs: [
      "A documentation page names the object the method belongs to, the parameters, and the return value. Those three lines prevent the usual bug: expecting sort to return a new array when it sorts in place, or expecting slice to edit the list when it returns a copy.",
      "Read the examples after the definition, not instead of it. The definition tells you the mutation. The example shows a call. If the page says the method is generic or lives on Array.prototype, a plain object does not have it unless you borrowed it.",
      "When two methods sound alike, the return value is the difference. find returns the item or undefined. filter returns an array. includes returns a boolean. The assignment uses a string method the way the reference describes it: call it, use what it returns.",
    ],
    sample: "const loud = \"ada\".toUpperCase();\n\"ada\".includes(\"a\");",
    mistake: "Assuming every method returns a new value. sort, reverse, and splice change the receiver. The docs say so in the first section.",
    checks: [
      q("js-mdn", 1, "What should you check first when two array methods sound alike?", ["What each one returns, and whether it mutates", "The method's name length", "The file size", "The browser theme"], 0, "Return value and mutation are the difference between slice and splice."),
      q("js-mdn", 2, "Where does includes live for an array?", ["Array.prototype", "Object.prototype only", "The HTML spec", "Math"], 0, "Array methods are on Array.prototype. Strings have their own includes."),
    ],
  },
  {
    id: "js-iife", module: "deeper", order: 40, minutes: 6, title: "A function that runs immediately",
    summary: "An IIFE is a function expression you call on the same line. Its local names stay local.",
    video: by("XRwgc6ERk_g", "Self Executing Anonymous Function and functional programming"),
    paragraphs: [
      "An immediately invoked function expression looks like (function () { const hidden = 1; return hidden; })(). The parentheses turn the function into a value, and the final () calls it. Nothing outside can see hidden.",
      "Before modules, an IIFE was how a file avoided global names. A module already has its own scope, so you rarely need an IIFE for privacy. You still see them in old bundles and in interview questions, which is why the shape is worth recognizing.",
      "The function runs once, at that line. It is not registered for later unless you return something. Returning a function from an IIFE is a closure: the inner function keeps the locals after the outer call has finished.",
    ],
    sample: "const doubled = (function (n) {\n  return n * 2;\n})(4);",
    mistake: "function () { return 1; }() is a syntax error. The parser wants a function declaration, which cannot be called in place. Wrap it in parentheses.",
    checks: [
      q("js-iife", 1, "When does an IIFE run?", ["Immediately, where it is written", "On the next click", "When its name is called later", "When the file is imported twice"], 0, "The trailing () calls it at once."),
      q("js-iife", 2, "Why wrap the function in parentheses?", ["So it is an expression that can be called in place", "So it becomes global", "So const is illegal inside", "So return is optional"], 0, "A bare function declaration cannot be invoked on the same line."),
    ],
  },
  {
    id: "js-lexical", module: "deeper", order: 41, minutes: 6, title: "Lexical scope",
    summary: "A function sees the variables of the place it was written, not the place it was called.",
    video: by("qT5S7GgIioE", "Lexical scoping in javascript"),
    paragraphs: [
      "Lexical means the scope is fixed by the source text. An inner function can read the parameters of the function around it. Moving the inner function to another file would break that read. Calling it from somewhere else does not.",
      "This is different from this. this depends on the call. A closed-over name depends on where the function was born. An arrow used as a callback still sees the let that sits outside it, which is why arrows are comfortable inside a method that already has local names.",
      "If an inner function assigns to a name, it assigns to the outer binding when it did not declare its own. let inside the inner function is a new binding. Forgetting that let edits the outer number. The next session uses this on purpose.",
    ],
    sample: "function scale(factor) {\n  return (n) => n * factor;\n}\nconst double = scale(2);\ndouble(4);",
    mistake: "The inner function does not look up factor at the call of double. It already closed over the factor from scale(2).",
    checks: [
      q("js-lexical", 1, "Which scope can an inner function read?", ["The scope where it was written", "Only the scope where it is called", "Only global names", "Only this"], 0, "Lexical scope follows the source, not the call site."),
      q("js-lexical", 2, "How is a closed-over name different from this?", ["The name is fixed by the writing. this is fixed by the call", "They are the same mechanism", "this is lexical and names are not", "Neither can be read inside a function"], 0, "Calls choose this. Source chooses the surrounding names."),
    ],
  },
];
