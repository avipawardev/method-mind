import { concepts1 } from "./jsPart1";
import { concepts2 } from "./jsPart2";
import { concepts3 } from "./jsPart3";
import { concepts4 } from "./jsPart4";
import { concepts5 } from "./jsPart5";
import { extraProblems, extraTests } from "./jsExtraProblems";
import { pageExtraProblems } from "./jsPageExtra";
import { problems as baseProblems } from "./jsProblems";

export const modules = [
  { id: "start", title: "Start", blurb: "What JavaScript is, where a program runs, and which version to write." },
  { id: "values", title: "Values", blurb: "Names, types, a first form, operators, and which operation happens first." },
  { id: "decisions", title: "Decisions", blurb: "if, a login check, the ternary, switch, and values that pretend to be false." },
  { id: "functions", title: "Functions", blurb: "Functions as actions, storing them, context, hoisting, scope, and a first look at this." },
  { id: "arrays", title: "Arrays", blurb: "Lists, callbacks, filter, slice, and splice." },
  { id: "objects", title: "Objects", blurb: "Records of named values, and the methods that live on them." },
  { id: "loops", title: "Loops", blurb: "for, while, forEach, for...in, and for...of." },
  { id: "browser", title: "The page", blurb: "this inside a method, the DOM, selecting elements, a counter, computed style, and events." },
  { id: "prototypes", title: "Prototypes", blurb: "new, the prototype link, the chain, and reading a method on MDN." },
  { id: "deeper", title: "Functions, again", blurb: "A function that runs immediately, lexical scope, closures, and bind." },
  { id: "nodes", title: "DOM nodes", blurb: "What a node is, creating elements, and the loop variable that every button closed over." },
  { id: "modern", title: "Modern syntax", blurb: "Template strings, Map, destructuring, spread, and rest." },
  { id: "classes", title: "Classes", blurb: "class, private fields, getters, setters, and inheritance." },
  { id: "async", title: "Waiting", blurb: "The event loop, promises, async/await, and drawing an API response." },
  { id: "project", title: "A small game", blurb: "Split a page into files, add the rules, then fix the bug the rules exposed." },
  { id: "later", title: "After the basics", blurb: "A few 2021 additions, why an IIFE shows up in interviews, and the comparisons that surprise people." },
];

export const concepts = [...concepts1, ...concepts2, ...concepts3, ...concepts4, ...concepts5];

const withTests = baseProblems.map((problem) => {
  if (problem.kind !== "function") return problem;
  const more = extraTests[problem.id] ?? [];
  return { ...problem, tests: [...problem.tests, ...more] };
});

export const problems = [...withTests, ...extraProblems, ...pageExtraProblems];
