import { useState, type FormEvent } from "react";
import { Link, Navigate, useNavigate, useSearchParams } from "react-router-dom";
import { counts, topics } from "../data";
import { javascriptConcepts } from "../data/javascript";
import { pythonConcepts } from "../data/python";
import { useAuth } from "../lib/auth";
import { BrainMark } from "./Marks";

function safeNext(raw: string | null): string {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//") || raw.includes("\\") || raw.startsWith("/login")) {
    return "/learn/courses";
  }
  return raw;
}

const algorithms = topics.filter((topic) => topic.sheet === "patterns").length;
const lessons = pythonConcepts.length + javascriptConcepts.length;

export function LoginPage() {
  const auth = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const next = safeNext(params.get("next"));
  const [mode, setMode] = useState<"in" | "up">(auth.problem ? "in" : "up");
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const creating = mode === "up";
  const notice = knownAuthError(params.get("error")) || error || auth.problem || "";

  if (auth.ready && auth.user) return <Navigate to={next} replace />;

  async function submit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    if (creating && !/^[a-z][a-z0-9_]{2,19}$/.test(username.trim().toLowerCase())) {
      setBusy(false);
      setError("Use 3–20 letters, numbers, or underscores, and start with a letter.");
      return;
    }
    const message = creating ? await auth.signup(email, password, name, username) : await auth.login(email, password);
    setBusy(false);
    if (message) {
      setError(message);
      return;
    }
    navigate(next, { replace: true });
  }

  return (
    <main className="auth-screen">
      <section className="auth-shell">
        <aside className="auth-aside">
          <Link to="/" className="brand">
            <span className="mark">
              <BrainMark />
            </span>
            MethodMind
          </Link>
          <div className="auth-pitch">
            <h1>
              Curious learners <span className="green">solve it here.</span>
            </h1>
            <p>Every session has questions and an assignment. You learn by doing the work, and the marks you earn stay on this account.</p>
          </div>
          <div className="auth-stats">
            <p>
              <b>{counts.code.toLocaleString()}</b>
              <span>Problems</span>
            </p>
            <p>
              <b>{algorithms.toLocaleString()}</b>
              <span>Algorithms</span>
            </p>
            <p>
              <b>{lessons.toLocaleString()}</b>
              <span>Lessons</span>
            </p>
            <p>
              <b>Free</b>
              <span>To start</span>
            </p>
          </div>
        </aside>
        <div className="auth-panel">
          <h2>{creating ? "Create your account" : "Sign in"}</h2>
          <p className="muted">{creating ? "Free. Your progress stays on this account." : "Pick up the same courses, sheet, and streak."}</p>
          <div className="auth-social">
            <a className="auth-social-btn" href={`/api/auth/google?next=${encodeURIComponent(next)}`}>
              <GoogleMark /> Google
            </a>
            <a className="auth-social-btn github" href={`/api/auth/github?next=${encodeURIComponent(next)}`}>
              <GitHubMark /> GitHub
            </a>
          </div>
          <p className="auth-or">or continue with email</p>
          <form className="auth-form" onSubmit={(event) => void submit(event)}>
            {creating ? (
              <label className="auth-input">
                <PersonIcon />
                <input
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Full name"
                  aria-label="Full name"
                  autoComplete="name"
                  maxLength={80}
                  required
                />
              </label>
            ) : null}
            {creating ? (
              <label className="auth-input">
                <PersonIcon />
                <input
                  value={username}
                  onChange={(event) => setUsername(event.target.value.toLowerCase())}
                  placeholder="Username"
                  aria-label="Username"
                  autoComplete="username"
                  autoCapitalize="none"
                  spellCheck={false}
                  minLength={3}
                  maxLength={20}
                  required
                />
              </label>
            ) : null}
            <label className="auth-input">
              <MailIcon />
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Email"
                aria-label="Email"
                autoComplete="email"
                required
              />
            </label>
            <label className="auth-input">
              <LockIcon />
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Password"
                aria-label="Password"
                autoComplete={creating ? "new-password" : "current-password"}
                minLength={creating ? 10 : 1}
                required
              />
              <button type="button" className="auth-eye" onClick={() => setShowPassword((current) => !current)} aria-label={showPassword ? "Hide password" : "Show password"}>
                <EyeIcon off={showPassword} />
              </button>
            </label>
            {creating ? (
              <ul className="auth-rules">
                <li className={password.length >= 10 ? "met" : ""}>At least 10 characters</li>
              </ul>
            ) : null}
            {notice ? <p className="auth-error">{notice}</p> : null}
            <button className="btn-green" type="submit" disabled={busy || !auth.ready}>
              {busy ? "Please wait" : creating ? "Continue" : "Sign in"}
              {busy ? null : <span aria-hidden="true"> →</span>}
            </button>
          </form>
          <p className="auth-switch">
            {creating ? (
              <button type="button" onClick={() => { setMode("in"); setError(""); }}>
                Already have an account? <b>Sign in</b>
              </button>
            ) : (
              <button type="button" onClick={() => { setMode("up"); setError(""); }}>
                New here? <b>Create an account</b>
              </button>
            )}
          </p>
        </div>
      </section>
    </main>
  );
}

const authErrors = new Set([
  "Google sign-in is not configured yet.",
  "GitHub sign-in is not configured yet.",
  "That sign-in was interrupted. Try again.",
  "Google did not share a verified email.",
  "GitHub did not share a verified email.",
  "The account service is unavailable.",
  "Too many sign-in attempts. Try again in a few minutes.",
]);

function knownAuthError(value: string | null): string {
  return value && authErrors.has(value) ? value : "";
}

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M21.6 12.23c0-.74-.07-1.45-.19-2.13H12v4.03h5.38a4.6 4.6 0 0 1-2 3.02v2.5h3.23c1.89-1.74 2.99-4.3 2.99-7.42Z" />
      <path fill="#34A853" d="M12 22c2.7 0 4.96-.9 6.62-2.43l-3.23-2.5c-.9.6-2.05.96-3.39.96-2.6 0-4.81-1.76-5.6-4.12H3.06v2.58A10 10 0 0 0 12 22Z" />
      <path fill="#FBBC05" d="M6.4 13.91A6 6 0 0 1 6.08 12c0-.66.11-1.3.32-1.91V7.51H3.06A10 10 0 0 0 2 12c0 1.61.39 3.14 1.06 4.49l3.34-2.58Z" />
      <path fill="#EA4335" d="M12 5.98c1.47 0 2.79.5 3.83 1.5l2.87-2.87C16.95 2.99 14.7 2 12 2A10 10 0 0 0 3.06 7.51l3.34 2.58C7.19 7.73 9.4 5.98 12 5.98Z" />
    </svg>
  );
}

function GitHubMark() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path
        fill="currentColor"
        d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"
      />
    </svg>
  );
}

function PersonIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="8" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <path d="M6.2 18.2a5.8 5.8 0 0 1 11.6 0" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3.5" y="5.5" width="17" height="13" rx="2.2" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <path d="M4.5 7.2 12 12.4l7.5-5.2" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="5.5" y="10.5" width="13" height="9" rx="2" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function EyeIcon({ off }: { off: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6Z" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="12" cy="12" r="2.4" fill="none" stroke="currentColor" strokeWidth="1.7" />
      {off ? <path d="M5 19 19 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /> : null}
    </svg>
  );
}
