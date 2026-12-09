import { useState, type CSSProperties } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { problemById, problems, topicById, type CodeProblem } from "../data";
import { boilerplate, isLang, sourceLanguage, starterFor, type LangId } from "../lib/languages";
import { runOnServer, type RunResult } from "../lib/runner";
import { useStore } from "../lib/store";
import { DeskSplit } from "./AssignmentDesk";
import { NoteBox } from "./bits";
import { SolveColumn } from "./CaseList";
import { Compiler } from "./CodeEditor";
import { askedAt } from "../data/companies";
import { CompanyMarks } from "./Marks";
import { CodeBlock, Marked, ProblemStatement, statementForCode } from "./ProblemStatement";
import { RefLinks } from "./SheetPage";

export function PracticePage() {
  const { problemId = "" } = useParams();
  const problem = problemById(problemId);
  if (!problem) return <Navigate to="/learn/sheet/patterns" replace />;
  if (problem.kind === "quiz") return <QuizPractice problemId={problem.id} />;
  return <CodePractice key={problem.id} problem={problem} />;
}

function CodePractice({ problem }: { problem: CodeProblem }) {
  const { state, setDraft, setLang, saveSubmission, revealHint, toggleBookmark, toggleFlag } = useStore();
  const topic = topicById(problem.topicId);
  const savedLang = state.langs[problem.id];
  const initialLang: LangId = isLang(savedLang) ? savedLang : sourceLanguage(problem.starter);
  const [language, setLanguage] = useState(initialLang);
  const [code, setCode] = useState(() => starterFor(problem, initialLang, state.drafts));
  const [result, setResult] = useState<RunResult | null>(null);
  const [running, setRunning] = useState(false);
  const [showApproach, setShowApproach] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [statementWidth, setStatementWidth] = useState(480);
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

  async function execute(record: boolean) {
    setRunning(true);
    const outcome = await runOnServer(language, code, problem.tests);
    setResult(outcome);
    setRunning(false);
    if (!record) return;
    const passed = !outcome.error && outcome.results.length > 0 && outcome.results.every((item) => item.ok);
    saveSubmission(problem.id, {
      code,
      language,
      at: new Date().toISOString(),
      passed,
      correct: outcome.results.filter((item) => item.ok).length,
      total: problem.tests.length,
      results: outcome.results,
    });
  }

  const solved = Boolean(state.solved[problem.id]);

  return (
    <div className="desk">
      <header className="desk-top">
        <div>
          {topic?.sheet === "patterns" ? (
            <Link to={`/learn/algorithms/${topic.id}`} className="faint">{topic.title}</Link>
          ) : (
            <Link to="/learn/sheet/patterns" className="faint">DSA sheet</Link>
          )}
          <strong>{problem.title}</strong>
        </div>
        <div className="btn-row">
          <button className="btn-ghost" onClick={() => toggleBookmark(problem.id)}>
            {state.bookmarks.includes(problem.id) ? "Bookmarked" : "Bookmark"}
          </button>
          <button className="btn-ghost" onClick={() => toggleFlag(problem.id)}>
            {state.flags.includes(problem.id) ? "Flagged" : "Flag"}
          </button>
        </div>
      </header>
      <div className="desk-body solve" style={{ "--statement": `${statementWidth}px` } as CSSProperties}>
        <section className="desk-statement">
          <p className={`diff ${problem.difficulty}`}>{problem.difficulty}</p>
          <ProblemStatement statement={statementForCode(problem)} />
          <div className="mark-row statement-marks">
            <CompanyMarks ids={askedAt[problem.id]} />
            <RefLinks links={problem.links} />
          </div>
          <div className="practice-notes">
          <h3>Hints</h3>
          {problem.hints.slice(0, shownHints).map((hint) => (
            <p key={hint} className="callout">{hint}</p>
          ))}
          {shownHints < problem.hints.length ? (
            <button className="btn-ghost" onClick={() => revealHint(problem.id)}>Show hint {shownHints + 1}</button>
          ) : (
            <p className="faint">No hints left.</p>
          )}
          <h3>Approach</h3>
          {showApproach ? <p className="muted">{problem.approach}</p> : <button className="btn-ghost" onClick={() => setShowApproach(true)}>Show the approach</button>}
          <h3>Reference solution</h3>
          {showSolution ? (
            <>
              <pre className="io">{problem.solution}</pre>
              <button className="btn-ghost" onClick={() => { setCode(problem.solution); setDraft(problem.id, problem.solution); }}>Paste into the editor</button>
            </>
          ) : (
            <button className="btn-ghost" onClick={() => setShowSolution(true)}>Show a reference</button>
          )}
          <NoteBox id={`problem:${problem.id}`} label="Notes for this problem" />
          </div>
        </section>
        <DeskSplit onDrag={(delta) => setStatementWidth((current) => Math.min(Math.max(current + delta, 280), 820))} />
        <SolveColumn
          editor={
            <Compiler
              code={code}
              language={language}
              onLanguage={chooseLanguage}
              onChange={(next) => {
                setCode(next);
                setDraft(`${problem.id}:${language}`, next);
              }}
              onRun={() => void execute(false)}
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
            />
          }
          starter={problem.starter}
          tests={problem.tests}
          results={result?.results ?? []}
          note={result?.error || (result && result.logs.length > 0 ? result.logs.join("\n") : "")}
          running={running}
          solved={solved}
          hinted={Boolean(state.solved[problem.id]?.withHint)}
          onRun={() => void execute(false)}
          onSubmit={() => void execute(true)}
        />
      </div>
      <footer className="desk-foot">
        {previous ? <Link to={`/learn/practice/${previous.id}`}>Previous</Link> : <span />}
        {next ? <Link className="btn-green" to={`/learn/practice/${next.id}`}>Next</Link> : <span />}
      </footer>
    </div>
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
      <div className="statement">
        <div className="prob">
          <h3>Task</h3>
          <p><Marked text={problem.prompt} /></p>
        </div>
        {problem.code ? <CodeBlock title="Code" code={problem.code} /> : null}
      </div>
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
            <Marked text={label} />
          </button>
        );
      })}
      {answered ? <p className="muted"><Marked text={problem.why} /></p> : null}
      <NoteBox id={`problem:${problem.id}`} label="Notes for this question" />
    </article>
  );
}
