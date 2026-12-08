const by = (youtubeId: string, title: string) => ({ youtubeId, title, author: "Hitesh Choudhary", language: "English" });
const q = (id: string, n: number, question: string, choices: string[], answer: number, why: string) => ({
  id: `${id}-q${n}`, q: question, choices, answer, why,
});

export const concepts3 = [
  {
    id: "js-callbacks", module: "arrays", order: 21, minutes: 13, title: "Callbacks and arrows",
    summary: "A callback is a function you hand to another function so it can call you back for each item.",
    video: by("Tny4_-QjNHg", "Callback and arrow function introduction in array"),
    paragraphs: [
      "Array methods such as map, filter, and forEach take a function. That function is the callback. The method calls it once per item and passes the item. You do not write the loop. You write the step.",
      "map builds a new array of the returned values. It does not change the original list. An arrow is the usual way to write the step: scores.map((n) => n * 2). If the arrow uses braces, remember to return.",
      "The callback can be a named function too. Use a name when the step is long enough to test on its own. The method does not care whether the function was written inline or stored earlier. It only cares that calling it returns the value for that item.",
    ],
    sample: "const doubled = [1, 2, 3].map((n) => n * 2);",
    mistake: "[1, 2, 3].map((n) => { n * 2 }) produces [undefined, undefined, undefined]. The braces swallowed the return.",
    checks: [
      q("js-callbacks", 1, "What does map return?", ["A new array of callback results", "The original array, changed", "The first item", "undefined"], 0, "map collects each return value into a new list."),
      q("js-callbacks", 2, "What is the callback's first argument?", ["The current item", "The whole array's length as a string", "The array method", "this file"], 0, "The method passes the item, then the index, then the array."),
    ],
  },
  {
    id: "js-filter", module: "arrays", order: 22, minutes: 8, title: "fill and filter",
    summary: "filter keeps the items whose callback returns true. fill writes the same value across a stretch of indexes.",
    video: by("2k6osJPXsgk", "Fill and Filter in Array in Javascript"),
    paragraphs: [
      "filter returns a new array. The callback should return true to keep the item and false to drop it. evens = nums.filter((n) => n % 2 === 0). The original nums is unchanged. A callback that returns the item itself is wrong: you return a boolean, and filter decides.",
      "fill mutates. [1, 2, 3].fill(0) becomes [0, 0, 0]. You can limit the range with a start and an end index, and the end is excluded. fill is how you prepare a board of empty cells. It is a poor way to transform existing scores, because it throws the old values away.",
      "Choose the method by the result you need. filter chooses a subset. map converts every item. fill overwrites. Using map to drop items leaves undefined holes. Using filter to double numbers keeps the old numbers.",
    ],
    sample: "const evens = [1, 2, 3, 4].filter((n) => n % 2 === 0);\nconst board = new Array(3).fill(0);",
    mistake: "filter's callback must return true or false. Returning the number keeps every truthy number, which is not a filter you can explain.",
    checks: [
      q("js-filter", 1, "Does filter change the original array?", ["No. It returns a new one", "Yes. It deletes in place", "Only if the array is const", "Only for strings"], 0, "filter copies the keepers into a new array."),
      q("js-filter", 2, "What does fill do?", ["It overwrites indexes with one value", "It removes falsy values", "It sorts the array", "It copies the array"], 0, "fill writes the same value across a range and mutates."),
    ],
  },
  {
    id: "js-slice", module: "arrays", order: 23, minutes: 8, title: "slice and splice",
    summary: "slice copies a range and leaves the list alone. splice edits the list in place.",
    video: by("t1qDSAUclzI", "Slice and Splice in Javascript"),
    paragraphs: [
      "slice(start, end) returns a new array from start up to, but not including, end. slice() with no arguments copies the whole list. Negative indexes count from the end. The original array stays as it was.",
      "splice(start, deleteCount, ...items) changes the original. It can remove, insert, or replace. The return value is the array of removed items, not the list you edited. If you print the return value and expect the remaining items, you are looking at the pieces that left.",
      "Reach for slice when you are answering a question about a window of the data. Reach for splice when the list itself is the state, such as removing a todo. Passing a sliced copy into another function keeps that function from surprising the caller.",
    ],
    sample: "const nums = [10, 20, 30, 40];\nconst head = nums.slice(0, 2);\nnums.splice(1, 1);",
    mistake: "slice's end index is excluded. slice(0, 2) on four items returns the first two, not three.",
    checks: [
      q("js-slice", 1, "Which method leaves the original array unchanged?", ["slice", "splice", "fill", "pop"], 0, "slice copies. splice, fill, and pop edit the list."),
      q("js-slice", 2, "What does splice return?", ["The removed items", "The array that remains", "The new length", "undefined"], 0, "The edited array is the one you called splice on. The return is what was removed."),
    ],
  },
  {
    id: "js-objects", module: "objects", order: 24, minutes: 9, title: "Objects",
    summary: "An object stores named properties. Dot reads a fixed name. Brackets read a name that lives in a variable.",
    video: by("HPddGlSIV3M", "Objects in Javascript"),
    paragraphs: [
      "An object is a record: const user = { name: \"Ada\", city: \"Pune\" }. user.city reads the property. Keys are strings. A missing property reads as undefined and does not throw. user.age is undefined until you store one.",
      "Brackets are for a key you computed. user[field] uses the string inside field. user.field looks for a property literally named field. That distinction is the whole bug in a settings screen that always reads the same property.",
      "Two names can point at one object, the same way two names can point at one array. A function that receives the object and sets user.city changes the caller's record. Pass a copy, { ...user }, when the function should not be allowed to edit the original.",
    ],
    sample: "const user = { name: \"Ada\", city: \"Pune\" };\nconst field = \"city\";\nuser[field];",
    mistake: "user.field looks up the key \"field\". user[field] looks up the key stored in the variable field.",
    checks: [
      q("js-objects", 1, "What is user.missing when that property was never stored?", ["undefined", "null", "a thrown error", "false"], 0, "A missing property reads as undefined."),
      q("js-objects", 2, "When do you use brackets instead of a dot?", ["When the key is in a variable", "When the value is a number", "When the object is const", "When you want a copy"], 0, "Brackets evaluate the expression inside them and use that string as the key."),
    ],
  },
  {
    id: "js-methods", module: "objects", order: 25, minutes: 9, title: "Methods",
    summary: "A method is a function stored on an object. Inside the call object.method(), this is that object.",
    video: by("gqBaQHXHwm0", "Methods and objects in javascript"),
    paragraphs: [
      "Put behaviour next to the data it uses. const user = { name: \"Ada\", label() { return this.name.toUpperCase(); } }. user.label() runs with this set to user, so this.name is \"Ada\".",
      "A method that forgets this and reads a global name will work in one file and fail when the name is not global. Read the object's own properties. If the method needs an extra input, add a parameter. this is not a place to pass arguments.",
      "Shorthand method syntax is still a function. An arrow stored on the object does not get this from the call. For a method that uses this, write label() {} or label: function () {}. Save arrows for callbacks that should keep the surrounding this.",
    ],
    sample: "const user = {\n  name: \"Ada\",\n  label() { return this.name; },\n};",
    mistake: "label: () => this.name does not see the object. An arrow ignores the call's receiver.",
    checks: [
      q("js-methods", 1, "In user.label(), what is this?", ["user", "label", "undefined", "the global object"], 0, "The receiver before the dot is this."),
      q("js-methods", 2, "Why is an arrow a poor method when the body uses this?", ["An arrow does not take this from the call", "Arrows cannot live on objects", "Arrows cannot return strings", "this is illegal in objects"], 0, "Arrows capture this from the surrounding scope instead."),
    ],
  },
  {
    id: "js-for", module: "loops", order: 26, minutes: 12, title: "for",
    summary: "A for loop repeats while a test is true, and it gives you a place to move the counter.",
    video: by("26QWcjTdJGM", "For loop basics in Javascript"),
    paragraphs: [
      "for (let i = 0; i < items.length; i++) has three parts: the start, the test before each pass, and the update after each pass. i < items.length visits every index. i <= items.length visits one past the end and reads undefined.",
      "let i belongs to the loop. Each pass sees the next number. The body should do one job. If the body both accumulates a sum and rewrites the list, split it. A loop that returns on the first match is a search. A loop that never returns is a scan.",
      "break leaves the loop. continue skips to the update. They are clearer than wrapping the rest of the body in a deep if. Do not change i inside the body unless you are skipping on purpose. The update already moves it.",
    ],
    sample: "function sumTo(n) {\n  let total = 0;\n  for (let i = 1; i <= n; i++) total += i;\n  return total;\n}",
    mistake: "i <= items.length walks off the end. The last index is length - 1, so the test is i < items.length.",
    checks: [
      q("js-for", 1, "Which test visits every index and stops before length?", ["i < items.length", "i <= items.length", "i === items.length", "i > 0"], 0, "Indexes run from 0 through length - 1."),
      q("js-for", 2, "What does break do?", ["It leaves the loop", "It skips one item and continues", "It resets i to 0", "It returns undefined from the file"], 0, "break ends the loop. continue jumps to the next pass."),
    ],
  },
  {
    id: "js-while", module: "loops", order: 27, minutes: 6, title: "while and do while",
    summary: "while tests first. do while runs once, then tests. Use them when you do not know the count ahead of time.",
    video: by("kCl3W4kR4-c", "While and do while loops in javascript"),
    paragraphs: [
      "while (test) { ... } checks the test before the body. If the test starts false, the body never runs. The body has to change something the test depends on, or the loop never ends. A forgotten n = n - 1 is an infinite loop, and the runner on this site will stop it.",
      "do { ... } while (test) runs the body once before the test. That fits a prompt you must show at least once. It is the wrong shape for \"walk this array,\" because an empty array should not be processed once.",
      "Prefer for when you have an index and a length. Prefer while when you are waiting for a condition: a queue that shrinks, a number you are dividing down, a cursor that moves until it is null. The playlist lists both because they are not interchangeable.",
    ],
    sample: "function countdown(n) {\n  const steps = [];\n  while (n > 0) {\n    steps.push(n);\n    n -= 1;\n  }\n  return steps;\n}",
    mistake: "while (n > 0) { steps.push(n); } without decreasing n never finishes.",
    checks: [
      q("js-while", 1, "When does a while body run if the test starts false?", ["Never", "Once", "Forever", "After the function returns"], 0, "while tests before the body."),
      q("js-while", 2, "How is do while different?", ["The body runs once before the test", "The test is ignored", "It only works on arrays", "It cannot end"], 0, "do while guarantees one pass, then checks."),
    ],
  },
  {
    id: "js-foreach", module: "loops", order: 28, minutes: 8, title: "forEach",
    summary: "forEach calls your function for every item. It does not build a new array, and it does not stop early.",
    video: by("QAFjcAxcNcY", "For Each loop in javascript"),
    paragraphs: [
      "items.forEach((item) => { ... }) is a loop written as a method. Use it when you want each item for its effect: add a point, append a row, count into an outer variable. The callback's return value is ignored.",
      "You cannot break a forEach. A return inside the callback returns from the callback only, and the method moves on to the next item. If you need to stop at the first match, use a for loop or find.",
      "forEach does not collect results. If the point is a new list, map or filter says so. If the point is a single answer, reduce says so. forEach is the one that means \"do this for each, and I am keeping the result myself.\"",
    ],
    sample: "function total(nums) {\n  let sum = 0;\n  nums.forEach((n) => { sum += n; });\n  return sum;\n}",
    mistake: "return inside forEach does not return from the outer function and does not stop the loop.",
    checks: [
      q("js-foreach", 1, "What does forEach do with the callback's return value?", ["It ignores it", "It builds an array of them", "It stops when the value is false", "It writes it back into the array"], 0, "forEach is for effects. map is for returned values."),
      q("js-foreach", 2, "Can you break out of forEach?", ["No", "Yes, with break", "Yes, with return", "Only if the array is short"], 0, "return leaves the callback. forEach continues."),
    ],
  },
  {
    id: "js-forof", module: "loops", order: 29, minutes: 7, title: "for...in and for...of",
    summary: "for...of walks values. for...in walks keys, including inherited ones. Most lists want of.",
    video: by("NlagmmCwOU4", "For in and for of loop in javascript"),
    paragraphs: [
      "for (const item of items) gives you each value. It works on arrays, strings, and maps. It does not walk ordinary object keys. This is the loop to reach for when you have a list.",
      "for (const key in object) gives you the enumerable keys, as strings, and it also walks keys inherited from the prototype. The order is not something to rely on for arrays. An array has indexes, and for...in will see them as \"0\", \"1\", \"2\", plus anything someone added.",
      "Use of for values, in for an object's own keys when you also check hasOwnProperty or, more simply, use Object.keys(object). Mixing them up is how a loop prints methods you did not store.",
    ],
    sample: "for (const item of [\"a\", \"b\"]) console.log(item);\nfor (const key of Object.keys({ city: \"Pune\" })) console.log(key);",
    mistake: "for (const item in [\"a\", \"b\"]) sets item to \"0\" and \"1\", the keys, not the letters.",
    checks: [
      q("js-forof", 1, "What does for...of give you from an array?", ["Each value", "Each index as a string", "The constructor", "Only the last value"], 0, "of walks values. in walks keys."),
      q("js-forof", 2, "Why is for...in risky on an array?", ["It walks keys, including inherited names, not the values you stored", "It cannot see strings", "It deletes the array", "It only runs once"], 0, "in enumerates keys. Arrays want of, or a numeric for."),
    ],
  },
  {
    id: "js-this-method", module: "browser", order: 30, minutes: 9, title: "this, the confusing call",
    summary: "Passing a method as a callback drops the object. The function is the same. The call is not.",
    video: by("jTPt5XO7KoU", "Confusing part of THIS in javascript"),
    paragraphs: [
      "user.hi() is a call with a receiver. setTimeout(user.hi, 0) passes the function and calls it later with no receiver. The body is unchanged and this is undefined. Any this.name inside it throws or reads the wrong object.",
      "The repair at the call site is a wrapper that still has the dot: setTimeout(() => user.hi(), 0). The arrow calls user.hi() the normal way. bind does the same job by producing a function whose this is fixed: const hi = user.hi.bind(user).",
      "This shows up the moment a method is handed to addEventListener or to an array method. The listener calls your function. It does not know about user. Either wrap the call, bind the method, or stop using this and pass the values the function needs.",
    ],
    sample: "const user = { name: \"Ada\", hi() { return this.name; } };\nconst hi = user.hi.bind(user);\nhi();",
    mistake: "addEventListener(\"click\", user.hi) calls hi with the element as this, or with undefined, not with user.",
    checks: [
      q("js-this-method", 1, "Why does setTimeout(user.hi, 0) lose the name?", ["The later call has no object before the dot", "setTimeout deletes name", "hi cannot be passed", "Timers change strings"], 0, "Extracting the function drops the receiver."),
      q("js-this-method", 2, "Which call keeps user as this?", ["user.hi.bind(user)()", "const hi = user.hi; hi()", "setTimeout(user.hi, 0)", "hi.call(undefined)"], 0, "bind fixes this to the object you pass."),
    ],
  },
];
