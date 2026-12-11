import { useEffect, useMemo, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { problemsForTopic, sheetTopics } from "../data";
import { companies, companyById } from "../data/companyPatterns";
import { pythonConcepts } from "../data/python";
import { javascriptConcepts } from "../data/javascript";
import { readings } from "../data/study";
import { dailyChallenge, dayKey, freezesLeft, mockQuestions, sheetProblems, weekKey } from "../lib/habit";
import { finishedLessons, lessonSets, rewardsFor } from "../lib/rewards";
import { habitOf, longestStreak, streakActivity, streakEndingToday, useStore } from "../lib/store";
import { useAuth } from "../lib/auth";

function useSubscribed() {
  const [active, setActive] = useState<boolean | null>(null);
  useEffect(() => {
    let stop = false;
    void fetch("/api/billing/status", { credentials: "same-origin", cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) {
          if (!stop) setActive(false);
          return;
        }
        const body = (await response.json()) as { billing?: { active?: boolean } };
        if (!stop) setActive(body.billing?.active === true);
      })
      .catch(() => {
        if (!stop) setActive(false);
      });
    return () => {
      stop = true;
    };
  }, []);
  return active;
}

function PremiumLock({ title }: { title: string }) {
  return (
    <article className="card course-lock">
      <p className="kicker">Premium</p>
      <h1>{title}</h1>
      <p className="muted">This part opens with the ₹299 monthly subscription. The daily plan, daily challenge, aptitude, mocks for the week, and the DSA sheet stay free.</p>
      <div className="btn-row" style={{ marginTop: 16 }}>
        <Link to="/learn/free" className="btn-green">
          Continue with free practice
        </Link>
        <Link to="/pricing" className="btn-ghost">
          See the ₹299 plan
        </Link>
      </div>
    </article>
  );
}

const freeGroups = [
  {
    title: "Today",
    rooms: [
      { href: "/learn/courses", title: "Today’s plan", text: "Three free tasks: continue a lesson, one DSA problem, and one aptitude question." },
      { href: "/learn/daily", title: "Daily challenge", text: "One DSA problem and one aptitude question, with a small marks bonus." },
      { href: "/learn/mock", title: "Weekly mock", text: "One free 20-question timed mock each week." },
    ],
  },
  {
    title: "Practice",
    rooms: [
      { href: "/learn/sheet/patterns", title: "DSA sheet", text: "The full problem list. A problem ticks when the tests pass." },
      { href: "/learn/aptitude", title: "Aptitude", text: "Quant, reasoning, verbal ability, and data interpretation, with explanations." },
      { href: "/learn/companies", title: "Company patterns", text: "Practice pages for TCS, Infosys, Wipro, Accenture, and Cognizant." },
      { href: "/learn/puzzles", title: "Puzzles", text: "Reasoning puzzles with the explanation after you answer." },
      { href: "/learn/sandbox", title: "Practice pad", text: "A free editor for trying code. Nothing here is graded." },
    ],
  },
  {
    title: "First lessons",
    rooms: [
      { href: "/learn/python", title: "Python", text: "The first 4 lessons and their assignments stay free." },
      { href: "/learn/javascript", title: "JavaScript", text: "The first 4 lessons stay free." },
      { href: "/learn/algorithms", title: "Algorithms", text: "The first 4 lessons stay free." },
    ],
  },
  {
    title: "Progress",
    rooms: [
      { href: "/learn/share", title: "Share progress", text: "A progress card you can copy." },
      { href: "/learn/certificates", title: "Certificates", text: "The DSA sheet certificate is free after the sheet is finished." },
      { href: "/learn/ranking", title: "Ranking", text: "Real students only, ordered by marks." },
    ],
  },
];

export function FreePracticePage() {
  return (
    <article className="free-page">
      <p className="kicker">Free practice</p>
      <h1>Start with what stays free</h1>
      <p className="muted" style={{ maxWidth: 640 }}>
        These rooms stay open without a subscription. Lessons after the first 4 need the ₹299 monthly plan.
      </p>
      {freeGroups.map((group) => (
        <section key={group.title} className="free-group">
          <h2>{group.title}</h2>
          <div className="free-grid">
            {group.rooms.map((room) => (
              <Link key={room.href} to={room.href} className="card free-room">
                <span className="plan-badge free">Free</span>
                <h3>{room.title}</h3>
                <p className="muted">{room.text}</p>
                <span className="free-go">Open →</span>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </article>
  );
}

export function TodayPlan() {
  const { state } = useStore();
  const habit = habitOf(state);
  const daily = dailyChallenge();
  const sheet = sheetProblems();
  const nextSheet = sheet.find((problem) => !state.solved[problem.id]) ?? sheet[0];
  const aptitude = readings.filter((reading) => reading.area === "aptitude");
  const nextApt = aptitude.find((reading) => reading.checks.some((check) => !state.checks.includes(check.id))) ?? aptitude[0];
  const continueHref = habit.lastHref || "/learn/python/intro";
  const continueTitle = habit.lastTitle || "Start the first Python lesson";
  const days = streakEndingToday(streakActivity(state.activity, habit.freezes));
  const saved = habit.freezes.includes(dayKey(new Date(Date.now() - 86400000)));
  const due = Object.entries(habit.reviews).filter(([, row]) => row.due <= dayKey());

  return (
    <section className="card today-plan">
      <div className="spread">
        <div>
          <p className="kicker">Today</p>
          <h2>Three free tasks</h2>
        </div>
        <p className="faint">
          {days} day streak · {freezesLeft(habit.freezes)} streak freezes left this month
        </p>
      </div>
      {saved ? <p className="muted">A streak freeze saved a missed day. One finished task keeps the streak.</p> : <p className="muted">One finished task keeps the streak. The DSA sheet stays free, with a new practice item each day.</p>}
      <div className="today-tasks">
        <Link to={continueHref} className="topic-block">
          <span>
            <b>Continue</b>
            <p>{continueTitle}</p>
          </span>
          <span className="task-go">Open</span>
        </Link>
        {nextSheet ? (
          <Link to={`/learn/practice/${nextSheet.id}`} className="topic-block">
            <span>
              <b>DSA sheet</b>
              <p>{nextSheet.title}</p>
            </span>
            <span className="task-go">Open</span>
          </Link>
        ) : null}
        {nextApt ? (
          <Link to={`/learn/aptitude/${nextApt.id}`} className="topic-block">
            <span>
              <b>Aptitude</b>
              <p>{nextApt.title}</p>
            </span>
            <span className="task-go">Open</span>
          </Link>
        ) : null}
      </div>
      <div className="btn-row" style={{ marginTop: 12 }}>
        <Link to={continueHref} className="btn-green">
          Continue
        </Link>
        <Link to="/learn/daily" className="btn-ghost">
          Daily challenge
          {daily.problem ? ` · ${habit.dailyDone.includes(daily.codeId) && habit.dailyDone.includes(daily.aptId) ? "done" : "open"}` : ""}
        </Link>
        <Link to="/learn/mock" className="btn-ghost">
          Weekly mock
        </Link>
        <Link to="/learn/companies" className="btn-ghost">
          Company patterns
        </Link>
      </div>
      {due.length > 0 ? (
        <p className="muted" style={{ marginTop: 12 }}>
          {due.length} solved {due.length === 1 ? "problem is" : "problems are"} ready for revision.{" "}
          <Link to="/learn/review">Open revision</Link>
        </p>
      ) : null}
      <p className="faint" style={{ marginTop: 8 }}>
        <Link to="/learn/share">Share progress</Link>
        {" · "}
        <Link to="/learn/certificates">Certificates</Link>
        {" · "}
        <Link to="/learn/plan">Study plan</Link>
        {" · "}
        <Link to="/learn/weak">Weak topics</Link>
        {" · "}
        <Link to="/learn/mocks">Company mocks</Link>
      </p>
    </section>
  );
}

export function DailyPage() {
  const { state, finishDaily, passCheck } = useStore();
  const habit = habitOf(state);
  const daily = dailyChallenge();
  const [choice, setChoice] = useState<number | null>(null);
  const codeDone = Boolean(daily.problem && state.solved[daily.problem.id]);
  const aptDone = habit.dailyDone.includes(daily.aptId);

  useEffect(() => {
    if (codeDone) finishDaily(daily.codeId);
  }, [codeDone, daily.codeId, finishDaily]);

  return (
    <article>
      <p className="kicker">Daily challenge</p>
      <h1>One problem and one question</h1>
      <p className="muted">The same challenge is free for every student today. Each finished part adds 5 marks.</p>
      {daily.problem ? (
        <section className="card" style={{ padding: 16, marginTop: 16 }}>
          <p className="kicker">DSA</p>
          <h2>{daily.problem.title}</h2>
          <p className="muted">{daily.problem.blurb}</p>
          <p className="faint">{codeDone || habit.dailyDone.includes(daily.codeId) ? "Finished for today." : "Solve it on the practice page."}</p>
          <Link to={`/learn/practice/${daily.problem.id}`} className="btn-green" style={{ marginTop: 12 }}>
            Open the problem
          </Link>
        </section>
      ) : null}
      {daily.check ? (
        <section className="card" style={{ padding: 16, marginTop: 16 }}>
          <p className="kicker">{daily.check.topic}</p>
          <h2>{daily.check.q}</h2>
          {daily.check.choices.map((label, index) => {
            const answered = choice !== null || aptDone;
            const good = answered && index === daily.check!.answer;
            const bad = choice === index && index !== daily.check!.answer;
            return (
              <button
                key={label}
                className={`choice ${choice === index ? "on" : ""} ${good ? "good" : ""} ${bad ? "bad" : ""}`}
                onClick={() => {
                  setChoice(index);
                  if (index === daily.check!.answer) {
                    passCheck(daily.check!.id);
                    finishDaily(daily.aptId);
                  }
                }}
              >
                {label}
              </button>
            );
          })}
          {choice !== null || aptDone ? <p className="muted">{daily.check.why}</p> : null}
        </section>
      ) : null}
    </article>
  );
}

function MockDesk({
  title,
  kicker,
  questions,
  minutes,
  mockId,
  kind,
  lockedAfter,
}: {
  title: string;
  kicker: string;
  questions: ReturnType<typeof mockQuestions>;
  minutes: number;
  mockId: string;
  kind: string;
  lockedAfter?: boolean;
}) {
  const { state, recordMock } = useStore();
  const habit = habitOf(state);
  const prior = habit.mocks.find((row) => row.id === mockId);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [left, setLeft] = useState(minutes * 60);
  const [done, setDone] = useState(Boolean(prior));
  const week = weekKey();

  useEffect(() => {
    if (done) return;
    const timer = window.setInterval(() => {
      setLeft((value) => {
        if (value <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return value - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [done]);

  useEffect(() => {
    if (left === 0 && !done) submit();
    // The timer submit reads the latest answers from this render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [left, done]);

  function submit() {
    const score = questions.filter((question) => answers[question.id] === question.answer).length;
    recordMock({ id: mockId, at: new Date().toISOString(), score, total: questions.length, kind, week });
    setDone(true);
  }

  const score = questions.filter((question) => answers[question.id] === question.answer).length;

  if (lockedAfter && prior && !done) {
    return (
      <article>
        <p className="kicker">{kicker}</p>
        <h1>{title}</h1>
        <p className="muted">This week’s free mock is already submitted. A new free mock opens next week.</p>
        <p>
          Last score: {prior.score} of {prior.total}
        </p>
      </article>
    );
  }

  return (
    <article>
      <p className="kicker">{kicker}</p>
      <h1>{title}</h1>
      <p className="muted">
        {questions.length} questions · {Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")} left
      </p>
      {questions.map((question, index) => (
        <section key={question.id} style={{ marginTop: 16 }}>
          <b>
            {index + 1}. {question.q}
          </b>
          {question.choices.map((label, choice) => {
            const selected = answers[question.id] === choice;
            const good = done && choice === question.answer;
            const bad = done && selected && choice !== question.answer;
            return (
              <button
                key={label}
                className={`choice ${selected ? "on" : ""} ${good ? "good" : ""} ${bad ? "bad" : ""}`}
                disabled={done}
                onClick={() => setAnswers((current) => ({ ...current, [question.id]: choice }))}
              >
                {label}
              </button>
            );
          })}
          {done ? <p className="muted">{question.why}</p> : null}
        </section>
      ))}
      {done ? (
        <p style={{ marginTop: 16 }}>
          Score: {prior && lockedAfter ? prior.score : score} of {questions.length}
        </p>
      ) : (
        <button className="btn-green" style={{ marginTop: 16 }} onClick={submit}>
          Submit mock
        </button>
      )}
    </article>
  );
}

export function WeeklyMockPage() {
  const week = weekKey();
  const questions = useMemo(() => mockQuestions(`week-${week}`, 20), [week]);
  return <MockDesk title="This week’s free mock" kicker="Free mock" questions={questions} minutes={20} mockId={`week-${week}`} kind="weekly" lockedAfter />;
}

export function CompanyMockPage() {
  const subscribed = useSubscribed();
  const { state } = useStore();
  const habit = habitOf(state);
  const [companyId, setCompanyId] = useState(companies[0]?.id ?? "tcs");
  const day = dayKey();
  const questions = useMemo(() => mockQuestions(`paid-${companyId}-${day}`, 20), [companyId, day]);
  if (subscribed === null) return <p className="muted">Checking course access…</p>;
  if (!subscribed) return <PremiumLock title="Company mocks need the subscription" />;
  const history = habit.mocks.filter((row) => row.kind === "company");
  return (
    <article>
      <div className="btn-row">
        {companies.map((company) => (
          <button key={company.id} className={company.id === companyId ? "btn-green" : "btn-ghost"} onClick={() => setCompanyId(company.id)}>
            {company.name}
          </button>
        ))}
      </div>
      <MockDesk
        title={`${companies.find((company) => company.id === companyId)?.name ?? "Company"} mock`}
        kicker="Timed company mock"
        questions={questions}
        minutes={20}
        mockId={`company-${companyId}-${day}`}
        kind="company"
      />
      <section style={{ marginTop: 24 }}>
        <h2>Score history</h2>
        {history.length === 0 ? <p className="muted">Submitted company mocks appear here.</p> : null}
        {history.map((row) => (
          <p key={row.id}>
            {row.id} · {row.score} of {row.total} · {row.at.slice(0, 10)}
          </p>
        ))}
      </section>
    </article>
  );
}

export function CompaniesPage() {
  return (
    <article>
      <p className="kicker">Company patterns</p>
      <h1>Practice the shape of a campus test</h1>
      <p className="muted">These pages describe common practice patterns. They are not official papers. Confirm the current pattern from the drive notice.</p>
      {companies.map((company) => (
        <Link key={company.id} to={`/learn/companies/${company.id}`} className="topic-block">
          <span>
            <b>{company.name}</b>
            <p>{company.summary}</p>
          </span>
        </Link>
      ))}
    </article>
  );
}

export function CompanyPage() {
  const { companyId = "" } = useParams();
  const company = companyById(companyId);
  if (!company) return <Navigate to="/learn/companies" replace />;
  return (
    <article>
      <p className="kicker">Company pattern</p>
      <h1>{company.name}</h1>
      <p>{company.summary}</p>
      <p className="muted">{company.timing}</p>
      {company.sections.map((section) => (
        <section key={section.name} className="card" style={{ padding: 16, marginTop: 12 }}>
          <h2>{section.name}</h2>
          <p className="muted">{section.detail}</p>
        </section>
      ))}
      <h2 style={{ marginTop: 20 }}>Free practice</h2>
      {company.practice.map((href) => (
        <p key={href}>
          <Link to={href}>{href.replace("/learn/", "").replaceAll("/", " · ")}</Link>
        </p>
      ))}
      <Link to={`/learn/companies/${company.id}/code`} className="btn-green" style={{ marginTop: 12 }}>
        Company coding set
      </Link>
    </article>
  );
}

export function CompanyCodePage() {
  const { companyId = "" } = useParams();
  const company = companyById(companyId);
  const subscribed = useSubscribed();
  const { state } = useStore();
  if (!company) return <Navigate to="/learn/companies" replace />;
  if (subscribed === null) return <p className="muted">Checking course access…</p>;
  if (!subscribed) return <PremiumLock title="Company coding sets need the subscription" />;
  const items = company.topics.flatMap((topicId) => problemsForTopic(topicId).filter((problem) => problem.kind === "code")).slice(0, 12);
  return (
    <article>
      <p className="kicker">{company.name}</p>
      <h1>Company coding set</h1>
      <p className="muted">A focused set drawn from the DSA sheet for this practice pattern.</p>
      {items.map((problem) => (
        <Link key={problem.id} to={`/learn/practice/${problem.id}`} className="topic-block">
          <i className={state.solved[problem.id] ? "dot-state on" : "dot-state"} />
          <span>
            <b>{problem.title}</b>
            <p>{problem.kind === "code" ? problem.blurb : ""}</p>
          </span>
        </Link>
      ))}
    </article>
  );
}

export function PlanPage() {
  const subscribed = useSubscribed();
  const { state, finishPlan } = useStore();
  const habit = habitOf(state);
  if (subscribed === null) return <p className="muted">Checking course access…</p>;
  if (!subscribed) return <PremiumLock title="The study plan needs the subscription" />;
  const sheet = sheetProblems().filter((problem) => !state.solved[problem.id]);
  const checks = readings
    .filter((reading) => reading.area === "aptitude")
    .flatMap((reading) => reading.checks.filter((check) => !state.checks.includes(check.id)).map((check) => ({ id: check.id, title: reading.title, href: `/learn/aptitude/${reading.id}` })));
  const tasks = [
    ...sheet.slice(0, 10).map((problem) => ({ id: `plan-${problem.id}`, title: problem.title, href: `/learn/practice/${problem.id}`, done: habit.planDone.includes(`plan-${problem.id}`) || Boolean(state.solved[problem.id]) })),
    ...checks.slice(0, 6).map((check) => ({ id: `plan-${check.id}`, title: check.title, href: check.href, done: habit.planDone.includes(`plan-${check.id}`) || state.checks.includes(check.id) })),
  ];
  const open = tasks.filter((task) => !task.done);
  const todayTasks = open.slice(0, 3);
  return (
    <article>
      <p className="kicker">Study plan</p>
      <h1>Today’s remaining work</h1>
      <p className="muted">Unfinished tasks move forward to today, so a missed day does not leave the plan stuck in the past.</p>
      {todayTasks.length === 0 ? <p className="muted">Today’s plan is clear.</p> : null}
      {todayTasks.map((task) => (
        <div key={task.id} className="topic-block">
          <span>
            <b>{task.title}</b>
            <p>
              <Link to={task.href}>Open</Link>
            </p>
          </span>
          <button className="btn-ghost" onClick={() => finishPlan(task.id)}>
            Mark done
          </button>
        </div>
      ))}
      <h2 style={{ marginTop: 20 }}>Later in the plan</h2>
      {open.slice(3).map((task) => (
        <p key={task.id}>
          <Link to={task.href}>{task.title}</Link>
        </p>
      ))}
    </article>
  );
}

export function WeakPage() {
  const subscribed = useSubscribed();
  const { state } = useStore();
  const habit = habitOf(state);
  if (subscribed === null) return <p className="muted">Checking course access…</p>;
  if (!subscribed) return <PremiumLock title="Weak-topic practice needs the subscription" />;
  const weak = Object.entries(habit.misses)
    .filter(([, count]) => count >= 2)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8);
  return (
    <article>
      <p className="kicker">Weak topics</p>
      <h1>Practice what was missed more than once</h1>
      {weak.length === 0 ? <p className="muted">Repeated misses will show up here with a practice link.</p> : null}
      {weak.map(([id, count]) => {
        const reading = readings.find((item) => item.checks.some((check) => check.id === id));
        const problem = sheetProblems().find((item) => item.id === id);
        const href = reading ? `/learn/aptitude/${reading.id}` : problem ? `/learn/practice/${problem.id}` : "/learn/review";
        return (
          <Link key={id} to={href} className="topic-block">
            <span>
              <b>{reading?.title ?? problem?.title ?? id}</b>
              <p>{count} misses</p>
            </span>
          </Link>
        );
      })}
    </article>
  );
}

export function CertificatesPage() {
  const subscribed = useSubscribed();
  const auth = useAuth();
  const { state, awardCertificate } = useStore();
  const habit = habitOf(state);
  const sheet = sheetProblems();
  const sheetDone = sheet.length > 0 && sheet.every((problem) => state.solved[problem.id]);
  const sets = lessonSets();
  const pythonDone = finishedLessons(sets.python, state.checks, state.solved) >= pythonConcepts.length;
  const javascriptDone = finishedLessons(sets.javascript, state.checks, state.solved) >= javascriptConcepts.length;
  const algorithmDone = finishedLessons(sets.algorithms, state.checks, state.solved) >= sheetTopics("patterns").length;
  const name = state.name.trim() || auth.user?.name || "Student";

  useEffect(() => {
    if (sheetDone) awardCertificate("sheet");
    if (subscribed && pythonDone) awardCertificate("python");
    if (subscribed && javascriptDone) awardCertificate("javascript");
    if (subscribed && algorithmDone) awardCertificate("algorithms");
  }, [algorithmDone, awardCertificate, javascriptDone, pythonDone, sheetDone, subscribed]);

  const cards = [
    { id: "sheet", title: "DSA sheet", ready: sheetDone || habit.certificates.includes("sheet"), free: true },
    { id: "python", title: "Python course", ready: Boolean(subscribed) && (pythonDone || habit.certificates.includes("python")), free: false },
    { id: "javascript", title: "JavaScript course", ready: Boolean(subscribed) && (javascriptDone || habit.certificates.includes("javascript")), free: false },
    { id: "algorithms", title: "Algorithms course", ready: Boolean(subscribed) && (algorithmDone || habit.certificates.includes("algorithms")), free: false },
  ];

  return (
    <article>
      <p className="kicker">Certificates</p>
      <h1>Finish the work, then keep the certificate</h1>
      <p className="muted">The DSA sheet certificate is free. Course certificates open with the subscription after that path is finished.</p>
      {cards.map((card) => (
        <section key={card.id} className="card certificate" style={{ padding: 18, marginTop: 12 }}>
          <p className="kicker">{card.free ? "Free" : "Premium"}</p>
          <h2>{card.title}</h2>
          {card.ready ? (
            <p>
              This certifies that {name} finished the {card.title} on MethodMind.
            </p>
          ) : (
            <p className="muted">{card.free ? "Solve every problem on the DSA sheet to earn this certificate." : "Finish every session in this course while subscribed to earn this certificate."}</p>
          )}
        </section>
      ))}
    </article>
  );
}

export function SharePage() {
  const auth = useAuth();
  const { state } = useStore();
  const habit = habitOf(state);
  const reward = rewardsFor(state);
  const days = streakEndingToday(streakActivity(state.activity, habit.freezes));
  const best = longestStreak(streakActivity(state.activity, habit.freezes));
  const sheet = sheetProblems();
  const done = sheet.filter((problem) => state.solved[problem.id]).length;
  const name = state.name.trim() || auth.user?.name || "Student";
  const text = `${name} on MethodMind · ${days} day streak · ${reward.marks} marks · ${done} of ${sheet.length} DSA sheet problems`;
  const [copied, setCopied] = useState(false);

  return (
    <article>
      <p className="kicker">Progress card</p>
      <h1>Share the work you have done</h1>
      <section className="card share-card">
        <p className="kicker">MethodMind</p>
        <h2>{name}</h2>
        <p>{days} day streak · longest {best}</p>
        <p>
          {reward.marks} marks · {reward.title}
        </p>
        <p>
          DSA sheet {done} of {sheet.length}
        </p>
      </section>
      <button
        className="btn-green"
        style={{ marginTop: 12 }}
        onClick={() => {
          void navigator.clipboard?.writeText(text).then(() => setCopied(true));
        }}
      >
        {copied ? "Copied" : "Copy progress"}
      </button>
    </article>
  );
}

export function RevisionDue() {
  const { state, completeReview } = useStore();
  const habit = habitOf(state);
  const due = Object.entries(habit.reviews).filter(([, row]) => row.due <= dayKey());
  if (due.length === 0) return null;
  return (
    <section style={{ marginTop: 18 }}>
      <h2>Due for revision</h2>
      <p className="muted">A solved problem comes back after 3 days, then again after 7 more days. Solving it again adds marks.</p>
      {due.map(([id]) => {
        const problem = sheetProblems().find((item) => item.id === id);
        return (
          <div key={id} className="topic-block">
            <span>
              <b>{problem?.title ?? id}</b>
              <p>
                <Link to={problem ? `/learn/practice/${problem.id}` : "/learn/sheet/patterns"}>Practice again</Link>
              </p>
            </span>
            <button className="btn-ghost" onClick={() => completeReview(id)}>
              Mark revised
            </button>
          </div>
        );
      })}
    </section>
  );
}
