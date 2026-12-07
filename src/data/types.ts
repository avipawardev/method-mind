export type SheetId = "foundations" | "logic" | "patterns" | "core";

export type Difficulty = "easy" | "medium" | "hard";

export type Section = {
  h: string;
  p: string[];
  code?: string;
  also?: { language: string; code: string };
  table?: { headers: string[]; rows: string[][] };
};

export type Check = {
  id: string;
  q: string;
  choices: string[];
  answer: number;
  why: string;
};

export type Topic = {
  id: string;
  sheet: SheetId;
  group: string;
  order: number;
  title: string;
  summary: string;
  cue: string;
  minutes: number;
  sections: Section[];
  checks: Check[];
};

export type Example = { input: string; output: string; note?: string };

export type ProblemLinks = {
  leetcode?: string;
  youtube?: string;
  gfg?: string;
};

export type CodeProblem = {
  kind: "code";
  id: string;
  topicId: string;
  title: string;
  difficulty: Difficulty;
  sprint?: number;
  sheetOrder?: number;
  /** Short practice for the lesson. Stays off the sheet. */
  confidence?: boolean;
  confidenceOrder?: number;
  links?: ProblemLinks;
  blurb: string;
  prompt: string;
  examples: Example[];
  constraints: string[];
  hints: string[];
  approach: string;
  starter: string;
  solution: string;
  tests: { args: unknown[]; expected: unknown }[];
};

export type QuizProblem = {
  kind: "quiz";
  id: string;
  topicId: string;
  title: string;
  difficulty: Difficulty;
  blurb: string;
  prompt: string;
  code?: string;
  choices: string[];
  answer: number;
  why: string;
};

export type Problem = CodeProblem | QuizProblem;

export type StudyArea = "domain" | "aptitude";

export type Reading = {
  id: string;
  area: StudyArea;
  title: string;
  kicker: string;
  summary: string;
  minutes: number;
  sections: Section[];
  checks: Check[];
};

export type Puzzle = {
  id: string;
  title: string;
  minutes: number;
  prompt: string;
  scene: string;
  choices: string[];
  answer: number;
  explanation: string[];
};

export type CourseCard = {
  id: string;
  title: string;
  status: "Open now" | "Reading room open" | "Planned";
  text: string;
  href?: string;
  points: string[];
};
