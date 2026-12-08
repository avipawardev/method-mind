import { useState, type FormEvent } from "react";
import { Link, Navigate, useNavigate, useSearchParams } from "react-router-dom";
import { counts, topics } from "../data";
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

export function LoginPage() {
  const auth = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const next = safeNext(params.get("next"));
  const [mode, setMode] = useState<"in" | "up">("up");
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const creating = mode === "up";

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
              Start your journey to <span className="green">solving it here.</span>
            </h1>
            <p>A language course, an algorithm lesson, and a sheet you can finish. Your streak stays on this account.</p>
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
              <b>{pythonConcepts.length.toLocaleString()}</b>
              <span>Python lessons</span>
            </p>
          </div>
        </aside>
        <div className="auth-panel">
          <h2>{creating ? "Create your account" : "Sign in"}</h2>
          <p className="muted">{creating ? "Free. Your progress stays on this account." : "Pick up the same courses, sheet, and streak."}</p>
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
            {error || auth.problem ? <p className="auth-error">{error || auth.problem}</p> : null}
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
