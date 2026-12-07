import { useState, type FormEvent } from "react";
import { Link, Navigate, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../lib/auth";
import { BrainMark } from "./Marks";

function safeNext(raw: string | null): string {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//") || raw.includes("\\") || raw.startsWith("/login")) {
    return "/learn/courses";
  }
  return raw;
}

export function LoginPage() {
  const auth = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const next = safeNext(params.get("next"));
  const [mode, setMode] = useState<"in" | "up">("in");
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (auth.ready && auth.user) return <Navigate to={next} replace />;

  async function submit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    if (mode === "up" && !/^[a-z][a-z0-9_]{2,19}$/.test(username.trim().toLowerCase())) {
      setBusy(false);
      setError("Use 3–20 letters, numbers, or underscores, and start with a letter.");
      return;
    }
    const message =
      mode === "up" ? await auth.signup(email, password, name, username) : await auth.login(email, password);
    setBusy(false);
    if (message) {
      setError(message);
      return;
    }
    navigate(next, { replace: true });
  }

  return (
    <main className="login-card card">
      <Link to="/" className="brand">
        <span className="mark">
          <BrainMark />
        </span>{" "}
        MethodMind
      </Link>
      <h1>{mode === "up" ? "Create your account" : "Sign in"}</h1>
      <p className="muted">
        {mode === "up"
          ? "Your courses, sheet, and streak stay with this account. Lessons and problems are the same after you sign in."
          : "Pick up the same courses, sheet, and streak on this sign-in."}
      </p>
      {auth.problem ? <p className="auth-error">{auth.problem}</p> : null}
      <form className="auth-form" onSubmit={(event) => void submit(event)}>
        {mode === "up" ? (
          <input
            className="search"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Your name"
            aria-label="Your name"
            autoComplete="name"
            maxLength={80}
            required
          />
        ) : null}
        {mode === "up" ? (
          <label className="auth-field">
            <input
              className="search"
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
            <span className="faint">Unique to this account. Letters, numbers, and underscores. You can change it later.</span>
          </label>
        ) : null}
        <input
          className="search"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Email"
          aria-label="Email"
          autoComplete="email"
          required
        />
        <input
          className="search"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder={mode === "up" ? "Password, at least 10 characters" : "Password"}
          aria-label="Password"
          autoComplete={mode === "up" ? "new-password" : "current-password"}
          minLength={mode === "up" ? 10 : 1}
          required
        />
        {error ? <p className="auth-error">{error}</p> : null}
        <button className="btn-green" type="submit" disabled={busy || !auth.ready}>
          {busy ? "Please wait" : mode === "up" ? "Create account" : "Sign in"}
        </button>
      </form>
      <p className="fine">
        {mode === "up" ? (
          <button type="button" className="text-link" onClick={() => { setMode("in"); setError(""); }}>
            Already have an account? Sign in
          </button>
        ) : (
          <button type="button" className="text-link" onClick={() => { setMode("up"); setError(""); }}>
            New here? Create an account
          </button>
        )}
      </p>
    </main>
  );
}
