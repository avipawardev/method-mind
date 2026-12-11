import { useEffect } from "react";
import { Link, NavLink, Navigate, Outlet, useLocation, useMatch } from "react-router-dom";
import { useAuth } from "../lib/auth";
import { assignmentProblems, onSheet, problems, puzzles, readings, sheetTopics } from "../data";
import { javascriptConcepts, javascriptProblems } from "../data/javascript";
import { pythonConcepts, pythonProblems } from "../data/python";
import { rewardsFor } from "../lib/rewards";
import { longestStreak, streakEndingToday, useStore } from "../lib/store";
import { AccountMenu, ThemeButton } from "./HomePage";
import { BrainMark } from "./Marks";
import { CourseGate } from "./CourseGate";
import { HabitSync } from "./HabitSync";

const links = [
  {
    to: "/learn/courses",
    label: "Courses",
    about: "Python, JavaScript, aptitude, puzzles, and the practice pad. Open a course from here.",
    icon: "cap",
    match: (path: string) =>
      path.startsWith("/learn/courses") || path.startsWith("/learn/python") || path.startsWith("/learn/javascript") || path.startsWith("/learn/sandbox"),
  },
  {
    to: "/learn/algorithms",
    label: "Algorithms",
    about: "The concept, then an assignment: a few questions and the coding problems for that topic.",
    icon: "algo",
    match: (path: string) => path.startsWith("/learn/algorithms") || path.startsWith("/learn/topic"),
  },
  {
    to: "/learn/sheet/patterns",
    label: "DSA sheet",
    about: "The problem list. A problem ticks when your solution passes.",
    icon: "list",
    match: (path: string) => path.startsWith("/learn/sheet") || path.startsWith("/learn/sprint") || path.startsWith("/learn/practice"),
  },
  {
    to: "/learn/aptitude/number-system",
    label: "Aptitude",
    about: "Short chapters and checks for the aptitude course.",
    icon: "check",
    match: (path: string) => path.startsWith("/learn/aptitude"),
  },
  {
    to: "/learn/puzzles",
    label: "Puzzles",
    about: "One puzzle at a time, with the answer saved on your account.",
    icon: "grid",
    match: (path: string) => path.startsWith("/learn/puzzles"),
  },
  { to: "/learn/ranking", label: "Ranking", about: "Students ordered by the marks they have earned.", icon: "rank", match: (path: string) => path.startsWith("/learn/ranking") },
  { to: "/learn/review", label: "Review", about: "Bookmarks and problems you flagged to revisit.", icon: "flag", match: (path: string) => path.startsWith("/learn/review") },
  { to: "/learn/support", label: "Support", about: "Ask for help, or report a bug. The reply stays on your account.", icon: "support", match: (path: string) => path.startsWith("/learn/support") },
];

export function LearnLayout() {
  const auth = useAuth();
  const { ready, loadError } = useStore();
  const { pathname, search } = useLocation();
  useEffect(() => {
    if (pathname.startsWith("/learn/support")) return;
    try {
      sessionStorage.setItem("support-from", `${pathname}${search}`);
    } catch {
      /* The last page is optional. */
    }
  }, [pathname, search]);
  const practiceMatch = useMatch("/learn/practice/:problemId");
  const sandboxMatch = useMatch("/learn/sandbox");
  const topicMatch = useMatch("/learn/topic/:topicId");
  const algoMatch = useMatch("/learn/algorithms/:topicId");
  const algoAssignMatch = useMatch("/learn/algorithms/:topicId/assign");
  const domainMatch = useMatch("/learn/domain/:topicId");
  const aptitudeMatch = useMatch("/learn/aptitude/:topicId");
  const puzzleMatch = useMatch("/learn/puzzles/:puzzleId");
  const pyPracticeMatch = useMatch("/learn/python/practice/:problemId");
  const pyPadMatch = useMatch("/learn/python/pad");
  const pyConceptMatch = useMatch("/learn/python/:conceptId");
  const pyAssignMatch = useMatch("/learn/python/:conceptId/assign");
  const jsPadMatch = useMatch("/learn/javascript/pad");
  const jsConceptMatch = useMatch("/learn/javascript/:conceptId");
  const jsAssignMatch = useMatch("/learn/javascript/:conceptId/assign");
  const profileMatch = useMatch("/learn/profile");
  const profileEditMatch = useMatch("/learn/profile/edit");
  const wide = Boolean(
    practiceMatch || sandboxMatch || topicMatch || algoMatch || algoAssignMatch || domainMatch || aptitudeMatch || puzzleMatch || pyPracticeMatch || pyPadMatch || pyConceptMatch || pyAssignMatch || jsPadMatch || jsConceptMatch || jsAssignMatch || profileMatch || profileEditMatch,
  );

  if (!auth.ready || !ready) {
    return (
      <main className="login-card">
        <p className="muted">Loading your account…</p>
      </main>
    );
  }
  if (!auth.user) {
    const next = `${pathname}${search}`;
    return <Navigate to={`/login?next=${encodeURIComponent(next)}`} replace />;
  }
  if (loadError) {
    return (
      <main className="login-card card">
        <h1>Account unavailable</h1>
        <p className="muted">{loadError}</p>
        <button className="btn-green" type="button" onClick={() => window.location.reload()}>
          Try again
        </button>
      </main>
    );
  }

  return (
    <div className={wide ? "app-shell wide" : "app-shell"}>
      <aside className="rail">
        <NavLink to="/" end className="mark" title="Home" aria-label="Home">
          <BrainMark />
        </NavLink>
        {links.map((link) => (
          <NavLink key={link.to} to={link.to} className={() => (link.match(pathname) ? "rail-link active" : "rail-link")} aria-label={`${link.label}. ${link.about}`}>
            <Icon name={link.icon} />
            <span className="rail-label">{link.label}</span>
            <span className="rail-tip">
              <b>{link.label}</b>
              <span>{link.about}</span>
            </span>
          </NavLink>
        ))}
        <span className="grow" />
        <ThemeButton />
        <RailAccount />
      </aside>
      <HabitSync />
      <main className="stage">
        <CourseGate>
          <Outlet />
        </CourseGate>
      </main>
      {wide ? null : <Pulse />}
    </div>
  );
}

function RailAccount() {
  const auth = useAuth();
  const { state } = useStore();
  const name = state.name.trim() || auth.user?.name.trim() || "You";
  return <AccountMenu name={name} compact />;
}

function Pulse() {
  const { state } = useStore();
  const location = useLocation();
  const progress = progressFor(location.pathname, state.solved, state.checks, state.puzzles);
  const radius = 34;
  const circ = 2 * Math.PI * radius;
  const days = streakEndingToday(state.activity);
  const best = longestStreak(state.activity);
  const reward = rewardsFor(state);
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const firstWeekday = new Date(year, month, 1).getDay();
  const count = new Date(year, month + 1, 0).getDate();
  const label = now.toLocaleString("en", { month: "long", year: "numeric" });

  return (
    <aside className="pulse">
      <div className="kicker">Progress</div>
      <h2>{state.name ? `${progress.heading}, ${state.name}.` : `${progress.heading}.`}</h2>
      <p className="muted">{progress.line}</p>
      {progress.total > 0 ? (
      <>
      <div className="ring-wrap">
        <svg width="86" height="86" viewBox="0 0 86 86" aria-hidden="true">
          <circle cx="43" cy="43" r={radius} fill="none" stroke="var(--card-2)" strokeWidth="8" />
          <circle
            cx="43"
            cy="43"
            r={radius}
            fill="none"
            stroke="var(--green)"
            strokeWidth="8"
            strokeDasharray={`${circ} ${circ}`}
            strokeDashoffset={circ * (1 - progress.ratio)}
            strokeLinecap="round"
            transform="rotate(-90 43 43)"
          />
          <text x="43" y="47" textAnchor="middle" fill="var(--text)" fontSize="14" fontWeight="700">
            {Math.round(progress.ratio * 100)}%
          </text>
        </svg>
        <div>
          <b>
            {progress.done}/{progress.total}
          </b>
          <div className="muted">{progress.label}</div>
        </div>
      </div>
      {progress.levels.map((level) => (
        <div key={level.difficulty} style={{ marginTop: 10 }}>
          <div className="spread">
            <span className={`badge ${level.difficulty}`}>{level.difficulty}</span>
            <span className="faint">
              {level.done}/{level.total}
            </span>
          </div>
          <div className="bar">
            <span style={{ width: `${level.total ? (level.done / level.total) * 100 : 0}%` }} />
          </div>
        </div>
      ))}
      {progress.extra ? (
        <p className="muted" style={{ marginTop: 18 }}>
          {progress.extra}
        </p>
      ) : null}
      </>
      ) : null}
      <p className="muted">
        <b style={{ color: "var(--text)" }}>{days}</b> day streak · longest {best}
      </p>
      <p className="muted">
        <b style={{ color: "var(--text)" }}>{reward.marks}</b> marks · {reward.title}
        {reward.nextBadge ? <span className="faint"> · next {reward.nextBadge.title}</span> : null}
      </p>
      <Link to="/learn/courses" className="btn-ghost">
        All courses
      </Link>
      <div className="spread">
        <span>{label}</span>
      </div>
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
    </aside>
  );
}

function progressFor(path: string, solved: Record<string, { at: string }>, checks: string[], puzzleIds: string[]) {
  const levelsFor = (items: { id: string; difficulty: "easy" | "medium" | "hard" }[]) =>
    (["easy", "medium", "hard"] as const).map((difficulty) => {
      const all = items.filter((item) => item.difficulty === difficulty);
      return { difficulty, done: all.filter((item) => solved[item.id]).length, total: all.length };
    });
  const ratio = (done: number, total: number) => (total === 0 ? 0 : done / total);

  if (path.startsWith("/learn/sheet") || path.startsWith("/learn/sprint") || path.startsWith("/learn/practice")) {
    const ids = new Set(sheetTopics("patterns").map((topic) => topic.id));
    const items = path.startsWith("/learn/sprint")
      ? problems.filter((problem) => problem.kind === "code" && problem.sprint !== undefined)
      : problems.filter((problem) => ids.has(problem.topicId) && onSheet(problem));
    const done = items.filter((problem) => solved[problem.id]).length;
    return {
      heading: "Keep pushing",
      line: "One problem at a time on this list.",
      done,
      total: items.length,
      ratio: ratio(done, items.length),
      label: path.startsWith("/learn/sprint") ? "Revision list" : "Problems on the sheet",
      levels: levelsFor(items),
      extra: "",
    };
  }

  if (path.startsWith("/learn/algorithms") || path.startsWith("/learn/topic")) {
    const topics = sheetTopics("patterns");
    const done = topics.filter((topic) => {
      const questions = topic.checks.every((check) => checks.includes(check.id));
      const coding = assignmentProblems(topic.id);
      return questions && coding.length > 0 && coding.every((problem) => solved[problem.id]);
    }).length;
    const questions = topics.reduce((sum, topic) => sum + topic.checks.length, 0);
    const questionsDone = topics.reduce((sum, topic) => sum + topic.checks.filter((check) => checks.includes(check.id)).length, 0);
    return {
      heading: "Keep going",
      line: "A topic is complete when its question is answered.",
      done,
      total: topics.length,
      ratio: ratio(done, topics.length),
      label: "Algorithms complete",
      levels: [],
      extra: `Questions ${questionsDone}/${questions}`,
    };
  }

  if (path.startsWith("/learn/javascript")) {
    const done = javascriptProblems.filter((problem) => solved[problem.id]).length;
    const questions = javascriptConcepts.reduce((sum, concept) => sum + concept.checks.length, 0);
    const questionsDone = javascriptConcepts.reduce((sum, concept) => sum + concept.checks.filter((check) => checks.includes(check.id)).length, 0);
    return {
      heading: "Keep going",
      line: "JavaScript progress stays with the language course.",
      done,
      total: javascriptProblems.length,
      ratio: ratio(done, javascriptProblems.length),
      label: "Coding problems",
      levels: levelsFor(javascriptProblems),
      extra: `Questions ${questionsDone}/${questions}`,
    };
  }

  if (path.startsWith("/learn/python")) {
    const done = pythonProblems.filter((problem) => solved[problem.id]).length;
    const questions = pythonConcepts.reduce((sum, concept) => sum + concept.checks.length, 0);
    const questionsDone = pythonConcepts.reduce((sum, concept) => sum + concept.checks.filter((check) => checks.includes(check.id)).length, 0);
    return {
      heading: "Keep going",
      line: "Python progress stays with the language course.",
      done,
      total: pythonProblems.length,
      ratio: ratio(done, pythonProblems.length),
      label: "Coding problems",
      levels: levelsFor(pythonProblems),
      extra: `Questions ${questionsDone}/${questions}`,
    };
  }

  if (path.startsWith("/learn/domain") || path.startsWith("/learn/aptitude")) {
    const area = path.startsWith("/learn/domain") ? "domain" : "aptitude";
    const items = readings.filter((reading) => reading.area === area).flatMap((reading) => reading.checks);
    const done = items.filter((check) => checks.includes(check.id)).length;
    return {
      heading: "Keep going",
      line: area === "domain" ? "These checks belong to Core CS." : "These checks belong to aptitude.",
      done,
      total: items.length,
      ratio: ratio(done, items.length),
      label: "Checks answered",
      levels: [],
      extra: "",
    };
  }

  if (path.startsWith("/learn/puzzles")) {
    const done = puzzles.filter((puzzle) => puzzleIds.includes(puzzle.id)).length;
    return {
      heading: "Keep going",
      line: "A puzzle counts when you have answered it.",
      done,
      total: puzzles.length,
      ratio: ratio(done, puzzles.length),
      label: "Puzzles answered",
      levels: [],
      extra: "",
    };
  }

  return {
    heading: "Keep going",
    line: "Each section keeps its own count. Open one to see how far that section is.",
    done: 0,
    total: 0,
    ratio: 0,
    label: "Open a section",
    levels: [],
    extra: "",
  };
}

function Icon({ name }: { name: string }) {
  const paths: Record<string, string> = {
    algo: "M5 16l4-8 3 5 3-3 4 6",
    list: "M5 7h14M5 12h14M5 17h9",
    db: "M12 6c4 0 7 1 7 2.2S16 10.4 12 10.4 5 9.4 5 8.2 8 6 12 6zM5 8.2v7.6C5 17 8 18 12 18s7-1 7-2.2V8.2M5 12c0 1.2 3 2.2 7 2.2s7-1 7-2.2",
    check: "M8 12.5l2.5 2.5L16 9",
    grid: "M5 5h6v6H5zM13 5h6v6h-6zM5 13h6v6H5zM13 13h6v6h-6z",
    cap: "M3 10l9-4 9 4-9 4-9-4zM7 12.2V16c1.6 1.2 3.6 1.8 5 1.8s3.4-.6 5-1.8v-3.8",
    term: "M6 8l4 4-4 4M12 16h6",
    flag: "M6 4v16M6 5h9l-1.5 3L15 11H6",
    rank: "M7 20V10M12 20V4M17 20v-6",
    support: "M5 7h14v9H8l-3 3V7z",
    py: "M8 16c1.5-4 3-4 4-7 1 3 2.5 3 4 7M9 8h.01M15 8h.01M9 12c.8.8 1.6 1 3 1s2.2-.2 3-1",
  };
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d={paths[name]} strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}
