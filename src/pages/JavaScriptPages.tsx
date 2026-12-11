import { useCallback, useMemo, useState, type CSSProperties, type ReactNode } from "react";
import { Link, Navigate, useParams, useSearchParams } from "react-router-dom";
import {
  javascriptConceptById,
  javascriptConcepts,
  javascriptModules,
  javascriptProblems,
  problemsForJavascript,
  type JsCheck,
  type JsConcept,
  type JsFunctionProblem,
  type JsPageProblem,
  type JsProblem,
} from "../data/javascript";
import { runUserCode } from "../lib/runner";
import { longestStreak, streakEndingToday, useStore, type Submission } from "../lib/store";
import { htmlDocument } from "../data/htmlDocument";
import { Marked, ProblemStatement, statementForJs } from "./ProblemStatement";
import { NoteBox } from "./bits";
import { SolveColumn } from "./CaseList";
import { CodeEditor } from "./CodeEditor";
import { WebBench, type PageResult } from "./WebBench";
import { DeskSplit } from "./AssignmentDesk";
import { LessonAccess, javascriptLessonFree, useCourseAccess } from "./CourseGate";

const padHtml = htmlDocument(`<h1>Hello</h1>\n<p id="out">Change me from JavaScript.</p>\n<button id="go" type="button">Run</button>`);
const padCss = `body { font-family: sans-serif; margin: 24px; }\nbutton { font: inherit; padding: 8px 12px; }\n`;
const padJs = `const button = document.querySelector("#go");\nconst out = document.querySelector("#out");\nbutton.addEventListener("click", () => {\n  out.textContent = "The button ran.";\n});\n`;

export function JavaScriptCoursePage() {
  const { state } = useStore();
  const access = useCourseAccess();
  const days = streakEndingToday(state.activity);
  const best = longestStreak(state.activity);
  const totals = tally(state.checks, state.solved, state.watched);

  return (
    <article>
      <p className="kicker">JavaScript · browser to language</p>
      <h1>
        Learn JavaScript <span className="green">here</span>, session by session.
      </h1>
      <p className="muted" style={{ maxWidth: 720 }}>
        {javascriptConcepts.length} sessions in the same order as Hitesh Choudhary&apos;s JavaScript course. Each one has the video,
        notes written for that topic, questions, and at least five problems. Pages that need HTML, CSS, and JavaScript open in the browser preview.
      </p>
      <div className="card" style={{ padding: 16, marginTop: 16 }}>
        <div className="spread">
          <div>
            <b>{days}</b> day streak
            <div className="faint">Longest streak {best}</div>
          </div>
          <div>
            <b>
              {totals.checksDone}/{totals.checksTotal}
            </b>
            <div className="faint">Questions</div>
          </div>
          <div>
            <b>
              {totals.codeDone}/{totals.codeTotal}
            </b>
            <div className="faint">Problems</div>
          </div>
          <div>
            <b>
              {totals.watched}/{javascriptConcepts.length}
            </b>
            <div className="faint">Videos marked watched</div>
          </div>
        </div>
        <div className="bar">
          <span style={{ width: `${totals.percent}%` }} />
        </div>
        <div className="btn-row" style={{ marginTop: 12 }}>
          <Link to={`/learn/javascript/${javascriptConcepts[0].id}`} className="btn-green">
            {totals.percent === 0 ? "Start session 1" : "Continue"}
          </Link>
          <Link to="/learn/javascript/pad" className="btn-ghost">
            Web pad
          </Link>
          <Link to="/learn/courses" className="btn-ghost">
            All courses
          </Link>
        </div>
      </div>
      {javascriptModules.map((module) => {
        const sessions = javascriptConcepts.filter((concept) => concept.module === module.id);
        return (
          <section key={module.id}>
            <h2 style={{ marginTop: 28 }}>{module.title}</h2>
            <p className="muted">{module.blurb}</p>
            {sessions.map((concept) => {
              const row = conceptRow(concept, state.checks, state.solved, state.watched);
              const done = row.mcq === row.mcqTotal && row.code === row.codeTotal;
              return (
                <Link key={concept.id} to={`/learn/javascript/${concept.id}`} className="topic-block">
                  <i className={done ? "dot-state on" : "dot-state"} />
                  <span>
                    <b>
                      {concept.order}. {concept.title}
                    </b>
                    <LessonAccess free={javascriptLessonFree(concept.id)} ready={access.ready} subscribed={access.subscribed} />
                    <p>
                      {concept.summary} · {row.watched ? "video watched" : "video"} · {row.mcq}/{row.mcqTotal} questions · {row.code}/
                      {row.codeTotal} code
                    </p>
                  </span>
                </Link>
              );
            })}
          </section>
        );
      })}
    </article>
  );
}

export function JavaScriptSessionPage() {
  const { conceptId = "" } = useParams();
  const concept = javascriptConceptById(conceptId);
  const { state, markWatched } = useStore();
  if (!concept) return <Navigate to="/learn/javascript" replace />;
  const index = javascriptConcepts.findIndex((item) => item.id === concept.id);
  const previous = javascriptConcepts[index - 1];
  const next = javascriptConcepts[index + 1];
  const coding = problemsForJavascript(concept.id);
  const watched = state.watched.includes(concept.id);
  const video = concept.video;
  const pageWork = coding.some((problem) => problem.kind === "page");

  return (
    <article>
      <p className="kicker">
        <Link to="/learn/javascript">JavaScript</Link> · session {concept.order} of {javascriptConcepts.length} · {concept.minutes} min ·{" "}
        {video.language}
        {watched ? <span className="watched-kicker">Watched</span> : null}
      </p>
      <h1>{concept.title}</h1>
      <p>{concept.summary}</p>
      <section className="lesson-stage" aria-label="Lesson video">
        <div className="video-frame">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?rel=0`}
            title={`${video.title} by ${video.author}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
        <aside className="player-card">
          <p className="kicker">English lesson</p>
          <h2>{video.title}</h2>
          <p className="player-byline">
            {video.author} · {video.language} · {concept.minutes} min
          </p>
          <p className="player-blurb">Watch it here. The notes sit under this player. Questions and the problem are in Assignments.</p>
          <div className="btn-row">
            {watched ? (
              <span className="watched-chip" role="status">
                <span className="watched-check" aria-hidden="true">✓</span>
                Watched
              </span>
            ) : (
              <button className="btn-ghost" onClick={() => markWatched(concept.id)}>
                I watched this lesson
              </button>
            )}
            <a className="btn-ghost" href={`https://www.youtube.com/watch?v=${video.youtubeId}`} target="_blank" rel="noreferrer">
              Open on YouTube
            </a>
          </div>
        </aside>
      </section>
      <div className="prose notes-doc">
        <h2>Notes</h2>
        {concept.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <h2>See it in code</h2>
        <pre className="sample-card">{concept.sample}</pre>
        <div className="callout">
          <b>A mistake this session is built to catch. </b>
          {concept.mistake}
        </div>
        <NoteBox id={`js:${concept.id}`} label="Your notes for this session" />
      </div>
      <section className="assign-cta">
        <div>
          <h2>Assignments</h2>
          <p className="muted">
            {concept.checks.length} questions and {coding.length} {coding.length === 1 ? "problem" : "problems"}.
            {pageWork ? " The coding problem uses the HTML, CSS, and JavaScript preview." : " The coding problem runs JavaScript in the browser."}
          </p>
        </div>
        <Link to={`/learn/javascript/${concept.id}/assign`} className="btn-green">
          Assignments
        </Link>
      </section>
      <div className="btn-row" style={{ marginTop: 16 }}>
        {previous ? (
          <Link to={`/learn/javascript/${previous.id}`} className="btn-ghost">
            Previous
          </Link>
        ) : null}
        {next ? (
          <Link to={`/learn/javascript/${next.id}`} className="btn-green">
            Next session
          </Link>
        ) : null}
      </div>
    </article>
  );
}

export function JavaScriptPadPage() {
  const { state, setDraft } = useStore();
  const html = htmlDocument(state.drafts["web-pad:html"] ?? padHtml);
  const css = state.drafts["web-pad:css"] ?? padCss;
  const js = state.drafts["web-pad:js"] ?? padJs;
  const tree = state.drafts["web-pad:tree"] ?? "";
  return (
    <div className="desk">
      <header className="desk-top">
        <div>
          <Link to="/learn/javascript" className="faint">
            JavaScript
          </Link>
          <strong>Web pad</strong>
        </div>
        <Link to="/learn/javascript" className="btn-ghost">
          Back to the course
        </Link>
      </header>
      <WebBench
        html={html}
        css={css}
        js={js}
        onHtml={(value) => setDraft("web-pad:html", value)}
        onCss={(value) => setDraft("web-pad:css", value)}
        onJs={(value) => setDraft("web-pad:js", value)}
        tree={tree}
        onTree={(value) => setDraft("web-pad:tree", value)}
      />
    </div>
  );
}

type Item = { kind: "mcq"; check: JsCheck } | { kind: "code"; problem: JsProblem };

export function JavaScriptDesk() {
  const { conceptId = "" } = useParams();
  const concept = javascriptConceptById(conceptId);
  const items = useMemo<Item[]>(() => {
    if (!concept) return [];
    return [
      ...concept.checks.map((check) => ({ kind: "mcq" as const, check })),
      ...problemsForJavascript(concept.id).map((problem) => ({ kind: "code" as const, problem })),
    ];
  }, [concept]);
  if (!concept || items.length === 0) return <Navigate to="/learn/javascript" replace />;
  return <Desk concept={concept} items={items} />;
}

function Desk({ concept, items }: { concept: JsConcept; items: Item[] }) {
  const [params, setParams] = useSearchParams();
  const { state, pickChoice, gradeChecks, clearChoice, tryItem, saveSubmission, setDraft } = useStore();
  const lessonKey = `js:${concept.id}`;
  const [graded, setGraded] = useState(() => sessionStorage.getItem(`desk-grade:${lessonKey}`) === "1");
  const [statementWidth, setStatementWidth] = useState(420);
  const rawIndex = Number(params.get("q") ?? "0");
  const index = Number.isFinite(rawIndex) ? Math.min(Math.max(Math.trunc(rawIndex), 0), items.length - 1) : 0;
  const item = items[index];
  const finished = items.every((entry) =>
    entry.kind === "mcq" ? state.checks.includes(entry.check.id) : Boolean(state.solved[entry.problem.id]),
  );
  const coding = item.kind === "code";

  function go(next: number) {
    const query = new URLSearchParams(params);
    query.set("q", String(Math.min(Math.max(next, 0), items.length - 1)));
    setParams(query, { replace: true });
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
          <Link to={`/learn/javascript/${concept.id}`} className="faint">
            {concept.order}. {concept.title}
          </Link>
          <strong>Assignments</strong>
        </div>
        {graded ? (
          <Link to={`/learn/javascript/${concept.id}`} className={finished ? "btn-green" : "btn-ghost"}>
            Back to the lesson
          </Link>
        ) : (
          <button type="button" className="btn-green" onClick={submitLesson}>
            Submit lesson
          </button>
        )}
      </header>
      <div
        className={item.kind === "mcq" ? "desk-body mcq" : item.problem.kind === "page" ? "desk-body page code" : "desk-body code"}
        style={coding ? ({ "--statement": `${statementWidth}px`, "--palette": item.problem.kind === "page" ? "168px" : "210px" } as CSSProperties) : undefined}
      >
        {item.kind === "mcq" ? (
          <Mcq
            number={index + 1}
            check={item.check}
            pick={state.picks[item.check.id]}
            reveal={graded}
            onPick={(choice) => choose(item.check.id, choice, item.check.answer)}
            onClear={() => clearChoice(item.check.id)}
          />
        ) : item.problem.kind === "page" ? (
          <PagePane
            key={item.problem.id}
            problem={item.problem}
            splitter={<DeskSplit onDrag={(delta) => setStatementWidth((current) => Math.min(Math.max(current + delta, 240), 820))} />}
            drafts={state.drafts}
            submission={state.submissions[item.problem.id]}
            onDraft={setDraft}
            onRun={() => tryItem(item.problem.id)}
            onSubmit={(submission) => saveSubmission(item.problem.id, submission)}
          />
        ) : (
          <FunctionPane
            key={item.problem.id}
            problem={item.problem}
            splitter={<DeskSplit onDrag={(delta) => setStatementWidth((current) => Math.min(Math.max(current + delta, 240), 820))} />}
            drafts={state.drafts}
            submission={state.submissions[item.problem.id]}
            onDraft={setDraft}
            onRun={() => tryItem(item.problem.id)}
            onSubmit={(submission) => saveSubmission(item.problem.id, submission)}
          />
        )}
        <aside className="desk-palette">
          <div className="faint">{concept.title}</div>
          <div className="desk-numbers">
            {items.map((entry, entryIndex) => {
              const id = entry.kind === "mcq" ? entry.check.id : entry.problem.id;
              const attempted = entry.kind === "mcq" ? state.picks[id] !== undefined : Boolean(state.solved[id] || state.submissions[id]);
              const ok = entry.kind === "mcq" ? state.checks.includes(id) : Boolean(state.solved[id]);
              const classes = ["q-num"];
              if (entryIndex === index) classes.push("current");
              if (graded && ok) classes.push("ok");
              else if (attempted) classes.push("tried");
              return (
                <button key={id} type="button" className={classes.join(" ")} onClick={() => go(entryIndex)}>
                  {entryIndex + 1}
                </button>
              );
            })}
          </div>
        </aside>
      </div>
      <footer className="desk-foot">
        <span className="faint">
          {graded ? `Score: ${items.filter((entry) => (entry.kind === "mcq" ? state.checks.includes(entry.check.id) : Boolean(state.solved[entry.problem.id]))).length} of ${items.length}` : "Answer the questions and assignments, then submit the lesson to see the score."} · {index + 1} / {items.length}
        </span>
        <div className="btn-row">
          <button type="button" className="btn-ghost" disabled={index === 0} onClick={() => go(index - 1)}>
            Previous
          </button>
          <button type="button" className="btn-green" disabled={index === items.length - 1} onClick={() => go(index + 1)}>
            Next
          </button>
        </div>
      </footer>
    </div>
  );
}

function Mcq({
  number,
  check,
  pick,
  reveal,
  onPick,
  onClear,
}: {
  number: number;
  check: JsCheck;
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
          const mark = !reveal ? (on ? "on" : "") : choiceIndex === check.answer ? "good" : on ? "bad" : "";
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

function FunctionPane({
  problem,
  drafts,
  submission,
  splitter,
  onDraft,
  onRun,
  onSubmit,
}: {
  problem: JsFunctionProblem;
  drafts: Record<string, string>;
  submission?: Submission;
  splitter?: ReactNode;
  onDraft: (id: string, text: string) => void;
  onRun: () => void;
  onSubmit: (submission: Submission) => void;
}) {
  const [code, setCode] = useState(drafts[`${problem.id}:javascript`] ?? submission?.code ?? problem.starter);
  const [results, setResults] = useState(submission?.results ?? []);
  const [error, setError] = useState("");
  const [logs, setLogs] = useState("");
  const [busy, setBusy] = useState(false);

  async function execute(record: boolean) {
    setBusy(true);
    onRun();
    const body = await runUserCode(code, problem.tests, "solve");
    setBusy(false);
    setResults(body.results);
    setLogs(body.logs.join("\n"));
    setError(body.error ?? "");
    if (!record) return;
    const correct = body.results.filter((result) => result.ok).length;
    onSubmit({
      code,
      language: "javascript",
      at: new Date().toISOString(),
      passed: body.results.length === problem.tests.length && body.results.every((result) => result.ok) && !body.error,
      correct,
      total: problem.tests.length,
      results: body.results,
    });
  }

  return (
    <>
      <section className="desk-statement">
        <h2>{problem.title}</h2>
        <p className={`diff ${problem.difficulty}`}>{problem.difficulty}</p>
        <ProblemStatement statement={statementForJs(problem)} />
      </section>
      {splitter}
      <SolveColumn
        editor={
          <div className="desk-editor">
            <div className="desk-editor-bar">
              <span className="lang-lock">JavaScript</span>
              <span className="faint">Paste is off. Type the function.</span>
              <button type="button" className="btn-ghost desk-reset" onClick={() => { setCode(problem.starter); onDraft(`${problem.id}:javascript`, problem.starter); }}>
                Reset
              </button>
            </div>
            <CodeEditor
              code={code}
              language="javascript"
              readOnly={false}
              onChange={(next) => {
                setCode(next);
                onDraft(`${problem.id}:javascript`, next);
              }}
              onRun={() => void execute(false)}
            />
          </div>
        }
        starter={problem.starter}
        tests={problem.tests}
        results={results}
        note={error || logs}
        running={busy}
        solved={Boolean(submission?.passed)}
        onRun={() => void execute(false)}
        onSubmit={() => void execute(true)}
      />
    </>
  );
}

function PagePane({
  problem,
  drafts,
  submission,
  splitter,
  onDraft,
  onRun,
  onSubmit,
}: {
  problem: JsPageProblem;
  drafts: Record<string, string>;
  submission?: Submission;
  splitter?: ReactNode;
  onDraft: (id: string, text: string) => void;
  onRun: () => void;
  onSubmit: (submission: Submission) => void;
}) {
  const saved = readPage(submission?.code);
  const [html, setHtml] = useState(() => htmlDocument(drafts[`${problem.id}:html`] ?? saved?.html ?? problem.html));
  const [css, setCss] = useState(drafts[`${problem.id}:css`] ?? saved?.css ?? problem.css);
  const [js, setJs] = useState(drafts[`${problem.id}:js`] ?? saved?.js ?? problem.js);
  const tree = drafts[`${problem.id}:tree`] ?? saved?.tree ?? "";

  const onChecked = useCallback(
    (results: PageResult[]) => {
      onRun();
      const correct = results.filter((result) => result.ok).length;
      onSubmit({
        code: pageCode(html, css, js, tree),
        language: "page",
        at: new Date().toISOString(),
        passed: results.length === problem.checks.length && results.every((result) => result.ok),
        correct,
        total: problem.checks.length,
        results: results.map((result) => ({ ok: result.ok, expected: result.label, got: result.detail })),
      });
    },
    [css, html, js, onRun, onSubmit, problem.checks.length, tree],
  );

  return (
    <>
      <section className="desk-statement">
        <h2>{problem.title}</h2>
        <p className={`diff ${problem.difficulty}`}>{problem.difficulty}</p>
        <ProblemStatement statement={statementForJs(problem)} />
      </section>
      {splitter}
      <section className="desk-work">
        <WebBench
          html={html}
          css={css}
          js={js}
          checks={problem.checks}
          onHtml={(value) => {
            setHtml(value);
            onDraft(`${problem.id}:html`, value);
          }}
          onCss={(value) => {
            setCss(value);
            onDraft(`${problem.id}:css`, value);
          }}
          onJs={(value) => {
            setJs(value);
            onDraft(`${problem.id}:js`, value);
          }}
          tree={tree}
          onTree={(value) => onDraft(`${problem.id}:tree`, value)}
          onChecked={onChecked}
        />
      </section>
    </>
  );
}

function pageCode(html: string, css: string, js: string, tree: string): string {
  const withTree = JSON.stringify({ html, css, js, ...(tree ? { tree } : {}) });
  return withTree.length <= 50_000 ? withTree : JSON.stringify({ html, css, js });
}

function readPage(code: string | undefined): { html: string; css: string; js: string; tree?: string } | undefined {
  if (!code) return undefined;
  try {
    const parsed = JSON.parse(code) as { html?: string; css?: string; js?: string; tree?: string };
    if (typeof parsed.html !== "string") return undefined;
    return { html: parsed.html, css: parsed.css ?? "", js: parsed.js ?? "", tree: typeof parsed.tree === "string" ? parsed.tree : undefined };
  } catch {
    return undefined;
  }
}

function tally(checks: string[], solved: Record<string, { at: string }>, watched: string[]) {
  const checksTotal = javascriptConcepts.reduce((sum, concept) => sum + concept.checks.length, 0);
  const checksDone = javascriptConcepts.reduce((sum, concept) => sum + concept.checks.filter((check) => checks.includes(check.id)).length, 0);
  const codeTotal = javascriptProblems.length;
  const codeDone = javascriptProblems.filter((problem) => solved[problem.id]).length;
  const seen = javascriptConcepts.filter((concept) => watched.includes(concept.id)).length;
  const done = checksDone + codeDone + seen;
  const total = checksTotal + codeTotal + javascriptConcepts.length;
  return { checksDone, checksTotal, codeDone, codeTotal, watched: seen, percent: total === 0 ? 0 : Math.round((done / total) * 100) };
}

function conceptRow(concept: JsConcept, checks: string[], solved: Record<string, { at: string }>, watched: string[]) {
  const coding = problemsForJavascript(concept.id);
  return {
    mcq: concept.checks.filter((check) => checks.includes(check.id)).length,
    mcqTotal: concept.checks.length,
    code: coding.filter((problem) => solved[problem.id]).length,
    codeTotal: coding.length,
    watched: watched.includes(concept.id),
  };
}
