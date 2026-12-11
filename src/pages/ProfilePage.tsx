import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { useAuth, type Account, type ProfilePatch } from "../lib/auth";
import { assignmentProblems, onSheet, problems, puzzles, readings, sheetTopics } from "../data";
import { pythonConcepts, pythonProblems } from "../data/python";
import { isLang, languageOptions } from "../lib/languages";
import { habitOf, longestStreak, streakActivity, streakEndingToday, useStore } from "../lib/store";
import { RewardPanel } from "./Rewards";

const levels = ["easy", "medium", "hard"] as const;

export function ProfilePage() {
  const auth = useAuth();
  const { state } = useStore();
  const name = (auth.user?.name || state.name).trim();
  const username = auth.user?.username ?? "";
  const days = streakEndingToday(streakActivity(state.activity, habitOf(state).freezes));
  const best = longestStreak(streakActivity(state.activity, habitOf(state).freezes));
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
  const solvedWeek = solvedSince(state.solved, 7);
  const skillCounts = Object.fromEntries(
    levels.map((level) => {
      const rows = sheet.filter((problem) => problem.difficulty === level);
      return [level, rows.filter((problem) => state.solved[problem.id]).length];
    }),
  ) as Record<(typeof levels)[number], number>;
  const languages = languageCounts(state.langs);
  const links = socialLinks(auth.user);

  return (
    <article className="profile">
      <div className="profile-layout">
        <div className="community">
          <section className="community-id">
            <span className="community-avatar" aria-hidden="true">
              {initials(name)}
            </span>
            <div>
              <h1>{username || "Set a username"}</h1>
              <p className="community-name">{name || "Your name"}</p>
              {auth.user?.location ? <p className="community-place">{auth.user.location}</p> : null}
            </div>
            {links.length > 0 ? (
              <div className="community-links">
                {links.map((link) => (
                  <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                    {link.label}
                  </a>
                ))}
              </div>
            ) : null}
            <Link className="btn-green community-edit" to="/learn/profile/edit">
              Edit Profile
            </Link>
          </section>

          <section className="community-block">
            <h2>Community Stats</h2>
            <CommunityStat icon="check" label="Solved" value={solvedCount} note={`Last week ${solvedWeek}`} />
            <CommunityStat icon="flame" label="Streak" value={days} note={`Longest ${best}`} />
            <CommunityStat icon="topic" label="Topics" value={topicsDone} note={`${topics.length} algorithm topics`} />
            <CommunityStat icon="star" label="Practice" value={actions} note={`${activeDays} active ${activeDays === 1 ? "day" : "days"} this year`} />
          </section>

          <section className="community-block">
            <h2>Languages</h2>
            {languages.length === 0 ? (
              <p className="community-empty">Not enough data</p>
            ) : (
              languages.map((row) => (
                <div key={row.id} className="community-lang">
                  <span>{row.label}</span>
                  <b>{row.count}</b>
                </div>
              ))
            )}
          </section>

          <section className="community-block">
            <h2>Skills</h2>
            <SkillRow tone="hard" label="Advanced" count={skillCounts.hard} />
            <SkillRow tone="medium" label="Intermediate" count={skillCounts.medium} />
            <SkillRow tone="easy" label="Fundamental" count={skillCounts.easy} />
          </section>
        </div>

        <div>
          <h2>Your progress</h2>
      <p className="muted">Each room keeps its own count. Marks add up across all of them.</p>
      <RewardPanel />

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
        </div>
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

const genderLabels: Record<string, string> = {
  female: "Female",
  male: "Male",
  nonbinary: "Non-binary",
  unspecified: "Prefer not to say",
};

const profileFields = [
  { id: "name", label: "Display Name", kind: "text", placeholder: "Your name" },
  { id: "username", label: "Username", kind: "text", placeholder: "username" },
  { id: "gender", label: "Gender", kind: "gender", placeholder: "" },
  { id: "location", label: "Location", kind: "text", placeholder: "City, country" },
  { id: "birthday", label: "Birthday", kind: "date", placeholder: "" },
  { id: "website", label: "Website", kind: "text", placeholder: "https://example.com" },
  { id: "github", label: "GitHub", kind: "text", placeholder: "github username" },
  { id: "linkedin", label: "LinkedIn", kind: "text", placeholder: "linkedin username" },
  { id: "x", label: "X", kind: "text", placeholder: "x username" },
] as const;

type FieldId = (typeof profileFields)[number]["id"];

export function ProfileEditPage() {
  const auth = useAuth();
  const { setName } = useStore();
  const user = auth.user;
  const [open, setOpen] = useState<FieldId | null>(null);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [nextPassword, setNextPassword] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const name = (user?.name || "").trim();

  function begin(id: FieldId) {
    setError("");
    if (open === id) {
      setOpen(null);
      return;
    }
    setOpen(id);
    setDraft(storedField(user, id));
  }

  async function saveField(event: FormEvent) {
    event.preventDefault();
    if (!open) return;
    const patch = patchFor(open, draft);
    if (typeof patch === "string") {
      setError(patch);
      return;
    }
    setBusy(true);
    const message = await auth.updateProfile(patch);
    setBusy(false);
    if (message) {
      setError(message);
      return;
    }
    if (open === "name" && patch.name) setName(patch.name);
    setOpen(null);
  }

  return (
    <article className="edit-profile">
      <Link className="text-link" to="/learn/profile">
        Back to profile
      </Link>
      <span className="community-avatar edit-avatar" aria-hidden="true">
        {initials(name)}
      </span>
      <h1>General</h1>
      <p className="muted">Manage your basic profile information.</p>
      <div className="edit-list">
        {profileFields.map((field) => {
          const shown = displayField(user, field.id);
          return (
            <div key={field.id}>
              <button type="button" className="edit-row" onClick={() => begin(field.id)} aria-expanded={open === field.id}>
                <FieldIcon id={field.id} />
                <span className="edit-label">{field.label}</span>
                <span className="edit-value">{shown}</span>
                <span className="edit-chevron" aria-hidden="true">
                  ›
                </span>
              </button>
              {open === field.id ? (
                <form className="edit-panel" onSubmit={(event) => void saveField(event)}>
                  {field.kind === "gender" ? (
                    <select value={draft} onChange={(event) => setDraft(event.target.value)} aria-label={field.label}>
                      <option value="">Not set</option>
                      <option value="female">Female</option>
                      <option value="male">Male</option>
                      <option value="nonbinary">Non-binary</option>
                      <option value="unspecified">Prefer not to say</option>
                    </select>
                  ) : (
                    <input
                      value={draft}
                      onChange={(event) => setDraft(field.id === "username" ? event.target.value.toLowerCase() : event.target.value)}
                      placeholder={field.placeholder}
                      aria-label={field.label}
                      type={field.kind === "date" ? "date" : "text"}
                      maxLength={field.id === "username" ? 20 : field.id === "name" ? 80 : 200}
                      autoCapitalize={field.id === "username" ? "none" : undefined}
                      spellCheck={field.id === "username" ? false : undefined}
                      autoFocus
                    />
                  )}
                  {field.id === "username" ? <p className="faint">Letters, numbers, and underscores. 3–20 characters, starting with a letter.</p> : null}
                  {field.id !== "name" && field.id !== "username" ? <p className="faint">Leave this blank to remove it.</p> : null}
                  {error ? <p className="auth-error">{error}</p> : null}
                  <div className="btn-row">
                    <button className="btn-green" type="submit" disabled={busy}>
                      Save
                    </button>
                    <button className="btn-ghost" type="button" onClick={() => setOpen(null)}>
                      Cancel
                    </button>
                  </div>
                </form>
              ) : null}
            </div>
          );
        })}
      </div>

      <h2>Password</h2>
      <p className="muted">This stays separate from your profile and your solved work.</p>
      <form
        className="edit-password"
        onSubmit={(event) => {
          event.preventDefault();
          setPasswordMessage("");
          setPasswordError("");
          void auth.changePassword(currentPassword, nextPassword).then((message) => {
            if (message) setPasswordError(message);
            else {
              setCurrentPassword("");
              setNextPassword("");
              setPasswordMessage("Password updated.");
            }
          });
        }}
      >
        <input
          type="password"
          value={currentPassword}
          onChange={(event) => setCurrentPassword(event.target.value)}
          placeholder="Current password"
          aria-label="Current password"
          autoComplete="current-password"
        />
        <input
          type="password"
          value={nextPassword}
          onChange={(event) => setNextPassword(event.target.value)}
          placeholder="New password"
          aria-label="New password"
          autoComplete="new-password"
          minLength={10}
        />
        <button className="btn-ghost" type="submit">
          Update password
        </button>
        {passwordError ? <p className="auth-error">{passwordError}</p> : null}
        {passwordMessage ? <p className="fine">{passwordMessage}</p> : null}
      </form>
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

function CommunityStat({ icon, label, value, note }: { icon: "check" | "flame" | "topic" | "star"; label: string; value: number; note: string }) {
  return (
    <div className="community-stat">
      <span className={`community-icon ${icon}`} aria-hidden="true">
        {icon === "check" ? "✓" : icon === "flame" ? "▲" : icon === "topic" ? "●" : "★"}
      </span>
      <span>
        {label} <b>{value}</b>
      </span>
      <span className="faint community-note">{note}</span>
    </div>
  );
}

function SkillRow({ tone, label, count }: { tone: "easy" | "medium" | "hard"; label: string; count: number }) {
  return (
    <div className="skill-row">
      <span className={`skill-dot ${tone}`} aria-hidden="true" />
      <span>{label}</span>
      <span className="faint">{count > 0 ? `${count} solved` : "Not enough data"}</span>
    </div>
  );
}

function FieldIcon({ id }: { id: FieldId }) {
  const path =
    id === "location"
      ? "M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10z M12 11.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z"
      : id === "birthday"
        ? "M6 8h12v10H6z M6 8V6 M18 8V6 M8 4v3 M16 4v3"
        : id === "website"
          ? "M8 12a4 4 0 0 0 6.5 3.1 M16 12a4 4 0 0 0-6.5-3.1 M9 15l6-6"
          : id === "github"
            ? "M12 4a8 8 0 0 0-2.5 15.6c.4.1.5-.2.5-.4v-1.4c-2 .4-2.5-.8-2.5-.8-.4-.9-.9-1.2-.9-1.2-.7-.5 0-.5 0-.5.8 0 1.2.8 1.2.8.7 1.2 1.9.9 2.3.7.1-.5.3-.9.5-1.1-1.6-.2-3.3-.8-3.3-3.6 0-.8.3-1.4.7-1.9-.1-.2-.3-.9.1-1.8 0 0 .6-.2 2 .7a7 7 0 0 1 3.6 0c1.4-.9 2-.7 2-.7.4.9.2 1.6.1 1.8.5.5.7 1.1.7 1.9 0 2.8-1.7 3.4-3.3 3.6.3.2.6.7.6 1.5v2.2c0 .2.1.5.5.4A8 8 0 0 0 12 4z"
            : id === "linkedin"
              ? "M6 9h3v9H6z M7.5 5.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z M12 9h2.8v1.3A3 3 0 0 1 18 9.8c1.8 0 3 1.2 3 3.7V18h-3v-3.8c0-1.2-.4-2-1.5-2s-1.5.8-1.5 2V18h-3z"
              : id === "x"
                ? "M6 6l12 12 M18 6 6 18"
                : id === "gender"
                  ? "M12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M7 19c.6-2.4 2.5-4 5-4s4.4 1.6 5 4"
                  : "M12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M6 19c.8-2.6 3-4 6-4s5.2 1.4 6 4";
  return (
    <svg className="edit-icon" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path d={path} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function percent(done: number, total: number) {
  if (total === 0) return 0;
  return Math.round((done / total) * 100);
}

function storedField(user: Account | null, id: FieldId) {
  if (!user) return "";
  return user[id] ?? "";
}

function displayField(user: Account | null, id: FieldId) {
  const value = storedField(user, id);
  if (!value) return "";
  if (id === "username") return `@${value}`;
  if (id === "gender") return genderLabels[value] ?? "";
  if (id === "birthday") return formatBirthday(value);
  if (id === "website" || id === "github" || id === "linkedin" || id === "x") return shortLink(value);
  return value;
}

function patchFor(id: FieldId, draft: string): ProfilePatch | string {
  const value = draft.trim();
  if (id === "name") {
    if (!value) return "Enter a name.";
    return { name: value };
  }
  if (id === "username") {
    const username = value.toLowerCase();
    if (!/^[a-z][a-z0-9_]{2,19}$/.test(username)) {
      return "Use 3–20 letters, numbers, or underscores, and start with a letter.";
    }
    return { username };
  }
  return { [id]: value };
}

function formatBirthday(value: string) {
  const time = Date.parse(`${value}T00:00:00`);
  if (!Number.isFinite(time)) return value;
  return new Date(time).toLocaleDateString("en", { month: "short", day: "numeric", year: "numeric" });
}

function shortLink(value: string) {
  try {
    const url = new URL(value);
    const parts = url.pathname.split("/").filter(Boolean);
    const handle = parts[parts.length - 1];
    if (/(^|\.)github\.com$|(^|\.)x\.com$|(^|\.)twitter\.com$|(^|\.)linkedin\.com$/i.test(url.hostname) && handle) {
      return handle;
    }
    return url.hostname.replace(/^www\./, "");
  } catch {
    return value;
  }
}

function socialLinks(user: Account | null) {
  if (!user) return [];
  return [
    user.website ? { href: user.website, label: shortLink(user.website) } : null,
    user.github ? { href: user.github, label: "GitHub" } : null,
    user.linkedin ? { href: user.linkedin, label: "LinkedIn" } : null,
    user.x ? { href: user.x, label: "X" } : null,
  ].filter((link): link is { href: string; label: string } => Boolean(link));
}

function languageCounts(langs: Record<string, string>) {
  const counts = new Map<string, number>();
  for (const lang of Object.values(langs)) {
    if (!isLang(lang)) continue;
    counts.set(lang, (counts.get(lang) ?? 0) + 1);
  }
  return languageOptions
    .filter((option) => (counts.get(option.id) ?? 0) > 0)
    .map((option) => ({
      id: option.id,
      label: option.label.replace(/\s*\([^)]*\)/, ""),
      count: counts.get(option.id) ?? 0,
    }))
    .sort((a, b) => b.count - a.count);
}

function solvedSince(solved: Record<string, { at: string }>, days: number) {
  const cutoff = Date.now() - days * 86_400_000;
  return Object.values(solved).filter((item) => {
    const time = Date.parse(item.at);
    return Number.isFinite(time) && time >= cutoff;
  }).length;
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
