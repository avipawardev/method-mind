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

export const botStudents: RankStudent[] = [
  { username: "ananya_sharma", name: "Ananya Sharma", marks: 486, bot: true },
  { username: "rohan_mehta", name: "Rohan Mehta", marks: 451, bot: true },
  { username: "priya_nair", name: "Priya Nair", marks: 402, bot: true },
  { username: "arjun_deshmukh", name: "Arjun Deshmukh", marks: 368, bot: true },
  { username: "kavya_iyer", name: "Kavya Iyer", marks: 312, bot: true },
];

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
