import { useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { problemById, problems, topicById, type CodeProblem } from "../data";
import { boilerplate, isLang, sourceLanguage, starterFor, type LangId } from "../lib/languages";
import { runOnServer, type RunResult } from "../lib/runner";
import { useStore } from "../lib/store";
import { NoteBox } from "./bits";
import { Compiler, RunConsole } from "./CodeEditor";
import { askedAt } from "../data/companies";
import { CompanyMarks } from "./Marks";
import { RefLinks } from "./SheetPage";

export function PracticePage() {
  const { problemId = "" } = useParams();
  const problem = problemById(problemId);
  if (!problem) return <Navigate to="/learn/sheet/patterns" replace />;
  if (problem.kind === "quiz") return <QuizPractice problemId={problem.id} />;
  return <CodePractice key={problem.id} problem={problem} />;
}

function CodePractice({ problem }: { problem: CodeProblem }) {
  const { state, setDraft, setLang, markSolved, revealHint, toggleBookmark, toggleFlag } = useStore();
  const topic = topicById(problem.topicId);
  const savedLang = state.langs[problem.id];
  const initialLang: LangId = isLang(savedLang) ? savedLang : sourceLanguage(problem.starter);
  const [language, setLanguage] = useState(initialLang);
  const [code, setCode] = useState(() => starterFor(problem, initialLang, state.drafts));
  const [result, setResult] = useState<RunResult | null>(null);
  const [running, setRunning] = useState(false);
  const [showApproach, setShowApproach] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const shownHints = Math.min(state.hints[problem.id] ?? 0, problem.hints.length);
  const index = problems.findIndex((item) => item.id === problem.id);
  const previous = problems[index - 1];
  const next = problems[index + 1];

  function chooseLanguage(next: LangId) {
    if (next === language) return;
    const drafts = { ...state.drafts, [`${problem.id}:${language}`]: code };
    setDraft(`${problem.id}:${language}`, code);
    setLang(problem.id, next);
    setLanguage(next);
    setCode(starterFor(problem, next, drafts));
    setResult(null);
  }

  async function run() {
    setRunning(true);
    const outcome = await runOnServer(language, code, problem.tests);
    setResult(outcome);
    setRunning(false);
    if (!outcome.error && outcome.results.length > 0 && outcome.results.every((item) => item.ok)) markSolved(problem.id);
  }

  const solved = Boolean(state.solved[problem.id]);

  return (
    <article>
      <p className="kicker">
        {topic?.sheet === "patterns" ? <Link to={`/learn/algorithms/${topic.id}`}>{topic.title}</Link> : "Practice"} · {problem.difficulty}
      </p>
      <div className="spread">
        <h1 style={{ marginTop: 8 }}>{problem.title}</h1>
        <div className="btn-row">
          <button className="btn-ghost" onClick={() => toggleBookmark(problem.id)}>
            {state.bookmarks.includes(problem.id) ? "Bookmarked" : "Bookmark"}
          </button>
          <button className="btn-ghost" onClick={() => toggleFlag(problem.id)}>
            {state.flags.includes(problem.id) ? "Flagged" : "Flag"}
          </button>
        </div>
      </div>
      <div className="statement">
        {problem.prompt.split(/\n\n/).map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <h2>Examples</h2>
        {problem.examples.map((example, index) => (
          <div key={example.input} className="card example-card">
            <div className="kicker">Example {index + 1}</div>
            <p className="faint">Input</p>
            <pre>{example.input}</pre>
            <p className="faint">Output</p>
            <pre>{example.output}</pre>
            {example.note ? <p className="muted">{example.note}</p> : null}
          </div>
        ))}
        <h2>Constraints</h2>
        <ul>
          {problem.constraints.map((constraint) => (
            <li key={constraint}>{constraint}</li>
          ))}
        </ul>
        <div className="mark-row statement-marks">
          <CompanyMarks ids={askedAt[problem.id]} />
          <RefLinks links={problem.links} />
        </div>
      </div>
      <div className="split">
        <div className="stack">
          <Compiler
            code={code}
            language={language}
            onLanguage={chooseLanguage}
            onChange={(next) => {
              setCode(next);
              setDraft(`${problem.id}:${language}`, next);
            }}
            onRun={() => void run()}
            toolbar={
              <button
                className="btn-ghost"
                onClick={() => {
                  const fresh = boilerplate(problem, language);
                  setCode(fresh);
                  setDraft(`${problem.id}:${language}`, fresh);
                }}
              >
                Reset
              </button>
            }
            status={
              <>
                <div className={result && result.results.length > 0 ? (result.results.every((item) => item.ok) ? "green desk-pass" : "hard desk-pass") : "faint"}>
                  {result && result.results.length > 0
                    ? `Test cases passed: ${result.results.filter((item) => item.ok).length}/${problem.tests.length}`
                    : "Run the cases from this compiler."}
                </div>
                <div className="btn-row">
                  <button className="btn-green" onClick={() => void run()} disabled={running}>
                    {running ? "Running" : "Run code"}
                  </button>
                  {solved ? <span className="green">Solved{state.solved[problem.id]?.withHint ? " with a hint" : ""}</span> : null}
                </div>
              </>
            }
            output={<RunConsole result={result} />}
          />
        </div>
        <div>
          <h2>Hints</h2>
          {problem.hints.slice(0, shownHints).map((hint) => (
            <p key={hint} className="callout">
              {hint}
            </p>
          ))}
          {shownHints < problem.hints.length ? (
            <button className="btn-ghost" onClick={() => revealHint(problem.id)}>
              Show hint {shownHints + 1}
            </button>
          ) : (
            <p className="faint">No hints left.</p>
          )}
          <h2>Approach</h2>
          {showApproach ? <p className="muted">{problem.approach}</p> : <button className="btn-ghost" onClick={() => setShowApproach(true)}>Show the approach</button>}
          <h2>Reference solution</h2>
          {showSolution ? (
            <>
              <pre>{problem.solution}</pre>
              <button
                className="btn-ghost"
                onClick={() => {
                  setCode(problem.solution);
                  setDraft(problem.id, problem.solution);
                }}
              >
                Paste into the editor
              </button>
            </>
          ) : (
            <button className="btn-ghost" onClick={() => setShowSolution(true)}>
              Show a reference
            </button>
          )}
          <NoteBox id={`problem:${problem.id}`} label="Notes for this problem" />
        </div>
      </div>
      <div className="spread" style={{ marginTop: 22 }}>
        {previous ? <Link to={`/learn/practice/${previous.id}`}>← {previous.title}</Link> : <span />}
        {next ? <Link to={`/learn/practice/${next.id}`}>{next.title} →</Link> : <span />}
      </div>
    </article>
  );
}

function QuizPractice({ problemId }: { problemId: string }) {
  const problem = problemById(problemId);
  const { state, markSolved, toggleFlag, toggleBookmark } = useStore();
  const [choice, setChoice] = useState<number | null>(null);
  if (!problem || problem.kind !== "quiz") return <Navigate to="/learn/python" replace />;
  const topic = topicById(problem.topicId);
  const answered = choice !== null || Boolean(state.solved[problem.id]);
  const selected = choice ?? (state.solved[problem.id] ? problem.answer : null);

  return (
    <article>
      <p className="kicker">
        {topic?.sheet === "patterns" ? <Link to={`/learn/algorithms/${topic.id}`}>{topic.title}</Link> : (topic?.title ?? "Quiz")} · {problem.difficulty}
      </p>
      <div className="spread">
        <h1>{problem.title}</h1>
        <div className="btn-row">
          <button className="btn-ghost" onClick={() => toggleBookmark(problem.id)}>
            {state.bookmarks.includes(problem.id) ? "Bookmarked" : "Bookmark"}
          </button>
          <button className="btn-ghost" onClick={() => toggleFlag(problem.id)}>
            {state.flags.includes(problem.id) ? "Flagged" : "Flag"}
          </button>
        </div>
      </div>
      <p>{problem.prompt}</p>
      {problem.code ? <pre>{problem.code}</pre> : null}
      {problem.choices.map((label, index) => {
        const good = answered && index === problem.answer;
        const bad = selected === index && index !== problem.answer;
        return (
          <button
            key={label}
            className={`choice ${selected === index ? "on" : ""} ${good ? "good" : ""} ${bad ? "bad" : ""}`}
            onClick={() => {
              setChoice(index);
              if (index === problem.answer) markSolved(problem.id);
            }}
          >
            {label}
          </button>
        );
      })}
      {answered ? <p className="muted">{problem.why}</p> : null}
      <NoteBox id={`problem:${problem.id}`} label="Notes for this question" />
    </article>
  );
}
