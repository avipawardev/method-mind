import { timingSafeEqual } from "node:crypto";
import type { IncomingMessage, ServerResponse } from "node:http";
import { ObjectId, type Collection } from "mongodb";
import { database, loadLocalEnv, logError } from "./db.ts";
import {
  allow,
  appendSetCookie,
  cleanEmail,
  cleanName,
  cleanUsername,
  clientIp,
  cookie,
  newToken,
} from "./http.ts";

const OAUTH_COOKIE = "mm_oauth";
const OAUTH_SECONDS = 10 * 60;

type Provider = "google" | "github";

type Account = {
  _id: ObjectId;
  email: string;
  name: string;
  username?: string;
  passwordHash: string;
  googleId?: string;
  githubId?: string;
  createdAt: Date;
};

type Identity = {
  provider: Provider;
  providerId: string;
  email: string;
  name: string;
  login: string;
};

export async function beginOAuth(req: IncomingMessage, res: ServerResponse, provider: Provider) {
  const ip = clientIp(req);
  if (!allow(`oauth:${ip}`, 30, 60 * 60_000)) {
    fail(res, "Too many sign-in attempts. Try again in a few minutes.");
    return;
  }
  const creds = credentials(provider);
  const origin = publicOrigin(req);
  if (!creds || !origin) {
    fail(res, provider === "google" ? "Google sign-in is not configured yet." : "GitHub sign-in is not configured yet.");
    return;
  }
  const next = safeNext(query(req).get("next"));
  const state = newToken();
  appendSetCookie(res, oauthCookie(`${state}.${Buffer.from(next).toString("base64url")}`, OAUTH_SECONDS));
  const redirectUri = `${origin}/api/auth/${provider}/callback`;
  const url =
    provider === "google"
      ? new URL("https://accounts.google.com/o/oauth2/v2/auth")
      : new URL("https://github.com/login/oauth/authorize");
  url.searchParams.set("client_id", creds.id);
  url.searchParams.set("redirect_uri", redirectUri);
  url.searchParams.set("state", state);
  if (provider === "google") {
    url.searchParams.set("response_type", "code");
    url.searchParams.set("scope", "openid email profile");
    url.searchParams.set("prompt", "select_account");
  } else {
    url.searchParams.set("scope", "read:user user:email");
  }
  redirect(res, url.toString());
}

export async function finishOAuth(req: IncomingMessage, res: ServerResponse, provider: Provider) {
  const params = query(req);
  const saved = readOauthCookie(req);
  clearOauthCookie(res);
  const creds = credentials(provider);
  const origin = publicOrigin(req);
  if (!creds || !origin || !saved || params.get("error") || !statesMatch(params.get("state") ?? "", saved.state)) {
    fail(res, "That sign-in was interrupted. Try again.");
    return;
  }
  const code = params.get("code") ?? "";
  if (!code || code.length > 2048) {
    fail(res, "That sign-in was interrupted. Try again.");
    return;
  }
  try {
    const identity = provider === "google" ? await googleIdentity(creds, origin, code) : await githubIdentity(creds, origin, code);
    if (!identity) {
      fail(res, provider === "google" ? "Google did not share a verified email." : "GitHub did not share a verified email.");
      return;
    }
    const db = await database();
    const user = await accountFor(db.collection<Account>("users"), identity);
    if (!user) {
      fail(res, "The account service is unavailable.");
      return;
    }
    const { openSession } = await import("./api.ts");
    await openSession(res, user._id);
    redirect(res, saved.next);
  } catch (error) {
    logError(error instanceof Error ? new Error("OAuth sign-in failed.") : error);
    fail(res, "That sign-in was interrupted. Try again.");
  }
}

async function accountFor(users: Collection<Account>, identity: Identity): Promise<Account | null> {
  const field = identity.provider === "google" ? "googleId" : "githubId";
  const existing = await users.findOne({ [field]: identity.providerId });
  if (existing) return existing;
  const byEmail = await users.findOne({ email: identity.email });
  if (byEmail) {
    if (!byEmail[field]) {
      await users.updateOne({ _id: byEmail._id }, { $set: { [field]: identity.providerId } });
    }
    return (await users.findOne({ _id: byEmail._id })) ?? byEmail;
  }
  const base = baseUsername(identity.login, identity.email);
  const name = cleanName(identity.name) || "Learner";
  for (let attempt = 0; attempt < 30; attempt += 1) {
    const suffix = attempt === 0 ? "" : String(attempt);
    const username = cleanUsername(`${base.slice(0, 20 - suffix.length)}${suffix}`);
    if (!username) continue;
    try {
      const inserted = await users.insertOne({
        _id: new ObjectId(),
        email: identity.email,
        name,
        username,
        passwordHash: "",
        [field]: identity.providerId,
        createdAt: new Date(),
      });
      return await users.findOne({ _id: inserted.insertedId });
    } catch (error) {
      const duplicate = duplicateField(error);
      if (duplicate === "username") continue;
      if (duplicate === "email" || duplicate === field) {
        return (await users.findOne({ email: identity.email })) ?? (await users.findOne({ [field]: identity.providerId }));
      }
      throw error;
    }
  }
  return null;
}

async function googleIdentity(
  creds: { id: string; secret: string },
  origin: string,
  code: string,
): Promise<Identity | null> {
  const token = await postForm("https://oauth2.googleapis.com/token", {
    code,
    client_id: creds.id,
    client_secret: creds.secret,
    redirect_uri: `${origin}/api/auth/google/callback`,
    grant_type: "authorization_code",
  });
  const access = typeof token.access_token === "string" ? token.access_token : "";
  if (!access) return null;
  const profile = asRecord(await getJson("https://www.googleapis.com/oauth2/v3/userinfo", access));
  const email = cleanEmail(profile.email);
  if (!email || profile.email_verified !== true || typeof profile.sub !== "string" || !profile.sub) return null;
  return {
    provider: "google",
    providerId: profile.sub.slice(0, 128),
    email,
    name: typeof profile.name === "string" ? profile.name : "",
    login: email.split("@")[0] ?? "",
  };
}

async function githubIdentity(
  creds: { id: string; secret: string },
  origin: string,
  code: string,
): Promise<Identity | null> {
  const token = await postForm(
    "https://github.com/login/oauth/access_token",
    {
      code,
      client_id: creds.id,
      client_secret: creds.secret,
      redirect_uri: `${origin}/api/auth/github/callback`,
    },
    { accept: "application/json" },
  );
  const access = typeof token.access_token === "string" ? token.access_token : "";
  if (!access) return null;
  const profile = asRecord(await getJson("https://api.github.com/user", access));
  const emails = await getJson("https://api.github.com/user/emails", access);
  const list = Array.isArray(emails) ? emails : [];
  const verified =
    list.find((item) => isVerifiedEmail(item, true)) ?? list.find((item) => isVerifiedEmail(item, false));
  const email = cleanEmail(verified && typeof verified === "object" ? verified.email : "");
  const id = typeof profile.id === "number" || typeof profile.id === "string" ? String(profile.id) : "";
  if (!email || !id) return null;
  return {
    provider: "github",
    providerId: id.slice(0, 128),
    email,
    name: typeof profile.name === "string" ? profile.name : "",
    login: typeof profile.login === "string" ? profile.login : "",
  };
}

function credentials(provider: Provider): { id: string; secret: string } | null {
  loadLocalEnv();
  const id = process.env[provider === "google" ? "GOOGLE_CLIENT_ID" : "GITHUB_CLIENT_ID"]?.trim() ?? "";
  const secret = process.env[provider === "google" ? "GOOGLE_CLIENT_SECRET" : "GITHUB_CLIENT_SECRET"]?.trim() ?? "";
  if (!id || !secret) return null;
  return { id, secret };
}

function allowedPublicHost(host: string): boolean {
  const hostname = host.split(":")[0]?.toLowerCase() ?? "";
  return hostname === "localhost" || hostname === "127.0.0.1" || hostname === "method-mind.onrender.com";
}

function publicOrigin(req: IncomingMessage): string | null {
  const configured = process.env.PUBLIC_ORIGIN?.trim().replace(/\/$/, "") ?? "";
  if (configured) {
    try {
      const url = new URL(configured);
      if (url.protocol !== "https:" && url.protocol !== "http:") return null;
      return url.origin;
    } catch {
      return null;
    }
  }
  const forwardedHost = req.headers["x-forwarded-host"];
  const forwarded = typeof forwardedHost === "string" ? (forwardedHost.split(",").map((part) => part.trim()).filter(Boolean).at(-1) ?? "") : "";
  const hostHeader = req.headers.host ?? "";
  const host = allowedPublicHost(hostHeader) ? hostHeader : allowedPublicHost(forwarded) ? forwarded : "";
  const hostname = host.split(":")[0]?.toLowerCase() ?? "";
  if (!hostname) return null;
  const forwardedProto = req.headers["x-forwarded-proto"];
  const forwardedProtoValue =
    typeof forwardedProto === "string" ? (forwardedProto.split(",").map((part) => part.trim()).filter(Boolean).at(-1) ?? "") : "";
  const proto = hostname === "method-mind.onrender.com" ? "https" : forwardedProtoValue === "https" ? "https" : "http";
  return `${proto}://${host}`;
}

function safeNext(raw: string | null): string {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//") || raw.includes("\\") || raw.includes("\n") || raw.startsWith("/login")) {
    return "/learn/courses";
  }
  return raw.slice(0, 200);
}

function query(req: IncomingMessage): URLSearchParams {
  const url = req.url ?? "/";
  const mark = url.indexOf("?");
  return new URLSearchParams(mark === -1 ? "" : url.slice(mark + 1));
}

function readOauthCookie(req: IncomingMessage): { state: string; next: string } | null {
  const value = cookie(req, OAUTH_COOKIE);
  const dot = value.indexOf(".");
  if (dot < 10) return null;
  try {
    const next = safeNext(Buffer.from(value.slice(dot + 1), "base64url").toString("utf8"));
    return { state: value.slice(0, dot), next };
  } catch {
    return null;
  }
}

function statesMatch(given: string, saved: string): boolean {
  const left = Buffer.from(given);
  const right = Buffer.from(saved);
  if (left.length === 0 || left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

function baseUsername(login: string, email: string): string {
  const local = email.split("@")[0] ?? "";
  const source = login.length >= 3 ? login : local;
  let raw = source.toLowerCase().replace(/[^a-z0-9_]/g, "").replace(/^[^a-z]+/, "");
  if (raw.length < 3) raw = `user${raw}`;
  return raw.slice(0, 16);
}

function duplicateField(error: unknown): "email" | "username" | "googleId" | "githubId" | null {
  if (!error || typeof error !== "object" || !("code" in error) || error.code !== 11000) return null;
  const pattern = "keyPattern" in error && error.keyPattern && typeof error.keyPattern === "object" ? error.keyPattern : null;
  if (pattern && "username" in pattern) return "username";
  if (pattern && "googleId" in pattern) return "googleId";
  if (pattern && "githubId" in pattern) return "githubId";
  return "email";
}

async function postForm(url: string, body: Record<string, string>, headers: Record<string, string> = {}) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded", accept: "application/json", "user-agent": "MethodMind", ...headers },
    body: new URLSearchParams(body),
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error("OAuth token exchange failed.");
  return (await response.json()) as Record<string, unknown>;
}

async function getJson(url: string, access: string): Promise<unknown> {
  const response = await fetch(url, {
    headers: {
      accept: "application/vnd.github+json, application/json",
      authorization: `Bearer ${access}`,
      "user-agent": "MethodMind",
    },
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error("OAuth profile request failed.");
  return response.json() as Promise<unknown>;
}

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as Record<string, unknown>) : {};
}

function isVerifiedEmail(value: unknown, primary: boolean): value is { email: string } {
  if (!value || typeof value !== "object") return false;
  const item = value as { email?: unknown; verified?: unknown; primary?: unknown };
  if (typeof item.email !== "string" || item.verified !== true) return false;
  return primary ? item.primary === true : true;
}

function oauthCookie(value: string, maxAge: number): string {
  const parts = [`${OAUTH_COOKIE}=${encodeURIComponent(value)}`, "HttpOnly", "Path=/", "SameSite=Lax", `Max-Age=${maxAge}`];
  if (process.env.NODE_ENV === "production") parts.push("Secure");
  return parts.join("; ");
}

function clearOauthCookie(res: ServerResponse) {
  appendSetCookie(res, oauthCookie("", 0));
}

function redirect(res: ServerResponse, location: string) {
  res.statusCode = 302;
  res.setHeader("location", location);
  res.setHeader("cache-control", "no-store");
  res.end();
}

function fail(res: ServerResponse, message: string) {
  redirect(res, `/login?error=${encodeURIComponent(message)}`);
}
