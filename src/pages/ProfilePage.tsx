import { useState } from "react";
import { Link } from "react-router-dom";
import { assignmentProblems, onSheet, problems, puzzles, readings, sheetTopics } from "../data";
import { pythonConcepts, pythonProblems } from "../data/python";
import { longestStreak, streakEndingToday, useStore } from "../lib/store";

const levels = ["easy", "medium", "hard"] as const;

export function ProfilePage() {
  const { state, setName } = useStore();
  const [draft, setDraft] = useState(state.name);
  const name = state.name.trim();
  const days = streakEndingToday(state.activity);
  const best = longestStreak(state.activity);
  const solvedCount = Object.keys(state.solved).length;

  const sheetTopicsIds = new Set(sheetTopics("patterns").map((topic) => topic.id));
  const sheet = problems.filter((problem) => problem.kind === "code" && sheetTopicsIds.has(problem.topicId) && onSheet(problem));
  const sheetDone = sheet.filter((problem) => state.solved[problem.id]).length;

  const topics = sheetTopics("patterns");
  const topicsDone = topics.filter((topic) => {
    const questions = topic.checks.every((check) => state.checks.includes(check.id));
    const coding = assignmentProblems(topic.id);
    return questions && coding.length > 0 && coding.every((problem) => state.solved[problem.id]);
  }).length;

  const pythonDone = pythonProblems.filter((problem) => state.solved[problem.id]).length;
  const pythonQuestions = pythonConcepts.reduce((sum, concept) => sum + concept.checks.length, 0);
  const pythonQuestionsDone = pythonConcepts.reduce(
    (sum, concept) => sum + concept.checks.filter((check) => state.checks.includes(check.id)).length,
    0,
  );

  const aptitude = readings.filter((reading) => reading.area === "aptitude").flatMap((reading) => reading.checks);
  const aptitudeDone = aptitude.filter((check) => state.checks.includes(check.id)).length;
  const puzzlesDone = puzzles.filter((puzzle) => state.puzzles.includes(puzzle.id)).length;

  const year = yearCells(state.activity);
  const actions = year.cells.reduce((sum, cell) => sum + cell.count, 0);
  const activeDays = year.cells.filter((cell) => cell.count > 0).length;

  return (
    <article className="profile">
      <section className="card profile-id">
        <span className="profile-avatar" aria-hidden="true">
          {initials(name)}
        </span>
        <div>
          <h1>{name || "Your progress"}</h1>
          <p className="muted">Saved in this browser. Solved problems, streaks, and notes stay on this device.</p>
          <form
            className="profile-name"
            onSubmit={(event) => {
              event.preventDefault();
              setName(draft);
            }}
          >
            <input value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Your name" aria-label="Your name" />
            <button className="btn-green" type="submit">
              Save name
            </button>
          </form>
        </div>
      </section>

      <section className="profile-stats">
        <Stat icon="flame" value={days} label="Current streak (days)" />
        <Stat icon="best" value={best} label="Longest streak (days)" />
        <Stat icon="check" value={solvedCount} label="Problems solved" />
      </section>

      <h2>Your progress</h2>
      <p className="muted">Each room keeps its own count.</p>

      <div className="profile-board">
        <section className="card profile-card">
          <CardHead title="DSA sheet" note={`${sheetDone} of ${sheet.length} solved`} pct={percent(sheetDone, sheet.length)} href="/learn/sheet/patterns" />
          {levels.map((level) => {
            const rows = sheet.filter((problem) => problem.difficulty === level);
            const done = rows.filter((problem) => state.solved[problem.id]).length;
            return (
              <div key={level} className="profile-level">
                <div className="spread">
                  <span className={`badge ${level}`}>{level}</span>
                  <span className="faint">
                    {done} / {rows.length}
                  </span>
                </div>
                <div className={`bar ${level}`}>
                  <span style={{ width: `${percent(done, rows.length)}%` }} />
                </div>
              </div>
            );
          })}
        </section>

        <div className="profile-stack">
          <section className="card profile-card">
            <CardHead title="Algorithms" note={`${topicsDone} of ${topics.length} topics complete`} pct={percent(topicsDone, topics.length)} href="/learn/algorithms" />
            <div className="spread">
              <span className="faint">A topic is complete when its questions and coding problems are done</span>
            </div>
            <div className="bar">
              <span style={{ width: `${percent(topicsDone, topics.length)}%` }} />
            </div>
          </section>
          <section className="card profile-card">
            <CardHead title="Puzzles" note={`${puzzlesDone} of ${puzzles.length} answered`} pct={percent(puzzlesDone, puzzles.length)} href="/learn/puzzles" />
            <div className="bar">
              <span style={{ width: `${percent(puzzlesDone, puzzles.length)}%` }} />
            </div>
          </section>
        </div>

        <section className="card profile-card">
          <CardHead title="Python" note={`${pythonDone} of ${pythonProblems.length} solved`} pct={percent(pythonDone, pythonProblems.length)} href="/learn/python" />
          <div className="spread">
            <span className="faint">Questions</span>
            <span className="faint">
              {pythonQuestionsDone} / {pythonQuestions}
            </span>
          </div>
          <div className="bar">
            <span style={{ width: `${percent(pythonDone, pythonProblems.length)}%` }} />
          </div>
        </section>

        <section className="card profile-card">
          <CardHead title="Aptitude" note={`${aptitudeDone} of ${aptitude.length} checks`} pct={percent(aptitudeDone, aptitude.length)} href="/learn/aptitude/number-system" />
          <div className="bar">
            <span style={{ width: `${percent(aptitudeDone, aptitude.length)}%` }} />
          </div>
        </section>
      </div>

      <section className="card profile-year">
        <div className="spread">
          <div>
            <h2>Activity in the last year</h2>
            <p className="faint">
              {actions} {actions === 1 ? "action" : "actions"} · {activeDays} active {activeDays === 1 ? "day" : "days"}
            </p>
          </div>
        </div>
        <div className="year-scroll">
          <div className="year-months" aria-hidden="true">
            {year.months.map((month) => (
              <span key={`${month.label}-${month.column}`} style={{ gridColumn: month.column }}>
                {month.label}
              </span>
            ))}
          </div>
          <div className="year" role="img" aria-label={`${activeDays} active days in the last year`}>
            {year.cells.map((cell) => (
              <i key={cell.key} className={heat(cell.count)} title={`${cell.key}: ${cell.count}`} />
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}

function CardHead({ title, note, pct, href }: { title: string; note: string; pct: number; href: string }) {
  return (
    <div className="spread profile-card-head">
      <div>
        <h3>
          <Link to={href}>{title}</Link>
        </h3>
        <p className="faint">{note}</p>
      </div>
      <Ring pct={pct} />
    </div>
  );
}

function Ring({ pct }: { pct: number }) {
  const radius = 18;
  const circ = 2 * Math.PI * radius;
  return (
    <svg className="profile-ring" width="48" height="48" viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r={radius} fill="none" stroke="var(--card-2)" strokeWidth="4" />
      <circle
        cx="24"
        cy="24"
        r={radius}
        fill="none"
        stroke="var(--green)"
        strokeWidth="4"
        strokeDasharray={`${(pct / 100) * circ} ${circ}`}
        strokeLinecap="round"
        transform="rotate(-90 24 24)"
      />
      <text x="24" y="28" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        {pct}%
      </text>
    </svg>
  );
}

function Stat({ icon, value, label }: { icon: "flame" | "best" | "check"; value: number; label: string }) {
  return (
    <article className="card profile-stat">
      <span className="profile-stat-icon" aria-hidden="true">
        {icon === "flame" ? <FlameIcon /> : icon === "best" ? <BestIcon /> : <CheckIcon />}
      </span>
      <b>{value}</b>
      <span className="faint">{label}</span>
    </article>
  );
}

function FlameIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3s2 3 2 5c1.2-.8 2-2.2 2-2.2 1 2 3 3.4 3 6.2A7 7 0 1 1 6 12c0-2.2 1.2-3.6 2.2-5C9 9 10 10 10 10c0-3 2-7 2-7z" fill="currentColor" />
    </svg>
  );
}

function BestIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 4h10v2a5 5 0 0 1-3.2 4.7A5 5 0 0 1 17 16v2H7v-2a5 5 0 0 1 3.2-4.7A5 5 0 0 1 7 6V4z" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8 20h8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8 12.5 11 15l5-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function percent(done: number, total: number) {
  if (total === 0) return 0;
  return Math.round((done / total) * 100);
}

function initials(name: string) {
  const parts = name.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return "Y";
}

function heat(count: number) {
  if (count <= 0) return "";
  if (count === 1) return "low";
  if (count < 4) return "mid";
  return "high";
}

function dayKey(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function yearCells(activity: Record<string, number>) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const start = new Date(today);
  start.setDate(start.getDate() - 364);
  start.setDate(start.getDate() - start.getDay());
  const cells: { key: string; count: number }[] = [];
  const months: { label: string; column: number }[] = [];
  let lastMonth = -1;
  const cursor = new Date(start);
  while (cursor <= today) {
    const key = dayKey(cursor);
    if (cursor.getMonth() !== lastMonth && cursor.getDay() === 0) {
      months.push({ label: cursor.toLocaleString("en", { month: "short" }), column: Math.floor(cells.length / 7) + 1 });
      lastMonth = cursor.getMonth();
    }
    cells.push({ key, count: cursor > today ? 0 : (activity[key] ?? 0) });
    cursor.setDate(cursor.getDate() + 1);
  }
  return { cells, months };
}
