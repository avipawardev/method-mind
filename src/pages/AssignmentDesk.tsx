import { useEffect, useMemo, useRef, useState } from "react";
import { Link, Navigate, useParams, useSearchParams } from "react-router-dom";
import { CodeEditor } from "./CodeEditor";
import { assignmentProblems, topicById } from "../data";
import { problemsForConcept, pythonConceptById, type PyCheck } from "../data/python";
import { boilerplate, languageOptions, sampleInput, sourceLanguage, type LangId } from "../lib/languages";
import { showValue } from "../lib/runner";
import { useStore, type Submission } from "../lib/store";

type DeskProblem = {
  id: string;
  title: string;
  prompt: string;
  difficulty: string;
  examples: { input: string; output: string; note?: string }[];
  constraints: string[];
  starter: string;
  tests: { args: unknown[]; expected: unknown }[];
};

type Item = { kind: "mcq"; check: PyCheck } | { kind: "code"; problem: DeskProblem };
type CaseResult = { ok: boolean; expected: unknown; got?: unknown; error?: string; printed?: string };
type RunResponse = { results: CaseResult[]; logs: string[]; error?: string };

const languages = new Set<string>(languageOptions.map((option) => option.id));

export function AssignmentDesk() {
  const { conceptId = "" } = useParams();
  const concept = pythonConceptById(conceptId);
  const items = useMemo<Item[]>(() => {
    if (!concept) return [];
    return [
      ...concept.checks.map((check) => ({ kind: "mcq" as const, check })),
      ...problemsForConcept(concept.id).map((problem) => ({ kind: "code" as const, problem })),
    ];
  }, [concept]);
  if (!concept || items.length === 0) return <Navigate to="/learn/python" replace />;
  return <DeskView backTo={`/learn/python/${concept.id}`} kicker={`${concept.order}. ${concept.title}`} title={concept.title} items={items} />;
}

export function AlgorithmDesk() {
  const { topicId = "" } = useParams();
  const topic = topicById(topicId);
  const items = useMemo<Item[]>(() => {
    if (!topic || topic.sheet !== "patterns") return [];
    const coding = assignmentProblems(topic.id);
    return [
      ...topic.checks.map((check) => ({ kind: "mcq" as const, check })),
      ...coding.map((problem) => ({ kind: "code" as const, problem })),
    ];
  }, [topic]);
  if (!topic || topic.sheet !== "patterns" || items.length === 0) return <Navigate to="/learn/algorithms" replace />;
  return <DeskView backTo={`/learn/algorithms/${topic.id}`} kicker={topic.title} title={topic.title} items={items} />;
}

function DeskView({
  backTo,
  kicker,
  title,
  items,
}: {
  backTo: string;
  kicker: string;
  title: string;
  items: Item[];
}) {
  const [params, setParams] = useSearchParams();
  const { state, pickChoice, clearChoice, tryItem, saveSubmission, setLang, setDraft } = useStore();
  const rawIndex = Number(params.get("q") ?? "0");
  const index = Number.isFinite(rawIndex) ? Math.min(Math.max(Math.trunc(rawIndex), 0), Math.max(items.length - 1, 0)) : 0;
  const mode = params.get("mode") === "submission" ? "submission" : "practice";
  const [skipped, setSkipped] = useState<number[]>([]);
  const [help, setHelp] = useState(false);

  const item = items[index];
  const correct = items.filter((entry) => (entry.kind === "mcq" ? state.checks.includes(entry.check.id) : passedProblem(state.solved, state.submissions, entry.problem.id))).length;
  const wrong = items.filter((entry) => wrongItem(entry, state.picks, state.submissions)).length;
  const finished = items.every((entry) =>
    entry.kind === "mcq" ? state.checks.includes(entry.check.id) : passedProblem(state.solved, state.submissions, entry.problem.id),
  );

  function go(next: number) {
    const query = new URLSearchParams(params);
    query.set("q", String(Math.min(Math.max(next, 0), items.length - 1)));
    setParams(query, { replace: true });
  }

  function skip() {
    setSkipped((current) => (current.includes(index) ? current : [...current, index]));
    if (index < items.length - 1) go(index + 1);
  }

  return (
    <div className="desk">
      <header className="desk-top">
        <div>
          <Link to={backTo} className="faint">
            {kicker}
          </Link>
          <strong>{mode === "submission" ? "Show submission" : "Assignments"}</strong>
        </div>
        <Link to={backTo} className={finished ? "btn-green" : "btn-ghost"}>
          Mark as completed
        </Link>
      </header>
      <div className={item.kind === "mcq" ? "desk-body mcq" : "desk-body"}>
        {item.kind === "mcq" ? (
          <McqPane
            number={index + 1}
            check={item.check}
            pick={state.picks[item.check.id]}
            onPick={(choice) => pickChoice(item.check.id, choice, choice === item.check.answer)}
            onClear={() => clearChoice(item.check.id)}
          />
        ) : (
          <CodePane
            key={`${item.problem.id}:${mode}`}
            problem={item.problem}
            mode={mode}
            language={savedLanguage(state.langs[item.problem.id], state.submissions[item.problem.id], sourceLanguage(item.problem.starter))}
            drafts={state.drafts}
            submission={state.submissions[item.problem.id]}
            onLanguage={(language, code) => {
              const current = savedLanguage(state.langs[item.problem.id], state.submissions[item.problem.id], sourceLanguage(item.problem.starter));
              setDraft(`${item.problem.id}:${current}`, code);
              setLang(item.problem.id, language);
            }}
            onCode={(language, code) => setDraft(`${item.problem.id}:${language}`, code)}
            onRun={() => tryItem(item.problem.id)}
            onSubmit={(submission) => saveSubmission(item.problem.id, submission)}
          />
        )}
        <aside className="desk-palette">
          <div className="faint">{title}</div>
          <div className="desk-numbers">
            {items.map((entry, entryIndex) => (
              <button
                key={entry.kind === "mcq" ? entry.check.id : entry.problem.id}
                type="button"
                className={squareClass(entry, entryIndex, index, skipped, state.checks, state.picks, state.solved, state.submissions)}
                onClick={() => go(entryIndex)}
              >
                {entryIndex + 1}
              </button>
            ))}
          </div>
          <div className="desk-legend">
            <span><i className="sq skipped" /> Skipped</span>
            <span><i className="sq attempted" /> Attempted</span>
          </div>
        </aside>
      </div>
      <footer className="desk-foot">
        <div className="desk-score">
          <button type="button" className="btn-ghost" onClick={() => setHelp((open) => !open)}>
            Help
          </button>
          <span className="green">Correct answer: +{correct}</span>
          <span className="hard">{wrong} wrong</span>
          {help ? <span className="faint">Type the solution in the editor. Paste, drop, and cut stay off there. Sample boxes can still be copied.</span> : null}
        </div>
        <div className="btn-row">
          <button type="button" className="btn-ghost" disabled={index === 0} onClick={() => go(index - 1)}>
            Previous
          </button>
          <button type="button" className="btn-ghost" onClick={skip}>
            Skip
          </button>
          <button type="button" className="btn-green" disabled={index === items.length - 1} onClick={() => go(index + 1)}>
            Next
          </button>
        </div>
      </footer>
    </div>
  );
}

function McqPane({
  number,
  check,
  pick,
  onPick,
  onClear,
}: {
  number: number;
  check: PyCheck;
  pick: number | undefined;
  onPick: (index: number) => void;
  onClear: () => void;
}) {
  const answered = pick !== undefined;
  return (
    <section className="desk-statement">
      <p className="kicker">MCQ · select one</p>
      <h2>Q: {number}</h2>
      <p>{check.q}</p>
      <div className="choices">
        {check.choices.map((choice, choiceIndex) => {
          const on = pick === choiceIndex;
          const mark = answered && choiceIndex === check.answer ? "good" : on && choiceIndex !== check.answer ? "bad" : "";
          return (
            <label key={choice} className={`choice ${mark}`}>
              <input type="radio" name={check.id} checked={on} onChange={() => onPick(choiceIndex)} />
              <span>{choice}</span>
            </label>
          );
        })}
      </div>
      <button type="button" className="text-btn" onClick={onClear}>
        Clear answer
      </button>
      {answered ? <div className="callout">{pick === check.answer ? "That's the one. " : "Not that one. "}{check.why}</div> : null}
    </section>
  );
}

function CodePane({
  problem,
  mode,
  language,
  drafts,
  submission,
  onLanguage,
  onCode,
  onRun,
  onSubmit,
}: {
  problem: DeskProblem;
  mode: "practice" | "submission";
  language: LangId;
  drafts: Record<string, string>;
  submission?: Submission;
  onLanguage: (language: LangId, code: string) => void;
  onCode: (language: LangId, code: string) => void;
  onRun: () => void;
  onSubmit: (submission: Submission) => void;
}) {
  const locked = mode === "submission";
  const shownLang: LangId = locked && submission && languages.has(submission.language) ? (submission.language as LangId) : language;
  const draftsRef = useRef(drafts);
  draftsRef.current = drafts;
  const [code, setCode] = useState(() => draftFor(problem, shownLang, drafts, submission, mode));
  const [busy, setBusy] = useState(false);
  const [results, setResults] = useState<CaseResult[]>(locked && submission ? submission.results : []);
  const [logs, setLogs] = useState("");
  const [error, setError] = useState("");
  const [active, setActive] = useState(0);
  const [customOn, setCustomOn] = useState(false);
  const [customArgs, setCustomArgs] = useState(JSON.stringify(problem.tests[0]?.args ?? []));
  const [customGot, setCustomGot] = useState("");
  const savedHere = Boolean(submission && submission.language === shownLang && submission.code === code);

  useEffect(() => {
    setCode(draftFor(problem, shownLang, draftsRef.current, submission, locked ? "submission" : "practice"));
    setResults(locked && submission ? submission.results : []);
    setError("");
    setLogs("");
    setActive(0);
    setCustomOn(false);
  }, [shownLang, problem.id]);

  const passed = results.length === problem.tests.length && results.every((result) => result.ok);
  const viewing = customOn ? problem.tests.length : active;
  const selected = customOn ? null : problem.tests[active];

  function write(next: string) {
    setCode(next);
    if (!locked) onCode(shownLang, next);
  }

  async function execute(tests: { args: unknown[]; expected: unknown }[]) {
    setBusy(true);
    setError("");
    onRun();
    try {
      const response = await fetch("/api/run", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ language: shownLang, code, tests }),
      });
      const body = (await response.json()) as RunResponse;
      if (!response.ok && !body.error) body.error = "The runner could not start. Keep the site running with npm run dev.";
      return body;
    } catch {
      return { results: [], logs: [], error: "The runner is not available. Start the site with npm run dev, then run the code again." } satisfies RunResponse;
    } finally {
      setBusy(false);
    }
  }

  async function runTests() {
    setCustomOn(false);
    const body = await execute(problem.tests);
    setResults(body.results);
    setLogs(body.logs.join("\n"));
    setError(body.error ?? "");
  }

  async function submit() {
    const body = await execute(problem.tests);
    setResults(body.results);
    setLogs(body.logs.join("\n"));
    setError(body.error ?? "");
    const correctCount = body.results.filter((result) => result.ok).length;
    onSubmit({
      code,
      language: shownLang,
      at: new Date().toISOString(),
      passed: body.results.length === problem.tests.length && body.results.every((result) => result.ok) && !body.error,
      correct: correctCount,
      total: problem.tests.length,
      results: body.results,
    });
  }

  async function runCustom() {
    let args: unknown[];
    try {
      const parsed = JSON.parse(customArgs) as unknown;
      if (!Array.isArray(parsed)) throw new Error("array");
      args = parsed;
    } catch {
      setCustomGot("");
      setError('Enter the arguments as a JSON array, for example ["Ada"].');
      return;
    }
    setCustomOn(true);
    const body = await execute([{ args, expected: null }]);
    setError(body.error ?? "");
    setLogs(body.logs.join("\n"));
    const got = body.results[0];
    setCustomGot(got?.error ?? (got ? showValue(got.got) : ""));
  }

  return (
    <>
      <section className="desk-statement">
        <h2>{problem.title}</h2>
        <p className="kicker">Description</p>
        <p>{problem.prompt}</p>
        <p className="kicker">Input format</p>
        <p>solve receives these values, in order.</p>
        <Sample label="Sample input" text={sampleInput(problem)} />
        <p className="kicker">Constraints</p>
        <ul>
          {problem.constraints.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <p className="kicker">Output format</p>
        <p>Return the answer from solve. Printing is optional and shows up as logs.</p>
        <Sample label="Sample output" text={problem.examples[0]?.output ?? showValue(problem.tests[0]?.expected)} />
        {problem.examples.slice(1).map((example, exampleIndex) => (
          <div key={example.input}>
            <Sample label={`Sample input ${exampleIndex + 2}`} text={example.input} />
            <Sample label={`Sample output ${exampleIndex + 2}`} text={example.output} />
          </div>
        ))}
        <p className="faint">
          <span className={`badge ${problem.difficulty}`}>{problem.difficulty}</span>
        </p>
      </section>
      <section className="desk-work">
        <div className="desk-editor-bar">
          <select
            className="select"
            aria-label="Language"
            value={shownLang}
            disabled={locked}
            onChange={(event) => {
              const next = event.target.value as LangId;
              if (next === shownLang) return;
              onLanguage(next, code);
              setCode(draftFor(problem, next, { ...drafts, [`${problem.id}:${shownLang}`]: code }, submission, "practice"));
              setResults([]);
              setLogs("");
              setError("");
              setActive(0);
              setCustomOn(false);
            }}
          >
            {languageOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
          <span className="faint">{locked ? "Submission is read only." : "Paste is off. Type the code."}</span>
          <button type="button" className="btn-ghost desk-reset" disabled={locked} onClick={() => write(boilerplate(problem, shownLang))}>
            Reset
          </button>
        </div>
        {mode === "submission" && !submission ? (
          <p className="callout">Submit this problem from Practice to store the code that opens here.</p>
        ) : null}
        <CodeEditor code={code} language={shownLang} readOnly={locked} onChange={write} />
        <div className="desk-status">
          <div>
            {results.length > 0 ? (
              <div className={passed ? "green desk-pass" : "hard desk-pass"}>
                Test cases passed: {results.filter((result) => result.ok).length}/{problem.tests.length}
              </div>
            ) : (
              <div className="faint">Run the cases, then submit to save this solution.</div>
            )}
            {savedHere ? <div className="green saved-line">Current code is submitted</div> : null}
            {submission && !savedHere && !locked ? <div className="faint saved-line">This version is not submitted</div> : null}
          </div>
          <div className="btn-row">
            <button type="button" className="btn-ghost" disabled={locked || busy} onClick={() => void runTests()}>
              {busy ? "Running" : "Run code"}
            </button>
            <button type="button" className="btn-green" disabled={locked || busy} onClick={() => void submit()}>
              Submit code
            </button>
          </div>
        </div>
        <div className="desk-cases">
          <div className="case-tabs">
            <span className="faint">Test cases</span>
            {problem.tests.map((_, caseIndex) => {
              const result = results[caseIndex];
              const status = result ? (result.ok ? "pass" : "fail") : "";
              const current = !customOn && active === caseIndex ? "on" : "";
              return (
                <button
                  key={caseIndex}
                  type="button"
                  className={[status, current].filter(Boolean).join(" ")}
                  onClick={() => {
                    setCustomOn(false);
                    setActive(caseIndex);
                  }}
                >
                  Case {caseIndex + 1} {result ? (result.ok ? "✓" : "×") : ""}
                </button>
              );
            })}
            <button type="button" className={customOn ? "on" : ""} onClick={() => setCustomOn(true)}>+</button>
          </div>
          {viewing < problem.tests.length && selected ? (
            <div className="case-split">
              <label>
                Input
                <textarea readOnly value={formatArgs(problem, selected.args)} />
              </label>
              <label className={results[active] ? (results[active].ok ? "pass" : "fail") : ""}>
                Output
                <textarea readOnly value={caseOutput(results[active], selected.expected)} />
              </label>
            </div>
          ) : (
            <div className="case-split">
              <label>
                Arguments JSON
                <textarea value={customArgs} onChange={(event) => setCustomArgs(event.target.value)} />
              </label>
              <label>
                Your output
                <textarea readOnly value={customGot} />
              </label>
            </div>
          )}
          {customOn ? (
            <button type="button" className="btn-ghost" disabled={locked || busy} onClick={() => void runCustom()}>
              Run this case
            </button>
          ) : null}
          <div className="run-console">
            <div className="kicker">Output</div>
            {error ? <pre className="console-error">{error}</pre> : null}
            {logs ? <pre>{logs}</pre> : <p className="faint">Print logs and compiler errors show here after you run.</p>}
          </div>
        </div>
      </section>
    </>
  );
}

function Sample({ label, text }: { label: string; text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="sample-card">
      <div className="spread">
        <span>{label}</span>
        <button
          type="button"
          className="text-btn"
          onClick={() => {
            void navigator.clipboard.writeText(text);
            setCopied(true);
          }}
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre>{text}</pre>
    </div>
  );
}

function savedLanguage(saved: string | undefined, submission: Submission | undefined, fallback: LangId): LangId {
  if (saved && languages.has(saved)) return saved as LangId;
  if (submission && languages.has(submission.language)) return submission.language as LangId;
  return fallback;
}

function draftFor(problem: DeskProblem, language: LangId, drafts: Record<string, string>, submission: Submission | undefined, mode: "practice" | "submission"): string {
  if (mode === "submission" && submission) return submission.code;
  return drafts[`${problem.id}:${language}`] ?? (language === "python" ? drafts[problem.id] : undefined) ?? boilerplate(problem, language);
}

function caseOutput(result: CaseResult | undefined, expected: unknown): string {
  if (!result) return showValue(expected);
  if (result.error) return result.error;
  if (result.ok && !result.printed) return showValue(result.got);
  const parts = [result.got === null || result.got === undefined ? "solve returned nothing." : `Returned ${showValue(result.got)}`];
  if (result.printed) parts.push(`Printed:\n${result.printed}`);
  if (!result.ok) parts.push(`Expected ${showValue(expected)}`);
  if (result.got === null || result.got === undefined) {
    parts.push("print writes a line and leaves the return empty. Return the answer from solve.");
  }
  return parts.join("\n\n");
}

function formatArgs(problem: DeskProblem, args: unknown[]): string {
  const names = problem.starter.match(/(?:def|function)\s+solve\s*\(([^)]*)\)/)?.[1].split(",").map((name) => name.trim()).filter(Boolean) ?? [];
  if (names.length === 0) return JSON.stringify(args);
  return args.map((value, index) => `${names[index] ?? `arg${index + 1}`} = ${showValue(value)}`).join("\n");
}

function passedProblem(solved: Record<string, { at: string }>, submissions: Record<string, Submission>, id: string): boolean {
  return Boolean(solved[id] || submissions[id]?.passed);
}

function wrongItem(item: Item, picks: Record<string, number>, submissions: Record<string, Submission>): boolean {
  if (item.kind === "mcq") {
    const pick = picks[item.check.id];
    return pick !== undefined && pick !== item.check.answer;
  }
  const submission = submissions[item.problem.id];
  return Boolean(submission && !submission.passed);
}

function squareClass(
  item: Item,
  entryIndex: number,
  current: number,
  skipped: number[],
  checks: string[],
  picks: Record<string, number>,
  solved: Record<string, { at: string }>,
  submissions: Record<string, Submission>,
): string {
  const classes = ["q-num"];
  if (entryIndex === current) classes.push("current");
  const id = item.kind === "mcq" ? item.check.id : item.problem.id;
  const ok = item.kind === "mcq" ? checks.includes(id) : passedProblem(solved, submissions, id);
  if (ok) classes.push("ok");
  else if (wrongItem(item, picks, submissions)) classes.push("bad");
  else if (skipped.includes(entryIndex)) classes.push("skip");
  else if (picks[id] !== undefined || submissions[id] || solved[id]) classes.push("tried");
  return classes.join(" ");
}
