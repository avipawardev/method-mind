import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { counts, onSheet, problems, puzzles, topics } from "../data";
import { useAuth } from "../lib/auth";
import { streakEndingToday, useStore } from "../lib/store";
import { BrainMark } from "./Marks";
import { RewardPanel } from "./Rewards";

const demos = [
  {
    title: "Sliding Window",
    href: "/learn/algorithms/sliding-window",
    kind: "window" as const,
    cue: "a fixed stretch of the array, or the shortest stretch that still qualifies",
    also: "Prefix sums",
    alsoHref: "/learn/algorithms/prefix-sums",
    problems: [["Best window of size k", "/learn/practice/window-sum"]],
  },
  {
    title: "Monotonic Stack",
    href: "/learn/algorithms/monotonic-stack",
    kind: "stack" as const,
    cue: "the next greater value, or how many steps until a later item wins",
    also: "Parentheses",
    alsoHref: "/learn/algorithms/parentheses",
    problems: [
      ["Days until warmer", "/learn/practice/daily-temperatures"],
      ["Next greater value", "/learn/practice/next-greater"],
    ],
  },
  {
    title: "Binary Search on Answers",
    href: "/learn/algorithms/search-answers",
    kind: "search" as const,
    cue: "a smallest or largest value that still works, checked across a range",
    also: "Binary search",
    alsoHref: "/learn/algorithms/binary-search",
    problems: [
      ["Minimum eating speed", "/learn/practice/eating-speed"],
      ["Integer square root", "/learn/practice/floor-sqrt"],
    ],
  },
  {
    title: "Kadane’s Algorithm",
    href: "/learn/algorithms/kadane",
    kind: "kadane" as const,
    cue: "the best contiguous run, where a negative stretch can be dropped",
    also: "Prefix sums",
    alsoHref: "/learn/algorithms/prefix-sums",
    problems: [["Maximum subarray", "/learn/practice/max-subarray"]],
  },
  {
    title: "Prefix Sum",
    href: "/learn/algorithms/prefix-sums",
    kind: "prefix" as const,
    cue: "many range sums on one array, each answered from two stored totals",
    also: "Sliding window",
    alsoHref: "/learn/algorithms/sliding-window",
    problems: [["Range sums", "/learn/practice/range-sum"]],
  },
  {
    title: "Two-Pointer",
    href: "/learn/algorithms/two-pointers",
    kind: "ends" as const,
    cue: "a pair on a sorted line, with one index moving in from each end",
    also: "Sliding window",
    alsoHref: "/learn/algorithms/sliding-window",
    problems: [
      ["Pair sum on a sorted array", "/learn/practice/pair-sum-sorted"],
      ["Water between two lines", "/learn/practice/container"],
    ],
  },
];

const pills = [
  ["/learn/courses", "Courses"],
  ["/learn/algorithms", "Algorithms"],
  ["/learn/sheet/patterns", "DSA sheet"],
  ["/learn/aptitude/number-system", "Aptitude"],
  ["/learn/puzzles", "Puzzles"],
];

const previewIds = ["container", "window-sum", "max-subarray", "pair-sum-sorted"];

export function HomePage() {
  const navigate = useNavigate();
  const auth = useAuth();
  const { state } = useStore();
  const [demo, setDemo] = useState(0);
  const active = demos[demo];
  const days = streakEndingToday(state.activity);
  const name = state.name.trim() || auth.user?.name.trim() || "You";
  const patternTopics = topics.filter((topic) => topic.sheet === "patterns");
  const patternIds = new Set(patternTopics.map((topic) => topic.id));
  const patternCount = problems.filter((problem) => patternIds.has(problem.topicId) && onSheet(problem)).length;
  const sprintCount = problems.filter((problem) => problem.kind === "code" && problem.sprint).length;
  const preview = previewIds
    .map((id) => problems.find((problem) => problem.id === id))
    .filter((problem) => problem !== undefined);

  return (
    <>
      <header className="topbar">
        <Link to="/" className="brand">
          <span className="mark">
            <BrainMark />
          </span>{" "}
          MethodMind
        </Link>
        <nav className="top-links" aria-label="Sections">
          {pills.map(([href, label]) => (
            <Link key={href} to={href}>
              {label}
            </Link>
          ))}
        </nav>
        <span className="spacer" />
        {auth.user ? (
          <span className="streak-pill" title="Day streak">
            <Flame /> {days}
          </span>
        ) : null}
        <ThemeButton />
        {!auth.ready ? (
          <span className="user-pill">…</span>
        ) : auth.user ? (
          <AccountMenu name={name} />
        ) : (
          <Link to="/login" className="user-pill">
            Sign in
          </Link>
        )}
      </header>

      <main className="wrap">
        <section className="hero">
          <h1>
            Curious learners
            <br />
            <span className="green">solve it here.</span>
          </h1>
          <p className="lede">
            The practice home for curious learners. Every session has questions and an assignment, so you learn by solving the real thing instead of staying in a tutorial loop.
          </p>
          <div className="pills">
            {pills.map(([href, label]) => (
              <Link key={href} to={href} className="pill">
                {label}
              </Link>
            ))}
          </div>
          <div className="btn-row hero-cta">
            <button className="btn-green" onClick={() => navigate("/learn/sheet/patterns")}>
              Open the sheet
            </button>
            <Link to="/learn/courses" className="text-link">
              See the courses
            </Link>
          </div>
          <p className="fine">Sign in to keep your streak and the marks you earn. A question is 10. An assignment is 25.</p>
          {auth.user ? <RewardPanel compact /> : null}

          <div className="device">
            <div className="device-bar">
              <i className="dot" />
              <i className="dot" />
              <i className="dot" />
              <span>pattern → problems</span>
            </div>
            <div className="device-grid">
              <div className="device-list">
                {demos.map((item, index) => (
                  <button key={item.title} className={index === demo ? "active" : ""} onClick={() => setDemo(index)}>
                    {item.title}
                  </button>
                ))}
              </div>
              <div className="device-main">
                <div className="vis-panel">
                  <PatternVis kind={active.kind} onCycle={() => setDemo((current) => (current + 1) % demos.length)} />
                  <p className="cue-kicker">When a problem mentions</p>
                  <h2>{active.cue}</h2>
                  <p className="reach">
                    reach for{" "}
                    <Link to={active.href} className="chip live">
                      {active.title}
                    </Link>
                    <Link to={active.alsoHref} className="chip">
                      {active.also}
                    </Link>
                  </p>
                  <div className="tags">
                    {active.problems.map(([label, href]) => (
                      <Link key={href} to={href} className="chip">
                        {label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="device-foot">
              <span>
                <b>{patternTopics.length}</b> algorithms
              </span>
              <span>
                <b>{patternCount}</b> sheet problems
              </span>
              <span>
                <b>{patternTopics.length}</b> topics
              </span>
            </div>
          </div>
        </section>

        <section className="home-stats">
          <article>
            <b>{patternTopics.length}</b>
            <span>Algorithms</span>
          </article>
          <article>
            <b>{patternCount}</b>
            <span>Sheet problems</span>
          </article>
          <article>
            <b>{counts.code}</b>
            <span>Problems that run here</span>
          </article>
          <article>
            <b>{sprintCount}</b>
            <span>Revision problems</span>
          </article>
        </section>

        <section className="section">
          <div className="eyebrow">What you get</div>
          <h2>
            One sequence, <span className="green">several rooms</span>
          </h2>
          <p className="lede left">
            Each room picks up the previous idea, so the next thing to open is obvious.
          </p>
          <div className="home-tracks">
            <Track
              art="bars"
              kicker="Learn"
              title="Algorithms"
              href="/learn/algorithms"
              text="A full explanation of the method, then an assignment with questions and coding problems."
              meta={`${patternTopics.length} algorithms`}
            />
            <Track
              art="people"
              kicker="Practice"
              title="DSA sheet"
              href="/learn/sheet/patterns"
              text="The problem list, grouped by topic. A problem ticks when the tests pass."
              meta={`${patternCount} problems`}
            />
            <Track
              art="checks"
              kicker="Quant"
              title="Aptitude"
              href="/learn/aptitude/number-system"
              text="Number system, percentages, ratio, work, and speed. A short check after each chapter."
              meta="6 chapters"
            />
            <Track
              art="squares"
              kicker="Reasoning"
              title="Puzzles"
              href="/learn/puzzles"
              text="Classic reasoning problems. You commit to an answer, then the explanation opens on the page."
              meta={`${puzzles.length} puzzles`}
            />
            <Track
              art="checks"
              kicker="Revision"
              title="Revision list"
              href="/learn/sprint"
              text="Fifteen problems in interview order, counted on the same sheet."
              meta={`${sprintCount} problems`}
            />
          </div>
        </section>

        <section className="section">
          <div className="eyebrow">How it works</div>
          <h2>
            Three habits, <span className="green">repeated</span>
          </h2>
          <p className="lede left">Algorithms, the sheet, and review are three separate rooms. Finishing one does not reset the others.</p>

          <div className="habit-row">
            <div>
              <p className="kicker">1.0 Algorithms</p>
              <h3>Learn one method at a time</h3>
              <p className="muted">
                Open an algorithm for the explanation, the animation, and the video. The question on that page is what marks the topic complete.
              </p>
            </div>
            <div className="chip-cloud">
              {patternTopics.slice(0, 8).map((topic) => (
                <Link key={topic.id} to={`/learn/algorithms/${topic.id}`} className="chip">
                  {topic.title} {problems.filter((problem) => problem.topicId === topic.id).length}
                </Link>
              ))}
            </div>
          </div>

          <div className="habit-row">
            <div className="sheet-preview">
              {preview.map((problem) => (
                <Link key={problem.id} to={`/learn/practice/${problem.id}`}>
                  <span className={state.solved[problem.id] ? "tick on" : "tick"} aria-hidden="true" />
                  <span>{problem.title}</span>
                  <span className="faint">{problem.difficulty}</span>
                </Link>
              ))}
              <Link to="/learn/sheet/patterns" className="more">
                <span />
                <span>+ {patternCount - preview.length} more</span>
                <span />
              </Link>
            </div>
            <div>
              <p className="kicker">2.0 Sheet</p>
              <h3>Work the problem list</h3>
              <p className="muted">
                The sheet is the checklist. A problem ticks when the tests pass, and that count stays on the sheet.
              </p>
            </div>
          </div>

          <div className="habit-row">
            <div>
              <p className="kicker">3.0 Revise</p>
              <h3>Bring back what was shaky</h3>
              <p className="muted">
                Anything you flagged, opened a hint for, or wrote a note on comes back before the next pass.
              </p>
            </div>
            <div>
              <div className="habit">
                <span>Flagged for revision</span>
                <span className="faint">you mark it</span>
              </div>
              <div className="habit">
                <span>Solved with a hint</span>
                <span className="faint">tracked when you pass</span>
              </div>
              <div className="habit">
                <span>Notes</span>
                <span className="faint">saved with your account</span>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="wrap footer">
        <div>MethodMind. Sheets, core CS, aptitude, and courses in one place.</div>
        <div>
          <Link to="/learn/python">Python</Link>
          <Link to="/learn/javascript">JavaScript</Link>
          <Link to="/learn/sandbox">Practice pad</Link>
          <Link to="/learn/algorithms">Algorithms</Link>
          <Link to="/learn/sheet/patterns">DSA sheet</Link>
          <Link to="/learn/courses">Courses</Link>
          <Link to="/learn/support">Support</Link>
        </div>
      </footer>
    </>
  );
}

function PatternVis({ kind, onCycle }: { kind: (typeof demos)[number]["kind"]; onCycle: () => void }) {
  const [step, setStep] = useState(0);
  const onCycleRef = useRef(onCycle);
  onCycleRef.current = onCycle;
  useEffect(() => {
    setStep(0);
    const total = framesFor(kind).length;
    let current = 0;
    const timer = window.setInterval(() => {
      current += 1;
      if (current >= total) {
        window.clearInterval(timer);
        onCycleRef.current();
        return;
      }
      setStep(current);
    }, 900);
    return () => window.clearInterval(timer);
  }, [kind]);
  const frames = framesFor(kind);
  const frame = frames[step % frames.length];
  const hot = frame.flatMap((cell, index) => (cell === "on" ? [index] : []));
  const marker = hot[Math.floor(hot.length / 2)] ?? 0;
  return (
    <div className="vis-board" aria-hidden="true">
      <div className="vis-row">
        {frame.map((cell, index) => (
          <i key={index} className={cell}>
            {index === marker ? <span className="vis-pin" /> : null}
          </i>
        ))}
      </div>
      <div className="vis-line" />
    </div>
  );
}

function framesFor(kind: (typeof demos)[number]["kind"]): Array<Array<"on" | "dim" | "">> {
  const row = (hot: number[], dim: number[] = []): Array<"on" | "dim" | ""> =>
    Array.from({ length: 8 }, (_, index) => (hot.includes(index) ? "on" : dim.includes(index) ? "dim" : ""));
  if (kind === "window") return [row([1, 2, 3]), row([2, 3, 4]), row([3, 4, 5]), row([4, 5, 6])];
  if (kind === "stack") return [row([1]), row([1, 3]), row([3]), row([3, 6])];
  if (kind === "kadane") return [row([1]), row([1, 2]), row([3, 4]), row([3, 4, 5])];
  if (kind === "prefix") return [row([0]), row([0, 1]), row([0, 1, 2]), row([0, 1, 2, 3])];
  if (kind === "ends") return [row([0, 7]), row([1, 6]), row([2, 5]), row([3, 4])];
  return [row([3]), row([5], [0, 1, 2]), row([6], [0, 1, 2, 3, 4]), row([4], [0, 1, 6, 7])];
}

function Track({
  art,
  kicker,
  title,
  href,
  text,
  meta,
}: {
  art: "bars" | "orbit" | "checks" | "squares" | "people";
  kicker: string;
  title: string;
  href: string;
  text: string;
  meta: string;
}) {
  return (
    <Link to={href} className="home-track">
      <div className="track-art" aria-hidden="true">
        <span className="art-tag">{kicker}</span>
        {art === "bars" ? <Bars /> : null}
        {art === "orbit" ? <Orbit /> : null}
        {art === "checks" ? <Checks /> : null}
        {art === "squares" ? <Squares /> : null}
        {art === "people" ? <People /> : null}
      </div>
      <h3>{title}</h3>
      <p>{text}</p>
      <span className="meta">{meta}</span>
      <span className="go">Explore →</span>
    </Link>
  );
}

function Bars() {
  return (
    <div className="bars">
      <i style={{ height: "30%" }} />
      <i style={{ height: "48%" }} />
      <i className="on" style={{ height: "72%" }} />
      <i style={{ height: "40%" }} />
      <i className="on" style={{ height: "88%" }} />
      <i style={{ height: "55%" }} />
    </div>
  );
}

function Orbit() {
  return (
    <svg className="art-svg" viewBox="0 0 120 80" aria-hidden="true">
      <circle cx="46" cy="40" r="16" fill="none" stroke="#22c55d" strokeWidth="2" />
      <circle cx="46" cy="40" r="4" fill="#22c55d" />
      <circle cx="78" cy="28" r="4" fill="#22c55d" />
      <circle cx="86" cy="48" r="3" fill="#2a3330" />
      <path d="M62 36 H74" stroke="#22c55d" strokeWidth="2" />
    </svg>
  );
}

function Checks() {
  return (
    <svg className="art-svg" viewBox="0 0 120 80" aria-hidden="true">
      <rect x="34" y="18" width="58" height="8" rx="4" fill="#2a3330" />
      <rect x="34" y="34" width="46" height="8" rx="4" fill="#2a3330" />
      <rect x="34" y="50" width="52" height="8" rx="4" fill="#2a3330" />
      <circle cx="24" cy="22" r="5" fill="none" stroke="#22c55d" strokeWidth="2" />
      <path d="M18 48 L24 54 L36 36" fill="none" stroke="#22c55d" strokeWidth="2" />
    </svg>
  );
}

function Squares() {
  return (
    <svg className="art-svg" viewBox="0 0 120 80" aria-hidden="true">
      <rect x="28" y="18" width="22" height="22" rx="4" fill="none" stroke="#3a4440" />
      <rect x="56" y="18" width="22" height="22" rx="4" fill="none" stroke="#3a4440" />
      <rect x="28" y="44" width="22" height="22" rx="4" fill="none" stroke="#3a4440" />
      <rect x="62" y="38" width="24" height="24" rx="5" fill="none" stroke="#22c55d" strokeWidth="2" />
    </svg>
  );
}

function People() {
  return (
    <svg className="art-svg" viewBox="0 0 120 80" aria-hidden="true">
      <circle cx="36" cy="30" r="8" fill="#163524" stroke="#22c55d" />
      <circle cx="60" cy="30" r="8" fill="#163524" stroke="#22c55d" />
      <circle cx="84" cy="30" r="8" fill="#163524" stroke="#22c55d" />
      <rect x="72" y="46" width="24" height="20" rx="6" fill="none" stroke="#22c55d" strokeWidth="2" />
    </svg>
  );
}

export function AccountMenu({ name, compact = false }: { name: string; compact?: boolean }) {
  const auth = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onPointer(event: MouseEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className={`${compact ? "account-menu compact" : "account-menu"}${open ? " open" : ""}`} ref={root}>
      <button
        type="button"
        className={compact ? "avatar" : "user-pill"}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={compact ? `${name}. Account menu` : undefined}
        onClick={() => setOpen((value) => !value)}
      >
        <span className={compact ? undefined : "avatar mini"}>{name.slice(0, 1).toUpperCase()}</span>
        {compact ? null : name}
        {compact ? null : <Chevron open={open} />}
      </button>
      {open ? (
        <div className="account-pop" role="menu">
          <Link to="/learn/profile" role="menuitem" onClick={() => setOpen(false)}>
            <GridIcon />
            Dashboard
          </Link>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              void auth.logout().then(() => navigate("/"));
            }}
          >
            <LeaveIcon />
            Logout
          </button>
        </div>
      ) : null}
    </div>
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg className={open ? "chevron up" : "chevron"} width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function GridIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M4 4h6v6H4V4zm10 0h6v6h-6V4zM4 14h6v6H4v-6zm10 0h6v6h-6v-6z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function LeaveIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M10 7V5H5v14h5v-2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M10 12h9M16 8l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Flame() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 3s2 3 2 5c1.2-.8 2-2.2 2-2.2 1 2 3 3.4 3 6.2A7 7 0 1 1 6 12c0-2.2 1.2-3.6 2.2-5C9 9 10 10 10 10c0-3 2-7 2-7z"
        fill="currentColor"
      />
    </svg>
  );
}

export function ThemeButton() {
  const { state, toggleTheme } = useStore();
  return (
    <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle color theme" title="Toggle theme">
      {state.theme === "dark" ? "☾" : "☀"}
    </button>
  );
}
