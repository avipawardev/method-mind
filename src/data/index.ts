import { problems as catalog } from "./problems";
import { patternArray } from "./patternArray";
import { patternBacktrack } from "./patternBacktrack";
import { patternGraphs } from "./patternGraphs";
import { patternDp } from "./patternDp";
import { patternGreedy } from "./patternGreedy";
import { patternHeap } from "./patternHeap";
import { patternLists } from "./patternLists";
import { patternTreeA } from "./patternTreeA";
import { patternTreeB } from "./patternTreeB";
import { patternQueue } from "./patternQueue";
import { patternRecursion } from "./patternRecursion";
import { patternSearch } from "./patternSearch";
import { patternStack } from "./patternStack";
import { patternStrings } from "./patternStrings";
import { applySheetMeta } from "./sheetMeta";
import { extraChecks, extraSections } from "./algoLessons";
import { patternConfidence } from "./patternConfidence";
import { twoPointerWarmups } from "./twoPointerWarmups";
import { slidingWindowWarmups } from "./slidingWindowWarmups";
import { sortWarmups } from "./sortWarmups";
import { stackWarmups } from "./stackWarmups";
import { monotonicStackTwo } from "./monotonicStackTwo";
import { queueIntro } from "./queueIntro";
import { queueTwo } from "./queueTwo";
import { groupInfo, topics as topicList } from "./topics";
import type { CodeProblem, Problem, SheetId, Topic } from "./types";
import { withMoreTests } from "./moreTests";

const listed: Problem[] = [
  ...catalog.map(applySheetMeta),
  ...patternArray,
  ...patternStrings,
  ...patternSearch,
  ...patternStack,
  ...patternQueue,
  ...patternRecursion,
  ...patternLists,
  ...patternTreeA,
  ...patternTreeB,
  ...patternGraphs,
  ...patternHeap,
  ...patternBacktrack,
  ...patternGreedy,
  ...patternDp,
  ...patternConfidence,
  ...twoPointerWarmups,
  ...slidingWindowWarmups,
  ...sortWarmups,
  ...stackWarmups,
  ...monotonicStackTwo,
  ...queueIntro,
  ...queueTwo,
];

export const problems: Problem[] = listed.map((problem) => (problem.kind === "code" ? withMoreTests("sheet", problem) : problem));

export const topics: Topic[] = topicList.map((topic) => ({
  ...topic,
  sections: [...topic.sections, ...(extraSections[topic.id] ?? [])],
  checks: [...topic.checks, ...(extraChecks[topic.id] ?? [])],
}));

export { groupInfo };
export { courses, domainOrder, puzzles, readings } from "./study";
export type * from "./types";

export const sheets: { id: SheetId; n: string; title: string; blurb: string }[] = [
  {
    id: "foundations",
    n: "1",
    title: "Foundations",
    blurb: "What a program is, then variables, decisions, loops, and functions.",
  },
  {
    id: "logic",
    n: "2",
    title: "Logic lab",
    blurb: "Predict the output, then write the tiny programs that make the prediction boring.",
  },
  {
    id: "patterns",
    n: "3",
    title: "Pattern sheet",
    blurb: "Name the shape first: two pointers, a window, a stack, a search.",
  },
  {
    id: "core",
    n: "4",
    title: "Core DSA",
    blurb: "Lists, hashing, trees, graphs, dynamic programming, and greedy choices.",
  },
];

export function topicById(id: string): Topic | undefined {
  return topics.find((topic) => topic.id === id);
}

export function onSheet(problem: Problem): boolean {
  return problem.kind !== "code" || problem.confidence !== true;
}

export function assignmentProblems(topicId: string): CodeProblem[] {
  const topic = topicById(topicId);
  if (!topic) return [];
  const coded = problems.filter((problem): problem is CodeProblem => problem.kind === "code" && problem.topicId === topicId);
  const warmups = coded
    .filter((problem) => problem.confidence)
    .sort((a, b) => (a.confidenceOrder ?? 0) - (b.confidenceOrder ?? 0));
  const own = problemsForTopic(topicId).filter((problem): problem is CodeProblem => problem.kind === "code");
  if (warmups.length > 0) return [...warmups, ...own];
  if (own.length >= 10) return own;
  const seen = new Set(own.map((problem) => problem.id));
  const related = topics
    .filter((item) => item.sheet === "patterns" && item.group === topic.group && item.id !== topic.id)
    .flatMap((item) => problemsForTopic(item.id).filter((problem): problem is CodeProblem => problem.kind === "code"))
    .filter((problem) => !seen.has(problem.id));
  return [...own, ...related].slice(0, 10);
}

export function problemsForTopic(topicId: string): Problem[] {
  return problems
    .filter((problem) => problem.topicId === topicId && onSheet(problem))
    .map((problem, index) => ({ problem, index }))
    .sort((a, b) => {
      const orderOf = (problem: Problem, index: number) =>
        problem.kind === "code" && problem.sheetOrder !== undefined ? problem.sheetOrder : 1000 + index;
      return orderOf(a.problem, a.index) - orderOf(b.problem, b.index);
    })
    .map((item) => item.problem);
}

export function problemById(id: string): Problem | undefined {
  return problems.find((problem) => problem.id === id);
}

export function sheetTopics(sheet: SheetId): Topic[] {
  return topics.filter((topic) => topic.sheet === sheet).sort((a, b) => a.order - b.order);
}

export function groupedTopics(sheet: SheetId): { key: string; title: string; blurb: string; topics: Topic[] }[] {
  const groups: { key: string; title: string; blurb: string; topics: Topic[] }[] = [];
  for (const topic of sheetTopics(sheet)) {
    let group = groups.find((item) => item.key === topic.group);
    if (!group) {
      const info = groupInfo[topic.group];
      group = { key: topic.group, title: info.title, blurb: info.blurb, topics: [] };
      groups.push(group);
    }
    group.topics.push(topic);
  }
  return groups;
}

export function sprintProblems(): Problem[] {
  return problems
    .filter((problem) => problem.kind === "code" && problem.sprint !== undefined)
    .sort((a, b) => {
      const left = a.kind === "code" ? a.sprint ?? 0 : 0;
      const right = b.kind === "code" ? b.sprint ?? 0 : 0;
      return left - right;
    });
}

export function nextTopic(topicId: string): Topic | undefined {
  const topic = topicById(topicId);
  if (!topic) return undefined;
  const same = sheetTopics(topic.sheet);
  const index = same.findIndex((item) => item.id === topicId);
  return index >= 0 && index < same.length - 1 ? same[index + 1] : undefined;
}

export function previousTopic(topicId: string): Topic | undefined {
  const topic = topicById(topicId);
  if (!topic) return undefined;
  const same = sheetTopics(topic.sheet);
  const index = same.findIndex((item) => item.id === topicId);
  return index > 0 ? same[index - 1] : undefined;
}

export const counts = {
  topics: topics.length,
  problems: problems.length,
  code: problems.filter((problem) => problem.kind === "code").length,
  sheets: sheets.length,
};
