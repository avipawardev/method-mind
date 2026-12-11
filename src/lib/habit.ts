import { onSheet, problems } from "../data";
import { readings } from "../data/study";
import type { Check } from "../data/types";

export function dayKey(date = new Date()): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

export function addDays(key: string, amount: number): string {
  const [year, month, day] = key.split("-").map(Number);
  return dayKey(new Date(year ?? 0, (month ?? 1) - 1, (day ?? 1) + amount));
}

export function weekKey(date = new Date()): string {
  const copy = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const weekday = copy.getDay() || 7;
  copy.setDate(copy.getDate() - weekday + 1);
  return dayKey(copy);
}

function seed(text: string): number {
  let value = 0;
  for (const char of text) value = (value * 31 + char.charCodeAt(0)) >>> 0;
  return value;
}

export function sheetProblems() {
  return problems.filter((problem) => problem.kind === "code" && onSheet(problem));
}

export function dailyChallenge(day = dayKey()) {
  const sheet = sheetProblems();
  const checks = readings.filter((reading) => reading.area === "aptitude").flatMap((reading) => reading.checks.map((check) => ({ ...check, topicId: reading.id, topic: reading.title })));
  const problem = sheet[seed(day) % Math.max(sheet.length, 1)];
  const check = checks[seed(`${day}-apt`) % Math.max(checks.length, 1)];
  return {
    problem,
    check: check as (Check & { topicId: string; topic: string }) | undefined,
    codeId: `d-${day}-code`,
    aptId: `d-${day}-apt`,
  };
}

export function aptitudeChecks() {
  return readings.filter((reading) => reading.area === "aptitude").flatMap((reading) =>
    reading.checks.map((check) => ({ ...check, topicId: reading.id, topic: reading.title })),
  );
}

export function mockQuestions(seedText: string, count: number) {
  const checks = aptitudeChecks();
  const start = seed(seedText) % Math.max(checks.length, 1);
  const picked = [];
  for (let index = 0; index < Math.min(count, checks.length); index += 1) {
    picked.push(checks[(start + index * 3) % checks.length]!);
  }
  return picked.filter((item, index, rows) => rows.findIndex((row) => row.id === item.id) === index).slice(0, count);
}

export function freezesToApply(activity: Record<string, number>, freezes: string[], today = dayKey()): string[] {
  const active = (day: string) => (activity[day] ?? 0) > 0 || freezes.includes(day);
  if (active(today)) {
    // Still allow yesterday to be saved if the student returns today after missing yesterday.
  }
  const missed: string[] = [];
  let cursor = addDays(today, -1);
  while (!active(cursor) && missed.length < 8) {
    missed.push(cursor);
    cursor = addDays(cursor, -1);
  }
  if (missed.length === 0 || !active(cursor)) return [];
  const month = today.slice(0, 7);
  const used = freezes.filter((day) => day.startsWith(month)).length;
  const left = Math.max(0, 2 - used);
  if (missed.length > left) return [];
  return missed.filter((day) => day.startsWith(month) || freezes.filter((item) => item.startsWith(day.slice(0, 7))).length < 2);
}

export function freezesLeft(freezes: string[], today = dayKey()): number {
  return Math.max(0, 2 - freezes.filter((day) => day.startsWith(today.slice(0, 7))).length);
}
