const by = (youtubeId: string, title: string) => ({ youtubeId, title, author: "Hitesh Choudhary", language: "English" });
const q = (id: string, n: number, question: string, choices: string[], answer: number, why: string) => ({
  id: `${id}-q${n}`, q: question, choices, answer, why,
});

export const concepts2 = [
  {
    id: "js-ternary", module: "decisions", order: 11, minutes: 7, title: "The ternary",
    summary: "A ternary is a small if that produces a value. It is not a place for two procedures.",
    video: by("R0HJtkYtjwk", "Ternary operator in javascript"),
    paragraphs: [
      "condition ? whenTrue : whenFalse picks one of two values. The result can be stored, returned, or passed. That is the reason to use it: you need a value, and the choice is one comparison.",
      "Both sides should be the same kind of result. label = age >= 18 ? \"adult\" : \"minor\" is easy to read. A ternary that calls three functions and nests another ternary is an if statement that is hiding. Nesting past one level is the point where braces are kinder.",
      "The colon is required. Forgetting the else value is a syntax error, unlike if, which can stand alone. Use if when one branch does work and the other does nothing. Use the ternary when both branches are values.",
    ],
    sample: "const label = score >= 60 ? \"pass\" : \"retry\";",
    mistake: "A ternary must have both the question-mark value and the colon value. It always produces a value.",
    checks: [
      q("js-ternary", 1, "What does a ternary produce?", ["One of two values", "A new variable declaration", "A loop", "A CSS rule"], 0, "It picks a value. It does not declare a name by itself."),
      q("js-ternary", 2, "When is an if statement the clearer choice?", ["When one branch does work and the other does nothing", "When both branches are short strings", "When the test uses ===", "When the file is JavaScript"], 0, "A ternary is for a value. Side effects with no else belong in if."),
    ],
  },
  {
    id: "js-switch", module: "decisions", order: 12, minutes: 8, title: "switch for a role",
    summary: "switch compares one value with several cases. break stops the fall into the next case.",
    video: by("_wyPpPlFwrI", "Switch for role based access in javascript"),
    paragraphs: [
      "switch (role) { case \"admin\": ... } compares role with each case using ===. It is a tidy shape when one string has a handful of known values. A long chain of else if on the same name is the same decision, written with more noise.",
      "Without break, execution falls into the next case and runs that code too. That is how one role accidentally receives another role's permission. Put break at the end of each case unless you mean to share the block. default runs when nothing matched. It is the else.",
      "Cases are values, not tests. case role === \"admin\" is wrong: the case label is compared with the switch value. Write case \"admin\":. If the decision is a range, such as age > 18, switch is the wrong tool and if is the right one.",
    ],
    sample: "function door(role) {\n  switch (role) {\n    case \"admin\": return \"all\";\n    case \"member\": return \"read\";\n    default: return \"none\";\n  }\n}",
    mistake: "Forgetting break lets the next case run. A return leaves the function, which also stops the fall-through.",
    checks: [
      q("js-switch", 1, "How does switch compare a case?", ["With ===", "With ==", "With includes", "By the length of the string"], 0, "Case labels use strict equality."),
      q("js-switch", 2, "What happens when a matching case has no break and no return?", ["The next case runs as well", "The switch stops", "default is skipped forever", "The file will not parse"], 0, "Execution falls through until a break, a return, or the end."),
    ],
  },
  {
    id: "js-coercion", module: "decisions", order: 13, minutes: 7, title: "Coercion and falsy values",
    summary: "In a boolean position, a few values pretend to be false. == will also convert types before it compares.",
    video: by("0O-9uXmqbFI", "Coercion and falsy values in JavaScript"),
    paragraphs: [
      "if does not require a boolean. It asks whether the value is falsy. The falsy values are false, 0, -0, 0n, \"\", null, undefined, and NaN. Everything else is truthy, including \"0\", \"false\", [], and {}. An empty array is truthy. An empty string is falsy.",
      "== converts before comparing. \"\" == 0, \"0\" == 0, and [] == false are all true. === does not convert. Prefer === so a string of digits cannot sneak through a numeric check. When you want a boolean on purpose, Boolean(value) or a real comparison makes the conversion visible.",
      "|| treats falsy values as missing. name || \"guest\" replaces \"\" and also replaces a legitimate 0. ?? replaces only null and undefined. Use ?? when 0 or \"\" is a real answer.",
    ],
    sample: "Boolean(\"\");\nBoolean(\"0\");\nconst label = 0 ?? \"missing\";",
    mistake: "if ([]) runs, because an empty array is truthy. if (\"\") does not. They are not the same kind of empty.",
    checks: [
      q("js-coercion", 1, "Which of these is truthy?", ["\"0\"", "0", "\"\"", "null"], 0, "The string \"0\" has characters. The number 0 is falsy."),
      q("js-coercion", 2, "What does ?? replace?", ["Only null and undefined", "Every falsy value", "Only empty strings", "Only zero"], 0, "0 and \"\" survive ??. They do not survive ||."),
    ],
  },
  {
    id: "js-functions", module: "functions", order: 14, minutes: 9, title: "Functions",
    summary: "A function is a named block you can run later, with inputs and a returned value.",
    video: by("TwDHINjr1AQ", "Basics of functions in javascript"),
    paragraphs: [
      "function greet(name) { return \"Hello, \" + name; } creates a function. The names in the parentheses are parameters. The values at the call are arguments. greet(\"Ada\") runs the body with name bound to \"Ada\" and hands back the return value. A function without return hands back undefined.",
      "Parameters are local. name inside greet is not name outside it. Extra arguments are ignored. Missing arguments are undefined. Give a default in the parameter list when undefined is not a useful input: function greet(name = \"friend\").",
      "Call the function from the place that needs the result. Defining it does not run it. A page that defines greet and never calls it will not say hello. The return is how the result gets out. console.log inside the function shows the value and still returns undefined if you forget return.",
    ],
    sample: "function greet(name = \"friend\") {\n  return \"Hello, \" + name;\n}\ngreet(\"Ada\");",
    mistake: "console.log does not return the string. The caller receives undefined unless the function returns the value.",
    checks: [
      q("js-functions", 1, "What does a function return when it has no return statement?", ["undefined", "null", "0", "the function's name"], 0, "Missing return means undefined."),
      q("js-functions", 2, "When does the body of a function run?", ["When the function is called", "When the function is defined", "When the file is saved", "When the parameter is a string"], 0, "The definition creates the function. The call runs it."),
    ],
  },
  {
    id: "js-fn-value", module: "functions", order: 15, minutes: 9, title: "A function in a variable",
    summary: "A function is a value. A name can point at it, and which function runs can depend on a role.",
    video: by("hEX8ohGSOyc", "Functions in variable | User Role in javascript"),
    paragraphs: [
      "A function expression stores a function in a name: const greet = function (name) { return \"Hello, \" + name; }. An arrow is the short form: const greet = (name) => \"Hello, \" + name;. The name greet is a variable. The value is the function.",
      "Because it is a value, you can put it in an object, pass it to another function, or pick between two functions. A role check can choose which function to call instead of copying the call site. const open = role === \"admin\" ? openAll : openRead; then open().",
      "Arrow functions without braces return the expression automatically. With braces, you need return, the same as a normal function. An arrow also does not get its own this. That matters in a later session. For a small calculation, the arrow is just a function value.",
    ],
    sample: "const double = (n) => n * 2;\nconst open = role === \"admin\" ? () => \"all\" : () => \"read\";",
    mistake: "const double = (n) => { n * 2 }; returns undefined. Braces do not return the last line. Write return, or omit the braces.",
    checks: [
      q("js-fn-value", 1, "What is stored in the variable when you write const double = (n) => n * 2?", ["A function", "The number 2", "undefined until you call it", "A string of the source"], 0, "The variable holds the function. The call produces the number."),
      q("js-fn-value", 2, "What does an arrow with braces return if you omit return?", ["undefined", "The last expression", "null", "0"], 0, "Braces switch off the implicit return."),
    ],
  },
  {
    id: "js-context", module: "functions", order: 16, minutes: 9, title: "Execution context",
    summary: "Each call gets its own environment: the parameters, the local names, and where to return.",
    video: by("_JMXlGt3OSo", "Understand the context in javascript"),
    paragraphs: [
      "When a function is called, the engine creates an execution context for that call. It holds the parameters, the local variables, and the address of the line to resume when the function returns. Two calls do not share those local names. greet(\"Ada\") and greet(\"Grace\") each have their own name.",
      "The call stack is the list of contexts that are still running. A function that calls another pushes a new context. return pops it. If you log a stack trace, you are looking at that list. An infinite recursion grows the stack until the engine stops it.",
      "Global code is a context too. Names you declare at the top of the file live there. A local name with the same spelling hides the outer one for the duration of the call. The outer name is still there when the call ends.",
    ],
    sample: "function box(label) {\n  const tag = label.toUpperCase();\n  return tag;\n}",
    mistake: "A local const tag inside the function does not erase a tag outside it. Each call has its own tag.",
    checks: [
      q("js-context", 1, "What does each function call get?", ["Its own parameters and local names", "A shared copy of every local in the file", "The page's CSS", "One global variable named this"], 0, "The call's environment is separate from the previous call."),
      q("js-context", 2, "What does return do to the call stack?", ["It removes the current call", "It adds another call", "It clears every variable in the file", "It reloads the page"], 0, "return finishes that context. The caller continues."),
    ],
  },
  {
    id: "js-hoisting", module: "functions", order: 17, minutes: 17, title: "Hoisting",
    summary: "Declarations are noticed before the line runs. let and const exist early and cannot be read until their line. var is read as undefined.",
    video: by("9Ta1umc3tkQ", "Code hoisting in javascript"),
    paragraphs: [
      "Before a scope runs, the engine records the declarations in it. A function declaration can be called from earlier in the same scope, because the whole function is recorded. A function expression stored in const cannot. The name exists, but it is not initialized yet.",
      "let and const are in the temporal dead zone from the start of the block until their line. Reading them early throws. var is also recorded early, and until its line it reads as undefined. That undefined is why an early read of var looks like a quiet bug instead of an error.",
      "Rely on order, not on hoisting. Declare the name, then use it. When an old snippet calls a function before its line, it is using a function declaration. Rewrite it in order when you touch it, so the next reader does not have to know the rule.",
    ],
    sample: "function double(n) {\n  return n * 2;\n}\ndouble(4);",
    mistake: "console.log(score) before let score throws. The same line before var score prints undefined and continues.",
    checks: [
      q("js-hoisting", 1, "What do you get if you read a var before its line?", ["undefined", "a thrown error", "0", "the value from the line"], 0, "var is initialized to undefined until the assignment."),
      q("js-hoisting", 2, "What happens if you read a let before its line?", ["A reference error", "undefined", "null", "the block is skipped"], 0, "let is in the temporal dead zone until its declaration."),
    ],
  },
  {
    id: "js-scope", module: "functions", order: 18, minutes: 9, title: "Scope",
    summary: "A name is visible in the block where it was declared, and in blocks inside that one. An inner name can hide an outer one.",
    video: by("vGGOOYOXoQ4", "Scope chaining in javascript"),
    paragraphs: [
      "A block is the region between braces. let and const belong to that block. A for loop's let i belongs to the loop, not to the function around it. var ignores the block and belongs to the function. That is the practical reason let replaced var.",
      "When the engine looks up a name, it starts in the current block and walks outward. That walk is the scope chain. An inner let total hides an outer total. The inner block ends, and the outer total is visible again, unchanged.",
      "Do not reuse a name in an inner block unless you mean to hide it. Two totals in one function are how a discount gets computed and then thrown away. One name, in the smallest block that needs it, is the readable shape.",
    ],
    sample: "function keep(n) {\n  let total = n;\n  {\n    let total = 1;\n  }\n  return total;\n}",
    mistake: "The inner total = 1 does not change the outer total. keep(5) returns 5.",
    checks: [
      q("js-scope", 1, "Where is a let visible?", ["In its block, and in blocks nested inside it", "Everywhere in the file", "Only on the next line", "Only inside a string"], 0, "let is block scoped, and inner blocks can see it."),
      q("js-scope", 2, "What does an inner let with the same name do to the outer one?", ["It hides the outer name until the inner block ends", "It deletes the outer name", "It adds the two values", "It turns the outer name into var"], 0, "The outer binding is unchanged. It is just not the one the inner lines see."),
    ],
  },
  {
    id: "js-this", module: "functions", order: 19, minutes: 7, title: "A first look at this",
    summary: "this is the object in front of the call. It is not the function, and it is not the file.",
    video: by("lTACw0-yAzc", "Light intro to THIS in javascript"),
    paragraphs: [
      "this is decided by the call, not by the place the function was written. user.hi() sets this to user for that call. A bare hi() sets this to undefined in strict mode, which modules use. The same function body can see a different this on a different call.",
      "Inside a method, this.name reads the property on the object you called. If you take the method off the object, const hi = user.hi, and then call hi(), the object is gone and this is not user. That detachment is the usual bug. bind, or an arrow that closed over user, is the repair, and both have their own session.",
      "Do not use this to mean \"my local variable.\" Locals are just names. this is only for the receiver of the call. If there is no object, pass the value as an argument instead of hoping this points at the file.",
    ],
    sample: "const user = {\n  name: \"Ada\",\n  hi() { return this.name; },\n};\nuser.hi();",
    mistake: "const hi = user.hi; hi(); does not use user as this. The dot in the call is what sets this.",
    checks: [
      q("js-this", 1, "What sets this inside a method?", ["The object before the dot at the call", "The file the method was written in", "The first parameter", "The return value"], 0, "user.hi() binds this to user for that call."),
      q("js-this", 2, "What is this in a bare call, in strict mode?", ["undefined", "the global object", "the function", "null"], 0, "Modules are strict. A call with no receiver does not invent an object."),
    ],
  },
  {
    id: "js-arrays", module: "arrays", order: 20, minutes: 18, title: "Arrays",
    summary: "An array is an ordered list. Indexes start at 0. length is the count, not the last index.",
    video: by("Lr-uGVNM8Ko", "Introduction to Array in javascript"),
    paragraphs: [
      "An array keeps values in order. const scores = [10, 20, 30]. scores[0] is 10. The last index is length - 1, so a list of three values ends at index 2. Reading past the end returns undefined and does not throw.",
      "push adds to the end and returns the new length. pop removes the end. Arrays are objects, so const list = scores does not copy the values. Both names point at the same list, and a push through one name is visible through the other. slice() with no arguments is a shallow copy.",
      "An array can hold any values, including other arrays and objects. A list of users is usually an array of objects, not several parallel arrays of names and cities. Keep one record together so a sort cannot separate a name from its city.",
    ],
    sample: "const scores = [10, 20, 30];\nconst first = scores[0];\nconst last = scores[scores.length - 1];",
    mistake: "scores[scores.length] is past the end. The last item is scores[scores.length - 1].",
    checks: [
      q("js-arrays", 1, "What is the index of the first item?", ["0", "1", "length", "-1"], 0, "Indexes start at 0."),
      q("js-arrays", 2, "What does const copy = scores do?", ["It points copy at the same array", "It copies every value into a new array", "It freezes the array", "It sorts the array"], 0, "Assignment copies the reference. slice copies the list."),
    ],
  },
];
