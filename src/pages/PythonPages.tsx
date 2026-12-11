import { useEffect, useState, type CSSProperties } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { assignmentProblems, onSheet, problems, puzzles, readings, topics } from "../data";
import { javascriptConcepts, javascriptProblems } from "../data/javascript";
import {
  problemsForConcept,
  pythonConceptById,
  pythonConcepts,
  pythonModules,
  pythonProblemById,
  pythonProblems,
  type PyConcept,
  type PyFrame,
  type PyProblem,
} from "../data/python";
import { boilerplate, isLang, sourceLanguage, starterFor, type LangId } from "../lib/languages";
import { runPython } from "../lib/pyRunner";
import { runOnServer, type RunResult } from "../lib/runner";
import { longestStreak, streakEndingToday, useStore } from "../lib/store";
import { DeskSplit } from "./AssignmentDesk";
import { NoteBox } from "./bits";
import { ProblemStatement, statementForCode } from "./ProblemStatement";
import { RewardPanel } from "./Rewards";
import { SolveColumn } from "./CaseList";
import { LessonAccess, pythonLessonFree, useCourseAccess } from "./CourseGate";
import { Compiler, RunConsole } from "./CodeEditor";

export function PythonCoursePage() {
  const { state } = useStore();
  const access = useCourseAccess();
  const days = streakEndingToday(state.activity);
  const best = longestStreak(state.activity);
  const totals = tally(state.checks, state.solved, state.watched);

  return (
    <article>
      <p className="kicker">Python · basics to advanced</p>
      <h1>
        Learn Python <span className="green">here</span>, from the first line.
      </h1>
      <p className="muted" style={{ maxWidth: 680 }}>
        {pythonConcepts.length} sessions, one for each video in the Telusko Python 2026 course. Every session has the
        video, notes for that topic, questions, and a coding assignment. You write and run the code on this site.
      </p>
      <div className="card" style={{ padding: 16, marginTop: 16 }}>
        <div className="spread">
          <div>
            <b>{days}</b> day streak
            <div className="faint">Longest streak {best} · {activeDays(state.activity)} active days</div>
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
            <div className="faint">Coding problems</div>
          </div>
          <div>
            <b>
              {totals.watched}/{pythonConcepts.length}
            </b>
            <div className="faint">Videos marked watched</div>
          </div>
        </div>
        <div className="bar">
          <span style={{ width: `${totals.percent}%` }} />
        </div>
        <div className="btn-row" style={{ marginTop: 12 }}>
          <Link to={`/learn/python/${pythonConcepts[0].id}`} className="btn-green">
            {totals.percent === 0 ? "Start session 1" : "Continue"}
          </Link>
          <Link to="/learn/python/pad" className="btn-ghost">
            Python pad
          </Link>
          <Link to="/learn/courses" className="btn-ghost">
            All courses and streaks
          </Link>
        </div>
      </div>
      {pythonModules.map((module) => {
        const sessions = pythonConcepts.filter((concept) => concept.module === module.id);
        return (
          <section key={module.id}>
            <h2 style={{ marginTop: 28 }}>{module.title}</h2>
            <p className="muted">{module.blurb}</p>
            {sessions.map((concept) => {
              const row = conceptRow(concept, state.checks, state.solved, state.watched);
              const done = row.mcq === row.mcqTotal && row.code === row.codeTotal;
              return (
                <Link key={concept.id} to={`/learn/python/${concept.id}`} className="topic-block">
                  <i className={done ? "dot-state on" : "dot-state"} />
                  <span>
                    <b>
                      {concept.order}. {concept.title}
                    </b>
                    <LessonAccess free={pythonLessonFree(concept.id)} ready={access.ready} subscribed={access.subscribed} />
                    <p>
                      {concept.summary} · {row.watched ? "video watched" : "video"} · {row.mcq}/{row.mcqTotal} questions ·{" "}
                      {row.code}/{row.codeTotal} code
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

export function PythonSessionPage() {
  const { conceptId = "" } = useParams();
  const concept = pythonConceptById(conceptId);
  const { state, markWatched } = useStore();
  if (!concept) return <Navigate to="/learn/python" replace />;
  const index = pythonConcepts.findIndex((item) => item.id === concept.id);
  const previous = pythonConcepts[index - 1];
  const next = pythonConcepts[index + 1];
  const coding = problemsForConcept(concept.id);
  const watched = state.watched.includes(concept.id);
  const video = concept.video;
  const attempted = topicAttempted(concept, coding, state.checks, state.solved, state.tried, state.picks, state.submissions);
  const assignmentCount = concept.checks.length + coding.length;

  return (
    <article>
      <p className="kicker">
        <Link to="/learn/python">Python</Link> · session {concept.order} of {pythonConcepts.length} · {concept.minutes} min ·{" "}
        {video.language}
        {watched ? <span className="watched-kicker">Watched</span> : null}
      </p>
      <h1>{concept.title}</h1>
      <p>{concept.summary}</p>
      <Animator key={concept.id} frames={concept.frames} />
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
          <p className="player-blurb">Watch it here. The notes sit under this player, and the questions and code are in Assignments.</p>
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
        <CopySample code={concept.sample} />
        <div className="callout">
          <b>A mistake this session is built to catch. </b>
          {concept.mistake}
        </div>
        <NoteBox id={`py:${concept.id}`} label="Your notes for this session" />
      </div>
      <section className="assign-cta">
        <div>
          <h2>Assignments</h2>
          <p className="muted">
            {assignmentCount} items for this topic: {concept.checks.length} questions and {coding.length} coding problems. Pick a
            language in the editor and type the solution there.
          </p>
        </div>
        {attempted ? (
          <div className="btn-row">
            <Link to={`/learn/python/${concept.id}/assign?mode=practice`} className="btn-green">
              Practice
            </Link>
            <Link to={`/learn/python/${concept.id}/assign?mode=submission`} className="btn-ghost">
              Show submission
            </Link>
          </div>
        ) : (
          <Link to={`/learn/python/${concept.id}/assign`} className="btn-green">
            Assignments
          </Link>
        )}
      </section>
      <LessonPager
        previous={previous}
        next={next}
        previousHref={previous ? `/learn/python/${previous.id}` : undefined}
        nextHref={next ? `/learn/python/${next.id}` : undefined}
        doneHref="/learn/courses"
        doneLabel="Course tracker"
      />
    </article>
  );
}

function CopySample({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="sample-card">
      <div className="spread">
        <span>Example</span>
        <button
          type="button"
          className="text-btn"
          onClick={() => {
            void navigator.clipboard.writeText(code);
            setCopied(true);
          }}
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre>{code}</pre>
    </div>
  );
}

function topicAttempted(
  concept: PyConcept,
  coding: PyProblem[],
  checks: string[],
  solved: Record<string, { at: string }>,
  tried: string[],
  picks: Record<string, number>,
  submissions: Record<string, { passed: boolean }>,
): boolean {
  if (concept.checks.some((check) => checks.includes(check.id) || tried.includes(check.id) || picks[check.id] !== undefined)) return true;
  return coding.some((problem) => Boolean(solved[problem.id] || submissions[problem.id] || tried.includes(problem.id)));
}

export function PythonPracticePage() {
  const { problemId = "" } = useParams();
  const problem = pythonProblemById(problemId);
  if (!problem) return <Navigate to="/learn/python" replace />;
  return <PyEditor key={problem.id} problem={problem} />;
}

export function PythonPadPage() {
  const { state, setPythonPad } = useStore();
  const [code, setCode] = useState(state.pythonPad);
  const [result, setResult] = useState<RunResult | null>(null);
  const [running, setRunning] = useState(false);

  async function run() {
    setRunning(true);
    setResult(await runPython(code, [], "script"));
    setRunning(false);
  }

  return (
    <article>
      <p className="kicker">
        <Link to="/learn/python">Python</Link> · pad
      </p>
      <h1>Try a line before it is graded</h1>
      <p className="muted">
        This runs Python in your browser. Use print. Nothing here is marked solved. The first run downloads the interpreter,
        then later runs start quickly.
      </p>
      <Compiler
        code={code}
        language="python"
        onChange={(next) => {
          setCode(next);
          setPythonPad(next);
        }}
        onRun={() => void run()}
        status={
          <>
            <div className="faint">Ctrl or ⌘ Enter runs this pad.</div>
            <div className="btn-row">
              <button className="btn-green" onClick={() => void run()} disabled={running}>
                {running ? "Running" : "Run code"}
              </button>
              <Link to="/learn/python/program" className="btn-ghost">
                Back to the first session
              </Link>
            </div>
          </>
        }
        output={<RunConsole result={result} />}
      />
    </article>
  );
}

export function CoursesPage() {
  const { state } = useStore();
  const days = streakEndingToday(state.activity);
  const best = longestStreak(state.activity);
  const python = tally(state.checks, state.solved, state.watched);
  const patternTopics = topics.filter((topic) => topic.sheet === "patterns");
  const patternProblems = problems.filter((problem) => patternTopics.some((topic) => topic.id === problem.topicId) && onSheet(problem));
  const sheetDone = patternProblems.filter((problem) => state.solved[problem.id]).length;
  const algorithmsDone = patternTopics.filter((topic) => {
    const questions = topic.checks.every((check) => state.checks.includes(check.id));
    const coding = assignmentProblems(topic.id);
    return questions && coding.length > 0 && coding.every((problem) => state.solved[problem.id]);
  }).length;
  const aptitudeChecks = readings.filter((reading) => reading.area === "aptitude").flatMap((reading) => reading.checks);
  const aptitudeDone = aptitudeChecks.filter((check) => state.checks.includes(check.id)).length;
  const puzzlesDone = puzzles.filter((puzzle) => state.puzzles.includes(puzzle.id)).length;
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const firstWeekday = new Date(year, month, 1).getDay();
  const count = new Date(year, month + 1, 0).getDate();
  const label = now.toLocaleString("en", { month: "long", year: "numeric" });

  const cards = [
    {
      title: "Python",
      status: "Subscription",
      access: "premium" as const,
      href: "/learn/python",
      text: `${pythonConcepts.length} sessions from the Telusko Python 2026 course, each with the video, notes, questions, and coding problems.`,
      done: python.checksDone + python.codeDone + python.watched,
      total: python.checksTotal + python.codeTotal + pythonConcepts.length,
      note: `${python.watched} ${python.watched === 1 ? "video" : "videos"} · ${python.checksDone} ${python.checksDone === 1 ? "question" : "questions"} · ${python.codeDone} solved`,
    },
    {
      title: "Algorithms",
      status: "Subscription",
      access: "premium" as const,
      href: "/learn/algorithms",
      text: "The concept for each algorithm, then an assignment with questions and coding problems.",
      done: algorithmsDone,
      total: patternTopics.length,
      note: `${algorithmsDone} of ${patternTopics.length} topics complete`,
    },
    {
      title: "DSA sheet",
      status: "Open now",
      access: "free" as const,
      href: "/learn/sheet/patterns",
      text: "The problem list, from arrays through dynamic programming.",
      done: sheetDone,
      total: patternProblems.length,
      note: `${sheetDone} of ${patternProblems.length} problems solved`,
    },
    {
      title: "Quant aptitude",
      status: "Open now",
      access: "free" as const,
      href: "/learn/aptitude/number-system",
      text: "Number system, percentages, ratio, work, averages, and speed.",
      done: aptitudeDone,
      total: aptitudeChecks.length,
      note: `${aptitudeDone} of ${aptitudeChecks.length} checks`,
    },
    {
      title: "Practice pad",
      status: "Optional",
      access: "free" as const,
      href: "/learn/sandbox",
      text: "A scratch editor for trying a line of code. Nothing here is graded, so use it only when you want it.",
      done: 0,
      total: 0,
      note: "Not part of a course",
    },
    {
      title: "Puzzles",
      status: "Open now",
      access: "free" as const,
      href: "/learn/puzzles",
      text: "Reasoning problems with the explanation after you commit to an answer.",
      done: puzzlesDone,
      total: puzzles.length,
      note: `${puzzlesDone} of ${puzzles.length} solved`,
    },
    {
      title: "JavaScript",
      status: "Subscription",
      access: "premium" as const,
      href: "/learn/javascript",
      text: `${javascriptConcepts.length} sessions from Hitesh Choudhary's JavaScript course, with notes, questions, and a browser preview for HTML, CSS, and JavaScript.`,
      done: javascriptProblems.filter((problem) => state.solved[problem.id]).length + javascriptConcepts.filter((concept) => state.watched.includes(concept.id)).length,
      total: javascriptProblems.length + javascriptConcepts.length,
      note: `${javascriptConcepts.length} sessions · ${javascriptProblems.length} problems`,
    },
    {
      title: "Backend",
      status: "Coming soon",
      href: "",
      text: "APIs, servers, and the request path, once the language course feels steady.",
      done: 0,
      total: 0,
      note: "Coming soon",
    },
    {
      title: "Databases",
      status: "Coming soon",
      href: "",
      text: "Tables, queries, and how an application stores what it needs to remember.",
      done: 0,
      total: 0,
      note: "Coming soon",
    },
    {
      title: "AI",
      status: "Coming soon",
      href: "",
      text: "Models, prompts, and the ideas underneath modern tools, taught on this site.",
      done: 0,
      total: 0,
      note: "Coming soon",
    },
  ];

  return (
    <article>
      <p className="kicker">Courses</p>
      <h1>
        Everything you are <span className="green">studying</span>
      </h1>
      <p className="muted" style={{ maxWidth: 680 }}>
        Open a course from this page. Python is the language course. Aptitude, puzzles, and the practice pad live here too. Frontend, backend, databases, and AI will take a card here when the lessons
        are ready. A streak grows on any day you pass a question, solve a problem, or mark a lesson watched. Marks grow from that same work.
      </p>
      <RewardPanel />
      <div className="card" style={{ padding: 16, marginTop: 16 }}>
        <div className="spread">
          <div>
            <div className="kicker">Consistency</div>
            <b style={{ fontSize: 28 }}>{days}</b>
            <div className="faint">day streak · longest {best}</div>
          </div>
          <div>
            <div className="kicker">{label}</div>
            <div className="cal">
              {["S", "M", "T", "W", "T", "F", "S"].map((day, index) => (
                <b key={`${day}${index}`}>{day}</b>
              ))}
              {Array.from({ length: firstWeekday }, (_, index) => (
                <i key={`pad-${index}`} />
              ))}
              {Array.from({ length: count }, (_, index) => {
                const day = index + 1;
                const key = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
                const today = day === now.getDate();
                return (
                  <i key={key} className={`${state.activity[key] ? "on" : ""} ${today ? "today" : ""}`}>
                    {day}
                  </i>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      <div className="course-grid" style={{ marginTop: 18 }}>
        {cards.map((card) => {
          const width = card.total === 0 ? 0 : Math.round((card.done / card.total) * 100);
          return (
            <article key={card.title} className="card" style={{ padding: 18 }}>
              <div className="kicker">{card.status}</div>
              {"access" in card && card.access === "premium" ? <span className="plan-badge premium">Premium · first 4 lessons free</span> : null}
              {"access" in card && card.access === "free" ? <span className="plan-badge free">Free</span> : null}
              <h2>{card.title}</h2>
              <p className="muted">{card.text}</p>
              <p className="faint">{card.note}</p>
              {card.total > 0 ? (
                <div className="bar">
                  <span style={{ width: `${width}%` }} />
                </div>
              ) : null}
              {card.href ? (
                <Link to={card.href} className="btn-green" style={{ marginTop: 12 }}>
                  Open
                </Link>
              ) : (
                <span className="pill soon">Coming soon</span>
              )}
            </article>
          );
        })}
      </div>
    </article>
  );
}

function LessonPager({
  previous,
  next,
  previousHref,
  nextHref,
  doneHref,
  doneLabel,
}: {
  previous?: { title: string };
  next?: { title: string };
  previousHref?: string;
  nextHref?: string;
  doneHref?: string;
  doneLabel?: string;
}) {
  return (
    <nav className="lesson-nav" aria-label="More lessons">
      {previous && previousHref ? (
        <Link className="lesson-jump" to={previousHref} aria-label={`Previous: ${previous.title}`}>
          <span className="lesson-jump-arrow" aria-hidden="true">←</span>
          {previous.title}
        </Link>
      ) : (
        <span />
      )}
      {next && nextHref ? (
        <Link className="lesson-jump lesson-jump-next" to={nextHref} aria-label={`Next: ${next.title}`}>
          {next.title}
          <span className="lesson-jump-arrow" aria-hidden="true">→</span>
        </Link>
      ) : doneHref ? (
        <Link className="lesson-jump lesson-jump-next" to={doneHref}>
          {doneLabel ?? "Back"}
          <span className="lesson-jump-arrow" aria-hidden="true">→</span>
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}

function Animator({ frames }: { frames: PyFrame[] }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % frames.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [playing, frames.length]);
  const frame = frames[index];

  return (
    <section className="anim" aria-label="Animated explanation">
      <div className="spread">
        <span className="kicker">
          Animation · step {index + 1} of {frames.length}
        </span>
        <button className="btn-ghost" onClick={() => setPlaying((value) => !value)}>
          {playing ? "Pause" : "Play"}
        </button>
      </div>
      <p>{frame.caption}</p>
      <div className="anim-stage">
        <div className="anim-code">
          {frame.code.map((line, lineIndex) => (
            <div key={`${line.text}-${lineIndex}`} className={line.on ? "on" : ""}>
              {line.text}
            </div>
          ))}
        </div>
        <div>
          {frame.slots.map((slot, slotIndex) => (
            <div key={`${slot.name}-${slotIndex}`} className={slot.hot ? "slot hot" : "slot"}>
              <span>{slot.name}</span>
              <b>{slot.value || " "}</b>
            </div>
          ))}
        </div>
      </div>
      <div className="anim-dots">
        {frames.map((item, dot) => (
          <button
            key={`${item.caption}-${dot}`}
            className={dot === index ? "on" : ""}
            aria-label={`Show step ${dot + 1}`}
            onClick={() => {
              setIndex(dot);
              setPlaying(false);
            }}
          />
        ))}
      </div>
    </section>
  );
}

function PyEditor({ problem }: { problem: PyProblem }) {
  const { state, setDraft, setLang, saveSubmission, revealHint, toggleBookmark, toggleFlag } = useStore();
  const concept = pythonConceptById(problem.conceptId);
  const coding = concept ? problemsForConcept(concept.id) : [];
  const index = coding.findIndex((item) => item.id === problem.id);
  const previous = coding[index - 1];
  const next = coding[index + 1];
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
  const solved = Boolean(state.solved[problem.id]);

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

  return (
    <div className="desk">
      <header className="desk-top">
        <div>
          {concept ? <Link to={`/learn/python/${concept.id}`} className="faint">{concept.title}</Link> : <span className="faint">Python</span>}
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
          <p className="faint">The first run downloads Python into this browser. Later runs in this tab start quickly.</p>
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
        <LessonPager
          previous={previous}
          next={next}
          previousHref={previous ? `/learn/python/practice/${previous.id}` : undefined}
          nextHref={next ? `/learn/python/practice/${next.id}` : undefined}
        />
      </footer>
    </div>
  );
}

function conceptRow(
  concept: PyConcept,
  checks: string[],
  solved: Record<string, unknown>,
  watched: string[],
) {
  const coding = problemsForConcept(concept.id);
  return {
    mcq: concept.checks.filter((check) => checks.includes(check.id)).length,
    mcqTotal: concept.checks.length,
    code: coding.filter((problem) => solved[problem.id]).length,
    codeTotal: coding.length,
    watched: watched.includes(concept.id),
  };
}

function tally(checks: string[], solved: Record<string, unknown>, watched: string[]) {
  const checksTotal = pythonConcepts.reduce((sum, concept) => sum + concept.checks.length, 0);
  const checksDone = pythonConcepts.reduce(
    (sum, concept) => sum + concept.checks.filter((check) => checks.includes(check.id)).length,
    0,
  );
  const codeTotal = pythonProblems.length;
  const codeDone = pythonProblems.filter((problem) => solved[problem.id]).length;
  const watchedCount = pythonConcepts.filter((concept) => watched.includes(concept.id)).length;
  const done = checksDone + codeDone;
  const total = checksTotal + codeTotal;
  return {
    checksDone,
    checksTotal,
    codeDone,
    codeTotal,
    watched: watchedCount,
    percent: total === 0 ? 0 : Math.round((done / total) * 100),
  };
}

function activeDays(activity: Record<string, number>): number {
  return Object.values(activity).filter((count) => count > 0).length;
}
