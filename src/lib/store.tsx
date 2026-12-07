import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Solved = { at: string; withHint: boolean };

export type Submission = {
  code: string;
  language: string;
  at: string;
  passed: boolean;
  correct: number;
  total: number;
  results: { ok: boolean; expected: unknown; got?: unknown; error?: string }[];
};

export type ProgressState = {
  name: string;
  theme: "dark" | "light";
  solved: Record<string, Solved>;
  hints: Record<string, number>;
  notes: Record<string, string>;
  drafts: Record<string, string>;
  bookmarks: string[];
  flags: string[];
  checks: string[];
  puzzles: string[];
  watched: string[];
  tried: string[];
  picks: Record<string, number>;
  langs: Record<string, string>;
  submissions: Record<string, Submission>;
  activity: Record<string, number>;
  sandbox: string;
  pythonPad: string;
};

const KEY = "keystone-progress-v1";

const starterSandbox = `let language = "an idea with strict spelling";
let score = 10;
score = score + 5;
console.log(language);
console.log("score", score);

let total = 0;
for (let i = 1; i <= 5; i++) {
  total += i;
}
console.log("sum 1 through 5", total);
`;

const starterPython = `name = "Ada"
score = 10
score = score + 5
print(name)
print("score", score)

total = 0
for i in range(1, 6):
    total = total + i
print("sum 1 through 5", total)
`;

const empty = (): ProgressState => ({
  name: "",
  theme: "dark",
  solved: {},
  hints: {},
  notes: {},
  drafts: {},
  bookmarks: [],
  flags: [],
  checks: [],
  puzzles: [],
  watched: [],
  tried: [],
  picks: {},
  langs: {},
  submissions: {},
  activity: {},
  sandbox: starterSandbox,
  pythonPad: starterPython,
});

function load(): ProgressState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty();
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      ...empty(),
      ...parsed,
      solved: parsed.solved ?? {},
      hints: parsed.hints ?? {},
      notes: parsed.notes ?? {},
      drafts: parsed.drafts ?? {},
      bookmarks: parsed.bookmarks ?? [],
      flags: parsed.flags ?? [],
      checks: parsed.checks ?? [],
      puzzles: parsed.puzzles ?? [],
      watched: parsed.watched ?? [],
      tried: parsed.tried ?? [],
      picks: parsed.picks ?? {},
      langs: parsed.langs ?? {},
      submissions: parsed.submissions ?? {},
      activity: parsed.activity ?? {},
      sandbox: parsed.sandbox ?? starterSandbox,
      pythonPad: parsed.pythonPad ?? starterPython,
    };
  } catch {
    return empty();
  }
}

function today(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

function bump(activity: Record<string, number>): Record<string, number> {
  const day = today();
  return { ...activity, [day]: (activity[day] ?? 0) + 1 };
}

type Store = {
  state: ProgressState;
  setName: (name: string) => void;
  toggleTheme: () => void;
  markSolved: (id: string) => void;
  revealHint: (id: string) => void;
  setNote: (id: string, text: string) => void;
  setDraft: (id: string, text: string) => void;
  toggleBookmark: (id: string) => void;
  toggleFlag: (id: string) => void;
  passCheck: (id: string) => void;
  passPuzzle: (id: string) => void;
  markWatched: (id: string) => void;
  tryItem: (id: string) => void;
  pickChoice: (id: string, index: number, correct: boolean) => void;
  clearChoice: (id: string) => void;
  saveSubmission: (id: string, submission: Submission) => void;
  setLang: (id: string, language: string) => void;
  setSandbox: (code: string) => void;
  setPythonPad: (code: string) => void;
};

const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ProgressState>(load);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(state));
    document.documentElement.dataset.theme = state.theme;
  }, [state]);

  const store = useMemo<Store>(() => {
    return {
      state,
      setName: (name) => setState((current) => ({ ...current, name: name.trim() })),
      toggleTheme: () =>
        setState((current) => ({ ...current, theme: current.theme === "dark" ? "light" : "dark" })),
      markSolved: (id) =>
        setState((current) => {
          if (current.solved[id]) return current;
          return {
            ...current,
            solved: {
              ...current.solved,
              [id]: { at: new Date().toISOString(), withHint: (current.hints[id] ?? 0) > 0 },
            },
            activity: bump(current.activity),
          };
        }),
      revealHint: (id) =>
        setState((current) => ({
          ...current,
          hints: { ...current.hints, [id]: (current.hints[id] ?? 0) + 1 },
        })),
      setNote: (id, text) => setState((current) => ({ ...current, notes: { ...current.notes, [id]: text } })),
      setDraft: (id, text) => setState((current) => ({ ...current, drafts: { ...current.drafts, [id]: text } })),
      toggleBookmark: (id) =>
        setState((current) => ({
          ...current,
          bookmarks: current.bookmarks.includes(id)
            ? current.bookmarks.filter((item) => item !== id)
            : [...current.bookmarks, id],
        })),
      toggleFlag: (id) =>
        setState((current) => ({
          ...current,
          flags: current.flags.includes(id)
            ? current.flags.filter((item) => item !== id)
            : [...current.flags, id],
        })),
      passCheck: (id) =>
        setState((current) => {
          if (current.checks.includes(id)) return current;
          return { ...current, checks: [...current.checks, id], activity: bump(current.activity) };
        }),
      passPuzzle: (id) =>
        setState((current) => {
          if (current.puzzles.includes(id)) return current;
          return { ...current, puzzles: [...current.puzzles, id], activity: bump(current.activity) };
        }),
      markWatched: (id) =>
        setState((current) => {
          if (current.watched.includes(id)) return current;
          return { ...current, watched: [...current.watched, id], activity: bump(current.activity) };
        }),
      tryItem: (id) =>
        setState((current) => (current.tried.includes(id) ? current : { ...current, tried: [...current.tried, id] })),
      pickChoice: (id, index, correct) =>
        setState((current) => {
          const picks = { ...current.picks, [id]: index };
          const tried = current.tried.includes(id) ? current.tried : [...current.tried, id];
          if (!correct || current.checks.includes(id)) return { ...current, picks, tried };
          return { ...current, picks, tried, checks: [...current.checks, id], activity: bump(current.activity) };
        }),
      clearChoice: (id) =>
        setState((current) => {
          const picks = { ...current.picks };
          delete picks[id];
          return { ...current, picks };
        }),
      saveSubmission: (id, submission) =>
        setState((current) => {
          const tried = current.tried.includes(id) ? current.tried : [...current.tried, id];
          const already = Boolean(current.solved[id]);
          const solved =
            submission.passed && !already
              ? { ...current.solved, [id]: { at: submission.at, withHint: (current.hints[id] ?? 0) > 0 } }
              : current.solved;
          return {
            ...current,
            tried,
            solved,
            activity: submission.passed && !already ? bump(current.activity) : current.activity,
            submissions: { ...current.submissions, [id]: submission },
            drafts: { ...current.drafts, [`${id}:${submission.language}`]: submission.code },
          };
        }),
      setLang: (id, language) => setState((current) => ({ ...current, langs: { ...current.langs, [id]: language } })),
      setSandbox: (code) => setState((current) => ({ ...current, sandbox: code })),
      setPythonPad: (code) => setState((current) => ({ ...current, pythonPad: code })),
    };
  }, [state]);

  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}

export function useStore(): Store {
  const store = useContext(Ctx);
  if (!store) throw new Error("useStore must be used inside StoreProvider");
  return store;
}

export function streakEndingToday(activity: Record<string, number>): number {
  const cursor = new Date();
  const key = (date: Date) => {
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${date.getFullYear()}-${month}-${day}`;
  };
  if (!activity[key(cursor)]) {
    cursor.setDate(cursor.getDate() - 1);
    if (!activity[key(cursor)]) return 0;
  }
  let count = 0;
  while (activity[key(cursor)]) {
    count += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return count;
}

export function longestStreak(activity: Record<string, number>): number {
  const days = Object.keys(activity)
    .filter((day) => activity[day] > 0)
    .sort();
  let best = 0;
  let run = 0;
  let previous: number | null = null;
  for (const day of days) {
    const [year, month, date] = day.split("-").map(Number);
    const current = Date.UTC(year, month - 1, date) / 86400000;
    if (previous !== null) run = current - previous === 1 ? run + 1 : 1;
    else run = 1;
    if (run > best) best = run;
    previous = current;
  }
  return best;
}
