import { useEffect, useState, type FormEvent } from "react";

const helpTopics = ["Account", "Lesson or assignment", "Code runner", "Marks and ranking", "Something else"] as const;
const bugTopics = [
  "The page looks wrong",
  "A button does not work",
  "Information is wrong or missing",
  "It is slow or stuck",
  "It breaks on a small screen",
  "Something else",
] as const;

type SupportTopic = (typeof helpTopics)[number] | (typeof bugTopics)[number];

type SupportMessage = { from: "student" | "team"; text: string; at: string };

type SupportKind = "help" | "bug" | "mentorship";

type SupportRequest = {
  id: string;
  topic: string;
  kind: SupportKind;
  page: string;
  status: "open" | "answered";
  createdAt: string;
  updatedAt: string;
  student?: { name: string; username: string; email: string };
  messages: SupportMessage[];
};

function lastPage(): string {
  try {
    const page = sessionStorage.getItem("support-from") ?? "";
    return page.startsWith("/learn/") ? page : "";
  } catch {
    return "";
  }
}

function when(iso: string) {
  return new Date(iso).toLocaleString("en", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
}

export function SupportPage() {
  const [staff, setStaff] = useState(false);
  const [requests, setRequests] = useState<SupportRequest[] | null>(null);
  const [error, setError] = useState("");
  const [kind, setKind] = useState<SupportKind>("help");
  const [filter, setFilter] = useState<"all" | SupportKind>("all");
  const [topic, setTopic] = useState<SupportTopic>("Lesson or assignment");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const page = lastPage();

  useEffect(() => {
    let gone = false;
    void fetch("/api/support", { credentials: "same-origin" })
      .then(async (response) => {
        const body = (await response.json()) as { staff?: boolean; requests?: SupportRequest[]; error?: string };
        if (!response.ok || !body.requests) throw new Error(body.error || "Support could not be loaded.");
        return body;
      })
      .then((body) => {
        if (gone || !body.requests) return;
        setStaff(Boolean(body.staff));
        setRequests(body.requests);
      })
      .catch((reason: unknown) => {
        if (!gone) setError(reason instanceof Error ? reason.message : "Support could not be loaded.");
      });
    return () => {
      gone = true;
    };
  }, []);

  function chooseKind(next: SupportKind) {
    setKind(next);
    setTopic(next === "bug" ? bugTopics[0] : helpTopics[0]);
  }

  function replace(next: SupportRequest) {
    setRequests((current) => {
      const rows = current ?? [];
      const index = rows.findIndex((row) => row.id === next.id);
      if (index === -1) return [next, ...rows];
      const kept = rows[index];
      const merged = { ...next, student: next.student ?? kept?.student };
      return [merged, ...rows.filter((row) => row.id !== next.id)];
    });
  }

  async function send(event: FormEvent) {
    event.preventDefault();
    setError("");
    setSending(true);
    try {
      const response = await fetch("/api/support", {
        method: "POST",
        credentials: "same-origin",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ topic, message, kind, page: kind === "bug" ? page : "" }),
      });
      const body = (await response.json()) as { request?: SupportRequest; error?: string };
      if (!response.ok || !body.request) throw new Error(body.error || "The request could not be sent.");
      replace(body.request);
      setMessage("");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "The request could not be sent.");
    } finally {
      setSending(false);
    }
  }

  return (
    <article className="support">
      <p className="kicker">Support</p>
      <h1>{staff ? "Student requests" : "Ask MethodMind"}</h1>
      <p className="muted support-lead">
        {staff
          ? "Help requests and bug reports both land here. A reply shows up on that student’s Support page."
          : kind === "bug"
            ? "Tell us what broke. Say what you clicked, what you expected, and what happened instead."
            : "Write about your account, a lesson, or the code runner. The reply stays on this page."}
      </p>
      <div className="support-kinds" role="tablist" aria-label={staff ? "Inbox" : "What to send"}>
        {(staff ? (["all", "bug", "help"] as const) : (["help", "bug"] as const)).map((item) => (
          <button
            key={item}
            type="button"
            className={(staff ? filter : kind) === item ? "on" : ""}
            onClick={() => {
              if (item === "all" || staff) setFilter(item);
              else chooseKind(item);
            }}
          >
            {item === "all" ? "All" : item === "bug" ? (staff ? "Bugs" : "Report a bug") : staff ? "Help" : "Ask for help"}
          </button>
        ))}
      </div>
      {error ? <p className="auth-error">{error}</p> : null}
      {staff ? null : (
        <NoteForm kind={kind} topic={topic} message={message} page={page} sending={sending} onTopic={setTopic} onMessage={setMessage} onSubmit={(event) => void send(event)} />
      )}
      <h2>{staff ? "Inbox" : "Your requests"}</h2>
      {requests && shown(requests, staff ? filter : "all").length === 0 ? <p className="muted">{filter === "bug" ? "No bug reports yet." : "No requests yet."}</p> : null}
      <div className="support-list">
        {shown(requests, staff ? filter : "all").map((request) => (
          <Thread key={request.id} request={request} staff={staff} onReply={replace} onError={setError} />
        ))}
      </div>
      {staff ? (
        <>
          <h2>Send your own note</h2>
          <div className="support-kinds" aria-label="What to send">
            <button type="button" className={kind === "help" ? "on" : ""} onClick={() => chooseKind("help")}>Ask for help</button>
            <button type="button" className={kind === "bug" ? "on" : ""} onClick={() => chooseKind("bug")}>Report a bug</button>
          </div>
          <NoteForm kind={kind} topic={topic} message={message} page={page} sending={sending} onTopic={setTopic} onMessage={setMessage} onSubmit={(event) => void send(event)} />
        </>
      ) : null}
    </article>
  );
}

function shown(requests: SupportRequest[] | null, filter: "all" | SupportKind) {
  return (requests ?? []).filter((request) => filter === "all" || request.kind === filter);
}

function NoteForm({
  kind,
  topic,
  message,
  page,
  sending,
  onTopic,
  onMessage,
  onSubmit,
}: {
  kind: SupportKind;
  topic: SupportTopic;
  message: string;
  page: string;
  sending: boolean;
  onTopic: (topic: SupportTopic) => void;
  onMessage: (message: string) => void;
  onSubmit: (event: FormEvent) => void;
}) {
  const choices = kind === "bug" ? bugTopics : helpTopics;
  return (
    <form className="card support-form" onSubmit={onSubmit}>
      <label>
        {kind === "bug" ? "What kind of problem" : "What is this about"}
        <select value={topic} onChange={(event) => onTopic(event.target.value as SupportTopic)}>
          {choices.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </label>
      <label>
        {kind === "bug" ? "What went wrong" : "Message"}
        <textarea
          value={message}
          onChange={(event) => onMessage(event.target.value)}
          maxLength={2000}
          placeholder={kind === "bug" ? "What did you click, what did you expect, and what happened instead?" : "What happened, and what did you expect?"}
          required
        />
      </label>
      {kind === "bug" && page ? <p className="faint">The last page you had open is included: {page}</p> : null}
      <button className="btn-green" type="submit" disabled={sending || message.trim().length < 10}>
        {sending ? "Sending…" : kind === "bug" ? "Report bug" : "Send"}
      </button>
    </form>
  );
}

function Thread({
  request,
  staff,
  onReply,
  onError,
}: {
  request: SupportRequest;
  staff: boolean;
  onReply: (request: SupportRequest) => void;
  onError: (message: string) => void;
}) {
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);

  async function reply(event: FormEvent) {
    event.preventDefault();
    onError("");
    setSending(true);
    try {
      const response = await fetch("/api/support/reply", {
        method: "POST",
        credentials: "same-origin",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ id: request.id, message: text }),
      });
      const body = (await response.json()) as { request?: SupportRequest; error?: string };
      if (!response.ok || !body.request) throw new Error(body.error || "The reply could not be sent.");
      onReply(body.request);
      setText("");
    } catch (reason) {
      onError(reason instanceof Error ? reason.message : "The reply could not be sent.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="card support-thread">
      <div className="support-head">
        <strong>{request.topic}</strong>
        <span className="support-pills">
          <span className={`support-pill ${request.kind}`}>{request.kind === "bug" ? "Bug" : request.kind === "mentorship" ? "Mentorship" : "Help"}</span>
          <span className={`support-pill ${request.status}`}>{request.status === "answered" ? "Answered" : "Open"}</span>
        </span>
      </div>
      {request.kind === "bug" && request.page ? <p className="faint support-who">{request.page}</p> : null}
      {staff && request.student ? (
        <p className="faint support-who">
          {request.student.name} @{request.student.username} · {request.student.email}
        </p>
      ) : null}
      {request.messages.map((message, index) => (
        <div key={`${message.at}-${index}`} className={message.from === "team" ? "support-msg team" : "support-msg"}>
          <div className="faint">
            {message.from === "team" ? "MethodMind" : staff ? request.student?.name || "Student" : "You"} · {when(message.at)}
          </div>
          <p>{message.text}</p>
        </div>
      ))}
      <form className="support-reply" onSubmit={(event) => void reply(event)}>
        <textarea value={text} onChange={(event) => setText(event.target.value)} maxLength={2000} placeholder={staff ? "Reply to this student" : "Add a reply"} />
        <button className="btn-ghost" type="submit" disabled={sending || text.trim().length < 10}>
          {sending ? "Sending…" : "Reply"}
        </button>
      </form>
    </section>
  );
}
