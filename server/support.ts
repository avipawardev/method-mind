import type { IncomingMessage, ServerResponse } from "node:http";
import { ObjectId, type Collection } from "mongodb";
import { allow, clientIp, readJson, sendJson } from "./http.ts";

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;

export const helpTopics = ["Account", "Lesson or assignment", "Code runner", "Marks and ranking", "Something else"] as const;
export const bugTopics = [
  "The page looks wrong",
  "A button does not work",
  "Information is wrong or missing",
  "It is slow or stuck",
  "It breaks on a small screen",
  "Something else",
] as const;

type SupportTopic = (typeof helpTopics)[number] | (typeof bugTopics)[number] | "Weekly mentorship";
type SupportFrom = "student" | "team";
type SupportKind = "help" | "bug" | "mentorship";

export type SupportDoc = {
  _id: ObjectId;
  userId: ObjectId;
  topic: SupportTopic;
  kind?: SupportKind;
  page?: string;
  status: "open" | "answered";
  messages: { from: SupportFrom; text: string; at: Date }[];
  createdAt: Date;
  updatedAt: Date;
};

type SupportUser = {
  _id: ObjectId;
  email: string;
  name: string;
  username?: string;
};

type ListedUser = { _id: ObjectId; email: string; name: string; username?: string };

function staffEmails(): Set<string> {
  return new Set(
    (process.env.SUPPORT_ADMINS ?? "")
      .split(",")
      .map((item) => item.trim().toLowerCase())
      .filter(Boolean),
  );
}

export function isStaff(email: string): boolean {
  return staffEmails().has(email.trim().toLowerCase());
}

function cleanMessage(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const text = value.replace(/\r\n/g, "\n").replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
  if (text.length < 10 || text.length > 2000) return null;
  return text;
}

function cleanTopic(value: unknown, kind: "help" | "bug"): SupportTopic | null {
  const list = kind === "bug" ? bugTopics : helpTopics;
  return list.find((topic) => topic === value) ?? null;
}

function cleanKind(value: unknown): "help" | "bug" {
function cleanKind(value: unknown): SupportKind {
  if (value === "bug") return "bug";
  if (value === "mentorship") return "mentorship";
  return "help";
}

function subscribed(user: SupportUser): boolean {
  const paidUntil = user.billing?.paidUntil ? new Date(user.billing.paidUntil) : null;
  return Boolean(paidUntil && paidUntil.getTime() > Date.now() && user.billing?.status !== "refunded");
}

function weekStartUtc(now = new Date()): Date {
  const ist = new Date(now.getTime() + 5.5 * 60 * 60 * 1000);
  const day = ist.getUTCDay() || 7;
  const startIst = Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), ist.getUTCDate() - day + 1);
  return new Date(startIst - 5.5 * 60 * 60 * 1000);

function cleanPage(value: unknown): string {
  if (typeof value !== "string") return "";
  const page = value.trim();
  if (!page.startsWith("/learn/") || page.length > 180 || page.includes("://") || page.includes(" ")) return "";
  return page;
}

function publicRequest(doc: SupportDoc, person?: { name: string; username: string; email: string }) {
  return {
    id: doc._id.toHexString(),
    topic: doc.topic,
    kind: doc.kind === "bug" ? "bug" : "help",
    kind: doc.kind === "bug" ? "bug" : doc.kind === "mentorship" ? "mentorship" : "help",
    status: doc.status,
    createdAt: doc.createdAt.toISOString(),
    updatedAt: doc.updatedAt.toISOString(),
    student: person,
    messages: doc.messages.map((message) => ({
      from: message.from,
      text: message.text,
      at: message.at.toISOString(),
    })),
  };
}

async function peopleFor(users: Collection<ListedUser>, docs: SupportDoc[]) {
  const ids = [...new Map(docs.map((doc) => [doc.userId.toHexString(), doc.userId])).values()];
  if (ids.length === 0) return new Map<string, { name: string; username: string; email: string }>();
  const found = await users.find({ _id: { $in: ids } }, { projection: { name: 1, username: 1, email: 1 } }).toArray();
  return new Map(
    found.map((person) => [
      person._id.toHexString(),
      {
        name: person.name?.trim() || "Student",
        username: person.username?.trim() || "student",
        email: person.email,
      },
    ]),
  );
}

export async function listSupport(res: ServerResponse, user: ListedUser, users: Collection<ListedUser>, support: Collection<SupportDoc>) {
  const staff = isStaff(user.email);
  const docs = await support
    .find(staff ? {} : { userId: user._id })
    .sort({ updatedAt: -1 })
    .limit(50)
    .toArray();
  const people = staff ? await peopleFor(users, docs) : null;
  sendJson(res, 200, {
    staff,
    requests: docs.map((doc) => publicRequest(doc, people?.get(doc.userId.toHexString()))),
  });
}

export async function openSupport(req: IncomingMessage, res: ServerResponse, user: SupportUser, support: Collection<SupportDoc>) {
  if (!allow(`support:${user._id.toHexString()}`, 8, HOUR) || !allow(`support-ip:${clientIp(req)}`, 20, HOUR)) {
    sendJson(res, 429, { error: "Too many requests. Try again in a little while." });
    return;
  }
  const body = (await readJson(req, 20_000)) as { topic?: unknown; message?: unknown; kind?: unknown; page?: unknown };
  const kind = cleanKind(body.kind);
  const topic = cleanTopic(body.topic, kind);
  const topic = kind === "mentorship" ? "Weekly mentorship" : cleanTopic(body.topic, kind === "bug" ? "bug" : "help");
  const text = cleanMessage(body.message);
  const page = kind === "bug" ? cleanPage(body.page) : kind === "mentorship" ? "/learn/mentorship" : "";
  if (!topic || !text) {
    sendJson(res, 400, { error: "Choose a topic and write at least a short message." });
    return;
  }
  if (kind === "mentorship") {
    if (!subscribed(user)) {
      sendJson(res, 403, { error: "Weekly mentorship is part of the ₹299 monthly plan." });
      return;
    }
    const already = await support.countDocuments({
      userId: user._id,
      kind: "mentorship",
      createdAt: { $gte: weekStartUtc() },
    });
    if (already >= 1) {
      sendJson(res, 400, { error: "This week’s mentorship question is already sent. The next one opens next week." });
      return;
    }
  } else {
    const open = await support.countDocuments({
      userId: user._id,
      status: "open",
      ...(kind === "bug" ? { kind: "bug" } : { kind: { $nin: ["bug", "mentorship"] } }),
    });
    if (open >= 3) {
      sendJson(res, 400, { error: kind === "bug" ? "You already have open bug reports. Add a reply to one of them, or wait for an answer." : "You already have open requests. Add a reply to one of them, or wait for an answer." });
      return;
    }
  const now = new Date();
  const doc: SupportDoc = {
    _id: new ObjectId(),
    userId: user._id,
    topic,
    kind,
    page,
    status: "open",
    messages: [{ from: "student", text, at: now }],
    createdAt: now,
    updatedAt: now,
  };
  await support.insertOne(doc);
  sendJson(res, 201, { request: publicRequest(doc) });
}

export async function replySupport(req: IncomingMessage, res: ServerResponse, user: SupportUser, support: Collection<SupportDoc>) {
  if (!allow(`support-reply:${user._id.toHexString()}`, 30, HOUR)) {
    sendJson(res, 429, { error: "Too many replies. Try again in a little while." });
    return;
  }
  const body = (await readJson(req, 20_000)) as { id?: unknown; message?: unknown };
  const text = cleanMessage(body.message);
  if (typeof body.id !== "string" || !ObjectId.isValid(body.id) || !text) {
    sendJson(res, 400, { error: "Write a short reply." });
    return;
  }
  const doc = await support.findOne({ _id: new ObjectId(body.id) });
  const staff = isStaff(user.email);
  if (!doc || (!staff && !doc.userId.equals(user._id))) {
    sendJson(res, 404, { error: "That request was not found." });
    return;
  }
  if (doc.messages.length >= 40) {
    sendJson(res, 400, { error: "This request is full. Start a new one." });
    return;
  }
  const from: SupportFrom = staff && !doc.userId.equals(user._id) ? "team" : "student";
  const now = new Date();
  const next: SupportDoc = {
    ...doc,
    status: from === "team" ? "answered" : "open",
    updatedAt: now,
    messages: [...doc.messages, { from, text, at: now }],
  };
  await support.updateOne({ _id: doc._id }, { $set: { status: next.status, updatedAt: now, messages: next.messages } });
  sendJson(res, 200, { request: publicRequest(next) });
}
