import course from "./pythonCourse.json" with { type: "json" };
import { withMoreTests } from "./moreTests";

export type PyDifficulty = "easy" | "medium" | "hard";

export type PyFrame = {
  caption: string;
  code: { text: string; on: boolean }[];
  slots: { name: string; value: string; hot: boolean }[];
};

export type PyCheck = {
  id: string;
  q: string;
  choices: string[];
  answer: number;
  why: string;
};

export type PyConcept = {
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
  frames: PyFrame[];
  checks: PyCheck[];
};

export type PyProblem = {
  id: string;
  conceptId: string;
  title: string;
  difficulty: PyDifficulty;
  prompt: string;
  examples: { input: string; output: string }[];
  constraints: string[];
  hints: string[];
  approach: string;
  starter: string;
  solution: string;
  tests: { args: unknown[]; expected: unknown }[];
};

export type PyModule = { id: string; title: string; blurb: string };

export const pythonModules = course.modules as PyModule[];
export const pythonConcepts = course.concepts as PyConcept[];
export const pythonProblems = (course.problems as PyProblem[]).map((problem) => withMoreTests("py", problem));

export function pythonConceptById(id: string): PyConcept | undefined {
  return pythonConcepts.find((concept) => concept.id === id);
}

export function pythonProblemById(id: string): PyProblem | undefined {
  return pythonProblems.find((problem) => problem.id === id);
}

export function problemsForConcept(conceptId: string): PyProblem[] {
  return pythonProblems.filter((problem) => problem.conceptId === conceptId);
}
