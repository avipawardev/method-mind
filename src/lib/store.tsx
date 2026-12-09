import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useAuth, type SaveResult } from "./auth";
import { isLang } from "./languages";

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

function maxCounts(left: Record<string, number>, right: Record<string, number>): Record<string, number> {
  const out: Record<string, number> = { ...left };
  for (const [key, count] of Object.entries(right)) out[key] = Math.max(out[key] ?? 0, count);
  return out;
}

function unionSolved(left: Record<string, Solved>, right: Record<string, Solved>): Record<string, Solved> {
  const out: Record<string, Solved> = { ...left };
  for (const [id, row] of Object.entries(right)) {
    const prior = out[id];
    if (!prior) out[id] = row;
    else out[id] = { at: prior.at < row.at ? prior.at : row.at, withHint: prior.withHint || row.withHint };
  }
  return out;
}

function mergeSubmissions(
  remote: Record<string, Submission>,
  local: Record<string, Submission>,
  preferLocal: boolean,
): Record<string, Submission> {
  const ids = new Set([...Object.keys(remote), ...Object.keys(local)]);
  const out: Record<string, Submission> = {};
  for (const id of ids) {
    const saved = remote[id];
    const here = local[id];
    if (!saved || !here) {
      const chosen = here ?? saved;
      if (chosen) out[id] = chosen;
      continue;
    }
    if (saved.at === here.at) out[id] = preferLocal ? here : saved;
    else out[id] = saved.at > here.at ? saved : here;
  }
  return out;
}

function mergeProgress(
  remote: ProgressState,
  local: ProgressState,
  options: { keepRemoteTheme: boolean; preferLocal: boolean },
): ProgressState {
  const { keepRemoteTheme, preferLocal } = options;
  const overlay = <T,>(saved: Record<string, T>, here: Record<string, T>) => (preferLocal ? { ...saved, ...here } : { ...here, ...saved });
  const sandbox = preferLocal && local.sandbox !== starterSandbox
    ? local.sandbox
    : remote.sandbox !== starterSandbox
      ? remote.sandbox
      : local.sandbox;
  const pythonPad = preferLocal && local.pythonPad !== starterPython
    ? local.pythonPad
    : remote.pythonPad !== starterPython
      ? remote.pythonPad
      : local.pythonPad;
  return {
    name: (preferLocal ? local.name.trim() || remote.name : remote.name.trim() || local.name).trim(),
    theme: keepRemoteTheme ? remote.theme : local.theme,
    solved: unionSolved(remote.solved, local.solved),
    hints: maxCounts(remote.hints, local.hints),
    notes: overlay(remote.notes, local.notes),
    drafts: overlay(remote.drafts, local.drafts),
    bookmarks: [...new Set([...remote.bookmarks, ...local.bookmarks])],
    flags: [...new Set([...remote.flags, ...local.flags])],
    checks: [...new Set([...remote.checks, ...local.checks])],
    puzzles: [...new Set([...remote.puzzles, ...local.puzzles])],
    watched: [...new Set([...remote.watched, ...local.watched])],
    tried: [...new Set([...remote.tried, ...local.tried])],
    picks: overlay(remote.picks, local.picks),
    langs: overlay(remote.langs, local.langs),
    submissions: mergeSubmissions(remote.submissions, local.submissions, preferLocal),
    activity: maxCounts(remote.activity, local.activity),
    sandbox,
    pythonPad,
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
  const holdSave = useRef(false);
  const reconciling = useRef(false);
  const seenUser = useRef<string | null>(null);
  const timer = useRef<number | null>(null);
  const abortRef = useRef<AbortController>(new AbortController());
  const saveRef = useRef(auth.saveProgress);
  const loadRef = useRef(auth.loadProgress);
  const adoptRef = useRef<(local: ProgressState) => Promise<void>>(async () => {});

  useEffect(() => {
    stateRef.current = state;
    saveRef.current = auth.saveProgress;
    loadRef.current = auth.loadProgress;
    adoptRef.current = async (local: ProgressState) => {
      if (reconciling.current) return;
      reconciling.current = true;
      try {
        const loaded = await loadRef.current();
        if (!loaded.ok) return;
        const remote = loaded.state ?? empty();
        const merged = mergeProgress(remote, local, { keepRemoteTheme: false, preferLocal: true });
        const rev = loaded.rev + 1;
        if (rev > 1_000_000_000) return;
        const result = await saveRef.current(merged, rev);
        if (!result.ok || result.stale) return;
        const storedRev = result.rev ?? rev;
        const stored = result.state ?? merged;
        localStorage.setItem(REV_KEY, String(storedRev));
        localStorage.setItem(ACK_KEY, String(storedRev));
        localStorage.setItem(KEY, JSON.stringify(stored));
        skipSave.current = true;
        stateRef.current = stored;
        setState(stored);
      } finally {
        reconciling.current = false;
      }
    };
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
    auth.registerFlush(async () => {
      if (!seenUser.current) return;
      if (timer.current !== null) {
        window.clearTimeout(timer.current);
        timer.current = null;
      }
      const rev = Number(localStorage.getItem(REV_KEY) ?? "0");
      if (rev <= Number(localStorage.getItem(ACK_KEY) ?? "0")) return;
      const result = await saveRef.current(stateRef.current, rev);
      if (result.ok && !result.stale) {
        const storedRev = result.rev ?? rev;
        localStorage.setItem(ACK_KEY, String(storedRev));
        if (result.state) {
          localStorage.setItem(KEY, JSON.stringify(result.state));
          stateRef.current = result.state;
        }
        return;
      }
      if (result.ok && result.stale) await adoptRef.current(stateRef.current);
    });
  }, [auth.registerFlush, auth.user]);

  useEffect(() => {
    document.documentElement.dataset.theme = state.theme;
    localStorage.setItem(THEME_KEY, state.theme);
  }, [state.theme]);

  useEffect(() => {
    if (!auth.ready) return;
    let cancel = false;
    if (!auth.user) {
      if (seenUser.current) {
        const rev = Number(localStorage.getItem(REV_KEY) ?? "0");
        const ack = Number(localStorage.getItem(ACK_KEY) ?? "0");
        if (rev <= ack) localStorage.removeItem(KEY);
        localStorage.setItem(OWNER_KEY, seenUser.current);
      }
      seenUser.current = null;
      holdSave.current = false;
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
        const local = load();
        holdSave.current = true;
        if (localStorage.getItem(OWNER_KEY) === userId && hasWork(local)) {
          skipSave.current = true;
          setState(local.name.trim() ? local : { ...local, name: accountName });
        }
        setReady(true);
        return;
      }
      holdSave.current = false;
      const local = load();
      const owner = localStorage.getItem(OWNER_KEY);
      const remote = loaded.state ?? empty();
      const unsynced =
        owner === userId && Number(localStorage.getItem(REV_KEY) ?? "0") > Number(localStorage.getItem(ACK_KEY) ?? "0");
      const legacy = !owner && hasWork(local);
      let next =
        unsynced || legacy
          ? mergeProgress(remote, local, { keepRemoteTheme: loaded.state !== null && !unsynced, preferLocal: true })
          : remote;
      if (!next.name.trim() && accountName) next = { ...next, name: accountName };
      const shouldSave = legacy || unsynced || loaded.state === null;
      const rev = shouldSave ? loaded.rev + 1 : loaded.rev;
      localStorage.setItem(REV_KEY, String(rev));
      let saved = !shouldSave;
      if (shouldSave) {
        const result = await saveRef.current(next, rev);
        if (cancel || seenUser.current !== userId) return;
        if (result.ok && !result.stale) {
          saved = true;
          if (result.state) next = result.state;
        }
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
    if (holdSave.current && !hasWork(state)) return;
    localStorage.setItem(KEY, JSON.stringify(state));
    if (skipSave.current) {
      skipSave.current = false;
      return;
    }
    const rev = Number(localStorage.getItem(REV_KEY) ?? "0") + 1;
    localStorage.setItem(REV_KEY, String(rev));
    if (holdSave.current) return;
    if (timer.current !== null) window.clearTimeout(timer.current);
    abortRef.current.abort();
    abortRef.current = new AbortController();
    const signal = abortRef.current.signal;
    const snapshot = state;
    const noteSave = (result: SaveResult) => {
      if (!result.ok) return;
      if (result.stale) {
        void adoptRef.current(snapshot);
        return;
      }
      const storedRev = result.rev ?? rev;
      const acked = Number(localStorage.getItem(ACK_KEY) ?? "0");
      if (storedRev > acked) localStorage.setItem(ACK_KEY, String(storedRev));
      if (!result.state || stateRef.current !== snapshot) return;
      if (JSON.stringify(result.state) === JSON.stringify(snapshot)) return;
      localStorage.setItem(KEY, JSON.stringify(result.state));
      localStorage.setItem(REV_KEY, String(storedRev));
      skipSave.current = true;
      stateRef.current = result.state;
      setState(result.state);
    };
    timer.current = window.setTimeout(() => {
      timer.current = null;
      void saveRef.current(snapshot, rev, signal).then((result) => {
        if (signal.aborted) return;
        noteSave(result);
      });
    }, 400);
    return () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    };
  }, [state, ready, auth.user]);

  useEffect(() => {
    const flush = () => {
      if (!auth.user || skipSave.current || holdSave.current) return;
      if (timer.current !== null) {
        window.clearTimeout(timer.current);
        timer.current = null;
      }
      const rev = Number(localStorage.getItem(REV_KEY) ?? "0");
      if (rev <= Number(localStorage.getItem(ACK_KEY) ?? "0")) return;
      const snapshot = stateRef.current;
      void saveRef.current(snapshot, rev).then((result) => {
        if (!result.ok) return;
        if (result.stale) {
          void adoptRef.current(snapshot);
          return;
        }
        const storedRev = result.rev ?? rev;
        const acked = Number(localStorage.getItem(ACK_KEY) ?? "0");
        if (storedRev > acked) localStorage.setItem(ACK_KEY, String(storedRev));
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
      setLang: (id, language) =>
        setState((current) => (isLang(language) ? { ...current, langs: { ...current.langs, [id]: language } } : current)),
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
