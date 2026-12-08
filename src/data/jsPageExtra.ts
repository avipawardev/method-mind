import { htmlDocument } from "./htmlDocument.ts";

type Check = {
  label: string;
  selector?: string;
  text?: string;
  exact?: boolean;
  absent?: boolean;
  minCount?: number;
  click?: string;
  fill?: { selector: string; value: string };
};

const body = "body { font-family: sans-serif; margin: 16px; }";

function page(
  conceptId: string,
  n: number,
  title: string,
  difficulty: "easy" | "medium" | "hard",
  prompt: string,
  hint: string,
  approach: string,
  markup: string,
  js: string,
  solutionJs: string,
  checks: Check[],
  css = body,
  solutionMarkup?: string,
) {
  return {
    id: `${conceptId}-p${n}`,
    conceptId,
    kind: "page" as const,
    title,
    difficulty,
    prompt,
    hints: [hint],
    approach,
    html: htmlDocument(markup),
    css,
    js,
    solutionHtml: htmlDocument(solutionMarkup ?? markup),
    solutionCss: css,
    solutionJs,
    checks,
  };
}

const form = `<label>Name <input id="name" /></label>\n<button id="join" type="button">Join</button>\n<p id="welcome"></p>`;
const formPick = `const button = document.querySelector("#join");\nconst name = document.querySelector("#name");\nconst welcome = document.querySelector("#welcome");\n`;

export const pageExtraProblems = [
  page("js-signup", 2, "Show the name", "easy", "When Join is clicked, put only the typed name into #welcome.", "Read input.value inside the listener.", "Set textContent to the input value.", form, formPick, `${formPick}button.addEventListener("click", () => {\n  welcome.textContent = name.value;\n});\n`, [
    { label: "Name field is there", selector: "#name" },
    { label: "Join button is there", selector: "#join" },
    { label: "Welcome starts empty", selector: "#welcome", text: "", exact: true },
    { label: "Ada is shown", selector: "#welcome", text: "Ada", exact: true, fill: { selector: "#name", value: "Ada" }, click: "#join" },
    { label: "Lin replaces Ada", selector: "#welcome", text: "Lin", exact: true, fill: { selector: "#name", value: "Lin" }, click: "#join" },
  ]),
  page("js-signup", 3, "Name required", "easy", "A click with an empty name sets #welcome to Name required. A name sets it to Hello, plus that name.", "Check the value before you write.", "Use the value when it is non-empty.", form, formPick, `${formPick}button.addEventListener("click", () => {\n  welcome.textContent = name.value ? "Hello, " + name.value : "Name required";\n});\n`, [
    { label: "Welcome paragraph is there", selector: "#welcome" },
    { label: "Join button is there", selector: "#join" },
    { label: "An empty name is required", selector: "#welcome", text: "Name required", exact: true, click: "#join" },
    { label: "Ada is greeted", selector: "#welcome", text: "Hello, Ada", exact: true, fill: { selector: "#name", value: "Ada" }, click: "#join" },
    { label: "Clearing the name is required again", selector: "#welcome", text: "Name required", exact: true, fill: { selector: "#name", value: "" }, click: "#join" },
  ]),
  page("js-signup", 4, "Name length", "easy", "A click writes the number of characters in the name into #count. Ada is 3. An empty name is 0.", "input.value.length is a number. Write it as text.", "String(name.value.length).", `<label>Name <input id="name" /></label>\n<button id="join" type="button">Join</button>\n<p id="count">0</p>`, `const button = document.querySelector("#join");\nconst name = document.querySelector("#name");\nconst count = document.querySelector("#count");\n`, `const button = document.querySelector("#join");\nconst name = document.querySelector("#name");\nconst count = document.querySelector("#count");\nbutton.addEventListener("click", () => {\n  count.textContent = String(name.value.length);\n});\n`, [
    { label: "Count starts at 0", selector: "#count", text: "0", exact: true },
    { label: "Name field is there", selector: "#name" },
    { label: "Ada has 3 characters", selector: "#count", text: "3", exact: true, fill: { selector: "#name", value: "Ada" }, click: "#join" },
    { label: "An empty name is 0", selector: "#count", text: "0", exact: true, fill: { selector: "#name", value: "" }, click: "#join" },
    { label: "Jo has 2 characters", selector: "#count", text: "2", exact: true, fill: { selector: "#name", value: "Jo" }, click: "#join" },
  ]),
  page("js-signup", 5, "Greet twice", "easy", "A click writes Hello, and the name into both #welcome and #echo.", "One listener can write two elements.", "Set both textContents.", `<label>Name <input id="name" /></label>\n<button id="join" type="button">Join</button>\n<p id="welcome"></p>\n<p id="echo"></p>`, `const button = document.querySelector("#join");\nconst name = document.querySelector("#name");\nconst welcome = document.querySelector("#welcome");\nconst echo = document.querySelector("#echo");\n`, `const button = document.querySelector("#join");\nconst name = document.querySelector("#name");\nconst welcome = document.querySelector("#welcome");\nconst echo = document.querySelector("#echo");\nbutton.addEventListener("click", () => {\n  const line = "Hello, " + name.value;\n  welcome.textContent = line;\n  echo.textContent = line;\n});\n`, [
    { label: "Welcome starts empty", selector: "#welcome", text: "", exact: true },
    { label: "Echo starts empty", selector: "#echo", text: "", exact: true },
    { label: "Name field is there", selector: "#name" },
    { label: "Welcome greets Ada", selector: "#welcome", text: "Hello, Ada", exact: true, fill: { selector: "#name", value: "Ada" }, click: "#join" },
    { label: "Echo greets Ada too", selector: "#echo", text: "Hello, Ada", exact: true },
  ]),

  page("js-dom", 2, "Change the note", "easy", "Set #note to Ready when the script runs.", "textContent replaces the old text.", "Find #note and assign.", `<p id="note">Waiting</p>`, "", `document.querySelector("#note").textContent = "Ready";\n`, [
    { label: "Note is there", selector: "#note" },
    { label: "Note reads Ready", selector: "#note", text: "Ready", exact: true },
    { label: "Waiting is gone", selector: "#note", text: "Waiting", absent: true },
    { label: "The page includes Ready", selector: "body", text: "Ready" },
    { label: "There is one note", selector: "#note", minCount: 1, text: "Ready" },
  ]),
  page("js-dom", 3, "Change two texts", "easy", "Set the h1 to MethodMind and #sub to JavaScript when the script runs.", "Two assignments.", "Query each element.", `<h1>Hi</h1>\n<p id="sub">There</p>`, "", `document.querySelector("h1").textContent = "MethodMind";\ndocument.querySelector("#sub").textContent = "JavaScript";\n`, [
    { label: "Heading reads MethodMind", selector: "h1", text: "MethodMind", exact: true },
    { label: "Sub reads JavaScript", selector: "#sub", text: "JavaScript", exact: true },
    { label: "Hi is gone", selector: "h1", text: "Hi", absent: true },
    { label: "There is gone", selector: "#sub", text: "There", absent: true },
    { label: "Both words are on the page", selector: "body", text: "JavaScript" },
  ]),
  page("js-dom", 4, "Rename the button", "easy", "Set #go's text to Start when the script runs.", "A button's text is textContent too.", "Assign Start.", `<button id="go" type="button">Go</button>`, "", `document.querySelector("#go").textContent = "Start";\n`, [
    { label: "Button is there", selector: "#go" },
    { label: "Button reads Start", selector: "#go", text: "Start", exact: true },
    { label: "Go is gone", selector: "#go", text: "Go", absent: true },
    { label: "The page includes Start", selector: "body", text: "Start" },
    { label: "There is one button", selector: "#go", minCount: 1 },
  ]),
  page("js-dom", 5, "Set the score", "easy", "Set #n to 5 when the script runs. Leave the word Score.", "Only the span changes.", "Assign the span.", `<p>Score <span id="n">0</span></p>`, "", `document.querySelector("#n").textContent = "5";\n`, [
    { label: "Score number is there", selector: "#n" },
    { label: "The number is 5", selector: "#n", text: "5", exact: true },
    { label: "Zero is gone", selector: "#n", text: "0", absent: true },
    { label: "The word Score remains", selector: "body", text: "Score" },
    { label: "The page includes 5", selector: "body", text: "5" },
  ]),

  page("js-grab", 2, "Copy onto the button", "easy", "Copy the text of #title onto #go.", "Read one textContent and write the other.", "The button can show the heading.", `<h1 id="title">MethodMind</h1>\n<button id="go" type="button">Go</button>`, "", `document.querySelector("#go").textContent = document.querySelector("#title").textContent;\n`, [
    { label: "Title is MethodMind", selector: "#title", text: "MethodMind", exact: true },
    { label: "Button is there", selector: "#go" },
    { label: "Button copies the title", selector: "#go", text: "MethodMind", exact: true },
    { label: "Go is gone", selector: "#go", text: "Go", absent: true },
    { label: "Title is unchanged", selector: "#title", text: "MethodMind" },
  ]),
  page("js-grab", 3, "Swap the names", "easy", "Swap the text of #a and #b. #a starts as Ada and ends as Lin.", "Save one string before you overwrite it.", "A temporary const holds Ada.", `<p id="a">Ada</p>\n<p id="b">Lin</p>`, "", `const a = document.querySelector("#a");\nconst b = document.querySelector("#b");\nconst saved = a.textContent;\na.textContent = b.textContent;\nb.textContent = saved;\n`, [
    { label: "First name is there", selector: "#a" },
    { label: "Second name is there", selector: "#b" },
    { label: "First becomes Lin", selector: "#a", text: "Lin", exact: true },
    { label: "Second becomes Ada", selector: "#b", text: "Ada", exact: true },
    { label: "Ada is no longer first", selector: "#a", text: "Ada", absent: true },
  ]),
  page("js-grab", 4, "Copy on click", "easy", "A click on #copy writes the input's value into #out.", "Read value, write textContent.", "Listen on #copy.", `<label>Name <input id="name" /></label>\n<button id="copy" type="button">Copy</button>\n<p id="out"></p>`, `const button = document.querySelector("#copy");\nconst name = document.querySelector("#name");\nconst out = document.querySelector("#out");\n`, `const button = document.querySelector("#copy");\nconst name = document.querySelector("#name");\nconst out = document.querySelector("#out");\nbutton.addEventListener("click", () => {\n  out.textContent = name.value;\n});\n`, [
    { label: "Output starts empty", selector: "#out", text: "", exact: true },
    { label: "Copy button is there", selector: "#copy" },
    { label: "Name field is there", selector: "#name" },
    { label: "Ada is copied", selector: "#out", text: "Ada", exact: true, fill: { selector: "#name", value: "Ada" }, click: "#copy" },
    { label: "Lin replaces Ada", selector: "#out", text: "Lin", exact: true, fill: { selector: "#name", value: "Lin" }, click: "#copy" },
  ]),
  page("js-grab", 5, "Copy to both", "easy", "Copy #title into both #one and #two.", "One read, two writes.", "Both paragraphs get the heading text.", `<h1 id="title">MethodMind</h1>\n<p id="one"></p>\n<p id="two"></p>`, "", `const title = document.querySelector("#title").textContent;\ndocument.querySelector("#one").textContent = title;\ndocument.querySelector("#two").textContent = title;\n`, [
    { label: "Title is MethodMind", selector: "#title", text: "MethodMind", exact: true },
    { label: "First copy is there", selector: "#one" },
    { label: "Second copy is there", selector: "#two" },
    { label: "First copy matches", selector: "#one", text: "MethodMind", exact: true },
    { label: "Second copy matches", selector: "#two", text: "MethodMind", exact: true },
  ]),

  page("js-counter", 2, "Count down", "easy", "Each click on #minus subtracts 1 from #count, which starts at 3.", "Keep a number in a let.", "Subtract, then write the text.", `<button id="minus" type="button">-1</button>\n<p id="count">3</p>`, "", `let count = 3;\nconst label = document.querySelector("#count");\ndocument.querySelector("#minus").addEventListener("click", () => {\n  count -= 1;\n  label.textContent = String(count);\n});\n`, [
    { label: "Count starts at 3", selector: "#count", text: "3", exact: true },
    { label: "Minus button is there", selector: "#minus" },
    { label: "One click shows 2", selector: "#count", text: "2", exact: true, click: "#minus" },
    { label: "Second click shows 1", selector: "#count", text: "1", exact: true, click: "#minus" },
    { label: "Third click shows 0", selector: "#count", text: "0", exact: true, click: "#minus" },
  ]),
  page("js-counter", 3, "Plus and minus", "easy", "#plus adds 1 and #minus subtracts 1. The count starts at 0.", "Both listeners share one let.", "Add in one listener and subtract in the other.", `<button id="minus" type="button">-1</button>\n<p id="count">0</p>\n<button id="plus" type="button">+1</button>`, "", `let count = 0;\nconst label = document.querySelector("#count");\nfunction show() { label.textContent = String(count); }\ndocument.querySelector("#plus").addEventListener("click", () => { count += 1; show(); });\ndocument.querySelector("#minus").addEventListener("click", () => { count -= 1; show(); });\n`, [
    { label: "Count starts at 0", selector: "#count", text: "0", exact: true },
    { label: "Plus is there", selector: "#plus" },
    { label: "Plus shows 1", selector: "#count", text: "1", exact: true, click: "#plus" },
    { label: "Plus shows 2", selector: "#count", text: "2", exact: true, click: "#plus" },
    { label: "Minus shows 1", selector: "#count", text: "1", exact: true, click: "#minus" },
  ]),
  page("js-counter", 4, "Stop at zero", "easy", "Each click on #minus subtracts 1, but the count never goes below 0. It starts at 1.", "Math.max can hold the floor.", "Subtract, then keep 0.", `<button id="minus" type="button">-1</button>\n<p id="count">1</p>`, "", `let count = 1;\nconst label = document.querySelector("#count");\ndocument.querySelector("#minus").addEventListener("click", () => {\n  count = Math.max(0, count - 1);\n  label.textContent = String(count);\n});\n`, [
    { label: "Count starts at 1", selector: "#count", text: "1", exact: true },
    { label: "Minus button is there", selector: "#minus" },
    { label: "One click shows 0", selector: "#count", text: "0", exact: true, click: "#minus" },
    { label: "Another click stays 0", selector: "#count", text: "0", exact: true, click: "#minus" },
    { label: "A third click stays 0", selector: "#count", text: "0", exact: true, click: "#minus" },
  ]),
  page("js-counter", 5, "Step by two", "easy", "Each click on #plus adds 2 to #count, which starts at 0.", "Add 2, not 1.", "count += 2.", `<button id="plus" type="button">+2</button>\n<p id="count">0</p>`, "", `let count = 0;\nconst label = document.querySelector("#count");\ndocument.querySelector("#plus").addEventListener("click", () => {\n  count += 2;\n  label.textContent = String(count);\n});\n`, [
    { label: "Count starts at 0", selector: "#count", text: "0", exact: true },
    { label: "Plus button is there", selector: "#plus" },
    { label: "One click shows 2", selector: "#count", text: "2", exact: true, click: "#plus" },
    { label: "Second click shows 4", selector: "#count", text: "4", exact: true, click: "#plus" },
    { label: "Third click shows 6", selector: "#count", text: "6", exact: true, click: "#plus" },
  ]),

  page("js-computed", 2, "Show the background", "easy", "Write the computed background color of #swatch into #out.", "backgroundColor is the property name.", "getComputedStyle(swatch).backgroundColor.", `<p id="swatch" class="swatch">Color</p>\n<p id="out"></p>`, "", `const swatch = document.querySelector("#swatch");\ndocument.querySelector("#out").textContent = getComputedStyle(swatch).backgroundColor;\n`, [
    { label: "Swatch is there", selector: "#swatch" },
    { label: "Output is there", selector: "#out" },
    { label: "Output includes 34", selector: "#out", text: "34" },
    { label: "Output includes 197", selector: "#out", text: "197" },
    { label: "Output includes 93", selector: "#out", text: "93" },
  ], `.swatch { background-color: rgb(34, 197, 93); }\n${body}`),
  page("js-computed", 3, "Show the font size", "easy", "Write the computed font size of #swatch into #out.", "fontSize includes the unit.", "getComputedStyle(swatch).fontSize.", `<p id="swatch" class="swatch">Size</p>\n<p id="out"></p>`, "", `const swatch = document.querySelector("#swatch");\ndocument.querySelector("#out").textContent = getComputedStyle(swatch).fontSize;\n`, [
    { label: "Swatch is there", selector: "#swatch" },
    { label: "Output is there", selector: "#out" },
    { label: "Output includes 20", selector: "#out", text: "20" },
    { label: "Output includes px", selector: "#out", text: "px" },
    { label: "The page shows the size", selector: "body", text: "20" },
  ], `.swatch { font-size: 20px; }\n${body}`),
  page("js-computed", 4, "Color after the class", "easy", "A click on #flip adds the class on to #swatch, then writes the computed color into #out.", "Add the class before you read the style.", "classList.add, then getComputedStyle.", `<p id="swatch" class="swatch">Color</p>\n<button id="flip" type="button">Flip</button>\n<p id="out"></p>`, `const swatch = document.querySelector("#swatch");\nconst out = document.querySelector("#out");\n`, `const swatch = document.querySelector("#swatch");\nconst out = document.querySelector("#out");\ndocument.querySelector("#flip").addEventListener("click", () => {\n  swatch.classList.add("on");\n  out.textContent = getComputedStyle(swatch).color;\n});\n`, [
    { label: "Output starts empty", selector: "#out", text: "", exact: true },
    { label: "Flip button is there", selector: "#flip" },
    { label: "Output includes 34", selector: "#out", text: "34", click: "#flip" },
    { label: "Output includes 197", selector: "#out", text: "197" },
    { label: "Output includes 93", selector: "#out", text: "93" },
  ], `.swatch { color: rgb(0, 0, 0); }\n.swatch.on { color: rgb(34, 197, 93); }\n${body}`),
  page("js-computed", 5, "Tag and color", "easy", "Write the swatch tag name, a space, and its computed color into #out.", "tagName is uppercase.", "tagName + \" \" + the color.", `<p id="swatch" class="swatch">Color</p>\n<p id="out"></p>`, "", `const swatch = document.querySelector("#swatch");\ndocument.querySelector("#out").textContent = swatch.tagName + " " + getComputedStyle(swatch).color;\n`, [
    { label: "Output is there", selector: "#out" },
    { label: "Output includes the tag", selector: "#out", text: "P" },
    { label: "Output includes 34", selector: "#out", text: "34" },
    { label: "Output includes 197", selector: "#out", text: "197" },
    { label: "Output includes 93", selector: "#out", text: "93" },
  ], `.swatch { color: rgb(34, 197, 93); }\n${body}`),

  page("js-events", 2, "Toggle the word", "easy", "Each click on #go switches #message between Off and On. It starts as Off.", "Read the current text to decide the next one.", "A listener that flips the word.", `<button id="go" type="button">Go</button>\n<p id="message">Off</p>`, "", `const message = document.querySelector("#message");\ndocument.querySelector("#go").addEventListener("click", () => {\n  message.textContent = message.textContent === "Off" ? "On" : "Off";\n});\n`, [
    { label: "Message starts Off", selector: "#message", text: "Off", exact: true },
    { label: "Button is there", selector: "#go" },
    { label: "First click is On", selector: "#message", text: "On", exact: true, click: "#go" },
    { label: "Second click is Off", selector: "#message", text: "Off", exact: true, click: "#go" },
    { label: "Third click is On", selector: "#message", text: "On", exact: true, click: "#go" },
  ]),
  page("js-events", 3, "Yes and no", "easy", "#yes sets #message to Yes. #no sets it to No.", "Two listeners.", "Each button writes its own word.", `<button id="yes" type="button">Yes</button>\n<button id="no" type="button">No</button>\n<p id="message"></p>`, "", `const message = document.querySelector("#message");\ndocument.querySelector("#yes").addEventListener("click", () => { message.textContent = "Yes"; });\ndocument.querySelector("#no").addEventListener("click", () => { message.textContent = "No"; });\n`, [
    { label: "Message starts empty", selector: "#message", text: "", exact: true },
    { label: "Yes button is there", selector: "#yes" },
    { label: "Yes writes Yes", selector: "#message", text: "Yes", exact: true, click: "#yes" },
    { label: "No writes No", selector: "#message", text: "No", exact: true, click: "#no" },
    { label: "Yes writes Yes again", selector: "#message", text: "Yes", exact: true, click: "#yes" },
  ]),
  page("js-events", 4, "Mirror the input", "easy", "Every input event on #name copies its value into #out.", "Listen for input, not only click.", "input.value inside the listener.", `<label>Name <input id="name" /></label>\n<p id="out"></p>`, `const name = document.querySelector("#name");\nconst out = document.querySelector("#out");\n`, `const name = document.querySelector("#name");\nconst out = document.querySelector("#out");\nname.addEventListener("input", () => {\n  out.textContent = name.value;\n});\n`, [
    { label: "Output starts empty", selector: "#out", text: "", exact: true },
    { label: "Name field is there", selector: "#name" },
    { label: "Output is there", selector: "#out" },
    { label: "Ada is mirrored", selector: "#out", text: "Ada", exact: true, fill: { selector: "#name", value: "Ada" } },
    { label: "Lin replaces Ada", selector: "#out", text: "Lin", exact: true, fill: { selector: "#name", value: "Lin" } },
  ]),
  page("js-events", 5, "Stay saved", "easy", "The first click on #save sets #message to Saved. Later clicks leave it as Saved.", "You can set the same word again.", "The listener always writes Saved.", `<button id="save" type="button">Save</button>\n<p id="message">Waiting</p>`, "", `document.querySelector("#save").addEventListener("click", () => {\n  document.querySelector("#message").textContent = "Saved";\n});\n`, [
    { label: "Message starts as Waiting", selector: "#message", text: "Waiting", exact: true },
    { label: "Save button is there", selector: "#save" },
    { label: "First click saves", selector: "#message", text: "Saved", exact: true, click: "#save" },
    { label: "Waiting is gone", selector: "#message", text: "Waiting", absent: true },
    { label: "Second click stays Saved", selector: "#message", text: "Saved", exact: true, click: "#save" },
  ]),

  page("js-nodes", 2, "Show the node type", "easy", "Write the nodeType of #note into #kind. An element is 1.", "nodeType is a number. Write it as text.", "String(node.nodeType).", `<p id="note">Hello</p>\n<p id="kind"></p>`, "", `document.querySelector("#kind").textContent = String(document.querySelector("#note").nodeType);\n`, [
    { label: "Note is there", selector: "#note", text: "Hello" },
    { label: "Kind is there", selector: "#kind" },
    { label: "Kind is 1", selector: "#kind", text: "1", exact: true },
    { label: "Kind is not the note text", selector: "#kind", text: "Hello", absent: true },
    { label: "The note text remains", selector: "#note", text: "Hello", exact: true },
  ]),
  page("js-nodes", 3, "Show the parent", "easy", "Write the parent node's nodeName into #kind. The note sits in #box.", "parentElement is the div.", "nodeName of the parent is DIV.", `<div id="box"><p id="note">Hello</p></div>\n<p id="kind"></p>`, "", `const note = document.querySelector("#note");\ndocument.querySelector("#kind").textContent = note.parentElement.nodeName;\n`, [
    { label: "Box is there", selector: "#box" },
    { label: "Note is there", selector: "#note", text: "Hello" },
    { label: "Kind is there", selector: "#kind" },
    { label: "Kind is DIV", selector: "#kind", text: "DIV", exact: true },
    { label: "Kind is not Hello", selector: "#kind", text: "Hello", absent: true },
  ]),
  page("js-nodes", 4, "Count the children", "easy", "Write how many element children #list has into #out.", "children skips text nodes.", "String(list.children.length).", `<ul id="list"><li>One</li><li>Two</li></ul>\n<p id="out"></p>`, "", `document.querySelector("#out").textContent = String(document.querySelector("#list").children.length);\n`, [
    { label: "List is there", selector: "#list" },
    { label: "Two items are there", selector: "#list li", minCount: 2 },
    { label: "Output is there", selector: "#out" },
    { label: "The count is 2", selector: "#out", text: "2", exact: true },
    { label: "The items remain", selector: "#list", text: "One" },
  ]),
  page("js-nodes", 5, "Show the tag", "easy", "Write the tagName of #go into #kind.", "tagName is uppercase.", "button.tagName is BUTTON.", `<button id="go" type="button">Go</button>\n<p id="kind"></p>`, "", `document.querySelector("#kind").textContent = document.querySelector("#go").tagName;\n`, [
    { label: "Button is there", selector: "#go", text: "Go" },
    { label: "Kind is there", selector: "#kind" },
    { label: "Kind is BUTTON", selector: "#kind", text: "BUTTON", exact: true },
    { label: "Kind is not Go", selector: "#kind", text: "Go", absent: true },
    { label: "The button text remains", selector: "#go", text: "Go", exact: true },
  ]),

  page("js-create", 2, "Add a paragraph", "easy", "A click on #add appends a p with the text New into #box.", "createElement, then append.", "The new node is a paragraph.", `<button id="add" type="button">Add</button>\n<div id="box"></div>`, "", `document.querySelector("#add").addEventListener("click", () => {\n  const note = document.createElement("p");\n  note.textContent = "New";\n  document.querySelector("#box").append(note);\n});\n`, [
    { label: "Add button is there", selector: "#add" },
    { label: "Box is there", selector: "#box" },
    { label: "A click adds New", selector: "#box p", text: "New", exact: true, minCount: 1, click: "#add" },
    { label: "A second click adds another", selector: "#box p", minCount: 2, click: "#add" },
    { label: "The box shows New", selector: "#box", text: "New" },
  ]),
  page("js-create", 3, "Add three items", "easy", "When the script runs, append three li elements into #list. Each one says Item.", "A loop can create the three.", "createElement inside the loop.", `<ul id="list"></ul>`, "", `const list = document.querySelector("#list");\nfor (let i = 0; i < 3; i += 1) {\n  const item = document.createElement("li");\n  item.textContent = "Item";\n  list.append(item);\n}\n`, [
    { label: "List is there", selector: "#list" },
    { label: "Three items are there", selector: "#list li", minCount: 3 },
    { label: "The items say Item", selector: "#list li", text: "Item" },
    { label: "The list shows Item", selector: "#list", text: "Item" },
    { label: "There are not just two", selector: "#list li", minCount: 3, text: "Item" },
  ]),
  page("js-create", 4, "Remove the first", "easy", "A click on #drop removes the first li in #list.", "remove() takes the node out.", "list.firstElementChild.remove().", `<button id="drop" type="button">Drop</button>\n<ul id="list"><li>One</li><li>Two</li></ul>`, "", `document.querySelector("#drop").addEventListener("click", () => {\n  document.querySelector("#list").firstElementChild.remove();\n});\n`, [
    { label: "Two items start", selector: "#list li", minCount: 2 },
    { label: "Drop button is there", selector: "#drop" },
    { label: "One is first", selector: "#list li", text: "One" },
    { label: "A click leaves Two", selector: "#list li", text: "Two", exact: true, minCount: 1, click: "#drop" },
    { label: "One is gone", selector: "#list", text: "One", absent: true },
  ]),
  page("js-create", 5, "Add a button", "easy", "A click on #add appends a button with class extra and the text Go into #box.", "The new node can be a button.", "createElement(\"button\").", `<button id="add" type="button">Add</button>\n<div id="box"></div>`, "", `document.querySelector("#add").addEventListener("click", () => {\n  const button = document.createElement("button");\n  button.className = "extra";\n  button.textContent = "Go";\n  document.querySelector("#box").append(button);\n});\n`, [
    { label: "Add button is there", selector: "#add", text: "Add" },
    { label: "Box is there", selector: "#box" },
    { label: "A click adds Go", selector: "#box .extra", text: "Go", exact: true, minCount: 1, click: "#add" },
    { label: "A second click adds another", selector: "#box .extra", minCount: 2, click: "#add" },
    { label: "The box shows Go", selector: "#box", text: "Go" },
  ]),

  page("js-promises", 2, "Show the first name", "easy", "loadUsers resolves to one user. Show that name as an li inside #users.", "then or await, then create the item.", "The array has one object.", `<ul id="users"></ul>`, `function loadUsers() {\n  return Promise.resolve([{ name: "Ada" }]);\n}\n`, `function loadUsers() {\n  return Promise.resolve([{ name: "Ada" }]);\n}\nloadUsers().then((users) => {\n  const item = document.createElement("li");\n  item.textContent = users[0].name;\n  document.querySelector("#users").append(item);\n});\n`, [
    { label: "List is there", selector: "#users" },
    { label: "One item is listed", selector: "#users li", minCount: 1 },
    { label: "The item is Ada", selector: "#users li", text: "Ada", exact: true },
    { label: "The list shows Ada", selector: "#users", text: "Ada" },
    { label: "Grace is not listed", selector: "#users", text: "Grace", absent: true },
  ]),
  page("js-promises", 3, "Count the users", "easy", "After loadUsers fulfills, write how many users there are into #count.", "The array's length is the count.", "String(users.length).", `<p id="count"></p>`, `function loadUsers() {\n  return Promise.resolve([{ name: "Ada" }, { name: "Grace" }]);\n}\n`, `function loadUsers() {\n  return Promise.resolve([{ name: "Ada" }, { name: "Grace" }]);\n}\nloadUsers().then((users) => {\n  document.querySelector("#count").textContent = String(users.length);\n});\n`, [
    { label: "Count is there", selector: "#count" },
    { label: "The count is 2", selector: "#count", text: "2", exact: true },
    { label: "The page shows 2", selector: "body", text: "2" },
    { label: "There is one count", selector: "#count", minCount: 1 },
    { label: "The count is not 1", selector: "#count", text: "1", absent: true },
  ]),
  page("js-promises", 4, "Join the names", "easy", "After loadUsers fulfills, write the names into #out separated by a comma and a space.", "Join the name strings.", "Ada, Grace.", `<p id="out"></p>`, `function loadUsers() {\n  return Promise.resolve([{ name: "Ada" }, { name: "Grace" }]);\n}\n`, `function loadUsers() {\n  return Promise.resolve([{ name: "Ada" }, { name: "Grace" }]);\n}\nloadUsers().then((users) => {\n  document.querySelector("#out").textContent = users.map((user) => user.name).join(", ");\n});\n`, [
    { label: "Output is there", selector: "#out" },
    { label: "Both names are shown", selector: "#out", text: "Ada, Grace", exact: true },
    { label: "Ada is included", selector: "#out", text: "Ada" },
    { label: "Grace is included", selector: "#out", text: "Grace" },
    { label: "The page shows the line", selector: "body", text: "Ada, Grace" },
  ]),
  page("js-promises", 5, "Show the failure", "medium", "loadUsers rejects. Write failed into #out from the rejection.", "catch or a second then argument.", "The success path should not run.", `<p id="out"></p>`, `function loadUsers() {\n  return Promise.reject(new Error("no"));\n}\n`, `function loadUsers() {\n  return Promise.reject(new Error("no"));\n}\nloadUsers().then(() => {\n  document.querySelector("#out").textContent = "ok";\n}).catch(() => {\n  document.querySelector("#out").textContent = "failed";\n});\n`, [
    { label: "Output is there", selector: "#out" },
    { label: "The failure is shown", selector: "#out", text: "failed", exact: true },
    { label: "ok is not shown", selector: "#out", text: "ok", absent: true },
    { label: "The page shows failed", selector: "body", text: "failed" },
    { label: "There is one output", selector: "#out", minCount: 1 },
  ]),

  page("js-api", 2, "First name only", "easy", "Render only the first user's name into #first.", "Index 0 after the promise fulfills.", "users[0].name.", `<p id="first"></p>`, `function loadUsers() {\n  return Promise.resolve([{ name: "Ada" }, { name: "Grace" }]);\n}\n`, `function loadUsers() {\n  return Promise.resolve([{ name: "Ada" }, { name: "Grace" }]);\n}\nloadUsers().then((users) => {\n  document.querySelector("#first").textContent = users[0].name;\n});\n`, [
    { label: "First is there", selector: "#first" },
    { label: "Ada is shown", selector: "#first", text: "Ada", exact: true },
    { label: "Grace is not in first", selector: "#first", text: "Grace", absent: true },
    { label: "The page includes Ada", selector: "body", text: "Ada" },
    { label: "There is one first", selector: "#first", minCount: 1 },
  ]),
  page("js-api", 3, "How many names", "easy", "Write the payload length into #count.", "length after then.", "String(users.length).", `<p id="count"></p>`, `function loadUsers() {\n  return Promise.resolve([{ name: "Ada" }, { name: "Grace" }]);\n}\n`, `function loadUsers() {\n  return Promise.resolve([{ name: "Ada" }, { name: "Grace" }]);\n}\nloadUsers().then((users) => {\n  document.querySelector("#count").textContent = String(users.length);\n});\n`, [
    { label: "Count is there", selector: "#count" },
    { label: "The count is 2", selector: "#count", text: "2", exact: true },
    { label: "The page shows 2", selector: "body", text: "2" },
    { label: "It is not 0", selector: "#count", text: "0", absent: true },
    { label: "There is one count", selector: "#count", minCount: 1 },
  ]),
  page("js-api", 4, "One line of names", "easy", "Write every name into #out, separated by a space.", "Map, then join.", "Ada Grace.", `<p id="out"></p>`, `function loadUsers() {\n  return Promise.resolve([{ name: "Ada" }, { name: "Grace" }]);\n}\n`, `function loadUsers() {\n  return Promise.resolve([{ name: "Ada" }, { name: "Grace" }]);\n}\nloadUsers().then((users) => {\n  document.querySelector("#out").textContent = users.map((user) => user.name).join(" ");\n});\n`, [
    { label: "Output is there", selector: "#out" },
    { label: "The line is Ada Grace", selector: "#out", text: "Ada Grace", exact: true },
    { label: "Ada is included", selector: "#out", text: "Ada" },
    { label: "Grace is included", selector: "#out", text: "Grace" },
    { label: "The page shows the line", selector: "body", text: "Grace" },
  ]),
  page("js-api", 5, "Second name", "easy", "Write the second user's name into #second.", "Index 1.", "users[1].name.", `<p id="second"></p>`, `function loadUsers() {\n  return Promise.resolve([{ name: "Ada" }, { name: "Grace" }]);\n}\n`, `function loadUsers() {\n  return Promise.resolve([{ name: "Ada" }, { name: "Grace" }]);\n}\nloadUsers().then((users) => {\n  document.querySelector("#second").textContent = users[1].name;\n});\n`, [
    { label: "Second is there", selector: "#second" },
    { label: "Grace is shown", selector: "#second", text: "Grace", exact: true },
    { label: "Ada is not the second", selector: "#second", text: "Ada", absent: true },
    { label: "The page includes Grace", selector: "body", text: "Grace" },
    { label: "There is one second", selector: "#second", minCount: 1 },
  ]),

  page("js-game-files", 2, "Title and blurb", "easy", "Inside #board, add an h1 with id title and the text MethodMind, and a paragraph with id blurb and the text Play.", "The ids have to sit inside the board.", "Put both elements between the main tags.", `<main id="board"></main>`, "", "", [
    { label: "Board is there", selector: "#board" },
    { label: "Title is inside the board", selector: "#board #title", text: "MethodMind", exact: true },
    { label: "Blurb is inside the board", selector: "#board #blurb", text: "Play", exact: true },
    { label: "The title is a heading", selector: "#board h1", minCount: 1 },
    { label: "The blurb is a paragraph", selector: "#board p", text: "Play" },
  ], body, `<main id="board">\n<h1 id="title">MethodMind</h1>\n<p id="blurb">Play</p>\n</main>`),
  page("js-game-files", 3, "Score and lives", "easy", "Inside #board, add #score with the text 0 and #lives with the text 3. Both are paragraphs.", "Two paragraphs, two ids.", "The numbers are the text.", `<main id="board"></main>`, "", "", [
    { label: "Board is there", selector: "#board" },
    { label: "Score is 0", selector: "#board #score", text: "0", exact: true },
    { label: "Lives are 3", selector: "#board #lives", text: "3", exact: true },
    { label: "Score is a paragraph", selector: "#board p#score", minCount: 1 },
    { label: "Lives are a paragraph", selector: "#board p#lives", minCount: 1 },
  ], body, `<main id="board">\n<p id="score">0</p>\n<p id="lives">3</p>\n</main>`),
  page("js-game-files", 4, "A save form", "easy", "Inside #board, add #name as a text input, #save as a button with type button and the text Save, and #status as an empty paragraph.", "The button type stops a form from navigating.", "Three elements inside the board.", `<main id="board"></main>`, "", "", [
    { label: "Board is there", selector: "#board" },
    { label: "Name input is there", selector: "#board #name", minCount: 1 },
    { label: "Save says Save", selector: "#board #save", text: "Save", exact: true },
    { label: "Status is there", selector: "#board #status", minCount: 1 },
    { label: "Status starts empty", selector: "#status", text: "", exact: true },
  ], body, `<main id="board">\n<input id="name" />\n<button id="save" type="button">Save</button>\n<p id="status"></p>\n</main>`),
  page("js-game-files", 5, "Play and score", "easy", "Inside #board, add #score as a paragraph with the text 0 and #play as a button with type button and the text Play.", "Both ids live in the board.", "A paragraph and a button.", `<main id="board"></main>`, "", "", [
    { label: "Board is there", selector: "#board" },
    { label: "Score is 0", selector: "#board #score", text: "0", exact: true },
    { label: "Play says Play", selector: "#board #play", text: "Play", exact: true },
    { label: "Score is a paragraph", selector: "#board p#score", minCount: 1 },
    { label: "Play is a button", selector: "#board button#play", minCount: 1 },
  ], body, `<main id="board">\n<p id="score">0</p>\n<button id="play" type="button">Play</button>\n</main>`),

  page("js-game-logic", 2, "Lose a point", "medium", "Each click on #minus subtracts 1 from #score, which starts at 3.", "Keep the number in a let.", "Subtract and write the text.", `<p id="score">3</p>\n<button id="minus" type="button">Minus</button>`, "", `let score = 3;\nconst scoreNode = document.querySelector("#score");\ndocument.querySelector("#minus").addEventListener("click", () => {\n  score -= 1;\n  scoreNode.textContent = String(score);\n});\n`, [
    { label: "Score starts at 3", selector: "#score", text: "3", exact: true },
    { label: "Minus is there", selector: "#minus" },
    { label: "One click shows 2", selector: "#score", text: "2", exact: true, click: "#minus" },
    { label: "Second click shows 1", selector: "#score", text: "1", exact: true, click: "#minus" },
    { label: "Third click shows 0", selector: "#score", text: "0", exact: true, click: "#minus" },
  ]),
  page("js-game-logic", 3, "Two points a click", "medium", "Each click on #play adds 2 and shows it in #score, which starts at 0.", "Add 2, then write the number as text.", "score += 2.", `<p id="score">0</p>\n<button id="play" type="button">Play</button>`, "", `let score = 0;\nconst scoreNode = document.querySelector("#score");\ndocument.querySelector("#play").addEventListener("click", () => {\n  score += 2;\n  scoreNode.textContent = String(score);\n});\n`, [
    { label: "Score starts at 0", selector: "#score", text: "0", exact: true },
    { label: "Play is there", selector: "#play" },
    { label: "One click shows 2", selector: "#score", text: "2", exact: true, click: "#play" },
    { label: "Second click shows 4", selector: "#score", text: "4", exact: true, click: "#play" },
    { label: "Third click shows 6", selector: "#score", text: "6", exact: true, click: "#play" },
  ]),
  page("js-game-logic", 4, "Reset the score", "medium", "#play adds 1. #reset sets the score back to 0.", "Both buttons share the same let.", "The reset listener assigns 0.", `<p id="score">0</p>\n<button id="play" type="button">Play</button>\n<button id="reset" type="button">Reset</button>`, "", `let score = 0;\nconst scoreNode = document.querySelector("#score");\nfunction show() { scoreNode.textContent = String(score); }\ndocument.querySelector("#play").addEventListener("click", () => { score += 1; show(); });\ndocument.querySelector("#reset").addEventListener("click", () => { score = 0; show(); });\n`, [
    { label: "Score starts at 0", selector: "#score", text: "0", exact: true },
    { label: "Play is there", selector: "#play" },
    { label: "Play shows 1", selector: "#score", text: "1", exact: true, click: "#play" },
    { label: "Play shows 2", selector: "#score", text: "2", exact: true, click: "#play" },
    { label: "Reset shows 0", selector: "#score", text: "0", exact: true, click: "#reset" },
  ]),
  page("js-game-logic", 5, "Announce the score", "medium", "Each click on #play adds 1, writes the number in #score, and writes Score plus that number in #status.", "One listener updates both elements.", "Use the same number for both.", `<p id="score">0</p>\n<button id="play" type="button">Play</button>\n<p id="status"></p>`, "", `let score = 0;\nconst scoreNode = document.querySelector("#score");\nconst status = document.querySelector("#status");\ndocument.querySelector("#play").addEventListener("click", () => {\n  score += 1;\n  scoreNode.textContent = String(score);\n  status.textContent = "Score " + score;\n});\n`, [
    { label: "Score starts at 0", selector: "#score", text: "0", exact: true },
    { label: "Status starts empty", selector: "#status", text: "", exact: true },
    { label: "One click scores 1", selector: "#score", text: "1", exact: true, click: "#play" },
    { label: "Status says Score 1", selector: "#status", text: "Score 1", exact: true },
    { label: "Second click says Score 2", selector: "#status", text: "Score 2", exact: true, click: "#play" },
  ]),

  page("js-game-bug", 2, "Win at one", "medium", "The score increases. A score of 1 should set #status to You win. The comparison uses > and misses 1.", ">= includes the goal.", "Change > to >=. The goal is 1.", `<p id="score">0</p>\n<button id="play" type="button">Play</button>\n<p id="status"></p>`, `let score = 0;\nconst goal = 1;\nconst scoreNode = document.querySelector("#score");\nconst status = document.querySelector("#status");\ndocument.querySelector("#play").addEventListener("click", () => {\n  score += 1;\n  scoreNode.textContent = String(score);\n  if (score > goal) status.textContent = "You win";\n});\n`, `let score = 0;\nconst goal = 1;\nconst scoreNode = document.querySelector("#score");\nconst status = document.querySelector("#status");\ndocument.querySelector("#play").addEventListener("click", () => {\n  score += 1;\n  scoreNode.textContent = String(score);\n  if (score >= goal) status.textContent = "You win";\n});\n`, [
    { label: "Score starts at 0", selector: "#score", text: "0", exact: true },
    { label: "Play is there", selector: "#play" },
    { label: "Status starts empty", selector: "#status", text: "", exact: true },
    { label: "One click scores 1", selector: "#score", text: "1", exact: true, click: "#play" },
    { label: "That point wins", selector: "#status", text: "You win", exact: true },
  ]),
  page("js-game-bug", 3, "Done at three", "medium", "A score of 3 should set #status to done. The comparison is > so 3 does not count.", ">= includes 3.", "Change the operator. Leave the word done.", `<p id="score">0</p>\n<button id="play" type="button">Play</button>\n<p id="status"></p>`, `let score = 0;\nconst goal = 3;\nconst scoreNode = document.querySelector("#score");\nconst status = document.querySelector("#status");\ndocument.querySelector("#play").addEventListener("click", () => {\n  score += 1;\n  scoreNode.textContent = String(score);\n  if (score > goal) status.textContent = "done";\n});\n`, `let score = 0;\nconst goal = 3;\nconst scoreNode = document.querySelector("#score");\nconst status = document.querySelector("#status");\ndocument.querySelector("#play").addEventListener("click", () => {\n  score += 1;\n  scoreNode.textContent = String(score);\n  if (score >= goal) status.textContent = "done";\n});\n`, [
    { label: "Score starts at 0", selector: "#score", text: "0", exact: true },
    { label: "First point", selector: "#score", text: "1", exact: true, click: "#play" },
    { label: "Second point", selector: "#score", text: "2", exact: true, click: "#play" },
    { label: "Not done yet", selector: "#status", text: "done", absent: true },
    { label: "Third point is done", selector: "#status", text: "done", exact: true, click: "#play" },
  ]),
  page("js-game-bug", 4, "Win at two", "medium", "A score of 2 should set #status to You win. > waits until 3.", "The goal constant is 2.", "Include the goal in the comparison.", `<p id="score">0</p>\n<button id="play" type="button">Play</button>\n<p id="status"></p>`, `let score = 0;\nconst goal = 2;\nconst scoreNode = document.querySelector("#score");\nconst status = document.querySelector("#status");\ndocument.querySelector("#play").addEventListener("click", () => {\n  score += 1;\n  scoreNode.textContent = String(score);\n  if (score > goal) status.textContent = "You win";\n});\n`, `let score = 0;\nconst goal = 2;\nconst scoreNode = document.querySelector("#score");\nconst status = document.querySelector("#status");\ndocument.querySelector("#play").addEventListener("click", () => {\n  score += 1;\n  scoreNode.textContent = String(score);\n  if (score >= goal) status.textContent = "You win";\n});\n`, [
    { label: "Score starts at 0", selector: "#score", text: "0", exact: true },
    { label: "First point does not win", selector: "#score", text: "1", exact: true, click: "#play" },
    { label: "Status is still empty", selector: "#status", text: "You win", absent: true },
    { label: "Second point scores 2", selector: "#score", text: "2", exact: true, click: "#play" },
    { label: "Second point wins", selector: "#status", text: "You win", exact: true },
  ]),
  page("js-game-bug", 5, "Win and show three", "medium", "At a score of 3, #status must say You win and #score must say 3. The comparison misses 3.", "Fix >= and keep the score write.", "Both lines update in the same click.", `<p id="score">0</p>\n<button id="play" type="button">Play</button>\n<p id="status"></p>`, `let score = 0;\nconst goal = 3;\nconst scoreNode = document.querySelector("#score");\nconst status = document.querySelector("#status");\ndocument.querySelector("#play").addEventListener("click", () => {\n  score += 1;\n  scoreNode.textContent = String(score);\n  if (score > goal) status.textContent = "You win";\n});\n`, `let score = 0;\nconst goal = 3;\nconst scoreNode = document.querySelector("#score");\nconst status = document.querySelector("#status");\ndocument.querySelector("#play").addEventListener("click", () => {\n  score += 1;\n  scoreNode.textContent = String(score);\n  if (score >= goal) status.textContent = "You win";\n});\n`, [
    { label: "Score starts at 0", selector: "#score", text: "0", exact: true },
    { label: "Play is there", selector: "#play", text: "Play" },
    { label: "First point", selector: "#score", text: "1", exact: true, click: "#play" },
    { label: "Second point", selector: "#score", text: "2", exact: true, click: "#play" },
    { label: "Third point wins at 3", selector: "#status", text: "You win", exact: true, click: "#play" },
  ]),
];
