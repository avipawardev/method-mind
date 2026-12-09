import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useAuth } from "./auth";

export type Solved = { at: string; withHint: boolean };

export type Submission = {
  code: string;
  language: string;
  at: string;
  passed: boolean;
  correct: number;
  total: number;
  results: { ok: boolean; expected: unknown; got?: unknown; error?: string; printed?: string }[];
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
const THEME_KEY = "keystone-theme";
const OWNER_KEY = "keystone-owner";
const REV_KEY = "keystone-rev";
const ACK_KEY = "keystone-ack";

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

function initialTheme(): "dark" | "light" {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") return saved;
    const raw = localStorage.getItem(KEY);
    if (!raw) return "dark";
    const parsed = JSON.parse(raw) as { theme?: string };
    return parsed.theme === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

function hasWork(state: ProgressState): boolean {
  return (
    state.name.trim() !== "" ||
    Object.keys(state.solved).length > 0 ||
    Object.keys(state.notes).length > 0 ||
    Object.keys(state.drafts).length > 0 ||
    Object.keys(state.submissions).length > 0 ||
    Object.keys(state.picks).length > 0 ||
    Object.keys(state.activity).length > 0 ||
    state.bookmarks.length > 0 ||
    state.flags.length > 0 ||
    state.checks.length > 0 ||
    state.puzzles.length > 0 ||
    state.watched.length > 0 ||
    state.tried.length > 0 ||
    state.sandbox !== starterSandbox ||
    state.pythonPad !== starterPython
  );
}

function mergeProgress(remote: ProgressState, local: ProgressState, keepRemoteTheme: boolean): ProgressState {
  const activity: Record<string, number> = { ...local.activity };
  for (const [day, count] of Object.entries(remote.activity)) activity[day] = Math.max(activity[day] ?? 0, count);
  return {
    ...remote,
    name: remote.name.trim() || local.name,
    theme: keepRemoteTheme ? remote.theme : local.theme,
    solved: { ...local.solved, ...remote.solved },
    hints: { ...local.hints, ...remote.hints },
    notes: { ...local.notes, ...remote.notes },
    drafts: { ...local.drafts, ...remote.drafts },
    bookmarks: [...new Set([...local.bookmarks, ...remote.bookmarks])],
    flags: [...new Set([...local.flags, ...remote.flags])],
    checks: [...new Set([...local.checks, ...remote.checks])],
    puzzles: [...new Set([...local.puzzles, ...remote.puzzles])],
    watched: [...new Set([...local.watched, ...remote.watched])],
    tried: [...new Set([...local.tried, ...remote.tried])],
    picks: { ...local.picks, ...remote.picks },
    langs: { ...local.langs, ...remote.langs },
    submissions: { ...local.submissions, ...remote.submissions },
    activity,
    sandbox: remote.sandbox !== starterSandbox ? remote.sandbox : local.sandbox,
    pythonPad: remote.pythonPad !== starterPython ? remote.pythonPad : local.pythonPad,
  };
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
  ready: boolean;
  loadError: string | null;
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
  gradeChecks: (rows: { id: string; index: number; correct: boolean }[]) => void;
  clearChoice: (id: string) => void;
  saveSubmission: (id: string, submission: Submission) => void;
  setLang: (id: string, language: string) => void;
  setSandbox: (code: string) => void;
  setPythonPad: (code: string) => void;
};

const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const auth = useAuth();
  const [state, setState] = useState<ProgressState>(() => ({ ...empty(), theme: initialTheme() }));
  const [ready, setReady] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const stateRef = useRef(state);
  const skipSave = useRef(true);
  const seenUser = useRef<string | null>(null);
  const timer = useRef<number | null>(null);
  const abortRef = useRef<AbortController>(new AbortController());
  const saveRef = useRef(auth.saveProgress);
  const loadRef = useRef(auth.loadProgress);

  useEffect(() => {
    stateRef.current = state;
    saveRef.current = auth.saveProgress;
    loadRef.current = auth.loadProgress;
  }, [auth.loadProgress, auth.saveProgress, state]);

  useEffect(() => {
    auth.registerCancel(() => {
      if (timer.current !== null) window.clearTimeout(timer.current);
      timer.current = null;
      abortRef.current.abort();
      abortRef.current = new AbortController();
    });
  }, [auth.registerCancel]);

  useEffect(() => {
    document.documentElement.dataset.theme = state.theme;
    localStorage.setItem(THEME_KEY, state.theme);
  }, [state.theme]);

  useEffect(() => {
    if (!auth.ready) return;
    let cancel = false;
    if (!auth.user) {
      if (seenUser.current) {
        localStorage.removeItem(KEY);
        localStorage.setItem(OWNER_KEY, seenUser.current);
      }
      seenUser.current = null;
      setLoadError(null);
      setState((current) => ({ ...empty(), theme: current.theme }));
      setReady(true);
      return;
    }
    const userId = auth.user.id;
    const accountName = auth.user.name;
    seenUser.current = userId;
    setReady(false);
    setLoadError(null);
    void (async () => {
      const loaded = await loadRef.current();
      if (cancel || seenUser.current !== userId) return;
      if (!loaded.ok) {
        if (!loaded.unauthorized) setLoadError("Couldn't load your progress. Try again in a moment.");
        setReady(true);
        return;
      }
      const local = load();
      const owner = localStorage.getItem(OWNER_KEY);
      const remote = loaded.state ?? empty();
      const unsynced =
        owner === userId && Number(localStorage.getItem(REV_KEY) ?? "0") > Number(localStorage.getItem(ACK_KEY) ?? "0");
      const legacy = !owner && hasWork(local);
      let next = unsynced ? local : legacy ? mergeProgress(remote, local, loaded.state !== null) : remote;
      if (!next.name.trim() && accountName) next = { ...next, name: accountName };
      const shouldSave = legacy || unsynced || loaded.state === null;
      const rev = shouldSave ? loaded.rev + 1 : loaded.rev;
      localStorage.setItem(REV_KEY, String(rev));
      let saved = !shouldSave;
      if (shouldSave) {
        saved = await saveRef.current(next, rev);
        if (cancel || seenUser.current !== userId) return;
      }
      if (saved) localStorage.setItem(ACK_KEY, String(rev));
      if (!shouldSave || saved) localStorage.setItem(OWNER_KEY, userId);
      localStorage.setItem(KEY, JSON.stringify(next));
      skipSave.current = saved;
      setState(next);
      setReady(true);
    })();
    return () => {
      cancel = true;
    };
  }, [auth.ready, auth.user]);

  useEffect(() => {
    if (!ready || !auth.user) return;
    localStorage.setItem(KEY, JSON.stringify(state));
    if (skipSave.current) {
      skipSave.current = false;
      return;
    }
    const rev = Number(localStorage.getItem(REV_KEY) ?? "0") + 1;
    localStorage.setItem(REV_KEY, String(rev));
    if (timer.current !== null) window.clearTimeout(timer.current);
    const signal = abortRef.current.signal;
    timer.current = window.setTimeout(() => {
      timer.current = null;
      void saveRef.current(stateRef.current, rev, signal).then((ok) => {
        if (!ok) return;
        const acked = Number(localStorage.getItem(ACK_KEY) ?? "0");
        if (rev > acked) localStorage.setItem(ACK_KEY, String(rev));
      });
    }, 400);
    return () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    };
  }, [state, ready, auth.user]);

  useEffect(() => {
    const flush = () => {
      if (!auth.user || skipSave.current) return;
      if (timer.current !== null) {
        window.clearTimeout(timer.current);
        timer.current = null;
      }
      const rev = Number(localStorage.getItem(REV_KEY) ?? "0");
      if (rev <= Number(localStorage.getItem(ACK_KEY) ?? "0")) return;
      void saveRef.current(stateRef.current, rev).then((ok) => {
        if (!ok) return;
        const acked = Number(localStorage.getItem(ACK_KEY) ?? "0");
        if (rev > acked) localStorage.setItem(ACK_KEY, String(rev));
      });
    };
    window.addEventListener("pagehide", flush);
    return () => window.removeEventListener("pagehide", flush);
  }, [auth.user]);

  const store = useMemo<Store>(() => {
    return {
      state,
      ready,
      loadError,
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
      gradeChecks: (rows) =>
        setState((current) => {
          const picks = { ...current.picks };
          let checks = current.checks;
          let tried = current.tried;
          let activity = current.activity;
          for (const row of rows) {
            picks[row.id] = row.index;
            if (!tried.includes(row.id)) tried = [...tried, row.id];
            const has = checks.includes(row.id);
            if (row.correct && !has) {
              checks = [...checks, row.id];
              activity = bump(activity);
            } else if (!row.correct && has) {
              checks = checks.filter((id) => id !== row.id);
            }
          }
          return { ...current, picks, checks, tried, activity };
        }),
      clearChoice: (id) =>
        setState((current) => {
          const picks = { ...current.picks };
          delete picks[id];
          return { ...current, picks, checks: current.checks.filter((item) => item !== id) };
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
  }, [state, ready, loadError]);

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
