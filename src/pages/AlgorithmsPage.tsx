import { Link } from "react-router-dom";
import { assignmentProblems, groupedTopics, sheetTopics } from "../data";
import { useStore } from "../lib/store";
import { LessonAccess, algorithmLessonFree, useCourseAccess } from "./CourseGate";

export function AlgorithmsPage() {
  const { state } = useStore();
  const access = useCourseAccess();
  const topics = sheetTopics("patterns");
  const done = topics.filter((topic) => topicDone(topic.checks, state.checks, assignmentProblems(topic.id), state.solved)).length;

  return (
    <article>
      <p className="kicker">Algorithms</p>
      <h1>
        Learn the algorithm <span className="green">before</span> the problem list.
      </h1>
      <p className="muted" style={{ maxWidth: 680 }}>
        Each topic is a lesson: the idea, a worked example, an animation when one is drawn, and a YouTube walkthrough.
        The assignment opens with short problems for that method, then the longer ones from the sheet.
      </p>
      <div className="card" style={{ padding: 16, marginTop: 16 }}>
        <div className="spread">
          <div>
            <b>
              {done}/{topics.length}
            </b>
            <div className="faint">Topics complete</div>
          </div>
          <div>
            <b>{topics.length}</b>
            <div className="faint">Algorithms in this section</div>
          </div>
        </div>
        <div className="bar">
          <span style={{ width: `${topics.length ? (done / topics.length) * 100 : 0}%` }} />
        </div>
        {topics[0] ? (
          <div className="btn-row" style={{ marginTop: 12 }}>
            <Link to={`/learn/algorithms/${topics[0].id}`} className="btn-green">
              {done === 0 ? "Start with two pointers" : "Continue"}
            </Link>
          </div>
        ) : null}
      </div>
      {groupedTopics("patterns").map((group) => {
        const groupDone = group.topics.filter((topic) =>
          topicDone(topic.checks, state.checks, assignmentProblems(topic.id), state.solved),
        ).length;
        return (
          <section key={group.key}>
            <div className="spread">
              <h2 style={{ marginTop: 28 }}>{group.title}</h2>
              <span className="count">
                {groupDone}/{group.topics.length}
              </span>
            </div>
            <p className="muted">{group.blurb}</p>
            {group.topics.map((topic) => {
              const items = assignmentProblems(topic.id);
              const complete = topicDone(topic.checks, state.checks, items, state.solved);
              const answered = topic.checks.filter((check) => state.checks.includes(check.id)).length;
              return (
                <Link key={topic.id} to={`/learn/algorithms/${topic.id}`} className="topic-block">
                  <i className={complete ? "dot-state on" : "dot-state"} />
                  <span>
                    <b>{topic.title}</b>
                    <LessonAccess free={algorithmLessonFree(topic.id)} ready={access.ready} subscribed={access.subscribed} />
                    <p>
                      {topic.summary} · {answered}/{topic.checks.length} questions · {items.length} practice problems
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

function topicDone(checks: { id: string }[], answered: string[], problems: { id: string }[], solved: Record<string, { at: string }>) {
  const questions = checks.length > 0 && checks.every((check) => answered.includes(check.id));
  const coding = problems.length > 0 && problems.every((problem) => solved[problem.id]);
  return questions && coding;
}
