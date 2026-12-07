export type LangId = "python" | "javascript" | "typescript" | "java" | "cpp" | "c";

export const languageOptions: { id: LangId; label: string }[] = [
  { id: "python", label: "Python (3.14)" },
  { id: "javascript", label: "JavaScript" },
  { id: "typescript", label: "TypeScript (5.4)" },
  { id: "java", label: "Java" },
  { id: "cpp", label: "C++ (GCC)" },
  { id: "c", label: "C (GCC)" },
];

type Kind = "int" | "float" | "str" | "bool" | "list" | "dict" | "null";

function kindOf(value: unknown): Kind {
  if (value === null || value === undefined) return "null";
  if (typeof value === "string") return "str";
  if (typeof value === "boolean") return "bool";
  if (typeof value === "number") return Number.isInteger(value) ? "int" : "float";
  if (Array.isArray(value)) return "list";
  return "dict";
}

export function isLang(value: string | undefined): value is LangId {
  return value === "python" || value === "javascript" || value === "typescript" || value === "java" || value === "cpp" || value === "c";
}

export function sourceLanguage(starter: string): LangId {
  return /^\s*def\s+solve\s*\(/.test(starter) ? "python" : "javascript";
}

function paramsOf(starter: string): string[] {
  const match = starter.match(/(?:def|function)\s+solve\s*\(([^)]*)\)/);
  if (!match || !match[1].trim()) return [];
  return match[1]
    .split(",")
    .map((name) => name.split(":")[0]?.split("=")[0]?.trim() ?? "")
    .filter(Boolean);
}

type BoilerProblem = { starter: string; tests: { args: unknown[]; expected: unknown }[] };

export function boilerplate(problem: BoilerProblem, language: LangId): string {
  if (language === sourceLanguage(problem.starter)) return problem.starter;
  const names = paramsOf(problem.starter);
  if (language === "python") {
    return `def solve(${names.join(", ")}):\n    # write code here\n    return None\n`;
  }
  const sample = problem.tests[0]?.args ?? [];
  const expected = problem.tests[0]?.expected;
  const paramKinds = names.map((_, index) => kindOf(sample[index]));
  const returnKind = kindOf(expected);
  if (language === "javascript") {
    return `function solve(${names.join(", ")}) {\n  // write code here\n}\n`;
  }
  if (language === "typescript") {
    const args = names.map((name, index) => `${name}: ${tsType(paramKinds[index] ?? "null")}`).join(", ");
    return `function solve(${args}): ${tsType(returnKind)} {\n  // write code here\n  return ${tsZero(returnKind)};\n}\n`;
  }
  if (language === "java") {
    const args = names.map((name, index) => `${javaType(paramKinds[index] ?? "null")} ${name}`).join(", ");
    return `import java.util.*;\n\npublic class Solution {\n    public static ${javaType(returnKind)} solve(${args}) {\n        // write code here\n        return ${javaZero(returnKind)};\n    }\n}\n`;
  }
  if (language === "cpp") {
    const args = names.map((name, index) => `${cppType(paramKinds[index] ?? "null")} ${name}`).join(", ");
    return `#include <string>\n#include <vector>\n#include <map>\nusing namespace std;\n\n${cppType(returnKind)} solve(${args}) {\n    // write code here\n    return ${cppZero(returnKind)};\n}\n`;
  }
  const args = names.map((name, index) => `${cType(paramKinds[index] ?? "null")} ${name}`).join(", ");
  return `#include <stdio.h>\n#include <string.h>\n\n${cType(returnKind)} solve(${args}) {\n    /* write code here */\n    return ${cZero(returnKind)};\n}\n`;
}

function tsType(kind: Kind): string {
  if (kind === "int" || kind === "float") return "number";
  if (kind === "str") return "string";
  if (kind === "bool") return "boolean";
  if (kind === "list") return "unknown[]";
  if (kind === "dict") return "Record<string, unknown>";
  return "unknown";
}

function tsZero(kind: Kind): string {
  if (kind === "int" || kind === "float") return "0";
  if (kind === "str") return '""';
  if (kind === "bool") return "false";
  if (kind === "list") return "[]";
  if (kind === "dict") return "{}";
  return "null";
}

function javaType(kind: Kind): string {
  if (kind === "int") return "int";
  if (kind === "float") return "double";
  if (kind === "str") return "String";
  if (kind === "bool") return "boolean";
  if (kind === "list") return "List<Object>";
  if (kind === "dict") return "Map<String, Object>";
  return "Object";
}

function javaZero(kind: Kind): string {
  if (kind === "int" || kind === "float") return "0";
  if (kind === "str") return '""';
  if (kind === "bool") return "false";
  if (kind === "list") return "new ArrayList<>()";
  if (kind === "dict") return "new LinkedHashMap<>()";
  return "null";
}

function cppType(kind: Kind): string {
  if (kind === "int") return "int";
  if (kind === "float") return "double";
  if (kind === "str") return "string";
  if (kind === "bool") return "bool";
  if (kind === "list") return "vector<int>";
  return "int";
}

function cppZero(kind: Kind): string {
  if (kind === "str") return '""';
  if (kind === "bool") return "false";
  if (kind === "list") return "{}";
  return "0";
}

function cType(kind: Kind): string {
  if (kind === "str") return "const char*";
  if (kind === "bool") return "int";
  return "long long";
}

function cZero(kind: Kind): string {
  if (kind === "str") return '""';
  return "0";
}

export function starterFor(
  problem: { id: string; starter: string; tests: { args: unknown[]; expected: unknown }[] },
  language: LangId,
  drafts: Record<string, string>,
): string {
  const keyed = drafts[`${problem.id}:${language}`];
  if (keyed !== undefined) return keyed;
  if (language === sourceLanguage(problem.starter) && drafts[problem.id] !== undefined) return drafts[problem.id];
  return boilerplate(problem, language);
}

export function sampleInput(problem: { starter: string; tests: { args: unknown[] }[] }): string {
  const names = paramsOf(problem.starter);
  const test = problem.tests[0];
  if (!test) return "";
  if (names.length === 0) return JSON.stringify(test.args);
  return test.args.map((value, index) => `${names[index] ?? `arg${index + 1}`} = ${JSON.stringify(value)}`).join("\n");
}
