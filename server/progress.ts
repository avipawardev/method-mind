import { stripControls } from "./http.ts";

const LANGS = new Set(["python", "javascript", "typescript", "java", "cpp", "c"]);
// HTML assignments record a page submission. "page" is stored progress, not a language the runner executes.
const SUBMISSION_LANGS = new Set([...LANGS, "page"]);
const MAX_CASES = 80;

export type StoredProgress = {
  name: string;
  theme: "dark" | "light";
  solved: Record<string, { at: string; withHint: boolean }>;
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
  submissions: Record<
    string,
    {
      code: string;
      language: string;
      at: string;
      passed: boolean;
      correct: number;
      total: number;
      results: { ok: boolean; expected: unknown; got?: unknown; error?: string; printed?: string }[];
    }
  >;
  activity: Record<string, number>;
  sandbox: string;
  pythonPad: string;
};

function record(value: unknown): Record<string, unknown> | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  return value as Record<string, unknown>;
}

function safeKey(key: string, max = 160): boolean {
  return key.length > 0 && key.length <= max && /^[A-Za-z0-9][A-Za-z0-9._:-]*$/.test(key);
}

function stringMap(value: unknown, maxKeys: number, maxLen: number): Record<string, string> | null {
  const source = record(value);
  if (!source) return null;
  const entries = Object.entries(source);
  if (entries.length > maxKeys) return null;
  const out: Record<string, string> = {};
  for (const [key, item] of entries) {
    if (!safeKey(key) || typeof item !== "string" || item.length > maxLen) return null;
    out[key] = item;
  }
  return out;
}

function idList(value: unknown, max: number): string[] | null {
  if (!Array.isArray(value) || value.length > max) return null;
  const out: string[] = [];
  for (const item of value) {
    if (typeof item !== "string" || !safeKey(item, 120)) return null;
    out.push(item);
  }
  return out;
}

function countMap(value: unknown, maxKeys: number, maxValue: number, keyOk: (key: string) => boolean): Record<string, number> | null {
  const source = record(value);
  if (!source) return null;
  const entries = Object.entries(source);
  if (entries.length > maxKeys) return null;
  const out: Record<string, number> = {};
  for (const [key, item] of entries) {
    if (!keyOk(key) || typeof item !== "number" || !Number.isFinite(item) || item < 0 || item > maxValue) return null;
    out[key] = Math.floor(item);
  }
  return out;
}

export function parseProgress(input: unknown): { ok: true; state: StoredProgress } | { ok: false } {
  const source = record(input);
  if (!source) return { ok: false };
  if (typeof source.name !== "string" || source.name.length > 80) return { ok: false };
  if (source.theme !== "dark" && source.theme !== "light") return { ok: false };
  if (typeof source.sandbox !== "string" || source.sandbox.length > 100_000) return { ok: false };
  if (typeof source.pythonPad !== "string" || source.pythonPad.length > 100_000) return { ok: false };

  const solvedSource = record(source.solved);
  if (!solvedSource || Object.keys(solvedSource).length > 5000) return { ok: false };
  const solved: StoredProgress["solved"] = {};
  for (const [key, item] of Object.entries(solvedSource)) {
    const row = record(item);
    if (!safeKey(key, 120) || !row || typeof row.at !== "string" || row.at.length > 40 || typeof row.withHint !== "boolean") {
      return { ok: false };
    }
    solved[key] = { at: row.at, withHint: row.withHint };
  }

  const hints = countMap(source.hints, 5000, 1000, (key) => safeKey(key, 120));
  const picks = countMap(source.picks, 5000, 50, (key) => safeKey(key, 120));
  const activity = countMap(source.activity, 4000, 100_000, (key) => /^\d{4}-\d{2}-\d{2}$/.test(key));
  const notes = stringMap(source.notes, 2000, 20_000);
  const drafts = stringMap(source.drafts, 4000, 60_000);
  const bookmarks = idList(source.bookmarks, 5000);
  const flags = idList(source.flags, 5000);
  const checks = idList(source.checks, 5000);
  const puzzles = idList(source.puzzles, 5000);
  const watched = idList(source.watched, 5000);
  const tried = idList(source.tried, 5000);
  if (!hints || !picks || !activity || !notes || !drafts || !bookmarks || !flags || !checks || !puzzles || !watched || !tried) {
    return { ok: false };
  }

  const langSource = record(source.langs);
  if (!langSource || Object.keys(langSource).length > 5000) return { ok: false };
  const langs: Record<string, string> = {};
  for (const [key, item] of Object.entries(langSource)) {
    if (!safeKey(key, 120) || typeof item !== "string" || !LANGS.has(item)) return { ok: false };
    langs[key] = item;
  }

  const submissionSource = record(source.submissions);
  if (!submissionSource || Object.keys(submissionSource).length > 4000) return { ok: false };
  const submissions: StoredProgress["submissions"] = {};
  for (const [key, item] of Object.entries(submissionSource)) {
    const row = record(item);
    if (!safeKey(key, 120) || !row) return { ok: false };
    if (typeof row.code !== "string" || row.code.length > 60_000) return { ok: false };
    if (typeof row.language !== "string" || !SUBMISSION_LANGS.has(row.language)) return { ok: false };
    if (typeof row.at !== "string" || row.at.length > 40) return { ok: false };
    if (typeof row.passed !== "boolean") return { ok: false };
    if (typeof row.correct !== "number" || typeof row.total !== "number") return { ok: false };
    if (!Number.isFinite(row.correct) || !Number.isFinite(row.total) || row.correct < 0 || row.total < 0 || row.total > MAX_CASES) {
      return { ok: false };
    }
    if (!Array.isArray(row.results) || row.results.length > MAX_CASES) return { ok: false };
    const results: StoredProgress["submissions"][string]["results"] = [];
    for (const result of row.results) {
      const entry = record(result);
      if (!entry || typeof entry.ok !== "boolean") return { ok: false };
      const next: StoredProgress["submissions"][string]["results"][number] = { ok: entry.ok, expected: entry.expected ?? null };
      if ("got" in entry) next.got = entry.got;
      if (entry.error !== undefined) {
        if (typeof entry.error !== "string" || entry.error.length > 2000) return { ok: false };
        next.error = entry.error;
      }
      if (entry.printed !== undefined) {
        if (typeof entry.printed !== "string" || entry.printed.length > 20_000) return { ok: false };
        next.printed = entry.printed;
      }
      results.push(next);
    }
    submissions[key] = {
      code: row.code,
      language: row.language,
      at: row.at,
      passed: row.passed,
      correct: Math.floor(row.correct),
      total: Math.floor(row.total),
      results,
    };
  }

  return {
    ok: true,
    state: {
      name: stripControls(source.name).trim(),
      theme: source.theme,
      solved,
      hints,
      notes,
      drafts,
      bookmarks,
      flags,
      checks,
      puzzles,
      watched,
      tried,
      picks,
      langs,
      submissions,
      activity,
      sandbox: source.sandbox,
      pythonPad: source.pythonPad,
    },
  };
}

export function hasSavedWork(state: StoredProgress): boolean {
  return (
    Object.keys(state.solved).length > 0 ||
    Object.keys(state.hints).length > 0 ||
    Object.keys(state.notes).length > 0 ||
    Object.keys(state.drafts).length > 0 ||
    Object.keys(state.submissions).length > 0 ||
    Object.keys(state.picks).length > 0 ||
    Object.keys(state.langs).length > 0 ||
    Object.keys(state.activity).length > 0 ||
    state.bookmarks.length > 0 ||
    state.flags.length > 0 ||
    state.checks.length > 0 ||
    state.puzzles.length > 0 ||
    state.watched.length > 0 ||
    state.tried.length > 0
  );
}

function unionIds(left: string[], right: string[]): string[] {
  return [...new Set([...left, ...right])];
}

function maxCounts(left: Record<string, number>, right: Record<string, number>): Record<string, number> {
  const out: Record<string, number> = { ...left };
  for (const [key, count] of Object.entries(right)) out[key] = Math.max(out[key] ?? 0, count);
  return out;
}

function unionSolved(left: StoredProgress["solved"], right: StoredProgress["solved"]): StoredProgress["solved"] {
  const out: StoredProgress["solved"] = { ...left };
  for (const [id, row] of Object.entries(right)) {
    const prior = out[id];
    if (!prior) out[id] = row;
    else out[id] = { at: prior.at < row.at ? prior.at : row.at, withHint: prior.withHint || row.withHint };
  }
  return out;
}

function mergeSubmissions(
  existing: StoredProgress["submissions"],
  incoming: StoredProgress["submissions"],
): StoredProgress["submissions"] {
  const out: StoredProgress["submissions"] = { ...existing };
  for (const [id, row] of Object.entries(incoming)) {
    const prior = out[id];
    if (!prior || row.at >= prior.at) out[id] = row;
  }
  return out;
}

/** Keep work already stored for this student. A newer save can add to it and can update answers, notes, and code. */
export function mergeStored(existing: StoredProgress, incoming: StoredProgress): StoredProgress {
  return {
    ...incoming,
    name: incoming.name || existing.name,
    solved: unionSolved(existing.solved, incoming.solved),
    hints: maxCounts(existing.hints, incoming.hints),
    notes: { ...existing.notes, ...incoming.notes },
    drafts: { ...existing.drafts, ...incoming.drafts },
    puzzles: unionIds(existing.puzzles, incoming.puzzles),
    watched: unionIds(existing.watched, incoming.watched),
    tried: unionIds(existing.tried, incoming.tried),
    langs: { ...existing.langs, ...incoming.langs },
    submissions: mergeSubmissions(existing.submissions, incoming.submissions),
    activity: maxCounts(existing.activity, incoming.activity),
  };
}
