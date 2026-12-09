import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { ProgressState } from "./store";

export type Account = {
  id: string;
  email: string;
  name: string;
  username: string;
  gender: string;
  location: string;
  birthday: string;
  website: string;
  github: string;
  linkedin: string;
  x: string;
};

export type ProfilePatch = Partial<Omit<Account, "id" | "email">>;

export type LoadedProgress =
  | { ok: true; state: ProgressState | null; rev: number }
  | { ok: false; unauthorized: boolean };

export type SaveResult =
  | { ok: false }
  | { ok: true; stale: true }
  | { ok: true; stale: false; state?: ProgressState; rev?: number };

type Auth = {
  ready: boolean;
  user: Account | null;
  problem: string | null;
  login: (email: string, password: string) => Promise<string | null>;
  signup: (email: string, password: string, name: string, username: string) => Promise<string | null>;
  updateProfile: (patch: ProfilePatch) => Promise<string | null>;
  logout: () => Promise<void>;
  changePassword: (currentPassword: string, nextPassword: string) => Promise<string | null>;
  loadProgress: () => Promise<LoadedProgress>;
  saveProgress: (state: ProgressState, rev: number, signal?: AbortSignal) => Promise<SaveResult>;
  registerCancel: (cancel: () => void) => void;
  registerFlush: (flush: () => Promise<void>) => void;
};

const Ctx = createContext<Auth | null>(null);

async function errorMessage(response: Response, fallback: string): Promise<string> {
  try {
    const body = (await response.json()) as { error?: string };
    return body.error || fallback;
  } catch {
    return fallback;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState<Account | null>(null);
  const [problem, setProblem] = useState<string | null>(null);
  const cancelRef = useRef<() => void>(() => {});
  const flushRef = useRef<() => Promise<void>>(async () => {});
  const leavingRef = useRef(false);
  const userRef = useRef<Account | null>(null);
  userRef.current = user;

  const noteUnauthorized = useCallback(async (response: Response) => {
    let replaced = false;
    try {
      const body = (await response.json()) as { replaced?: boolean; error?: string };
      replaced = body.replaced === true;
      if (!leavingRef.current && replaced) {
        setProblem(body.error || "This account signed in on another device, so this device was signed out.");
      }
    } catch {
      replaced = false;
    }
    setUser(null);
    return replaced;
  }, []);

  const registerCancel = useCallback((cancel: () => void) => {
    cancelRef.current = cancel;
  }, []);

  const registerFlush = useCallback((flush: () => Promise<void>) => {
    flushRef.current = flush;
  }, []);

  const loadProgress = useCallback(async (): Promise<LoadedProgress> => {
    try {
      const response = await fetch("/api/progress", { credentials: "same-origin" });
      if (response.status === 401) {
        await noteUnauthorized(response);
        return { ok: false, unauthorized: true };
      }
      if (!response.ok) return { ok: false, unauthorized: false };
      const body = (await response.json()) as { state?: ProgressState | null; rev?: number };
      return { ok: true, state: body.state ?? null, rev: typeof body.rev === "number" ? body.rev : 0 };
    } catch {
      return { ok: false, unauthorized: false };
    }
  }, [noteUnauthorized]);

  const saveProgress = useCallback(async (state: ProgressState, rev: number, signal?: AbortSignal): Promise<SaveResult> => {
    try {
      const body = JSON.stringify({ state, rev });
      const response = await fetch("/api/progress", {
        method: "PUT",
        credentials: "same-origin",
        headers: { "content-type": "application/json" },
        body,
        signal,
        keepalive: signal ? false : body.length < 60_000,
      });
      if (response.status === 401) await noteUnauthorized(response);
      if (!response.ok) return { ok: false };
      try {
        const payload = (await response.json()) as { stale?: boolean; state?: ProgressState; rev?: number };
        if (payload.stale) return { ok: true, stale: true };
        return { ok: true, stale: false, state: payload.state, rev: typeof payload.rev === "number" ? payload.rev : rev };
      } catch {
        return { ok: true, stale: false, rev };
      }
    } catch {
      return { ok: false };
    }
  }, [noteUnauthorized]);

  const login = useCallback(async (email: string, password: string) => {
    await flushRef.current();
    cancelRef.current();
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        credentials: "same-origin",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (!response.ok) return errorMessage(response, "Could not sign in.");
      const body = (await response.json()) as { user: Account };
      setProblem(null);
      setUser(body.user);
      return null;
    } catch {
      return "The account service is unavailable.";
    }
  }, []);

  const signup = useCallback(async (email: string, password: string, name: string, username: string) => {
    await flushRef.current();
    cancelRef.current();
    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        credentials: "same-origin",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, password, name, username }),
      });
      if (!response.ok) return errorMessage(response, "Could not create the account.");
      const body = (await response.json()) as { user: Account };
      setProblem(null);
      setUser(body.user);
      return null;
    } catch {
      return "The account service is unavailable.";
    }
  }, []);

  const logout = useCallback(async () => {
    leavingRef.current = true;
    await flushRef.current();
    cancelRef.current();
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "same-origin",
        headers: { "content-type": "application/json" },
        body: "{}",
      });
    } catch {
      /* the cookie clear is best-effort if the network fails */
    }
    setProblem(null);
    setUser(null);
    leavingRef.current = false;
  }, []);

  const updateProfile = useCallback(async (patch: ProfilePatch) => {
    try {
      const response = await fetch("/api/auth/profile", {
        method: "POST",
        credentials: "same-origin",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(patch),
      });
      if (!response.ok) return errorMessage(response, "Could not update your account.");
      const body = (await response.json()) as { user: Account };
      setUser(body.user);
      return null;
    } catch {
      return "The account service is unavailable.";
    }
  }, []);

  const changePassword = useCallback(async (currentPassword: string, nextPassword: string) => {
    try {
      const response = await fetch("/api/auth/password", {
        method: "POST",
        credentials: "same-origin",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ currentPassword, nextPassword }),
      });
      if (!response.ok) return errorMessage(response, "Could not change the password.");
      return null;
    } catch {
      return "The account service is unavailable.";
    }
  }, []);

  useEffect(() => {
    let cancel = false;
    void (async () => {
      try {
        const response = await fetch("/api/auth/me", { credentials: "same-origin" });
        if (cancel) return;
        if (response.status === 401) {
          await noteUnauthorized(response);
        } else if (response.ok) {
          const body = (await response.json()) as { user: Account };
          setUser(body.user);
          setProblem(null);
        } else {
          setUser(null);
          setProblem("Your account can't be reached right now.");
        }
      } catch {
        if (!cancel) {
          setUser(null);
          setProblem("Your account can't be reached right now.");
        }
      } finally {
        if (!cancel) setReady(true);
      }
    })();
    return () => {
      cancel = true;
    };
  }, [noteUnauthorized]);

  useEffect(() => {
    if (!user) return;
    let stop = false;
    const look = async () => {
      if (stop || document.visibilityState === "hidden") return;
      try {
        const response = await fetch("/api/auth/me", { credentials: "same-origin", cache: "no-store" });
        if (stop || response.status !== 401) return;
        await noteUnauthorized(response);
      } catch {
        /* a dropped network leaves this device signed in */
      }
    };
    const timer = window.setInterval(() => void look(), 10_000);
    const onVisible = () => {
      if (document.visibilityState === "visible") void look();
    };
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("focus", onVisible);
    return () => {
      stop = true;
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("focus", onVisible);
    };
  }, [user, noteUnauthorized]);

  const auth = useMemo<Auth>(
    () => ({
      ready,
      user,
      problem,
      login,
      signup,
      logout,
      updateProfile,
      changePassword,
      loadProgress,
      saveProgress,
      registerCancel,
      registerFlush,
    }),
    [ready, user, problem, login, signup, logout, updateProfile, changePassword, loadProgress, saveProgress, registerCancel, registerFlush],
  );

  return <Ctx.Provider value={auth}>{children}</Ctx.Provider>;
}

export function useAuth(): Auth {
  const auth = useContext(Ctx);
  if (!auth) throw new Error("useAuth must be used inside AuthProvider");
  return auth;
}
