import { concepts, modules, problems } from "./javascriptCourse";
import { withMoreTests } from "./moreTests";

export type JsDifficulty = "easy" | "medium" | "hard";

export type JsCheck = {
  id: string;
  q: string;
  choices: string[];
  answer: number;
  why: string;
};

export type JsConcept = {
  id: string;
  module: string;
  order: number;
  minutes: number;
  title: string;
  summary: string;
  video: { youtubeId: string; title: string; author: string; language: string };
  paragraphs: string[];
  sample: string;
  mistake: string;
  checks: JsCheck[];
};

export type PageCheck = {
  label: string;
  selector?: string;
  text?: string;
  exact?: boolean;
  /** When true, the matched text must not include `text`. */
  absent?: boolean;
  minCount?: number;
  click?: string;
  fill?: { selector: string; value: string };
};

type ProblemBase = {
  id: string;
  conceptId: string;
  title: string;
  difficulty: JsDifficulty;
  prompt: string;
  hints: string[];
  approach: string;
};

export type JsFunctionProblem = ProblemBase & {
  kind: "function";
  examples: { input: string; output: string }[];
  constraints: string[];
  starter: string;
  solution: string;
  tests: { args: unknown[]; expected: unknown }[];
};

export type JsPageProblem = ProblemBase & {
  kind: "page";
  html: string;
  css: string;
  js: string;
  solutionHtml: string;
  solutionCss: string;
  solutionJs: string;
  checks: PageCheck[];
};

export type JsProblem = JsFunctionProblem | JsPageProblem;

export type JsModule = { id: string; title: string; blurb: string };

export const javascriptModules = modules as JsModule[];
export const javascriptConcepts = concepts as JsConcept[];
export const javascriptProblems = (problems as JsProblem[]).map((problem) => (problem.kind === "function" ? withMoreTests("js", problem) : problem));

export function javascriptConceptById(id: string): JsConcept | undefined {
  return javascriptConcepts.find((concept) => concept.id === id);
}

export function problemsForJavascript(conceptId: string): JsProblem[] {
  return javascriptProblems.filter((problem) => problem.conceptId === conceptId);
}
