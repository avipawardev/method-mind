import { assignmentProblems, topics } from "../data";
import { javascriptConcepts, problemsForJavascript } from "../data/javascript";
import { problemsForConcept, pythonConcepts } from "../data/python";

export type RewardInput = {
  solved: Record<string, { withHint: boolean }>;
  checks: string[];
  puzzles: string[];
  activity: Record<string, number>;
  dailyDone?: string[];
  reviewDone?: string[];
};

export type RewardBadge = {
  id: string;
  title: string;
  detail: string;
  earned: boolean;
};

export type RewardSnapshot = {
  marks: number;
  title: string;
  nextTitle: string | null;
  marksToNext: number;
  progress: number;
  badges: RewardBadge[];
  nextBadge: RewardBadge | null;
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

export type LessonSet = { checks: string[]; problems: string[] };

export function lessonSets(): { python: LessonSet[]; javascript: LessonSet[]; algorithms: LessonSet[] } {
  return {
    python: pythonConcepts.map((concept) => ({
      checks: concept.checks.map((check) => check.id),
      problems: problemsForConcept(concept.id).map((problem) => problem.id),
    })),
    javascript: javascriptConcepts.map((concept) => ({
      checks: concept.checks.map((check) => check.id),
      problems: problemsForJavascript(concept.id).map((problem) => problem.id),
    })),
    algorithms: topics
      .filter((topic) => topic.sheet === "patterns")
      .map((topic) => ({
        checks: topic.checks.map((check) => check.id),
        problems: assignmentProblems(topic.id).map((problem) => problem.id),
      })),
  };
}

export function finishedLessons(sets: LessonSet[], checks: string[], solved: Record<string, { withHint: boolean }>): number {
  const passed = new Set(checks);
  return sets.filter((set) => {
    const questionsDone = set.checks.every((id) => passed.has(id));
    const workDone = set.problems.every((id) => solved[id]);
    return set.checks.length + set.problems.length > 0 && questionsDone && workDone;
  }).length;
}

function longestStreak(activity: Record<string, number>): number {
  const days = Object.keys(activity)
    .filter((day) => activity[day] > 0)
    .sort();
  let best = 0;
  let run = 0;
  let previous: number | null = null;
  for (const day of days) {
    const [year, month, date] = day.split("-").map(Number);
    const current = Date.UTC(year ?? 0, (month ?? 1) - 1, date ?? 1) / 86400000;
    if (previous !== null) run = current - previous === 1 ? run + 1 : 1;
    else run = 1;
    if (run > best) best = run;
    previous = current;
  }
  return best;
}

export function rewardsFor(input: RewardInput): RewardSnapshot {
  const solved = Object.values(input.solved);
  const clean = solved.filter((item) => !item.withHint).length;
  const hinted = solved.length - clean;
  const sets = lessonSets();
  const pythonLessons = finishedLessons(sets.python, input.checks, input.solved);
  const javascriptLessons = finishedLessons(sets.javascript, input.checks, input.solved);
  const algorithmLessons = finishedLessons(sets.algorithms, input.checks, input.solved);
  const lessons = pythonLessons + javascriptLessons + algorithmLessons;
  const dailyDone = "dailyDone" in input && Array.isArray(input.dailyDone) ? input.dailyDone.length : 0;
  const reviewDone = "reviewDone" in input && Array.isArray(input.reviewDone) ? input.reviewDone.length : 0;
  const marks = input.checks.length * 10 + clean * 25 + hinted * 15 + input.puzzles.length * 15 + lessons * 40 + dailyDone * 5 + reviewDone * 8;
  const current = { title: titleFor(marks), at: [...ladder].reverse().find((step) => marks >= step.at)?.at ?? 0 };
  const upcoming = ladder.find((step) => step.at > marks) ?? null;
  const span = upcoming ? upcoming.at - (current?.at ?? 0) : 1;
  const badges: RewardBadge[] = [
    { id: "question", title: "First question", detail: "Pass one question.", earned: input.checks.length >= 1 },
    { id: "solution", title: "First solution", detail: "Solve one assignment.", earned: solved.length >= 1 },
    { id: "five-questions", title: "Five questions", detail: "Pass five questions.", earned: input.checks.length >= 5 },
    { id: "five-solutions", title: "Five solutions", detail: "Solve five assignments.", earned: solved.length >= 5 },
    { id: "clean", title: "Clean solve", detail: "Solve one assignment without a hint.", earned: clean >= 1 },
    { id: "lesson", title: "Session done", detail: "Finish every question and assignment in one session.", earned: lessons >= 1 },
    { id: "three-lessons", title: "Three sessions", detail: "Finish three sessions.", earned: lessons >= 3 },
    { id: "both", title: "Both languages", detail: "Finish one Python session and one JavaScript session.", earned: pythonLessons >= 1 && javascriptLessons >= 1 },
    { id: "puzzle", title: "Puzzle", detail: "Solve one puzzle.", earned: input.puzzles.length >= 1 },
    { id: "week", title: "Week of work", detail: "Reach a 7-day streak.", earned: longestStreak(input.activity) >= 7 },
    { id: "twenty", title: "Twenty solutions", detail: "Solve twenty assignments.", earned: solved.length >= 20 },
    { id: "method", title: "Method", detail: "Earn 900 marks.", earned: marks >= 900 },
  ];
  return {
    marks,
    title: current?.title ?? "Curious",
    nextTitle: upcoming?.title ?? null,
    marksToNext: upcoming ? upcoming.at - marks : 0,
    progress: upcoming ? Math.min(1, (marks - (current?.at ?? 0)) / span) : 1,
    badges,
    nextBadge: badges.find((badge) => !badge.earned) ?? null,
  };
}
