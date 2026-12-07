import { useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { askedAt } from "../data/companies";
import {
  groupedTopics,
  problems,
  problemsForTopic,
  sheetTopics,
  sheets,
  sprintProblems,
  type Difficulty,
  type Problem,
  type ProblemLinks,
  type SheetId,
} from "../data";
import { useStore } from "../lib/store";
import { BookmarkIcon, BulbIcon, CompanyMarks, PlatformGlyph } from "./Marks";

export function SheetPage() {
  const params = useParams();
  const sheetId = params.sheetId as SheetId;
  const sheet = sheets.find((item) => item.id === sheetId);
  if (!sheet) return <Navigate to="/learn/sheet/patterns" replace />;
  if (sheet.id === "core") return <Navigate to="/learn/algorithms" replace />;
  if (sheet.id !== "patterns") return <Navigate to="/learn/python" replace />;
  return <PatternSheet />;
}

export function SprintPage() {
  const { state } = useStore();
  const items = sprintProblems();
  const done = items.filter((problem) => state.solved[problem.id]).length;
  return (
    <>
      <header className="sheet-head">
        <p className="kicker">DSA sheet</p>
        <h1>Revision list</h1>
        <p className="muted sheet-lede">
          Fifteen problems in interview order. Solving one here ticks it on the pattern sheet too.
        </p>
        <div className="sheet-pills">
          <span>
            {done}/{items.length} solved
          </span>
        </div>
        <Link to="/learn/sheet/patterns" className="btn-ghost">
          Pattern sheet
        </Link>
      </header>
      <div className="group">
        {items.map((problem) => (
          <ProblemLink key={problem.id} problem={problem} />
        ))}
      </div>
    </>
  );
}

function PatternSheet() {
  const { state, toggleBookmark } = useStore();
  const [query, setQuery] = useState("");
  const [difficulty, setDifficulty] = useState<"all" | Difficulty>("all");
  const [bookmarked, setBookmarked] = useState(false);
  const [openId, setOpenId] = useState<string | null>("two-pointers");
  const groups = groupedTopics("patterns");
  const patternTopics = sheetTopics("patterns");
  const inSheet = (problem: Problem) => patternTopics.some((topic) => topic.id === problem.topicId);
  const source = problems.filter(inSheet);
  const solvedCount = source.filter((problem) => state.solved[problem.id]).length;
  const filtering = query.trim() !== "" || difficulty !== "all" || bookmarked;
  const matches = (problem: Problem) => {
    if (bookmarked && !state.bookmarks.includes(problem.id)) return false;
    if (difficulty !== "all" && problem.difficulty !== difficulty) return false;
    const needle = query.trim().toLowerCase();
    if (needle && !`${problem.title} ${problem.blurb}`.toLowerCase().includes(needle)) return false;
    return true;
  };

  return (
    <div className="dsa-sheet">
      <header className="sheet-head">
        <p className="kicker">DSA sheet</p>
        <h1>The pattern sheet.</h1>
        <p className="muted sheet-lede">
          {source.length} problems, grouped by topic. Open one, write the solution, and it ticks when the tests pass.
        </p>
        <div className="sheet-pills">
          <span>{patternTopics.length} topics</span>
          <span>{source.length} problems</span>
          <span>
            {solvedCount}/{source.length} solved
          </span>
        </div>
      </header>
      <section className="sheet-block">
        <div className="spread">
          <div>
            <h2>Pattern sheet</h2>
            <p className="muted">Open a topic and work the problems in that group.</p>
          </div>
          <span className="count-pill">{patternTopics.length} topics</span>
        </div>
        <div className="bar sheet-bar">
          <span style={{ width: `${source.length ? (solvedCount / source.length) * 100 : 0}%` }} />
        </div>
        <p className="faint">
          {solvedCount}/{source.length} solved · {source.length ? Math.round((solvedCount / source.length) * 100) : 0}%
        </p>
        <div className="filters">
          <input className="search" placeholder="Search problems..." value={query} onChange={(event) => setQuery(event.target.value)} />
          <select className="select" value={difficulty} onChange={(event) => setDifficulty(event.target.value as "all" | Difficulty)} style={{ maxWidth: 180 }}>
            <option value="all">Difficulty</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
          <button className={bookmarked ? "btn-green" : "btn-ghost"} onClick={() => setBookmarked((value) => !value)}>
            Bookmarked
          </button>
        </div>
        {groups.map((group) => {
          const groupProblems = group.topics.flatMap((topic) => problemsForTopic(topic.id)).filter(matches);
          if (filtering && groupProblems.length === 0) return null;
          const all = group.topics.flatMap((topic) => problemsForTopic(topic.id));
          const done = all.filter((problem) => state.solved[problem.id]).length;
          return (
            <section key={group.key} className="sheet-group">
              <div className="spread">
                <h3>{group.title}</h3>
                <span className="faint">{all.length} problems</span>
              </div>
              <div className="bar">
                <span style={{ width: `${all.length ? (done / all.length) * 100 : 0}%` }} />
              </div>
              <p className="faint">
                {done}/{all.length}
              </p>
              <p className="muted">{group.blurb}</p>
              {group.topics.map((topic) => {
                const items = problemsForTopic(topic.id).filter(matches);
                if (filtering && items.length === 0) return null;
                const full = problemsForTopic(topic.id);
                if (full.length === 0) return null;
                const topicDone = full.filter((problem) => state.solved[problem.id]).length;
                const open = filtering || openId === topic.id;
                return (
                  <article key={topic.id} className={open ? "topic-acc open" : "topic-acc"}>
                    <button
                      className="topic-toggle"
                      aria-expanded={open}
                      onClick={() => setOpenId((current) => (current === topic.id && !filtering ? null : topic.id))}
                    >
                      <i className={topicDone === full.length && full.length > 0 ? "tick on" : "tick"} aria-hidden="true" />
                      <span>
                        <strong>{topic.title}</strong>
                      </span>
                      <b className="chev" aria-hidden="true" />
                      <span className="count-pill">
                        {topicDone}/{full.length}
                      </span>
                    </button>
                    {open ? (
                      <div className="topic-body">
                        {items.map((problem, index) => (
                          <SheetLine
                            key={problem.id}
                            problem={problem}
                            index={index}
                            solved={Boolean(state.solved[problem.id])}
                            saved={state.bookmarks.includes(problem.id)}
                            onSave={() => toggleBookmark(problem.id)}
                          />
                        ))}
                      </div>
                    ) : null}
                  </article>
                );
              })}
            </section>
          );
        })}
      </section>
    </div>
  );
}

function SheetLine({
  problem,
  index,
  solved,
  saved,
  onSave,
}: {
  problem: Problem;
  index: number;
  solved: boolean;
  saved: boolean;
  onSave: () => void;
}) {
  const [hintOpen, setHintOpen] = useState(false);
  const hints = problem.kind === "code" ? problem.hints : [];
  return (
    <div className="sheet-line">
      <i className={solved ? "tick on" : "tick"} aria-hidden="true" />
      <Link to={`/learn/practice/${problem.id}`} className="sheet-title">
        <span>{index + 1}</span>
        {problem.title}
      </Link>
      <span className="mark-row">
        <span className={`badge ${problem.difficulty}`}>{problem.difficulty}</span>
        <CompanyMarks ids={askedAt[problem.id]} />
        {problem.kind === "code" ? <RefLinks links={problem.links} /> : null}
        {hints.length > 0 ? (
          <button
            className={hintOpen ? "mark-btn hint on" : "mark-btn hint"}
            aria-expanded={hintOpen}
            aria-label="Show a hint"
            title="Hint"
            onClick={() => setHintOpen((open) => !open)}
          >
            <BulbIcon />
          </button>
        ) : null}
        <button className={saved ? "mark-btn save on" : "mark-btn save"} aria-label={saved ? "Remove bookmark" : "Bookmark"} title={saved ? "Saved" : "Save"} onClick={onSave}>
          <BookmarkIcon filled={saved} />
        </button>
      </span>
      {hintOpen ? <p className="row-hint">{hints[0]}</p> : null}
    </div>
  );
}

export function RefLinks({ links }: { links?: ProblemLinks }) {
  if (!links) return null;
  const items = [
    links.leetcode ? { kind: "leetcode" as const, name: "LeetCode", href: links.leetcode } : null,
    links.gfg ? { kind: "gfg" as const, name: "GeeksforGeeks", href: links.gfg } : null,
    links.youtube ? { kind: "youtube" as const, name: "YouTube", href: links.youtube } : null,
  ].filter((item): item is { kind: "leetcode" | "gfg" | "youtube"; name: string; href: string } => item !== null);
  if (items.length === 0) return null;
  return (
    <span className="ref-links">
      {items.map((item) => (
        <a key={item.kind} className={`brand ${item.kind}`} href={item.href} target="_blank" rel="noreferrer" title={item.name} aria-label={item.name}>
          <PlatformGlyph kind={item.kind} />
        </a>
      ))}
    </span>
  );
}

export function ProblemLink({ problem, index }: { problem: Problem; index?: number }) {
  const { state } = useStore();
  const solved = Boolean(state.solved[problem.id]);
  return (
    <Link to={`/learn/practice/${problem.id}`} className="problem-row">
      <i className={solved ? "dot-state on" : "dot-state"} />
      <span>
        <b>
          {index ? `${index}. ` : ""}
          {problem.title}
        </b>
        <p>{problem.blurb}</p>
      </span>
      <span className={`badge ${problem.difficulty}`}>{problem.difficulty}</span>
    </Link>
  );
}
