import { useEffect, useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { groupedTopics } from "../data";
import { javascriptConcepts } from "../data/javascript";
import { pythonConcepts, pythonProblemById } from "../data/python";
import { useAuth } from "../lib/auth";

export const FREE_LESSON_COUNT = 4;

export function pythonLessonFree(conceptId: string): boolean {
  const index = pythonConcepts.findIndex((concept) => concept.id === conceptId);
  return index >= 0 && index < FREE_LESSON_COUNT;
}

export function javascriptLessonFree(conceptId: string): boolean {
  const index = javascriptConcepts.findIndex((concept) => concept.id === conceptId);
  return index >= 0 && index < FREE_LESSON_COUNT;
}

export function algorithmLessonFree(topicId: string): boolean {
  const lessons = groupedTopics("patterns").flatMap((group) => group.topics);
  const index = lessons.findIndex((topic) => topic.id === topicId);
  return index >= 0 && index < FREE_LESSON_COUNT;
}

function paidCourse(path: string): boolean {
  return (
    path.startsWith("/learn/python") ||
    path.startsWith("/learn/javascript") ||
    path.startsWith("/learn/algorithms") ||
    path.startsWith("/learn/topic")
  );
}

function previewAllowed(path: string): boolean {
  if (path === "/learn/python" || path === "/learn/javascript" || path === "/learn/algorithms") return true;
  const pythonPractice = path.match(/^\/learn\/python\/practice\/([^/]+)$/);
  if (pythonPractice) {
    const problem = pythonProblemById(decodeURIComponent(pythonPractice[1] ?? ""));
    return Boolean(problem && pythonLessonFree(problem.conceptId));
  }
  const pythonLesson = path.match(/^\/learn\/python\/([^/]+)(?:\/assign)?$/);
  if (pythonLesson && pythonLesson[1] !== "pad" && pythonLesson[1] !== "practice") {
    return pythonLessonFree(decodeURIComponent(pythonLesson[1] ?? ""));
  }
  const javascriptLesson = path.match(/^\/learn\/javascript\/([^/]+)(?:\/assign)?$/);
  if (javascriptLesson && javascriptLesson[1] !== "pad") {
    return javascriptLessonFree(decodeURIComponent(javascriptLesson[1] ?? ""));
  }
  const algorithm = path.match(/^\/learn\/algorithms\/([^/]+)(?:\/assign)?$/);
  if (algorithm) return algorithmLessonFree(decodeURIComponent(algorithm[1] ?? ""));
  const topic = path.match(/^\/learn\/topic\/([^/]+)$/);
  if (topic) return algorithmLessonFree(decodeURIComponent(topic[1] ?? ""));
  return false;
}

export function useCourseAccess() {
  const auth = useAuth();
  const [ready, setReady] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    let stop = false;
    setReady(false);
    void fetch("/api/billing/status", { credentials: "same-origin", cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) return;
        const body = (await response.json()) as { billing?: { active?: boolean } };
        if (!stop) setSubscribed(body.billing?.active === true);
      })
      .catch(() => {
        if (!stop) setSubscribed(false);
      })
      .finally(() => {
        if (!stop) setReady(true);
      });
    return () => {
      stop = true;
    };
  }, [auth.user?.id]);

  return { ready, subscribed };
}

export function LessonAccess({ free, ready, subscribed }: { free: boolean; ready: boolean; subscribed: boolean }) {
  if (free) return <span className="lesson-flag free">Free</span>;
  if (!ready) return null;
  if (subscribed) return <span className="lesson-flag premium">Premium</span>;
  return <span className="lesson-flag locked">Locked</span>;
}

export function CourseGate({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const auth = useAuth();
  const paid = paidCourse(pathname);
  const preview = previewAllowed(pathname);
  const [access, setAccess] = useState<"loading" | "open" | "locked">("loading");

  useEffect(() => {
    if (!paid || preview) {
      setAccess("open");
      return;
    }
    let stop = false;
    setAccess("loading");
    void fetch("/api/billing/status", { credentials: "same-origin", cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) {
          if (!stop) setAccess("locked");
          return;
        }
        const body = (await response.json()) as { billing?: { active?: boolean } };
        if (!stop) setAccess(body.billing?.active ? "open" : "locked");
      })
      .catch(() => {
        if (!stop) setAccess("locked");
      });
    return () => {
      stop = true;
    };
  }, [paid, preview, pathname, auth.user?.id]);

  if (!paid || preview) return children;
  if (access === "loading") return <p className="muted">Checking course access…</p>;
  if (access === "locked") {
    return (
      <article className="card course-lock">
        <p className="kicker">Premium</p>
        <h1>This lesson is locked</h1>
        <p className="muted">
          The first {FREE_LESSON_COUNT} lessons of Python, JavaScript, and algorithms are free. Later lessons open with the ₹299
          monthly subscription. The DSA sheet, aptitude, puzzles, streaks, and marks stay free.
        </p>
        <div className="btn-row" style={{ marginTop: 16 }}>
          <Link to="/pricing" className="btn-green">
            Subscribe for ₹299 / month
          </Link>
          <Link to="/learn/courses" className="btn-ghost">
            Back to courses
          </Link>
        </div>
      </article>
    );
  }
  return children;
}
