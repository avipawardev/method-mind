import { Link, Navigate, useParams } from "react-router-dom";
import { assignmentProblems, groupInfo, nextTopic, previousTopic, topicById } from "../data";
import { useStore } from "../lib/store";
import { AlgoPlay, hasAlgoPlay } from "./AlgoPlay";
import { NoteBox, Sections } from "./bits";

export function TopicPage() {
  const { topicId = "" } = useParams();
  const topic = topicById(topicId);
  const { state } = useStore();
  if (!topic || topic.sheet !== "patterns") return <Navigate to="/learn/algorithms" replace />;
  const coding = assignmentProblems(topic.id);
  const questionsDone = topic.checks.filter((item) => state.checks.includes(item.id)).length;
  const codeDone = coding.filter((problem) => state.solved[problem.id] || state.submissions[problem.id]?.passed).length;
  const complete = questionsDone === topic.checks.length && codeDone === coding.length && coding.length > 0;
  const attempted =
    questionsDone > 0 ||
    coding.some((problem) => state.solved[problem.id] || state.submissions[problem.id] || state.tried.includes(problem.id));
  const prev = previousTopic(topic.id);
  const next = nextTopic(topic.id);
  const group = groupInfo[topic.group];
  const videoQuery = encodeURIComponent(`${topic.title} algorithm explained`);

  return (
    <article className="lesson">
      <p className="kicker">
        <Link to="/learn/algorithms">Algorithms</Link>
        {group ? ` · ${group.title}` : ""} · {topic.minutes} min
      </p>
      <h1>{topic.title}</h1>
      <p className="lede-tight">{topic.summary}</p>
      <div className="concept-grid">
        <div>
          <div className="kicker">Reach for it when</div>
          <p>{topic.cue}</p>
        </div>
        <div>
          <div className="kicker">Assignment</div>
          <p>
            {topic.checks.length} questions and {coding.length} coding problems. The questions check the idea. The problems are there so the method feels ordinary.
          </p>
        </div>
      </div>
      {complete ? (
        <div className="callout">
          <b>Topic complete. </b>
          Every question and every coding problem in this assignment is done.
        </div>
      ) : null}
      <AlgoPlay topicId={topic.id} />
      <h2>The idea, in detail</h2>
      <div className="prose">
        <Sections sections={topic.sections} />
      </div>
      <h2>English explanation</h2>
      <p className="muted">
        Watch an English walkthrough of {topic.title}, then come back and open the assignment.
        {hasAlgoPlay(topic.id) ? " The animation above is the same idea with a small input." : ""}
      </p>
      <div className="btn-row">
        <a className="btn-ghost" href={`https://www.youtube.com/results?search_query=${videoQuery}`} target="_blank" rel="noreferrer">
          Watch on YouTube
        </a>
      </div>
      <NoteBox id={`topic:${topic.id}`} label="Notes for this algorithm" />
      <section className="assign-cta">
        <div>
          <h2>Assignments</h2>
          <p className="muted">
            {topic.checks.length + coding.length} items: {topic.checks.length} questions and {coding.length} coding problems. Pick a language in the editor and type the solution there.
          </p>
          <p className="faint">
            Questions {questionsDone}/{topic.checks.length} · Coding {codeDone}/{coding.length}
          </p>
        </div>
        {attempted ? (
          <div className="btn-row">
            <Link to={`/learn/algorithms/${topic.id}/assign?mode=practice`} className="btn-green">
              Practice
            </Link>
            <Link to={`/learn/algorithms/${topic.id}/assign?mode=submission`} className="btn-ghost">
              Show submission
            </Link>
          </div>
        ) : (
          <Link to={`/learn/algorithms/${topic.id}/assign`} className="btn-green">
            Assignments
          </Link>
        )}
      </section>
      <div className="spread" style={{ marginTop: 22 }}>
        {prev && prev.sheet === "patterns" ? <Link to={`/learn/algorithms/${prev.id}`}>← {prev.title}</Link> : <span />}
        {next && next.sheet === "patterns" ? <Link to={`/learn/algorithms/${next.id}`}>{next.title} →</Link> : <span />}
      </div>
    </article>
  );
}
