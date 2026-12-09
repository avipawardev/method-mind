import type { IncomingMessage, ServerResponse } from "node:http";
import { ObjectId, type Collection } from "mongodb";
import { database, logError } from "./db.ts";
import { executeStudent, type RunCase } from "./execute.ts";
import {
  SESSION_COOKIE,
  SESSION_SECONDS,
  allow,
  cleanEmail,
  cleanName,
  cleanPassword,
  cleanBirthday,
  cleanGender,
  cleanGithub,
  cleanLinkedin,
  cleanLocation,
  cleanUsername,
  cleanWebsite,
  cleanX,
  clearSessionCookie,
  clientIp,
  cookie,
  hashPassword,
  hashToken,
  newToken,
  readJson,
  sameOrigin,
  sendJson,
  setSessionCookie,
  verifyPassword,
  wastePasswordCheck,
} from "./http.ts";
import { beginOAuth, finishOAuth } from "./oauth.ts";
import { parseProgress, type StoredProgress } from "./progress.ts";
import { accountMarks, botStudents, rankStudents } from "./ranking.ts";
import { listSupport, openSupport, replySupport, type SupportDoc } from "./support.ts";

type UserDoc = {
  _id: ObjectId;
  email: string;
  name: string;
  username?: string;
  gender?: string;
  location?: string;
  birthday?: string;
  website?: string;
  github?: string;
  linkedin?: string;
  x?: string;
  googleId?: string;
  githubId?: string;
  passwordHash: string;
  createdAt: Date;
};

type SessionDoc = {
  _id: ObjectId;
  tokenHash: string;
  userId: ObjectId;
  expiresAt: Date;
  createdAt: Date;
};

type ProgressDoc = {
  userId: ObjectId;
  state: StoredProgress;
  rev: number;
  updatedAt: Date;
};

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;

function pathOf(req: IncomingMessage): string {
  return (req.url ?? "/").split("?")[0] ?? "/";
}

function jsonType(req: IncomingMessage): boolean {
  const type = req.headers["content-type"];
  return typeof type === "string" && type.includes("application/json");
}

function publicUser(user: UserDoc) {
  return {
    id: user._id.toHexString(),
    email: user.email,
    name: user.name,
    username: user.username ?? "",
    gender: user.gender ?? "",
    location: user.location ?? "",
    birthday: user.birthday ?? "",
    website: user.website ?? "",
    github: user.github ?? "",
    linkedin: user.linkedin ?? "",
    x: user.x ?? "",
  };
}

function duplicateField(error: unknown): "email" | "username" | null {
  if (!error || typeof error !== "object" || !("code" in error) || error.code !== 11000) return null;
  const pattern = "keyPattern" in error && error.keyPattern && typeof error.keyPattern === "object" ? error.keyPattern : null;
  if (pattern && "username" in pattern) return "username";
  return "email";
}

async function collections(): Promise<{
  users: Collection<UserDoc>;
  sessions: Collection<SessionDoc>;
  progress: Collection<ProgressDoc>;
  support: Collection<SupportDoc>;
} | null> {
  try {
    const db = await database();
    return {
      users: db.collection<UserDoc>("users"),
      sessions: db.collection<SessionDoc>("sessions"),
      progress: db.collection<ProgressDoc>("progress"),
      support: db.collection<SupportDoc>("support"),
    };
  } catch (error) {
    logError(error);
    return null;
  }
}

async function userFromCookie(
  req: IncomingMessage,
  res: ServerResponse,
  sessions: Collection<SessionDoc>,
  users: Collection<UserDoc>,
): Promise<UserDoc | null> {
  const token = cookie(req, SESSION_COOKIE);
  if (!token) return null;
  const session = await sessions.findOne({ tokenHash: hashToken(token), expiresAt: { $gt: new Date() } });
  if (!session) {
    clearSessionCookie(res);
    return null;
  }
  const user = await users.findOne({ _id: session.userId });
  if (!user) {
    clearSessionCookie(res);
    return null;
  }
  const remaining = session.expiresAt.getTime() - Date.now();
  if (remaining < 7 * 24 * HOUR) {
    const expiresAt = new Date(Date.now() + SESSION_SECONDS * 1000);
    await sessions.updateOne({ _id: session._id }, { $set: { expiresAt } });
    setSessionCookie(res, token);
  }
  return user;
}

async function requireUser(req: IncomingMessage, res: ServerResponse): Promise<UserDoc | null> {
  const db = await collections();
  if (!db) {
    sendJson(res, 503, { error: "The account service is unavailable." });
    return null;
  }
  const user = await userFromCookie(req, res, db.sessions, db.users);
  if (!user) {
    sendJson(res, 401, { error: "Sign in to continue." });
    return null;
  }
  return user;
}

export async function openSession(res: ServerResponse, userId: ObjectId) {
  const db = await collections();
  if (!db) throw new Error("The account service is unavailable.");
  await startSession(res, db.sessions, userId);
}

async function startSession(res: ServerResponse, sessions: Collection<SessionDoc>, userId: ObjectId) {
  const token = newToken();
  await sessions.insertOne({
    _id: new ObjectId(),
    tokenHash: hashToken(token),
    userId,
    createdAt: new Date(),
    expiresAt: new Date(Date.now() + SESSION_SECONDS * 1000),
  });
  setSessionCookie(res, token);
}

function guardWrite(req: IncomingMessage, res: ServerResponse): boolean {
  if (!sameOrigin(req)) {
    sendJson(res, 403, { error: "That request was rejected." });
    return false;
  }
  if (!jsonType(req)) {
    sendJson(res, 415, { error: "Send JSON." });
    return false;
  }
  return true;
}

async function signup(req: IncomingMessage, res: ServerResponse) {
  if (!guardWrite(req, res)) return;
  const ip = clientIp(req);
  if (!allow(`signup:${ip}`, 30, HOUR)) {
    sendJson(res, 429, { error: "Too many accounts were created from this network. Try again later." });
    return;
  }
  const body = (await readJson(req, 20_000)) as { email?: unknown; password?: unknown; name?: unknown; username?: unknown };
  const email = cleanEmail(body.email);
  const password = cleanPassword(body.password);
  const name = body.name === undefined ? "" : cleanName(body.name);
  const username = cleanUsername(body.username);
  if (!email || !password || !name || !username) {
    sendJson(res, 400, {
      error: "Use your name, a username of 3–20 letters or numbers, an email, and a password of at least 10 characters.",
    });
    return;
  }
  const db = await collections();
  if (!db) {
    sendJson(res, 503, { error: "The account service is unavailable." });
    return;
  }
  const passwordHash = await hashPassword(password);
  try {
    const inserted = await db.users.insertOne({
      _id: new ObjectId(),
      email,
      name,
      username,
      passwordHash,
      createdAt: new Date(),
    });
    await startSession(res, db.sessions, inserted.insertedId);
    const user = await db.users.findOne({ _id: inserted.insertedId });
    if (!user) {
      sendJson(res, 500, { error: "The account was created, but sign-in did not finish. Try signing in." });
      return;
    }
    sendJson(res, 201, { user: publicUser(user) });
  } catch (error) {
    const duplicate = duplicateField(error);
    if (duplicate === "username") {
      sendJson(res, 409, { error: "That username is already taken." });
      return;
    }
    if (duplicate === "email") {
      sendJson(res, 409, { error: "An account with that email already exists." });
      return;
    }
    logError(error);
    sendJson(res, 503, { error: "The account service is unavailable." });
  }
}

async function login(req: IncomingMessage, res: ServerResponse) {
  if (!guardWrite(req, res)) return;
  const ip = clientIp(req);
  const body = (await readJson(req, 20_000)) as { email?: unknown; password?: unknown };
  const email = cleanEmail(body.email);
  const password = typeof body.password === "string" ? body.password : "";
  if (!email || password.length < 1 || password.length > 200) {
    sendJson(res, 400, { error: "Enter your email and password." });
    return;
  }
  if (!allow(`login-ip:${ip}`, 40, 15 * MINUTE) || !allow(`login-email:${email}`, 20, 15 * MINUTE)) {
    sendJson(res, 429, { error: "Too many sign-in attempts. Try again in a few minutes." });
    return;
  }
  const db = await collections();
  if (!db) {
    sendJson(res, 503, { error: "The account service is unavailable." });
    return;
  }
  const user = await db.users.findOne({ email });
  if (user && !user.passwordHash) {
    sendJson(res, 401, { error: "This email signs in with Google or GitHub." });
    return;
  }
  const match = user ? await verifyPassword(password, user.passwordHash) : false;
  if (!user || !match) {
    if (!user) await wastePasswordCheck(password);
    sendJson(res, 401, { error: "Email or password is wrong." });
    return;
  }
  await startSession(res, db.sessions, user._id);
  sendJson(res, 200, { user: publicUser(user) });
}

async function logout(req: IncomingMessage, res: ServerResponse) {
  if (!guardWrite(req, res)) return;
  const token = cookie(req, SESSION_COOKIE);
  clearSessionCookie(res);
  if (!token) {
    sendJson(res, 200, { ok: true });
    return;
  }
  const db = await collections();
  if (db) await db.sessions.deleteOne({ tokenHash: hashToken(token) });
  sendJson(res, 200, { ok: true });
}

async function me(req: IncomingMessage, res: ServerResponse) {
  if (!cookie(req, SESSION_COOKIE)) {
    sendJson(res, 401, { error: "Sign in to continue." });
    return;
  }
  const db = await collections();
  if (!db) {
    sendJson(res, 503, { error: "The account service is unavailable." });
    return;
  }
  const user = await userFromCookie(req, res, db.sessions, db.users);
  if (!user) {
    sendJson(res, 401, { error: "Sign in to continue." });
    return;
  }
  sendJson(res, 200, { user: publicUser(user) });
}

async function updateProfile(req: IncomingMessage, res: ServerResponse) {
  if (!guardWrite(req, res)) return;
  const db = await collections();
  if (!db) {
    sendJson(res, 503, { error: "The account service is unavailable." });
    return;
  }
  const user = await userFromCookie(req, res, db.sessions, db.users);
  if (!user) {
    sendJson(res, 401, { error: "Sign in to continue." });
    return;
  }
  const body = (await readJson(req, 20_000)) as Record<string, unknown>;
  const patch: {
    name?: string;
    username?: string;
    gender?: string;
    location?: string;
    birthday?: string;
    website?: string;
    github?: string;
    linkedin?: string;
    x?: string;
  } = {};
  if ("name" in body) {
    const name = cleanName(body.name);
    if (!name) {
      sendJson(res, 400, { error: "Enter a name." });
      return;
    }
    patch.name = name;
  }
  if ("username" in body) {
    const username = cleanUsername(body.username);
    if (!username) {
      sendJson(res, 400, { error: "Use 3–20 letters, numbers, or underscores, and start with a letter." });
      return;
    }
    patch.username = username;
  }
  const optional: [keyof typeof patch, (value: unknown) => string | null, string][] = [
    ["gender", cleanGender, "Choose a gender from the list."],
    ["location", cleanLocation, "That location is too long."],
    ["birthday", cleanBirthday, "Use a real birthday."],
    ["website", cleanWebsite, "Enter a website address, like https://example.com."],
    ["github", cleanGithub, "Enter a GitHub username or a github.com link."],
    ["linkedin", cleanLinkedin, "Enter a LinkedIn username or a linkedin.com link."],
    ["x", cleanX, "Enter an X username or an x.com link."],
  ];
  for (const [key, clean, message] of optional) {
    if (!(key in body)) continue;
    const value = clean(body[key]);
    if (value === null) {
      sendJson(res, 400, { error: message });
      return;
    }
    patch[key] = value;
  }
  if (Object.keys(patch).length === 0) {
    sendJson(res, 400, { error: "Nothing to update." });
    return;
  }
  try {
    await db.users.updateOne({ _id: user._id }, { $set: patch });
    if (patch.name) {
      await db.progress.updateOne({ userId: user._id }, { $set: { "state.name": patch.name } });
    }
  } catch (error) {
    if (duplicateField(error) === "username") {
      sendJson(res, 409, { error: "That username is already taken." });
      return;
    }
    logError(error);
    sendJson(res, 503, { error: "The account service is unavailable." });
    return;
  }
  const fresh = await db.users.findOne({ _id: user._id });
  if (!fresh) {
    sendJson(res, 500, { error: "The account could not be read back." });
    return;
  }
  sendJson(res, 200, { user: publicUser(fresh) });
}

async function changePassword(req: IncomingMessage, res: ServerResponse) {
  if (!guardWrite(req, res)) return;
  const db = await collections();
  if (!db) {
    sendJson(res, 503, { error: "The account service is unavailable." });
    return;
  }
  const user = await userFromCookie(req, res, db.sessions, db.users);
  if (!user) {
    sendJson(res, 401, { error: "Sign in to continue." });
    return;
  }
  if (!allow(`password:${user._id.toHexString()}`, 5, HOUR)) {
    sendJson(res, 429, { error: "Too many password changes. Try again later." });
    return;
  }
  const body = (await readJson(req, 20_000)) as { currentPassword?: unknown; nextPassword?: unknown };
  const nextPassword = cleanPassword(body.nextPassword);
  const currentPassword = typeof body.currentPassword === "string" ? body.currentPassword : "";
  if (!user.passwordHash) {
    sendJson(res, 400, { error: "This account signs in with Google or GitHub." });
    return;
  }
  if (!nextPassword || currentPassword.length < 1) {
    sendJson(res, 400, { error: "Enter your current password and a new password of at least 10 characters." });
    return;
  }
  if (!(await verifyPassword(currentPassword, user.passwordHash))) {
    sendJson(res, 401, { error: "The current password is wrong." });
    return;
  }
  await db.users.updateOne({ _id: user._id }, { $set: { passwordHash: await hashPassword(nextPassword) } });
  await db.sessions.deleteMany({ userId: user._id });
  await startSession(res, db.sessions, user._id);
  sendJson(res, 200, { ok: true });
}

async function getProgress(req: IncomingMessage, res: ServerResponse) {
  if (!cookie(req, SESSION_COOKIE)) {
    sendJson(res, 401, { error: "Sign in to continue." });
    return;
  }
  const db = await collections();
  if (!db) {
    sendJson(res, 503, { error: "The account service is unavailable." });
    return;
  }
  const user = await userFromCookie(req, res, db.sessions, db.users);
  if (!user) {
    sendJson(res, 401, { error: "Sign in to continue." });
    return;
  }
  const doc = await db.progress.findOne({ userId: user._id });
  if (!doc) {
    sendJson(res, 200, { state: null, rev: 0 });
    return;
  }
  const parsed = parseProgress(doc.state);
  if (!parsed.ok) {
    sendJson(res, 500, { error: "Saved progress could not be read." });
    return;
  }
  sendJson(res, 200, { state: parsed.state, rev: doc.rev ?? 0 });
}

async function putProgress(req: IncomingMessage, res: ServerResponse) {
  if (!guardWrite(req, res)) return;
  const db = await collections();
  if (!db) {
    sendJson(res, 503, { error: "The account service is unavailable." });
    return;
  }
  const user = await userFromCookie(req, res, db.sessions, db.users);
  if (!user) {
    sendJson(res, 401, { error: "Sign in to continue." });
    return;
  }
  if (!allow(`progress:${user._id.toHexString()}`, 120, MINUTE)) {
    sendJson(res, 429, { error: "Progress is saving too quickly. Wait a moment." });
    return;
  }
  const body = (await readJson(req, 1_500_000)) as { state?: unknown; rev?: unknown };
  const parsed = parseProgress(body.state);
  const rev = body.rev;
  if (!parsed.ok || typeof rev !== "number" || !Number.isSafeInteger(rev) || rev < 1 || rev > 1_000_000_000) {
    sendJson(res, 400, { error: "Progress could not be saved." });
    return;
  }
  const existing = await db.progress.findOne({ userId: user._id });
  if (existing && existing.rev > rev) {
    sendJson(res, 200, { ok: true, stale: true });
    return;
  }
  await db.progress.updateOne(
    { userId: user._id },
    { $set: { state: parsed.state, rev, updatedAt: new Date() } },
    { upsert: true },
  );
  if (user.name !== parsed.state.name) {
    await db.users.updateOne({ _id: user._id }, { $set: { name: parsed.state.name } });
  }
  sendJson(res, 200, { ok: true });
}

async function runCode(req: IncomingMessage, res: ServerResponse) {
  if (!guardWrite(req, res)) return;
  const user = await requireUser(req, res);
  if (!user) return;
  if (!allow(`run:${user._id.toHexString()}`, 60, MINUTE)) {
    sendJson(res, 429, { results: [], logs: [], error: "Too many runs. Wait a moment." });
    return;
  }
  const body = (await readJson(req, 1_000_000)) as { language?: unknown; code?: unknown; tests?: unknown };
  const language = typeof body.language === "string" ? body.language : "";
  const code = typeof body.code === "string" ? body.code : "";
  const tests = Array.isArray(body.tests) ? (body.tests as RunCase[]) : [];
  const result = await executeStudent(language, code, tests);
  sendJson(res, 200, result);
}

async function ranking(req: IncomingMessage, res: ServerResponse) {
  if (!allow(`rank:${clientIp(req)}`, 30, MINUTE)) {
    sendJson(res, 429, { error: "Too many ranking requests. Try again in a minute." });
    return;
  }
  const db = await collections();
  if (!db) {
    sendJson(res, 503, { error: "The account service is unavailable." });
    return;
  }
  const user = await userFromCookie(req, res, db.sessions, db.users);
  if (!user) {
    sendJson(res, 401, { error: "Sign in to continue." });
    return;
  }
  const accounts = await db.users.find({}, { projection: { name: 1, username: 1 } }).toArray();
  const saved = await db.progress.find({}, { projection: { userId: 1, state: 1 } }).toArray();
  const marksByUser = new Map(saved.map((doc) => [doc.userId.toHexString(), accountMarks(doc.state)]));
  const real = accounts.map((account) => ({
    username: account.username?.trim() || "student",
    name: account.name?.trim() || "Student",
    marks: marksByUser.get(account._id.toHexString()) ?? 0,
    bot: false,
    you: account._id.equals(user._id),
  }));
  sendJson(res, 200, { rows: rankStudents([...botStudents, ...real]) });
}

async function supportList(req: IncomingMessage, res: ServerResponse) {
  if (!allow(`support-read:${clientIp(req)}`, 60, MINUTE)) {
    sendJson(res, 429, { error: "Too many requests. Try again in a minute." });
    return;
  }
  const db = await collections();
  if (!db) {
    sendJson(res, 503, { error: "The account service is unavailable." });
    return;
  }
  const user = await userFromCookie(req, res, db.sessions, db.users);
  if (!user) {
    sendJson(res, 401, { error: "Sign in to continue." });
    return;
  }
  await listSupport(res, user, db.users as never, db.support);
}

async function supportOpen(req: IncomingMessage, res: ServerResponse) {
  if (!guardWrite(req, res)) return;
  const db = await collections();
  if (!db) {
    sendJson(res, 503, { error: "The account service is unavailable." });
    return;
  }
  const user = await userFromCookie(req, res, db.sessions, db.users);
  if (!user) {
    sendJson(res, 401, { error: "Sign in to continue." });
    return;
  }
  await openSupport(req, res, user, db.support);
}

async function supportReply(req: IncomingMessage, res: ServerResponse) {
  if (!guardWrite(req, res)) return;
  const db = await collections();
  if (!db) {
    sendJson(res, 503, { error: "The account service is unavailable." });
    return;
  }
  const user = await userFromCookie(req, res, db.sessions, db.users);
  if (!user) {
    sendJson(res, 401, { error: "Sign in to continue." });
    return;
  }
  await replySupport(req, res, user, db.support);
}

export async function handleApi(req: IncomingMessage, res: ServerResponse): Promise<boolean> {
  const path = pathOf(req);
  if (path === "/health") {
    sendJson(res, 200, { ok: true });
    return true;
  }
  if (!path.startsWith("/api/")) return false;
  try {
    if (path === "/api/auth/signup" && req.method === "POST") {
      await signup(req, res);
      return true;
    }
    if (path === "/api/auth/login" && req.method === "POST") {
      await login(req, res);
      return true;
    }
    if (path === "/api/auth/logout" && req.method === "POST") {
      await logout(req, res);
      return true;
    }
    if (path === "/api/auth/profile" && req.method === "POST") {
      await updateProfile(req, res);
      return true;
    }
    if (path === "/api/auth/password" && req.method === "POST") {
      await changePassword(req, res);
      return true;
    }
    if (path === "/api/auth/me" && req.method === "GET") {
      await me(req, res);
      return true;
    }
    if ((path === "/api/auth/google" || path === "/api/auth/github") && req.method === "GET") {
      await beginOAuth(req, res, path.endsWith("google") ? "google" : "github");
      return true;
    }
    if ((path === "/api/auth/google/callback" || path === "/api/auth/github/callback") && req.method === "GET") {
      await finishOAuth(req, res, path.includes("google") ? "google" : "github");
      return true;
    }
    if (path === "/api/progress" && req.method === "GET") {
      await getProgress(req, res);
      return true;
    }
    if (path === "/api/progress" && req.method === "PUT") {
      await putProgress(req, res);
      return true;
    }
    if (path === "/api/run" && req.method === "POST") {
      await runCode(req, res);
      return true;
    }
    if (path === "/api/ranking" && req.method === "GET") {
      await ranking(req, res);
      return true;
    }
    if (path === "/api/support" && req.method === "GET") {
      await supportList(req, res);
      return true;
    }
    if (path === "/api/support" && req.method === "POST") {
      await supportOpen(req, res);
      return true;
    }
    if (path === "/api/support/reply" && req.method === "POST") {
      await supportReply(req, res);
      return true;
    }
    sendJson(res, 404, { error: "Not found." });
    return true;
  } catch (error) {
    logError(error);
    if (!res.headersSent) {
      const tooLarge = error instanceof Error && error.message === "Request is too large.";
      const badJson = error instanceof SyntaxError;
      sendJson(res, tooLarge || badJson ? 400 : 500, {
        error: tooLarge ? "That request is too large." : badJson ? "Send JSON." : "The request failed.",
      });
    }
    return true;
  }
}
