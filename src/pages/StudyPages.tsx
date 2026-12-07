import { useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { domainOrder, problemById, problems, puzzles, readings, topicById } from "../data";
import { pythonProblems } from "../data/python";
import { runUserCode, type RunResult } from "../lib/runner";
import { useStore } from "../lib/store";
import { Checks, NoteBox, Sections, slug } from "./bits";
import { Compiler, RunConsole } from "./CodeEditor";
import { BrainMark } from "./Marks";

export function SandboxPage() {
  const { state, setSandbox } = useStore();
  const [result, setResult] = useState<RunResult | null>(null);
  const [running, setRunning] = useState(false);

  async function run() {
    setRunning(true);
    setResult(await runUserCode(state.sandbox, [], "script"));
    setRunning(false);
  }

  return (
    <article>
      <p className="kicker">Practice pad</p>
      <h1>Try any idea before it is graded</h1>
      <p className="muted">
        This pad runs JavaScript in your browser. Use <code>console.log</code>. Nothing here is saved as a solved problem. The code itself is kept in this browser.
      </p>
      <Compiler
        code={state.sandbox}
        language="javascript"
        onChange={setSandbox}
        onRun={() => void run()}
        status={
          <>
            <div className="faint">Ctrl or ⌘ Enter runs this pad. Use console.log.</div>
            <div className="btn-row">
              <button className="btn-green" onClick={() => void run()} disabled={running}>
                {running ? "Running" : "Run code"}
              </button>
              <Link to="/learn/python" className="btn-ghost">
                Back to Python
              </Link>
            </div>
          </>
        }
        output={<RunConsole result={result} />}
      />
    </article>
  );
}

export function DomainPage() {
  const list = domainOrder.map((id) => readings.find((reading) => reading.id === id)).filter((reading) => reading !== undefined);
  return (
    <article>
      <p className="kicker">Domain</p>
      <h1>Core CS, in the same place</h1>
      <p className="muted">Five first chapters. Each one has a check and a note. Later courses can add the next chapter without sending you away.</p>
      <div className="tracks" style={{ marginTop: 18 }}>
        {list.map((reading) => (
          <Link key={reading.id} to={`/learn/domain/${reading.id}`} className="track">
            <h3>{reading.title}</h3>
            <p>{reading.summary}</p>
            <span className="go">Read →</span>
          </Link>
        ))}
      </div>
    </article>
  );
}

export function AptitudePage() {
  const list = readings.filter((reading) => reading.area === "aptitude");
  return (
    <article>
      <p className="kicker">Aptitude</p>
      <h1>Quant, practiced on the page</h1>
      <p className="muted">Rules first, then a few questions with the reason underneath. Write extra working in the note.</p>
      <div className="group">
        {list.map((reading) => (
          <Link key={reading.id} to={`/learn/aptitude/${reading.id}`} className="topic-block">
            <i className="dot-state" />
            <span>
              <b>{reading.title}</b>
              <p>{reading.summary}</p>
            </span>
            <span className="count">{reading.checks.length} checks</span>
          </Link>
        ))}
      </div>
    </article>
  );
}

export function ReadingPage({ area }: { area: "domain" | "aptitude" }) {
  const { topicId = "" } = useParams();
  const list = readings.filter((reading) => reading.area === area);
  const reading = list.find((item) => item.id === topicId);
  if (!reading) return <Navigate to={area === "domain" ? "/learn/domain" : "/learn/aptitude"} replace />;
  const base = area === "domain" ? "/learn/domain" : "/learn/aptitude";
  return (
    <div className="split">
      <article className="prose">
        <p className="kicker">{reading.kicker}</p>
        <h1>{reading.title}</h1>
        <p>{reading.summary}</p>
        <Sections sections={reading.sections} />
        <Checks checks={reading.checks} />
        <NoteBox id={`reading:${reading.id}`} label="Notes for this chapter" />
      </article>
      <aside>
        <div className="kicker">In this room</div>
        {list.map((item) => (
          <Link key={item.id} to={`${base}/${item.id}`} className="choice">
            {item.title}
          </Link>
        ))}
        <div className="kicker" style={{ marginTop: 18 }}>
          On this page
        </div>
        {reading.sections.map((section) => (
          <a key={section.h} href={`#${slug(section.h)}`} className="choice">
            {section.h}
          </a>
        ))}
      </aside>
    </div>
  );
}

export function PuzzleListPage() {
  const { state } = useStore();
  return (
    <article>
      <p className="kicker">Puzzles</p>
      <h1>Reason, then read the explanation</h1>
      <p className="muted">Commit to an answer on the page. The explanation stays here, and the graph and binary ideas point back at the DSA sheet.</p>
      {puzzles.map((puzzle) => (
        <Link key={puzzle.id} to={`/learn/puzzles/${puzzle.id}`} className="topic-block">
          <i className={state.puzzles.includes(puzzle.id) ? "dot-state on" : "dot-state"} />
          <span>
            <b>{puzzle.title}</b>
            <p>{puzzle.scene}</p>
          </span>
          <span className="count">{puzzle.minutes} min</span>
        </Link>
      ))}
    </article>
  );
}

export function PuzzlePage() {
  const { puzzleId = "" } = useParams();
  const puzzle = puzzles.find((item) => item.id === puzzleId);
  const { state, passPuzzle } = useStore();
  const [choice, setChoice] = useState<number | null>(null);
  if (!puzzle) return <Navigate to="/learn/puzzles" replace />;
  const answered = choice !== null || state.puzzles.includes(puzzle.id);
  const selected = choice ?? (state.puzzles.includes(puzzle.id) ? puzzle.answer : null);
  return (
    <article>
      <p className="kicker">Puzzle · {puzzle.minutes} min</p>
      <h1>{puzzle.title}</h1>
      <p>{puzzle.prompt}</p>
      <p className="callout">{puzzle.scene}</p>
      {puzzle.choices.map((label, index) => {
        const good = answered && index === puzzle.answer;
        const bad = selected === index && index !== puzzle.answer;
        return (
          <button
            key={label}
            className={`choice ${selected === index ? "on" : ""} ${good ? "good" : ""} ${bad ? "bad" : ""}`}
            onClick={() => {
              setChoice(index);
              if (index === puzzle.answer) passPuzzle(puzzle.id);
            }}
          >
            {label}
          </button>
        );
      })}
      {answered ? (
        <div className="prose">
          {puzzle.explanation.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p>
            Related reading: <Link to="/learn/algorithms">algorithms</Link> and <Link to="/learn/algorithms/search-answers">searching the answer</Link>.
          </p>
        </div>
      ) : null}
      <NoteBox id={`puzzle:${puzzle.id}`} label="Your attempt, in words" />
    </article>
  );
}

export function ReviewPage() {
  const { state } = useStore();
  const flagged = state.flags.flatMap((id) => {
    const python = pythonProblems.find((problem) => problem.id === id);
    if (python) return [{ id: python.id, title: python.title, href: `/learn/python/practice/${python.id}`, where: "Python" }];
    const problem = problemById(id);
    if (!problem) return [];
    return [{ id: problem.id, title: problem.title, href: `/learn/practice/${problem.id}`, where: topicById(problem.topicId)?.title ?? "Sheet" }];
  });
  const hinted = [
    ...problems.filter((problem) => state.solved[problem.id]?.withHint).map((problem) => ({
      id: problem.id,
      title: problem.title,
      href: `/learn/practice/${problem.id}`,
    })),
    ...pythonProblems.filter((problem) => state.solved[problem.id]?.withHint).map((problem) => ({
      id: problem.id,
      title: problem.title,
      href: `/learn/python/practice/${problem.id}`,
    })),
  ];
  const notes = Object.entries(state.notes).filter(([, text]) => text.trim());
  return (
    <article>
      <p className="kicker">Review</p>
      <h1>What to look at again</h1>
      <h2>Flagged</h2>
      {flagged.length === 0 ? <p className="muted">Flag a problem from its page and it will wait here.</p> : flagged.map((problem) => (
        <Link key={problem.id} to={problem.href} className="topic-block">
          <i className="dot-state" />
          <span>
            <b>{problem.title}</b>
            <p>{problem.where}</p>
          </span>
        </Link>
      ))}
      <h2>Solved with a hint</h2>
      {hinted.length === 0 ? <p className="muted">If you open a hint and then pass, the solve is marked here.</p> : hinted.map((problem) => (
        <Link key={problem.id} to={problem.href} className="choice">
          {problem.title}
        </Link>
      ))}
      <h2>Notes</h2>
      {notes.length === 0 ? <p className="muted">Notes from lessons, problems, and puzzles show up here.</p> : notes.map(([id, text]) => (
        <article key={id} className="card" style={{ padding: 14, marginTop: 8 }}>
          <div className="kicker">{id}</div>
          <p style={{ whiteSpace: "pre-wrap" }}>{text}</p>
        </article>
      ))}
    </article>
  );
}

export function LoginPage() {
  const { state, setName } = useStore();
  const [name, setDraft] = useState(state.name);
  return (
    <main className="login-card card">
      <Link to="/" className="brand">
        <span className="mark">
          <BrainMark />
        </span>{" "}
        MethodMind
      </Link>
      <h1>Keep your place</h1>
      <p className="muted">
        This name is only a label for the progress panel. There is no account server. Solved problems, notes, flags, and the practice pad stay in this browser.
      </p>
      <input className="search" value={name} onChange={(event) => setDraft(event.target.value)} placeholder="First name" aria-label="First name" />
      <div className="btn-row" style={{ marginTop: 14 }}>
        <Link
          to="/learn/python"
          className="btn-green"
          onClick={() => {
            if (name.trim()) setName(name);
          }}
        >
          Continue
        </Link>
        <Link to="/" className="btn-ghost">
          Back
        </Link>
      </div>
    </main>
  );
}

export function NotFound() {
  return (
    <main className="login-card">
      <h1>That page is not on the path.</h1>
      <Link to="/" className="btn-green">
        Go home
      </Link>
    </main>
  );
}
