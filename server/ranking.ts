import { marksFor, titleFor } from "./marks.ts";
import type { StoredProgress } from "./progress.ts";

export type RankStudent = {
  username: string;
  name: string;
  marks: number;
  bot: boolean;
  you?: boolean;
  userId?: string;
};

export type RankRow = RankStudent & {
  rank: number;
  title: string;
};

export function weekMarks(state: { solved?: Record<string, { at?: string; withHint?: boolean }>; dailyDone?: string[] } | undefined): number {
  if (!state) return 0;
  const now = new Date();
  const weekday = now.getDay() || 7;
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - weekday + 1);
  const startKey = `${start.getFullYear()}-${String(start.getMonth() + 1).padStart(2, "0")}-${String(start.getDate()).padStart(2, "0")}`;
  let marks = 0;
  for (const row of Object.values(state.solved ?? {})) {
    if (!row?.at || row.at.slice(0, 10) < startKey) continue;
    marks += row.withHint ? 15 : 25;
  }
  for (const id of state.dailyDone ?? []) {
    const day = id.slice(2, 12);
    if (day >= startKey) marks += 5;
  }
  return marks;
}

export function accountMarks(state: StoredProgress | undefined): number {
  return marksFor(state);
}

export function rankStudents(students: RankStudent[]): RankRow[] {
  const ordered = [...students].sort((a, b) => b.marks - a.marks || Number(a.bot) - Number(b.bot) || a.name.localeCompare(b.name));
  let rank = 0;
  let previous = -1;
  return ordered.map((student, index) => {
    if (student.marks !== previous) rank = index + 1;
    previous = student.marks;
    return { ...student, rank, title: titleFor(student.marks) };
  });
}
