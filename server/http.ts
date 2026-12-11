import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import type { IncomingMessage, ServerResponse } from "node:http";
import { promisify } from "node:util";
import { gzipSync } from "node:zlib";

const scryptAsync = promisify(scrypt);

export const SESSION_COOKIE = "mm_session";
export const SESSION_SECONDS = 60 * 60 * 24 * 14;

const CSP = [
  "default-src 'self'",
  // blob: lets the practice worker import the learner's code as an ES module.
  // Do not add 'unsafe-eval' — the runner no longer uses eval / new Function.
  "script-src 'self' blob: https://checkout.razorpay.com https://cdn.razorpay.com https://*.razorpay.com",
  "worker-src 'self' blob:",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data: https://*.razorpay.com",
  "connect-src 'self' https://*.razorpay.com",
  "frame-src https://www.youtube-nocookie.com https://*.razorpay.com https://api.razorpay.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' https:",
  "frame-ancestors 'none'",
  ...(process.env.NODE_ENV === "production" ? ["upgrade-insecure-requests"] : []),
].join("; ");

type Bucket = { count: number; reset: number };
const buckets = new Map<string, Bucket>();

export function allow(key: string, max: number, windowMs: number): boolean {
  const now = Date.now();
  if (buckets.size > 2000) {
    for (const [entry, value] of buckets) {
      if (value.reset <= now) buckets.delete(entry);
    }
    if (buckets.size > 4000) buckets.clear();
  }
  const bucket = buckets.get(key);
  if (!bucket || bucket.reset <= now) {
    buckets.set(key, { count: 1, reset: now + windowMs });
    return true;
  }
  bucket.count += 1;
  return bucket.count <= max;
}

export function clientIp(req: IncomingMessage): string {
  if (process.env.NODE_ENV === "production") {
    const forwarded = req.headers["x-forwarded-for"];
    if (typeof forwarded === "string" && forwarded.trim()) {
      const last = forwarded.split(",").map((part) => part.trim()).filter(Boolean).at(-1) ?? "";
      if (last) return last.slice(0, 64);
    }
  }
  return req.socket.remoteAddress ?? "unknown";
}

export function sameOrigin(req: IncomingMessage): boolean {
  const origin = req.headers.origin;
  if (typeof origin !== "string" || !origin) return false;
  let originHost = "";
  try {
    originHost = new URL(origin).host.toLowerCase();
  } catch {
    return false;
  }
  const host = (req.headers.host ?? "").toLowerCase();
  if (originHost === host) return true;
  const configured = process.env.PUBLIC_ORIGIN?.trim();
  if (!configured) return false;
  try {
    return new URL(configured).host.toLowerCase() === originHost;
  } catch {
    return false;
  }
}

export function wantsGzip(req: IncomingMessage): boolean {
  const header = req.headers["accept-encoding"];
  return typeof header === "string" && /\bgzip\b/.test(header);
}

export function securityHeaders(res: ServerResponse, html = false) {
  res.setHeader("x-content-type-options", "nosniff");
  res.setHeader("referrer-policy", "strict-origin-when-cross-origin");
  res.setHeader("x-frame-options", "DENY");
  res.setHeader("permissions-policy", "camera=(), microphone=(), geolocation=(), payment=(self \"https://checkout.razorpay.com\" \"https://api.razorpay.com\"), usb=()");
  res.setHeader("cross-origin-opener-policy", "same-origin-allow-popups");
  res.setHeader("cross-origin-resource-policy", "same-origin");
  if (process.env.NODE_ENV === "production") {
    res.setHeader("strict-transport-security", "max-age=31536000; includeSubDomains");
  }
  if (html) res.setHeader("content-security-policy", CSP);
}

export function sendJson(res: ServerResponse, status: number, body: unknown) {
  const json = JSON.stringify(body);
  res.statusCode = status;
  securityHeaders(res);
  res.setHeader("content-type", "application/json; charset=utf-8");
  res.setHeader("cache-control", "no-store");
  if (json.length >= 2048 && wantsGzip(res.req)) {
    res.setHeader("content-encoding", "gzip");
    res.setHeader("vary", "accept-encoding");
    res.end(gzipSync(json));
    return;
  }
  res.end(json);
}

export async function readJson(req: IncomingMessage, limit: number): Promise<unknown> {
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of req) {
    const buf = chunk as Buffer;
    size += buf.length;
    if (size > limit) throw new Error("Request is too large.");
    chunks.push(buf);
  }
  const raw = Buffer.concat(chunks).toString("utf8");
  if (!raw) return {};
  const parsed = JSON.parse(raw) as unknown;
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
  return parsed;
}

export function cookie(req: IncomingMessage, name: string): string {
  const header = req.headers.cookie;
  if (!header) return "";
  for (const part of header.split(";")) {
    const eq = part.indexOf("=");
    if (eq === -1) continue;
    if (part.slice(0, eq).trim() !== name) continue;
    const value = part.slice(eq + 1).trim();
    try {
      return decodeURIComponent(value);
    } catch {
      return value;
    }
  }
  return "";
}

function cookieParts(token: string, maxAge: number): string {
  const parts = [`${SESSION_COOKIE}=${token}`, "HttpOnly", "Path=/", "SameSite=Lax", `Max-Age=${maxAge}`];
  if (process.env.NODE_ENV === "production") parts.push("Secure");
  return parts.join("; ");
}

export function appendSetCookie(res: ServerResponse, value: string) {
  const current = res.getHeader("set-cookie");
  const existing = current === undefined ? [] : Array.isArray(current) ? current.map(String) : [String(current)];
  res.setHeader("set-cookie", [...existing, value]);
}

export function setSessionCookie(res: ServerResponse, token: string) {
  appendSetCookie(res, cookieParts(token, SESSION_SECONDS));
}

export function clearSessionCookie(res: ServerResponse) {
  appendSetCookie(res, cookieParts("", 0));
}

export function newToken(): string {
  return randomBytes(32).toString("base64url");
}

export function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16).toString("base64url");
  const key = (await scryptAsync(password, salt, 32)) as Buffer;
  return `scrypt$${salt}$${key.toString("base64url")}`;
}

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const [algo, salt, hash] = stored.split("$");
  if (algo !== "scrypt" || !salt || !hash) return false;
  const key = (await scryptAsync(password, salt, 32)) as Buffer;
  const expected = Buffer.from(hash, "base64url");
  if (key.length !== expected.length) return false;
  return timingSafeEqual(key, expected);
}

let dummyHash = "";

export async function wastePasswordCheck(password: string) {
  if (!dummyHash) dummyHash = await hashPassword("not-a-real-password");
  await verifyPassword(password, dummyHash);
}

export function stripControls(value: string): string {
  let out = "";
  for (let index = 0; index < value.length; index += 1) {
    const code = value.charCodeAt(index);
    if (code > 31 && code !== 127) out += value[index] ?? "";
  }
  return out;
}

export function cleanName(value: unknown): string | null {
  if (typeof value !== "string") return null;
  return stripControls(value).trim().slice(0, 80);
}

export function cleanUsername(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const username = value.trim().toLowerCase();
  if (!/^[a-z][a-z0-9_]{2,19}$/.test(username)) return null;
  return username;
}

const GENDERS = new Set(["", "female", "male", "nonbinary", "unspecified"]);

export function cleanGender(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const gender = value.trim().toLowerCase();
  return GENDERS.has(gender) ? gender : null;
}

export function cleanLocation(value: unknown): string | null {
  if (typeof value !== "string") return null;
  return stripControls(value).trim().slice(0, 80);
}

export function cleanBirthday(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const birthday = value.trim();
  if (!birthday) return "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(birthday)) return null;
  const time = Date.parse(`${birthday}T00:00:00Z`);
  if (!Number.isFinite(time)) return null;
  const year = Number(birthday.slice(0, 4));
  if (year < 1900 || time > Date.now()) return null;
  return birthday;
}

function asUrl(value: string): URL | null {
  const withScheme = /^https?:\/\//i.test(value) ? value : `https://${value}`;
  try {
    const url = new URL(withScheme);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    if (!url.hostname.includes(".")) return null;
    return url;
  } catch {
    return null;
  }
}

export function cleanWebsite(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const raw = value.trim();
  if (!raw) return "";
  const url = asUrl(raw);
  if (!url) return null;
  return url.toString().slice(0, 200);
}

function hostIs(url: URL, host: string): boolean {
  return url.hostname === host || url.hostname.endsWith(`.${host}`);
}

export function cleanGithub(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const raw = value.trim();
  if (!raw) return "";
  if (/^https?:\/\//i.test(raw)) {
    const url = asUrl(raw);
    if (!url || !hostIs(url, "github.com")) return null;
    return url.toString().slice(0, 200);
  }
  const handle = raw.replace(/^@/, "");
  if (!/^[A-Za-z0-9-]{1,39}$/.test(handle)) return null;
  return `https://github.com/${handle}`;
}

export function cleanLinkedin(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const raw = value.trim();
  if (!raw) return "";
  if (/^https?:\/\//i.test(raw) || raw.includes("linkedin.com")) {
    const url = asUrl(raw);
    if (!url || !hostIs(url, "linkedin.com")) return null;
    return url.toString().slice(0, 200);
  }
  const handle = raw.replace(/^@/, "").replace(/^in\//, "");
  if (!/^[A-Za-z0-9-]{3,100}$/.test(handle)) return null;
  return `https://www.linkedin.com/in/${handle}`;
}

export function cleanX(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const raw = value.trim();
  if (!raw) return "";
  if (/^https?:\/\//i.test(raw) || raw.includes("x.com") || raw.includes("twitter.com")) {
    const url = asUrl(raw);
    if (!url || (!hostIs(url, "x.com") && !hostIs(url, "twitter.com"))) return null;
    return url.toString().slice(0, 200);
  }
  const handle = raw.replace(/^@/, "");
  if (!/^[A-Za-z0-9_]{1,15}$/.test(handle)) return null;
  return `https://x.com/${handle}`;
}

export function cleanEmail(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const email = value.trim().toLowerCase();
  if (email.length > 254 || !/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/.test(email)) return null;
  return email;
}

export function cleanPassword(value: unknown): string | null {
  if (typeof value !== "string") return null;
  if (value.length < 10 || value.length > 200) return null;
  return value;
}
