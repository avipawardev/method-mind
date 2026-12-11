import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";

type MentorshipMessage = { from: "student" | "team"; text: string; at: string };

type MentorshipRequest = {
  id: string;
  kind: string;
  status: "open" | "answered";
  createdAt: string;
  messages: MentorshipMessage[];
};

function weekStart(now = new Date()): number {
  const ist = new Date(now.getTime() + 5.5 * 60 * 60 * 1000);
  const day = ist.getUTCDay() || 7;
  const startIst = Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), ist.getUTCDate() - day + 1);
  return startIst - 5.5 * 60 * 60 * 1000;
}

function when(iso: string) {
  return new Date(iso).toLocaleString("en", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
}

export function MentorshipPage() {
  const [subscribed, setSubscribed] = useState<boolean | null>(null);
  const [requests, setRequests] = useState<MentorshipRequest[] | null>(null);
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    let stop = false;
    void fetch("/api/billing/status", { credentials: "same-origin", cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) return false;
        const body = (await response.json()) as { billing?: { active?: boolean } };
        return body.billing?.active === true;
      })
      .then((active) => {
        if (!stop) setSubscribed(active);
      })
      .catch(() => {
        if (!stop) setSubscribed(false);
      });
    return () => {
      stop = true;
    };
  }, []);

  useEffect(() => {
    if (!subscribed) return;
    let stop = false;
    void fetch("/api/support", { credentials: "same-origin" })
      .then(async (response) => {
        const body = (await response.json()) as { requests?: MentorshipRequest[]; error?: string };
        if (!response.ok || !body.requests) throw new Error(body.error || "Mentorship could not be loaded.");
        return body.requests.filter((request) => request.kind === "mentorship");
      })
      .then((rows) => {
        if (!stop) setRequests(rows);
      })
      .catch((reason: unknown) => {
        if (!stop) setError(reason instanceof Error ? reason.message : "Mentorship could not be loaded.");
      });
    return () => {
      stop = true;
    };
  }, [subscribed]);

  const thisWeek = requests?.find((request) => new Date(request.createdAt).getTime() >= weekStart()) ?? null;

  async function send(event: FormEvent) {
    event.preventDefault();
    setSending(true);
    setError("");
    try {
      const response = await fetch("/api/support", {
        method: "POST",
        credentials: "same-origin",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ kind: "mentorship", message }),
      });
      const body = (await response.json()) as { request?: MentorshipRequest; error?: string };
      if (!response.ok || !body.request) throw new Error(body.error || "The question could not be sent.");
      setRequests((current) => [body.request as MentorshipRequest, ...(current ?? [])]);
      setMessage("");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "The question could not be sent.");
    } finally {
      setSending(false);
    }
  }

  async function sendReply(event: FormEvent) {
    event.preventDefault();
    if (!thisWeek) return;
    setSending(true);
    setError("");
    try {
      const response = await fetch("/api/support/reply", {
        method: "POST",
        credentials: "same-origin",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ id: thisWeek.id, message: reply }),
      });
      const body = (await response.json()) as { request?: MentorshipRequest; error?: string };
      if (!response.ok || !body.request) throw new Error(body.error || "The reply could not be sent.");
      setRequests((current) => (current ?? []).map((row) => (row.id === body.request?.id ? { ...body.request, kind: "mentorship" } : row)));
      setReply("");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "The reply could not be sent.");
    } finally {
      setSending(false);
    }
  }

  if (subscribed === null) return <p className="muted">Checking course access…</p>;
  if (!subscribed) {
    return (
      <article className="card course-lock">
        <p className="kicker">Premium</p>
        <h1>Weekly mentorship needs the subscription</h1>
        <p className="muted">Premium includes one mentorship question each week. The reply stays on this account.</p>
        <div className="btn-row" style={{ marginTop: 16 }}>
          <Link to="/pricing" className="btn-green">
            See the ₹299 plan
          </Link>
          <Link to="/learn/courses" className="btn-ghost">
            Back to courses
          </Link>
        </div>
      </article>
    );
  }

  return (
    <article>
      <p className="kicker">Premium</p>
      <h1>Weekly mentorship</h1>
      <p className="muted" style={{ maxWidth: 680 }}>
        Send one question this week about a lesson, a problem, or what to study next. The reply stays on this page.
      </p>
      {error ? <p className="auth-error">{error}</p> : null}
      {thisWeek ? (
        <section className="card" style={{ padding: 18, marginTop: 16 }}>
          <p className="kicker">{thisWeek.status === "answered" ? "Answered" : "Sent this week"}</p>
          {thisWeek.messages.map((item, index) => (
            <div key={`${item.at}-${index}`} style={{ marginTop: 12 }}>
              <div className="faint">
                {item.from === "team" ? "MethodMind" : "You"} · {when(item.at)}
              </div>
              <p>{item.text}</p>
            </div>
          ))}
          <form className="support-reply" onSubmit={(event) => void sendReply(event)} style={{ marginTop: 12 }}>
            <textarea value={reply} onChange={(event) => setReply(event.target.value)} maxLength={2000} placeholder="Add a follow-up" />
            <button className="btn-ghost" type="submit" disabled={sending || reply.trim().length < 10}>
              {sending ? "Sending…" : "Reply"}
            </button>
          </form>
          <p className="muted">The next mentorship question opens next week.</p>
        </section>
      ) : (
        <form className="card support-form" onSubmit={(event) => void send(event)} style={{ marginTop: 16 }}>
          <label>
            This week’s question
            <textarea
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              maxLength={2000}
              placeholder="What are you stuck on, and what have you already tried?"
              required
            />
          </label>
          <button className="btn-green" type="submit" disabled={sending || message.trim().length < 10}>
            {sending ? "Sending…" : "Send this week’s question"}
          </button>
        </form>
      )}
      {requests && requests.length > (thisWeek ? 1 : 0) ? (
        <section style={{ marginTop: 24 }}>
          <h2>Earlier weeks</h2>
          {requests
            .filter((request) => request.id !== thisWeek?.id)
            .map((request) => (
              <section key={request.id} className="card" style={{ padding: 16, marginTop: 12 }}>
                <p className="faint">{when(request.createdAt)}</p>
                {request.messages.map((item, index) => (
                  <p key={`${item.at}-${index}`}>
                    <b>{item.from === "team" ? "MethodMind" : "You"}:</b> {item.text}
                  </p>
                ))}
              </section>
            ))}
        </section>
      ) : null}
    </article>
  );
}
