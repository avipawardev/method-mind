import { useState, type ReactNode } from "react";
import type { JsProblem, PageCheck } from "../data/javascript";

export type StatementSample = {
  input: string;
  output: string;
  explanation: string[];
};

export type Statement = {
  objective: string;
  task: string;
  inputFormat: string;
  inputPoints: string[];
  constraints: string[];
  outputFormat: string;
  samples: StatementSample[];
  hints: string[];
};

type CodeStatement = {
  prompt: string;
  starter: string;
  examples: { input: string; output: string; note?: string }[];
  constraints: string[];
  hints?: string[];
  approach?: string;
  tests: { args: unknown[]; expected: unknown }[];
};

function show(value: unknown): string {
  if (typeof value === "undefined") return "undefined";
  if (typeof value === "string") return JSON.stringify(value);
  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
}

function paramNames(starter: string): string[] {
  const match = /(?:def|function)\s+solve\s*\(([^)]*)\)/.exec(starter);
  if (!match?.[1].trim()) return [];
  return match[1]
    .split(",")
    .map((name) => name.split(":")[0]?.split("=")[0]?.trim() ?? "")
    .filter(Boolean);
}

function escapeReg(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function decorate(part: string, words: string[]): string {
  const names = words.filter((word) => /^[A-Za-z_$][\w$]*$/.test(word));
  const named = names.length > 0 ? `|${names.map(escapeReg).join("|")}` : "";
  const pattern = new RegExp(`\\bsolve\\([^)\\n]*\\)|\\b(?:index\\.html|style\\.css|script\\.js|console\\.log${named})\\b(?:\\[[^\\]\\n]{0,40}\\])?|#[A-Za-z_][\\w-]*`, "g");
  return part.replace(pattern, (token) => `\`${token}\``);
}

export function tickWords(text: string, words: string[] = []): string {
  return text
    .split(/(`[^`]*`)/g)
    .map((part) => (part.startsWith("`") ? part : decorate(part, words)))
    .join("");
}

function codeKind(token: string): string {
  if (/^#[A-Za-z_][\w-]*$/.test(token)) return "";
  if (/^[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*$/.test(token)) return "";
  return "literal";
}

function Rich({ text }: { text: string }) {
  const parts = text.split(/(`[^`]*`)/g);
  return parts.map((part, index) => {
    if (!(part.startsWith("`") && part.endsWith("`") && part.length >= 2)) return <span key={index}>{part}</span>;
    const token = part.slice(1, -1);
    const kind = codeKind(token);
    return (
      <code key={index} className={kind || undefined}>
        {token}
      </code>
    );
  });
}

export function Marked({ text }: { text: string }) {
  return <Rich text={tickWords(text)} />;
}

function splitPrompt(prompt: string): { objective: string; task: string } {
  const clean = prompt.trim();
  const match = /^([\s\S]+?[.!?])\s+([\s\S]+)$/.exec(clean);
  if (!match?.[1] || !match[2]) return { objective: clean, task: "" };
  return { objective: match[1], task: match[2] };
}

function unique(lines: string[]): string[] {
  const seen = new Set<string>();
  return lines.filter((line) => {
    const clean = line.trim();
    if (!clean || seen.has(clean)) return false;
    seen.add(clean);
    return true;
  });
}

function returnLine(expected: unknown): string {
  if (typeof expected === "string") return `Return the string \`${expected}\`. The quotes in the sample output only mark that the value is a string.`;
  if (typeof expected === "number") return `Return the number \`${show(expected)}\`.${expected === 0 ? " Zero is a real answer. Do not replace it with another number." : ""}`;
  if (typeof expected === "boolean") return `Return \`${show(expected)}\`. ${expected ? "true" : "false"} is the whole answer.`;
  if (typeof expected === "undefined") return "Return `undefined` itself. Do not return the word undefined as text, and do not return null.";
  if (Array.isArray(expected) && expected.length === 0) return "Return an empty array, `[]`. Do not return null.";
  return `Return \`${show(expected)}\`.`;
}

function callLine(names: string[], args: unknown[]): string {
  if (args.length === 0) return "The function is called with no arguments, as `solve()`.";
  const pairs = args.map((arg, index) => `\`${names[index] ?? `arg${index + 1}`}\` = \`${show(arg)}\``);
  const joiner = pairs.length === 2 ? " and " : ", ";
  return `The function is called as \`solve(${args.map((arg) => show(arg)).join(", ")})\`. ${pairs.join(joiner)}.`;
}

function inputFormat(names: string[]): string {
  if (names.length === 0) return "The checker calls `solve` with no arguments. You do not read from the keyboard. Each sample below is one call.";
  if (names.length === 1) return `The checker calls \`solve\` with one argument, \`${names[0]}\`. You do not read from the keyboard. Each sample below is one call, and the sample input shows that argument.`;
  const listed = names.map((name) => `\`${name}\``).join(", ");
  return `The checker calls \`solve\` with ${names.length} arguments, in this order: ${listed}. You do not read from the keyboard. Each sample below is one call. The sample input lists the arguments in that same order.`;
}

export function statementForCode(problem: CodeStatement): Statement {
  const names = paramNames(problem.starter);
  const parts = splitPrompt(tickWords(problem.prompt, names));
  const expectsZero = problem.tests.some((test) => test.expected === 0 || test.args.includes(0));
  const expectsEmpty = problem.tests.some((test) => test.expected === "" || (Array.isArray(test.expected) && test.expected.length === 0) || test.args.some((arg) => arg === "" || (Array.isArray(arg) && arg.length === 0)));
  return {
    objective: parts.objective,
    task: parts.task || "Apply that rule in `solve`. Every sample below is a separate call, and each one must return its sample output.",
    inputFormat: inputFormat(names),
    inputPoints: [],
    constraints: unique([
      ...problem.constraints.map((line) => tickWords(line, names)),
      "Keep the function name `solve`. A function with another name is invisible to the checker.",
      "Match the type in the sample output. A number and that number inside quotes are different.",
      expectsZero ? "`0` is a real value. An operator such as `||` treats zero as missing and will fail a sample whose answer is zero." : "",
      expectsEmpty ? "An empty string stays `\"\"`, and an empty array stays `[]`." : "",
    ]),
    outputFormat: "Return the answer from `solve`. The sample output is the value the checker compares. A line written with `console.log` or `print` is only a log. It is not the answer.",
    samples: problem.tests.map((test, index) => ({
      input: test.args.length === 0 ? "solve()" : test.args.map((arg, argIndex) => `${names[argIndex] ?? `arg${argIndex + 1}`} = ${show(arg)}`).join(", "),
      output: show(test.expected),
      explanation: unique([problem.examples[index]?.note ? tickWords(problem.examples[index].note, names) : "", callLine(names, test.args), returnLine(test.expected)]),
    })),
    hints: unique([...(problem.hints ?? []).map((hint) => tickWords(hint, names)), problem.approach ? tickWords(problem.approach, names) : ""]),
  };
}

const skippedTags = new Set(["html", "head", "body", "meta", "link", "script", "title"]);

function describeElements(html: string): string[] {
  const source = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  const lines: string[] = [];
  for (const match of source.matchAll(/<([a-zA-Z0-9]+)([^>]*)>/g)) {
    const name = match[1]?.toLowerCase() ?? "";
    if (!name || skippedTags.has(name)) continue;
    const attrs = match[2] ?? "";
    const id = /id\s*=\s*["']([^"']+)["']/i.exec(attrs)?.[1];
    const type = /type\s*=\s*["']([^"']+)["']/i.exec(attrs)?.[1];
    const className = /class\s*=\s*["']([^"']+)["']/i.exec(attrs)?.[1];
    const selfClosing = name === "input" || name === "br" || name === "img" || /\/>\s*$/.test(match[0]);
    let text = "";
    if (!selfClosing) {
      const after = source.slice((match.index ?? 0) + match[0].length);
      const close = new RegExp(`</${name}\\s*>`, "i").exec(after);
      if (close && close.index < 180) text = after.slice(0, close.index).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    }
    const kind = name === "p" ? "paragraph" : name === "ul" || name === "ol" ? "list" : name === "li" ? "list item" : name === "h1" ? "heading" : name === "main" ? "main element" : name === "div" ? "box" : name;
    const article = /^[aeiou]/i.test(kind) ? "An" : "A";
    const bits = [`${article} ${kind}`];
    if (id) bits.push(`with id \`${id}\``);
    if (className) bits.push(`and class \`${className}\``);
    if (type) bits.push(`of type \`${type}\``);
    bits.push(text ? `whose starting text is \`${text}\`` : "that starts empty");
    lines.push(`${bits.join(" ")}.`);
  }
  return lines;
}

function sampleAction(check: PageCheck): string {
  const lines: string[] = [];
  if (check.fill) lines.push(`type ${show(check.fill.value)} into ${check.fill.selector}`);
  if (check.click) lines.push(`click ${check.click}`);
  return lines.length > 0 ? lines.join("\n") : "(page has just loaded)";
}

function sampleExpect(check: PageCheck): string {
  const lines: string[] = [];
  if (check.selector) lines.push(check.minCount && check.minCount > 1 ? `${check.selector}\n${check.minCount} or more matches` : check.selector);
  if (typeof check.text === "string") {
    if (check.absent) lines.push(`must not include ${show(check.text)}`);
    else if (check.text === "") lines.push("text is empty");
    else if (check.exact) lines.push(`exact text ${show(check.text)}`);
    else lines.push(`text includes ${show(check.text)}`);
  }
  return lines.join("\n");
}

function pageExplanation(check: PageCheck): string[] {
  const lines: string[] = [];
  if (check.fill) lines.push(`Type \`${check.fill.value}\` into \`${check.fill.selector}\`.`);
  if (check.click) lines.push(`Click \`${check.click}\`.`);
  if (!check.fill && !check.click) lines.push("The page has just loaded. Nothing has been clicked or typed yet.");
  const lead = check.fill || check.click ? "After that, " : "On the loaded page, ";
  if (check.selector && typeof check.text === "string") {
    const where = check.minCount && check.minCount > 1 ? `at least ${check.minCount} elements matching \`${check.selector}\`` : `\`${check.selector}\``;
    if (check.absent) lines.push(`${lead}${where} must not include \`${check.text}\`.`);
    else if (check.text === "") lines.push(`${lead}${where} must have no text.`);
    else if (check.exact) lines.push(`${lead}${where} must have the exact text \`${check.text}\`.`);
    else lines.push(`${lead}${where} must include \`${check.text}\`.`);
  } else if (check.selector) {
    lines.push(check.minCount && check.minCount > 1 ? `${lead}\`${check.selector}\` must match at least ${check.minCount} elements.` : `${lead}\`${check.selector}\` must be on the page.`);
  }
  return lines;
}

function statementForPage(problem: Extract<JsProblem, { kind: "page" }>): Statement {
  const parts = splitPrompt(tickWords(problem.prompt));
  const elements = describeElements(problem.html);
  const hasClick = problem.checks.some((check) => check.click);
  const hasFill = problem.checks.some((check) => check.fill);
  const readsStyle = /computed|color|font/i.test(`${problem.prompt} ${problem.css}`);
  return {
    objective: parts.objective,
    task: parts.task || "Change the page so every sample ends in the output shown. Leave the file links in place.",
    inputFormat: "This assignment is three files. `index.html` is the document. The link in the head loads `style.css`, and the script tag loads `script.js`. The preview follows those tags. The page already contains:",
    inputPoints: elements.length > 0 ? elements : ["The body starts empty, apart from the script tag. Add the elements the samples name."],
    constraints: unique([
      "Keep the link to `style.css` and the script tag for `script.js`.",
      "Ids are exact. `#score` is not `#Score`.",
      problem.js.trim() ? "`script.js` already finds elements. Keep those lines and add the behaviour the samples describe." : "`script.js` starts empty. Code there runs when the page loads.",
      hasClick ? "A click only happens if you listen for it with `addEventListener`." : "",
      hasFill ? "Read the input's value inside the click listener. The checker types first, then clicks." : "",
      readsStyle ? "Read a color or a size with `getComputedStyle`. A class style is invisible on `element.style`." : "",
    ]),
    outputFormat: "The checker runs the samples from first to last on the same page. It does not reload between them. Sample input is the action. Sample output is what must be true on the page after that action. An earlier click is still clicked when a later sample runs.",
    samples: problem.checks.map((check) => ({
      input: sampleAction(check),
      output: sampleExpect(check),
      explanation: [tickWords(check.label), ...pageExplanation(check)],
    })),
    hints: unique([...problem.hints.map((hint) => tickWords(hint)), problem.approach ? tickWords(problem.approach) : ""]),
  };
}

export function statementForJs(problem: JsProblem): Statement {
  return problem.kind === "function" ? statementForCode(problem) : statementForPage(problem);
}

function Paragraphs({ text }: { text: string }) {
  return text.split(/\n\n/).map((paragraph, index) => (
    <p key={index}>
      <Rich text={paragraph} />
    </p>
  ));
}

export function ProblemStatement({ statement }: { statement: Statement }) {
  return (
    <div className="prob">
      <Paragraphs text={statement.objective} />
      {statement.task ? <Paragraphs text={statement.task} /> : null}
      <Paragraphs text={statement.inputFormat} />
      {statement.inputPoints.length > 0 ? (
        <ul>
          {statement.inputPoints.map((point, index) => (
            <li key={index}>
              <Rich text={point} />
            </li>
          ))}
        </ul>
      ) : null}
      {statement.samples.map((sample, index) => (
        <SampleBlock key={index} index={index} sample={sample} />
      ))}
      <h3>Constraints:</h3>
      <ul>
        {statement.constraints.map((line) => (
          <li key={line}>
            <Constraint line={line} />
          </li>
        ))}
        <li>
          <Rich text={statement.outputFormat} />
        </li>
      </ul>
      {statement.hints.length > 0 ? <Hints hints={statement.hints} /> : null}
    </div>
  );
}

function formula(line: string): boolean {
  const plain = stripTicks(line);
  return plain.length <= 90 && (plain.includes("<=") || plain.includes(">=") || plain.includes("==")) && !/[.!?]$/.test(plain);
}

function Constraint({ line }: { line: string }) {
  if (formula(line)) return <code>{stripTicks(line)}</code>;
  const plain = stripTicks(line);
  if (plain.length <= 72 && !line.includes("`")) return <strong>{plain}</strong>;
  return <Rich text={line} />;
}

function stripTicks(line: string): string {
  return line.replace(/`/g, "");
}

function Hints({ hints }: { hints: string[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="hint-rows">
      {hints.map((hint, index) => {
        const shown = open === index;
        return (
          <div key={index} className="hint-row">
            <button type="button" aria-expanded={shown} onClick={() => setOpen(shown ? null : index)}>
              <span>Hint {index + 1}</span>
              <span className={shown ? "chev open" : "chev"} aria-hidden="true" />
            </button>
            {shown ? (
              <p>
                <Rich text={hint} />
              </p>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

function SampleBlock({ index, sample }: { index: number; sample: StatementSample }) {
  return (
    <section className="example">
      <h3>Example {index + 1}:</h3>
      <p className="ex-line">
        <strong>Input:</strong> <Chip text={sample.input} />
      </p>
      <p className="ex-line">
        <strong>Output:</strong> <Chip text={sample.output} />
      </p>
      {sample.explanation.length > 0 ? (
        <>
          <p className="ex-line">
            <strong>Explanation:</strong>
          </p>
          {sample.explanation.map((line, lineIndex) => (
            <p key={lineIndex}>
              <Rich text={line} />
            </p>
          ))}
        </>
      ) : null}
    </section>
  );
}

function Chip({ text }: { text: string }) {
  return <code className={text.includes("\n") ? "block" : undefined}>{text}</code>;
}

export function CodeBlock({ title, code }: { title: string; code: string }): ReactNode {
  return (
    <div className="prob">
      <h3>{title}</h3>
      <pre className="io">{code}</pre>
    </div>
  );
}
