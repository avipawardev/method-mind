import type { Problem, ProblemLinks } from "./types";

export const links = (title: string, leetcode?: string): ProblemLinks => ({
  ...(leetcode ? { leetcode } : {}),
  youtube: `https://www.youtube.com/results?search_query=${encodeURIComponent(`${title} explained`)}`,
  gfg: `https://www.geeksforgeeks.org/search/?q=${encodeURIComponent(title)}`,
});

export const code = (partial: Omit<Extract<Problem, { kind: "code" }>, "kind">): Problem => ({
  kind: "code",
  ...partial,
});
