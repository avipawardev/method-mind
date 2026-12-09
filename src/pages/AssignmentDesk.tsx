import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Link, Navigate, useParams, useSearchParams } from "react-router-dom";
import { CodeEditor } from "./CodeEditor";
import { assignmentProblems, topicById } from "../data";
import { problemsForConcept, pythonConceptById, type PyCheck } from "../data/python";
import { boilerplate, languageOptions, sourceLanguage, type LangId } from "../lib/languages";
import { showValue } from "../lib/runner";
import { useStore, type Submission } from "../lib/store";
import { Marked, ProblemStatement, statementForCode } from "./ProblemStatement";

type DeskProblem = {
  id: string;
  title: string;
  prompt: string;
  difficulty: string;
  examples: { input: string; output: string; note?: string }[];
  constraints: string[];
  hints?: string[];
  approach?: string;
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
  return <DeskView lessonKey={`python:${concept.id}`} backTo={`/learn/python/${concept.id}`} kicker={`${concept.order}. ${concept.title}`} title={concept.title} items={items} />;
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
  return <DeskView lessonKey={`algo:${topic.id}`} backTo={`/learn/algorithms/${topic.id}`} kicker={topic.title} title={topic.title} items={items} />;
}

function DeskView({
  lessonKey,
  backTo,
  kicker,
  title,
  items,
}: {
  lessonKey: string;
  backTo: string;
  kicker: string;
  title: string;
  items: Item[];
}) {
  const [params, setParams] = useSearchParams();
  const { state, pickChoice, gradeChecks, clearChoice, tryItem, saveSubmission, setLang, setDraft } = useStore();
  const [graded, setGraded] = useState(() => sessionStorage.getItem(`desk-grade:${lessonKey}`) === "1");
  const [statementWidth, setStatementWidth] = useState(440);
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

  function choose(id: string, choice: number, answer: number) {
    if (graded) gradeChecks([{ id, index: choice, correct: choice === answer }]);
    else pickChoice(id, choice, false);
  }

  function submitLesson() {
    gradeChecks(
      items.flatMap((entry) => {
        if (entry.kind !== "mcq") return [];
        const pick = state.picks[entry.check.id];
        if (pick === undefined) return [];
        return [{ id: entry.check.id, index: pick, correct: pick === entry.check.answer }];
      }),
    );
    setGraded(true);
    sessionStorage.setItem(`desk-grade:${lessonKey}`, "1");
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
        {graded ? (
          <Link to={backTo} className={finished ? "btn-green" : "btn-ghost"}>
            Mark as completed
          </Link>
        ) : (
          <button type="button" className="btn-green" onClick={submitLesson}>
            Submit lesson
          </button>
        )}
      </header>
      <div
        className={item.kind === "mcq" ? "desk-body mcq" : "desk-body code"}
        style={item.kind === "code" ? ({ "--statement": `${statementWidth}px` } as CSSProperties) : undefined}
      >
        {item.kind === "mcq" ? (
          <McqPane
            number={index + 1}
            check={item.check}
            pick={state.picks[item.check.id]}
            reveal={graded}
            onPick={(choice) => choose(item.check.id, choice, item.check.answer)}
            onClear={() => clearChoice(item.check.id)}
          />
        ) : (
          <CodePane
            key={`${item.problem.id}:${mode}`}
            problem={item.problem}
            splitter={<DeskSplit onDrag={(delta) => setStatementWidth((current) => Math.min(Math.max(current + delta, 260), 820))} />}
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
                className={squareClass(entry, entryIndex, index, skipped, graded, state.checks, state.picks, state.solved, state.submissions)}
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
          {graded ? (
            <>
              <span className="green">Score: {correct} of {items.length}</span>
              <span className="hard">{wrong} wrong</span>
            </>
          ) : (
            <span className="faint">Answer the questions and assignments, then submit the lesson to see the score.</span>
          )}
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

export function DeskSplit({ onDrag }: { onDrag: (delta: number) => void }) {
  const last = useRef(0);
  return (
    <div
      className="desk-split"
      role="separator"
      aria-orientation="vertical"
      aria-label="Resize the question and the editor"
      onPointerDown={(event) => {
        last.current = event.clientX;
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerMove={(event) => {
        if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
        const delta = event.clientX - last.current;
        last.current = event.clientX;
        if (delta !== 0) onDrag(delta);
      }}
    />
  );
}

export function DeskVSplit({ onDrag }: { onDrag: (delta: number) => void }) {
  const last = useRef(0);
  return (
    <div
      className="desk-vsplit"
      role="separator"
      aria-orientation="horizontal"
      aria-label="Resize the editor and the test cases"
      onPointerDown={(event) => {
        last.current = event.clientY;
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerMove={(event) => {
        if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
        const delta = event.clientY - last.current;
        last.current = event.clientY;
        if (delta !== 0) onDrag(delta);
      }}
    />
  );
}

function McqPane({
  number,
  check,
  pick,
  reveal,
  onPick,
  onClear,
}: {
  number: number;
  check: PyCheck;
  pick: number | undefined;
  reveal: boolean;
  onPick: (index: number) => void;
  onClear: () => void;
}) {
  return (
    <section className="desk-statement">
      <p className="kicker">MCQ · select one</p>
      <h2>Q: {number}</h2>
      <p><Marked text={check.q} /></p>
      <div className="choices">
        {check.choices.map((choice, choiceIndex) => {
          const on = pick === choiceIndex;
          const mark = !reveal ? (on ? "on" : "") : choiceIndex === check.answer && on ? "good" : on ? "bad" : choiceIndex === check.answer ? "good" : "";
          return (
            <label key={choice} className={`choice ${mark}`}>
              <input type="radio" name={check.id} checked={on} onChange={() => onPick(choiceIndex)} />
              <span><Marked text={choice} /></span>
            </label>
          );
        })}
      </div>
      <button type="button" className="text-btn" onClick={onClear}>
        Clear answer
      </button>
      {reveal && pick !== undefined ? <div className="callout">{pick === check.answer ? "That's the one. " : "Not that one. "}<Marked text={check.why} /></div> : null}
    </section>
  );
}

function CodePane({
  problem,
  mode,
  language,
  drafts,
  submission,
  splitter,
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
  splitter?: ReactNode;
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
  const [pending, setPending] = useState<"run" | "submit" | "custom" | null>(null);
  const [results, setResults] = useState<CaseResult[]>(locked && submission ? submission.results : []);
  const [logs, setLogs] = useState("");
  const [error, setError] = useState("");
  const work = useRef<HTMLElement>(null);
  const [editorShare, setEditorShare] = useState(62);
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
        credentials: "same-origin",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ language: shownLang, code, tests }),
      });
      const body = (await response.json()) as RunResponse;
      if (!response.ok && !body.error) body.error = "The runner could not start.";
      return body;
    } catch {
      return { results: [], logs: [], error: "The runner is not available. Try again in a moment." } satisfies RunResponse;
    } finally {
      setBusy(false);
      setPending(null);
    }
  }

  async function runTests() {
    setPending("run");
    setCustomOn(false);
    const body = await execute(problem.tests);
    setResults(body.results);
    setLogs(body.logs.join("\n"));
    setError(body.error ?? "");
  }

  async function submit() {
    setPending("submit");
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
    setPending("custom");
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
        <p className={`diff ${problem.difficulty}`}>{problem.difficulty}</p>
        <ProblemStatement statement={statementForCode(problem)} />
      </section>
      {splitter}
      <section className="desk-work" ref={work} style={{ "--editor": `${editorShare}%` } as CSSProperties}>
        <div className="compiler-pane">
        <div className="desk-editor">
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
        <CodeEditor code={code} language={shownLang} readOnly={locked} onChange={write} onRun={() => void runTests()} />
        </div>
        <div className="case-actions">
          <span className={passed ? "green desk-pass" : results.length > 0 ? "hard desk-pass" : ""}>
            {results.length > 0 ? `${results.filter((result) => result.ok).length}/${problem.tests.length} passed` : ""}
            {savedHere ? " · Submitted" : submission && !locked ? " · Not submitted" : ""}
          </span>
          <div className="btn-row">
            <button type="button" className="btn-ghost" disabled={locked || busy} onClick={() => void runTests()}>
              {pending === "run" ? "Running" : "Run"}
            </button>
            <button type="button" className="btn-green" disabled={locked || busy} onClick={() => void submit()}>
              {pending === "submit" ? "Running" : "Submit"}
            </button>
          </div>
        </div>
        </div>
        <DeskVSplit
          onDrag={(delta) => {
            const height = work.current?.clientHeight || 1;
            setEditorShare((current) => Math.min(78, Math.max(28, current + (delta / height) * 100)));
          }}
        />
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
          {error || logs ? <pre className="case-log">{error || logs}</pre> : null}
          {customOn ? (
            <div className="case-actions">
              <span />
              <button type="button" className="btn-ghost" disabled={locked || busy} onClick={() => void runCustom()}>
                {pending === "custom" ? "Running" : "Run this case"}
              </button>
            </div>
          ) : null}
        </div>
      </section>
    </>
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
  const names =
    problem.starter
      .match(/(?:def|function)\s+solve\s*\(([^)]*)\)/)?.[1]
      .split(",")
      .map((name) => name.split(":")[0]?.split("=")[0]?.trim() ?? "")
      .filter(Boolean) ?? [];
  if (args.length === 0) return "solve()";
  if (names.length === 0) return args.map((value) => showValue(value)).join("\n");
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
  revealed: boolean,
  checks: string[],
  picks: Record<string, number>,
  solved: Record<string, { at: string }>,
  submissions: Record<string, Submission>,
): string {
  const classes = ["q-num"];
  if (entryIndex === current) classes.push("current");
  const id = item.kind === "mcq" ? item.check.id : item.problem.id;
  const attempted = picks[id] !== undefined || Boolean(submissions[id] || solved[id]);
  if (!revealed) {
    if (skipped.includes(entryIndex)) classes.push("skip");
    else if (attempted) classes.push("tried");
    return classes.join(" ");
  }
  const ok = item.kind === "mcq" ? checks.includes(id) : passedProblem(solved, submissions, id);
  if (ok) classes.push("ok");
  else if (wrongItem(item, picks, submissions)) classes.push("bad");
  else if (skipped.includes(entryIndex)) classes.push("skip");
  else if (attempted) classes.push("tried");
  return classes.join(" ");
}
