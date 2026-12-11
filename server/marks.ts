import { readFileSync } from "node:fs";
import { join } from "node:path";

type LessonSet = { checks: string[]; problems: string[] };

const lessonSets = JSON.parse(readFileSync(join(import.meta.dirname, "lessonSets.json"), "utf8")) as {
  python: LessonSet[];
  javascript: LessonSet[];
  algorithms: LessonSet[];
};

const ladder = [
  { title: "Curious", at: 0 },
  { title: "Builder", at: 50 },
  { title: "Solver", at: 150 },
  { title: "Practitioner", at: 400 },
  { title: "Method", at: 900 },
];

export function titleFor(marks: number): string {
  return [...ladder].reverse().find((step) => marks >= step.at)?.title ?? "Curious";
}

function finished(sets: LessonSet[], checks: Set<string>, solved: Record<string, { withHint?: boolean } | undefined>): number {
  return sets.filter((set) => {
    const questionsDone = set.checks.every((id) => checks.has(id));
    const workDone = set.problems.every((id) => solved[id]);
    return set.checks.length + set.problems.length > 0 && questionsDone && workDone;
  }).length;
}

export function marksFor(state: {
  solved?: Record<string, { withHint?: boolean }>;
  checks?: string[];
  puzzles?: string[];
  dailyDone?: string[];
  reviewDone?: string[];
} | undefined): number {
  if (!state) return 0;
  const solved = state.solved ?? {};
  const entries = Object.values(solved);
  const clean = entries.filter((item) => item && !item.withHint).length;
  const hinted = entries.length - clean;
  const checks = new Set(state.checks ?? []);
  const lessons =
    finished(lessonSets.python, checks, solved) +
    finished(lessonSets.javascript, checks, solved) +
    finished(lessonSets.algorithms, checks, solved);
  return (
    checks.size * 10 +
    clean * 25 +
    hinted * 15 +
    (state.puzzles?.length ?? 0) * 15 +
    lessons * 40 +
    (state.dailyDone?.length ?? 0) * 5 +
    (state.reviewDone?.length ?? 0) * 8
  );
}
