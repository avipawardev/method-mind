import { useEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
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

const voices = [
  {
    name: "Aarav",
    initials: "AK",
    role: "DSA sheet",
    text: "The pattern lesson and the sheet problem sit next to each other. I stop guessing which method to open and just solve the next one.",
  },
  {
    name: "Priya",
    initials: "PS",
    role: "JavaScript course",
    text: "Running HTML, CSS, and JavaScript in the same page preview finally clicked for me. No setup, and the checks tell me when I am wrong.",
  },
  {
    name: "Rohan",
    initials: "RM",
    role: "Algorithms",
    text: "Sliding window made sense once the animation and the assignment were on one screen. I finished the chapter in one sitting.",
  },
  {
    name: "Neha",
    initials: "NT",
    role: "Aptitude",
    text: "Percentages and ratios with a short check after each rule is exactly what I needed before company tests.",
  },
  {
    name: "Kabir",
    initials: "KS",
    role: "Revision list",
    text: "The revision list brought back the problems I flagged. My streak stayed honest because I had to pass the tests again.",
  },
  {
    name: "Ananya",
    initials: "AD",
    role: "Python course",
    text: "I like that marks for a question and an assignment are clear. I know what I earned after each session.",
  },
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
          <Link to="/pricing">Pricing</Link>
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
          <div className="hero-grid">
            <div className="hero-copy">
              <span className="eyebrow">Learn by solving</span>
              <h1>
                Spot the pattern.
                <br />
                <span className="green">Solve the problem.</span>
              </h1>
              <p className="lede">
                MethodMind teaches one method at a time, then hands you real problems that run right in your browser. Tests pass, the sheet ticks, and the next problem is already waiting.
              </p>
              <ul className="hero-points">
                <li>
                  <Tick /> Code runs in the browser, no setup
                </li>
                <li>
                  <Tick /> Every problem checked by tests
                </li>
                <li>
                  <Tick /> Streaks and marks for each solve
                </li>
              </ul>
              <div className="btn-row hero-cta">
                <button className="btn-green" onClick={() => navigate("/learn/sheet/patterns")}>
                  Start solving
                </button>
                <Link to="/learn/courses" className="text-link">
                  See the courses →
                </Link>
              </div>
              <div className="pills">
                <span className="pills-label">Jump to</span>
                {pills.map(([href, label]) => (
                  <Link key={href} to={href} className="pill">
                    {label}
                  </Link>
                ))}
              </div>
              {auth.user ? null : <p className="fine">Sign in to keep your streak and the marks you earn. A question is 10. An assignment is 25.</p>}
            </div>
            <HeroRooms />
          </div>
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
                </div>
                <div className="vis-copy" key={active.title}>
                  <p className="cue-kicker">When a problem mentions</p>
                  <h2>{active.cue}</h2>
                  <p className="reach">
                    reach for{" "}
                    <Link to={active.href} className="reach-live">
                      {active.title}
                    </Link>
                    <Link to={active.alsoHref} className="reach-also">
                      {active.also}
                    </Link>
                  </p>
                  <div className="tags">
                    {active.problems.map(([label, href]) => (
                      <Link key={href} to={href} className="vis-tag">
                        {label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="device-foot">
              <span>
                <b>{patternTopics.length}</b> patterns
              </span>
              <span>
                <b>{patternCount}</b> sheet problems
              </span>
              <span>
                <b>{counts.code}</b> problems that run here
              </span>
            </div>
          </div>
        </section>

        <StatRow
          items={[
            [patternTopics.length, "Algorithms"],
            [patternCount, "Sheet problems"],
            [counts.code, "Problems that run here"],
            [sprintCount, "Revision problems"],
          ]}
        />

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
              art="window"
              kicker="Learn"
              title="Algorithms"
              href="/learn/algorithms"
              text="A full explanation of the method, then an assignment with questions and coding problems."
              meta={`${patternTopics.length} algorithms`}
            />
            <Track
              art="graph"
              kicker="Practice"
              title="DSA sheet"
              href="/learn/sheet/patterns"
              text="The problem list, grouped by topic. A problem ticks when the tests pass."
              meta={`${patternCount} problems`}
            />
            <Track
              art="mcq"
              kicker="Quant"
              title="Aptitude"
              href="/learn/aptitude/number-system"
              text="Number system, percentages, ratio, work, and speed. A short check after each chapter."
              meta="6 chapters"
            />
            <Track
              art="grid"
              kicker="Reasoning"
              title="Puzzles"
              href="/learn/puzzles"
              text="Classic reasoning problems. You commit to an answer, then the explanation opens on the page."
              meta={`${puzzles.length} puzzles`}
            />
            <Track
              art="chart"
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

        <section className="section voices">
          <div className="voices-head">
            <div className="eyebrow">Loved by learners</div>
            <h2>
              What our <span className="green">students</span> say
            </h2>
            <p className="lede">Short notes from people working the sheet, the courses, and the revision list.</p>
          </div>
          <div className="voices-rail" aria-label="Learner notes">
            <div className="voices-track">
              {[...voices, ...voices].map((voice, index) => (
                <article key={`${voice.name}-${index}`} className="voice-card">
                  <span className="voice-mark" aria-hidden="true">
                    “
                  </span>
                  <p>{voice.text}</p>
                  <footer>
                    <span className="voice-avatar" aria-hidden="true">
                      {voice.initials}
                    </span>
                    <span>
                      <b>{voice.name}</b>
                      <i>{voice.role}</i>
                    </span>
                    <span className="voice-stars" aria-label="5 out of 5">
                      ★★★★★
                    </span>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section faq">
          <div className="faq-copy">
            <div className="eyebrow">FAQ</div>
            <h2>
              Questions, <span className="green">answered</span>
            </h2>
            <p className="lede left">Everything you might want to know before you start preparing on MethodMind.</p>
            <Link to="/learn/support" className="faq-ask">
              <AskIcon />
              Still have a question?
            </Link>
          </div>
          <div className="faq-list">
            {faqs.map((item) => (
              <FaqItem key={item.q} question={item.q} answer={item.a} />
            ))}
          </div>
        </section>
      </main>
      <footer className="wrap site-footer">
        <div className="site-footer-card">
          <div className="site-footer-grid">
            <div className="site-footer-brand">
              <Link to="/" className="brand">
                <span className="mark">
                  <BrainMark />
                </span>
                MethodMind
              </Link>
              <p>Learn one method, then solve it here. The DSA sheet, aptitude, puzzles, streaks, and marks are free. Courses use a monthly subscription, listed on the pricing page.</p>
            </div>
            <div>
              <h3>Product</h3>
              <Link to="/learn/sheet/patterns">DSA sheet</Link>
              <Link to="/learn/algorithms">Algorithms</Link>
              <Link to="/learn/aptitude/number-system">Aptitude</Link>
              <Link to="/learn/puzzles">Puzzles</Link>
              <Link to="/learn/courses">Courses</Link>
              <Link to="/pricing">Pricing</Link>
            </div>
            <div>
              <h3>Company</h3>
              <Link to="/about">About us</Link>
              <Link to="/contact">Contact us</Link>
              <Link to="/pricing">Pricing</Link>
              <Link to="/terms">Terms and conditions</Link>
              <Link to="/privacy">Privacy policy</Link>
              <Link to="/refund">Refund policy</Link>
              <Link to="/learn/support">Support</Link>
            </div>
          </div>
          <div className="site-footer-bar">
            <span>© {new Date().getFullYear()} MethodMind. Built for learners.</span>
          </div>
        </div>
      </footer>
    </>
  );
}

const faqs = [
  {
    q: "Do I need a CS degree to use it?",
    a: "No. MethodMind starts from the method itself — a short lesson, then questions and coding problems that run in your browser. A CS degree helps, but it is not a gate.",
  },
  {
    q: "How is this different from just grinding LeetCode?",
    a: "Problems are grouped by pattern, with a lesson and an assignment before the sheet. You learn one approach, then tick problems when the tests pass, instead of hopping between random tags.",
  },
  {
    q: "Is MethodMind free, and is there mentorship?",
    a: "The DSA sheet, aptitude, puzzles, streaks, and marks are free, along with the first 4 lessons of Python, JavaScript, and algorithms. Premium is ₹299 per month and includes the full courses and weekly mentorship. Courses are not sold separately. The price is on the pricing page.",
  },
];

function AskIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 5.5 A3 3 0 0 1 7 2.5 H13 A3 3 0 0 1 16 5.5 V10.5 A3 3 0 0 1 13 13.5 H9 L5.5 16.5 V13.5 H7 A3 3 0 0 1 4 10.5 Z" />
    </svg>
  );
}

function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`faq-item ${open ? "open" : ""}`}>
      <button type="button" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
        <span>{question}</span>
        <i aria-hidden="true">{open ? "−" : "+"}</i>
      </button>
      {open ? <p>{answer}</p> : null}
    </div>
  );
}

function StatRow({ items }: { items: [number, string][] }) {
  const root = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const node = root.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      setProgress(1);
      return;
    }
    let frame = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        const start = performance.now();
        const run = (now: number) => {
          const t = Math.min((now - start) / 1400, 1);
          setProgress(1 - Math.pow(1 - t, 3));
          if (t < 1) frame = requestAnimationFrame(run);
        };
        frame = requestAnimationFrame(run);
      },
      { threshold: 0.4 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="home-stats" ref={root}>
      {items.map(([value, label]) => (
        <article key={label}>
          <b aria-label={String(value)}>{Math.round(value * progress)}</b>
          <span>{label}</span>
        </article>
      ))}
    </section>
  );
}

type Pin = { at: number; dir: "right" | "left" | "up" };
type Frame = { hot: number[]; dim?: number[]; span?: [number, number]; arc?: [number, number]; pins: Pin[] };

const CELLS = 8;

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
      if (current >= total + 1) {
        window.clearInterval(timer);
        onCycleRef.current();
        return;
      }
      setStep(Math.min(current, total - 1));
    }, 1100);
    return () => window.clearInterval(timer);
  }, [kind]);
  const frames = framesFor(kind);
  const frame = frames[Math.min(step, frames.length - 1)];
  const dim = frame.dim ?? [];
  return (
    <div className="vis-board" aria-hidden="true">
      <div className="vis-track">
        {frame.arc ? <span className="vis-arc" style={arcStyle(frame.arc)} /> : <span className="vis-arc off" />}
        {frame.span ? <span className="vis-span" style={spanStyle(frame.span)} /> : <span className="vis-span off" />}
        <div className="vis-row">
          {Array.from({ length: CELLS }, (_, index) => (
            <i key={index} className={frame.hot.includes(index) ? "on" : dim.includes(index) ? "dim" : ""} />
          ))}
        </div>
        {[0, 1].map((slot) => {
          const pin = frame.pins[slot];
          return (
            <span key={slot} className={pin ? `vis-pin ${pin.dir}` : "vis-pin off"} style={pin ? { left: center(pin.at) } : undefined} />
          );
        })}
      </div>
    </div>
  );
}

function center(index: number): string {
  return `calc(${index} * (var(--cell) + var(--gap)) + var(--cell) / 2)`;
}

function arcStyle([from, to]: [number, number]) {
  return { left: center(from), width: `calc(${to - from} * (var(--cell) + var(--gap)))` };
}

function spanStyle([from, to]: [number, number]) {
  return { left: `calc(${from} * (var(--cell) + var(--gap)) - 6px)`, width: `calc(${to - from} * (var(--cell) + var(--gap)) + var(--cell) + 12px)` };
}

function framesFor(kind: (typeof demos)[number]["kind"]): Frame[] {
  const range = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, index) => from + index);
  if (kind === "ends") {
    return [
      [0, 7],
      [1, 7],
      [1, 6],
      [2, 6],
    ].map(([left, right]) => ({ hot: [left, right], arc: [left, right] as [number, number], pins: [{ at: left, dir: "right" as const }, { at: right, dir: "left" as const }] }));
  }
  if (kind === "window") {
    return [0, 1, 2, 3, 4].map((left) => ({ hot: range(left, left + 2), span: [left, left + 2] as [number, number], pins: [{ at: left, dir: "right" as const }, { at: left + 2, dir: "left" as const }] }));
  }
  if (kind === "stack") {
    return [
      { hot: [1], pins: [{ at: 1, dir: "up" as const }] },
      { hot: [1, 2], pins: [{ at: 2, dir: "up" as const }] },
      { hot: [1, 4], dim: [2, 3], arc: [1, 4] as [number, number], pins: [{ at: 4, dir: "up" as const }] },
      { hot: [4, 6], dim: [1, 2, 3, 5], arc: [4, 6] as [number, number], pins: [{ at: 6, dir: "up" as const }] },
    ];
  }
  if (kind === "kadane") {
    return [
      { hot: [0], span: [0, 0] as [number, number], pins: [{ at: 0, dir: "up" as const }] },
      { hot: [0, 1], span: [0, 1] as [number, number], pins: [{ at: 1, dir: "up" as const }] },
      { hot: [3], dim: [0, 1, 2], span: [3, 3] as [number, number], pins: [{ at: 3, dir: "up" as const }] },
      { hot: [3, 4, 5], dim: [0, 1, 2], span: [3, 5] as [number, number], pins: [{ at: 5, dir: "up" as const }] },
    ];
  }
  if (kind === "prefix") {
    return [
      { hot: [0, 1], span: [0, 1] as [number, number], pins: [{ at: 1, dir: "up" as const }] },
      { hot: range(0, 3), span: [0, 3] as [number, number], pins: [{ at: 3, dir: "up" as const }] },
      { hot: range(0, 5), span: [0, 5] as [number, number], pins: [{ at: 5, dir: "up" as const }] },
      { hot: [2, 3, 4, 5], dim: [0, 1], span: [2, 5] as [number, number], arc: [1, 5] as [number, number], pins: [{ at: 1, dir: "up" as const }, { at: 5, dir: "up" as const }] },
    ];
  }
  return [
    { hot: [3], span: [0, 7] as [number, number], pins: [{ at: 0, dir: "right" as const }, { at: 7, dir: "left" as const }] },
    { hot: [5], dim: range(0, 3), span: [4, 7] as [number, number], pins: [{ at: 4, dir: "right" as const }, { at: 7, dir: "left" as const }] },
    { hot: [4], dim: [0, 1, 2, 3, 6, 7], span: [4, 5] as [number, number], pins: [{ at: 4, dir: "right" as const }, { at: 5, dir: "left" as const }] },
    { hot: [4], dim: [0, 1, 2, 3, 5, 6, 7], span: [4, 4] as [number, number], pins: [{ at: 4, dir: "up" as const }] },
  ];
}

function Tick() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3.5 8.4 L6.6 11.4 L12.6 4.8" />
    </svg>
  );
}

const heroProblem = problems.find((problem) => problem.id === "pair-sum-sorted");

const rooms = [
  { id: "dsa", label: "DSA", title: heroProblem?.title ?? "DSA sheet", href: heroProblem ? `/learn/practice/${heroProblem.id}` : "/learn/sheet/patterns" },
  { id: "web", label: "Web pages", title: "index.html · style.css", href: "/learn/javascript" },
  { id: "python", label: "Python", title: "marks.py", href: "/learn/python" },
  { id: "quant", label: "Aptitude", title: "Percentages", href: "/learn/aptitude/percentages" },
  { id: "ai", label: "AI", title: "AI course · coming soon", href: "/learn/courses", soon: true },
] as const;

const ROOM_STEPS = 8;

function HeroRooms() {
  const box = useRef<HTMLDivElement>(null);
  const tick = useTick(box, 650);
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [room, setRoom] = useState({ index: 0, start: 0 });
  const step = still ? ROOM_STEPS - 1 : Math.min(tick - room.start, ROOM_STEPS - 1);

  useEffect(() => {
    if (tick - room.start >= ROOM_STEPS + 1) setRoom({ index: (room.index + 1) % rooms.length, start: tick });
  }, [tick, room]);

  const active = rooms[room.index];
  return (
    <div className="rooms" ref={box}>
      <div className="rooms-tabs" role="tablist" aria-label="What you can practise">
        {rooms.map((item, index) => (
          <button
            key={item.id}
            role="tab"
            aria-selected={index === room.index}
            className={index === room.index ? "on" : ""}
            onClick={() => setRoom({ index, start: tick })}
          >
            {item.label}
            {"soon" in item ? <span className="rooms-soon">Soon</span> : null}
            {index === room.index && !still ? <i key={room.start} className="rooms-progress" /> : null}
          </button>
        ))}
      </div>
      <div className="rooms-bar">
        <i className="dot" />
        <i className="dot" />
        <i className="dot" />
        <span>{active.title}</span>
      </div>
      <div className="rooms-body" key={`${active.id}-${room.start}`} aria-hidden="true">
        {active.id === "dsa" ? <DsaRoom step={step} /> : null}
        {active.id === "web" ? <WebRoom step={step} /> : null}
        {active.id === "python" ? <PythonRoom step={step} /> : null}
        {active.id === "quant" ? <QuantRoom step={step} /> : null}
        {active.id === "ai" ? <AiRoom step={step} /> : null}
      </div>
      <Link to={active.href} className="rooms-foot">
        <span>{"soon" in active ? "See what is coming" : "Open this room"}</span>
        <b>→</b>
      </Link>
    </div>
  );
}

function CodeLines({ lines, shown }: { lines: string[]; shown: number }) {
  return (
    <pre className="rooms-code">
      {lines.map((line, index) => (
        <span key={index} className={index < shown ? "on" : ""}>
          <b>{index + 1}</b>
          {line.split(/(\b(?:function|let|const|while|if|else|return|print|sum|class)\b|\b\d+\b|"[^"]*"|<\/?\w+|\.\w+(?= \{))/).map((part, at) =>
            at % 2 ? (
              <i key={at} className={/^\d/.test(part) ? "num" : part.startsWith('"') ? "str" : part.startsWith("<") ? "tag" : "kw"}>
                {part}
              </i>
            ) : (
              part
            ),
          )}
        </span>
      ))}
    </pre>
  );
}

function DsaRoom({ step }: { step: number }) {
  if (!heroProblem || heroProblem.kind !== "code") return null;
  const tests = heroProblem.tests.slice(0, 4);
  const passed = Math.max(0, Math.min(step - 2, tests.length));
  const done = passed === tests.length;
  const show = (value: unknown) => JSON.stringify(value).replace(/,/g, ", ");
  return (
    <div className="room-tests">
      <div className="rooms-head">
        <span>Tests</span>
        <span className={done ? "ok" : ""}>{done ? `${tests.length} / ${tests.length} passed` : step < 2 ? "Ready" : "Running…"}</span>
      </div>
      {tests.map((test, index) => (
        <div key={index} className={`room-test ${index < passed ? "pass" : index === passed && step >= 2 && !done ? "run" : ""}`}>
          <span className="room-dot">
            <Tick />
          </span>
          <code>solve({test.args.map(show).join(", ")})</code>
          <code className="room-out">→ {show(test.expected)}</code>
        </div>
      ))}
      <div className={`room-note ${done ? "on" : ""}`}>Ticked on the sheet · +10 marks</div>
    </div>
  );
}

const webLines = ['<button class="cta">', "  Start solving", "</button>", ".cta { background: #22c55d;", "  border-radius: 999px; }"];

function WebRoom({ step }: { step: number }) {
  const shown = Math.min(step + 1, webLines.length);
  return (
    <div className="room-web">
      <CodeLines lines={webLines} shown={shown} />
      <div className="room-preview">
        <span className="room-preview-bar">Live preview</span>
        <div className="room-preview-page">
          {shown >= 3 ? <button className={`room-cta ${shown >= 4 ? "green" : ""} ${shown >= 5 ? "round" : ""}`}>Start solving</button> : null}
        </div>
      </div>
    </div>
  );
}

const pyLines = ["marks = [10, 25, 40]", "total = sum(marks)", 'print("Total:", total)'];

function PythonRoom({ step }: { step: number }) {
  return (
    <div className="room-py">
      <CodeLines lines={pyLines} shown={Math.min(step + 1, pyLines.length)} />
      <div className="room-term">
        <span className={`room-run ${step >= 4 ? "on" : ""}`}>▶ Run</span>
        <code className={step >= 5 ? "on" : ""}>Total: 75</code>
      </div>
    </div>
  );
}

function Choices({ prompt, choices, answer, step, why }: { prompt: string; choices: string[]; answer: number; step: number; why: string }) {
  return (
    <div className="room-mcq">
      <p>{prompt}</p>
      {choices.map((choice, index) => (
        <span key={choice} className={`room-choice ${step >= 3 && index === answer ? "picked" : ""} ${step >= 4 && index === answer ? "right" : ""}`}>
          <i>{String.fromCharCode(65 + index)}</i>
          {choice}
        </span>
      ))}
      <em className={step >= 5 ? "on" : ""}>{why}</em>
    </div>
  );
}

function QuantRoom({ step }: { step: number }) {
  return (
    <Choices
      prompt="A price rises by 20%, then falls by 20%. What is the net change?"
      choices={["No change", "A 4% fall", "A 4% rise", "A 2% fall"]}
      answer={1}
      step={step}
      why="1.2 × 0.8 = 0.96, so the price ends 4% lower."
    />
  );
}

const aiPrompt = "Explain overfitting in one line.";
const aiAnswer = "The model memorises its training data, so it scores well there and poorly on data it has not seen.".split(" ");

function AiRoom({ step }: { step: number }) {
  const words = step < 2 ? 0 : Math.round((Math.min(step, 7) - 1) / 6 * aiAnswer.length);
  return (
    <div className="room-ai">
      <div className="room-ai-msg you">
        <span>You</span>
        <p>{aiPrompt}</p>
      </div>
      <div className="room-ai-msg">
        <span>Model</span>
        <p>
          {words === 0 ? <i className="room-ai-typing"><b /><b /><b /></i> : aiAnswer.slice(0, words).join(" ")}
          {words > 0 && words < aiAnswer.length ? <i className="room-ai-caret" /> : null}
        </p>
      </div>
      <div className="room-ai-topics">
        {["Prompting", "Embeddings", "RAG", "Agents"].map((topic, index) => (
          <em key={topic} className={step >= 7 - (3 - index) ? "on" : ""}>{topic}</em>
        ))}
      </div>
    </div>
  );
}

type TrackArt = "window" | "graph" | "mcq" | "grid" | "chart";

function Track({
  art,
  kicker,
  title,
  href,
  text,
  meta,
}: {
  art: TrackArt;
  kicker: string;
  title: string;
  href: string;
  text: string;
  meta: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const tick = useTick(box);
  return (
    <Link to={href} className="home-track">
      <div className="track-art" aria-hidden="true" ref={box}>
        <span className="art-tag">{kicker}</span>
        {art === "window" ? <WindowArt tick={tick} /> : null}
        {art === "graph" ? <GraphArt tick={tick} /> : null}
        {art === "mcq" ? <McqArt tick={tick} /> : null}
        {art === "grid" ? <GridArt tick={tick} /> : null}
        {art === "chart" ? <ChartArt tick={tick} /> : null}
      </div>
      <h3>{title}</h3>
      <p>{text}</p>
      <span className="meta">{meta}</span>
      <span className="go">Explore →</span>
    </Link>
  );
}

function useTick(box: RefObject<HTMLElement | null>, ms = 900) {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const node = box.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    const stop = () => {
      window.clearInterval(timer);
      timer = 0;
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !timer) timer = window.setInterval(() => setTick((value) => value + 1), ms);
      if (!entry.isIntersecting) stop();
    });
    observer.observe(node);
    return () => {
      observer.disconnect();
      stop();
    };
  }, [box, ms]);
  return tick;
}

function WindowArt({ tick }: { tick: number }) {
  const start = tick % 6;
  return (
    <div className="art-window">
      <div className="art-cells">
        {Array.from({ length: 8 }, (_, index) => (
          <i key={index} className={index >= start && index < start + 3 ? "on" : ""} />
        ))}
        <b style={{ transform: `translateX(${start * 22}px)` }} />
      </div>
      <span className="art-label">Window</span>
    </div>
  );
}

const graphNodes = [
  [60, 40],
  [16, 16],
  [16, 64],
  [104, 16],
  [104, 64],
] as const;

function GraphArt({ tick }: { tick: number }) {
  const level = tick % 4;
  const seen = (node: number) => node === 0 || (node <= 2 ? level >= 1 : level >= 2);
  const frontier = (node: number) => (level === 0 && node === 0) || (level === 1 && (node === 1 || node === 2)) || (level === 2 && node > 2);
  return (
    <svg className="art-svg art-graph" viewBox="0 0 120 80">
      {graphNodes.slice(1).map(([x, y], index) => (
        <line key={index} x1="60" y1="40" x2={x} y2={y} className={seen(index + 1) ? "on" : ""} />
      ))}
      {graphNodes.map(([x, y], node) => (
        <g key={node} className={`${seen(node) ? "on" : ""} ${frontier(node) ? "hot" : ""}`}>
          <circle cx={x} cy={y} r="7" className="ring" />
          <circle cx={x} cy={y} r="3.2" />
        </g>
      ))}
      <text x="60" y="78">BFS</text>
    </svg>
  );
}

function McqArt({ tick }: { tick: number }) {
  const done = tick % 5;
  return (
    <div className="art-mcq">
      <i className="art-timer" style={{ transform: `scaleX(${1 - Math.min(done, 3) / 4})` }} />
      {[78, 58, 68].map((width, index) => (
        <div key={index} className={index < done ? "on" : ""}>
          <span className="art-check">
            <svg viewBox="0 0 12 12">
              <path d="M2.5 6.4 L5 8.8 L9.6 3.4" />
            </svg>
          </span>
          <em style={{ width: `${width}%` }} />
        </div>
      ))}
    </div>
  );
}

const gridSpots = [
  [0, 0],
  [1, 0],
  [1, 1],
  [0, 1],
] as const;

function GridArt({ tick }: { tick: number }) {
  const [x, y] = gridSpots[tick % 4];
  return (
    <div className="art-grid">
      <i />
      <i />
      <i />
      <i />
      <b style={{ transform: `translate(${x * 34}px, ${y * 34}px)` }} />
    </div>
  );
}

const chartFrames = [
  [34, 52, 40, 66, 48, 80, 58],
  [44, 38, 60, 50, 72, 56, 84],
  [30, 58, 46, 76, 54, 64, 90],
];

function ChartArt({ tick }: { tick: number }) {
  const heights = chartFrames[tick % chartFrames.length];
  const top = heights.indexOf(Math.max(...heights));
  const line = heights.map((height, index) => `${index ? "L" : "M"}${((index + 0.5) * 120) / 7} ${80 - height * 0.8 - 6}`).join(" ");
  return (
    <div className="art-chart">
      <svg viewBox="0 0 120 80" preserveAspectRatio="none">
        <path d={line} style={{ d: `path("${line}")` } as CSSProperties} />
      </svg>
      {heights.map((height, index) => (
        <i key={index} className={index === top ? "on" : ""} style={{ height: `${height}%` }} />
      ))}
    </div>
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
          <Link to="/pricing" role="menuitem" onClick={() => setOpen(false)}>
            Pricing
          </Link>
          <Link to="/learn/mentorship" role="menuitem" onClick={() => setOpen(false)}>
            Weekly mentorship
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
