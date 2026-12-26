import { createHmac, timingSafeEqual } from "node:crypto";
import type { IncomingMessage, ServerResponse } from "node:http";
import { ObjectId, type Collection } from "mongodb";
import { database, loadLocalEnv, logError } from "./db.ts";
import {
  SESSION_COOKIE,
  allow,
  cookie,
  hashToken,
  readJson,
  sameOrigin,
  sendJson,
} from "./http.ts";

const MONTH_MS = 30 * 24 * 60 * 60 * 1000;
const AMOUNT_PAISE = 29900;
const PLAN_NAME = "MethodMind monthly";

type BillingState = {
  mode?: "subscription" | "order";
  subscriptionId?: string;
  planId?: string;
  status?: string;
  paidUntil?: Date;
  cancelAtEnd?: boolean;
  lastPaymentId?: string;
  lastOrderId?: string;
};

type UserDoc = {
  _id: ObjectId;
  email: string;
  name: string;
  billing?: BillingState;
};

type SessionDoc = {
  tokenHash: string;
  userId: ObjectId;
  expiresAt: Date;
  replaced?: boolean;
};

type PaymentDoc = {
  paymentId: string;
  userId: ObjectId;
  amount: number;
  createdAt: Date;
};

type PlanDoc = {
  _id: string;
  planId: string;
  amount: number;
};

function keys(): { id: string; secret: string } | null {
  loadLocalEnv();
  const id = process.env.RAZORPAY_KEY_ID?.trim() ?? "";
  const secret = process.env.RAZORPAY_KEY_SECRET?.trim() ?? "";
  if (!id || !secret) return null;
  return { id, secret };
}

function authHeader(id: string, secret: string): string {
  return `Basic ${Buffer.from(`${id}:${secret}`).toString("base64")}`;
}

async function razorpay<T>(path: string, method: string, body?: unknown): Promise<{ ok: boolean; status: number; data: T & { error?: { description?: string; code?: string } } }> {
  const creds = keys();
  if (!creds) throw new Error("Payments are not configured.");
  const response = await fetch(`https://api.razorpay.com/v1${path}`, {
    method,
    headers: {
      authorization: authHeader(creds.id, creds.secret),
      "content-type": "application/json",
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const data = (await response.json()) as T & { error?: { description?: string; code?: string } };
  return { ok: response.ok, status: response.status, data };
}

function signaturesMatch(expected: string, given: string): boolean {
  const left = Buffer.from(expected);
  const right = Buffer.from(given);
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

function sign(payload: string, secret: string): string {
  return createHmac("sha256", secret).update(payload).digest("hex");
}

function publicBilling(billing: BillingState | undefined) {
  const paidUntil = billing?.paidUntil ? new Date(billing.paidUntil) : null;
  const active = Boolean(paidUntil && paidUntil.getTime() > Date.now() && billing?.status !== "refunded");
  return {
    active,
    status: billing?.status ?? "none",
    mode: billing?.mode ?? null,
    paidUntil: paidUntil ? paidUntil.toISOString() : null,
    cancelAtEnd: billing?.cancelAtEnd === true,
  };
}

async function signedIn(req: IncomingMessage, res: ServerResponse): Promise<UserDoc | null> {
  const token = cookie(req, SESSION_COOKIE);
  if (!token) {
    sendJson(res, 401, { error: "Sign in to subscribe." });
    return null;
  }
  try {
    const db = await database();
    const session = await db.collection<SessionDoc>("sessions").findOne({ tokenHash: hashToken(token) });
    if (!session || session.replaced || session.expiresAt.getTime() <= Date.now()) {
      sendJson(res, 401, { error: "Sign in to subscribe." });
      return null;
    }
    const user = await db.collection<UserDoc>("users").findOne({ _id: session.userId });
    if (!user) {
      sendJson(res, 401, { error: "Sign in to subscribe." });
      return null;
    }
    return user;
  } catch (error) {
    logError(error);
    sendJson(res, 503, { error: "The account service is unavailable." });
    return null;
  }
}

function guardWrite(req: IncomingMessage, res: ServerResponse): boolean {
  if (!sameOrigin(req)) {
    sendJson(res, 403, { error: "That request was rejected." });
    return false;
  }
  const type = req.headers["content-type"];
  if (typeof type !== "string" || !type.includes("application/json")) {
    sendJson(res, 415, { error: "Send JSON." });
    return false;
  }
  return true;
}

async function monthlyPlan(plans: Collection<PlanDoc>, keyId: string): Promise<string | null> {
  const id = keyId.startsWith("rzp_live_") ? "monthly-live" : "monthly-test";
  const saved = await plans.findOne({ _id: id, amount: AMOUNT_PAISE });
  if (saved?.planId) return saved.planId;
  const created = await razorpay<{ id?: string }>("/plans", "POST", {
    period: "monthly",
    interval: 1,
    item: {
      name: PLAN_NAME,
      amount: AMOUNT_PAISE,
      currency: "INR",
      description: "Monthly course subscription. The DSA sheet, aptitude, puzzles, streaks, and marks stay free.",
    },
  });
  if (!created.ok || !created.data.id) return null;
  await plans.updateOne({ _id: id }, { $set: { planId: created.data.id, amount: AMOUNT_PAISE } }, { upsert: true });
  return created.data.id;
}

async function refreshSubscription(user: UserDoc): Promise<BillingState | undefined> {
  const billing = user.billing;
  if (!billing?.subscriptionId || billing.mode !== "subscription") return billing;
  const fetched = await razorpay<{
    status?: string;
    current_end?: number | null;
    ended_at?: number | null;
  }>(`/subscriptions/${encodeURIComponent(billing.subscriptionId)}`, "GET");
  if (!fetched.ok) return billing;
  const end = fetched.data.current_end ?? fetched.data.ended_at;
  const next: BillingState = {
    ...billing,
    status: fetched.data.status ?? billing.status,
    paidUntil: typeof end === "number" && end > 0 ? new Date(end * 1000) : billing.paidUntil,
    cancelAtEnd: fetched.data.status === "cancelled" ? true : billing.cancelAtEnd,
  };
  const db = await database();
  await db.collection<UserDoc>("users").updateOne({ _id: user._id }, { $set: { billing: next } });
  return next;
}

export async function billingStatus(req: IncomingMessage, res: ServerResponse) {
  const user = await signedIn(req, res);
  if (!user) return;
  try {
    const billing = keys() ? await refreshSubscription(user) : user.billing;
    sendJson(res, 200, { billing: publicBilling(billing) });
  } catch (error) {
    logError(error);
    sendJson(res, 200, { billing: publicBilling(user.billing) });
  }
}

export async function startCheckout(req: IncomingMessage, res: ServerResponse) {
  if (!guardWrite(req, res)) return;
  const creds = keys();
  if (!creds) {
    sendJson(res, 503, { error: "Payments are not configured." });
    return;
  }
  const user = await signedIn(req, res);
  if (!user) return;
  if (!allow(`checkout:${user._id.toHexString()}`, 8, 15 * 60 * 1000)) {
    sendJson(res, 429, { error: "Too many checkout attempts. Try again in a few minutes." });
    return;
  }
  const body = (await readJson(req, 4_000)) as { mode?: unknown };
  if (body.mode !== undefined && body.mode !== "subscription" && body.mode !== "order") {
    sendJson(res, 400, { error: "Choose automatic renewal or a one-time monthly payment." });
    return;
  }
  const requestedMode = body.mode === "order" ? "order" : "subscription";
  const current = publicBilling(user.billing);
  if (current.active && user.billing?.mode === "subscription" && !user.billing.cancelAtEnd) {
    sendJson(res, 409, { error: "This account already has an active monthly subscription." });
    return;
  }
  try {
    const db = await database();
    if (requestedMode === "subscription") {
      const planId = await monthlyPlan(db.collection<PlanDoc>("billingPlans"), creds.id);
      if (!planId) {
        sendJson(res, 502, { error: "Automatic renewal is temporarily unavailable. Choose a one-time monthly payment instead." });
        return;
      }
      const created = await razorpay<{ id?: string; status?: string }>("/subscriptions", "POST", {
        plan_id: planId,
        total_count: 120,
        quantity: 1,
        customer_notify: 1,
        notes: { userId: user._id.toHexString(), plan: PLAN_NAME },
      });
      if (created.ok && created.data.id) {
        await db.collection<UserDoc>("users").updateOne(
          { _id: user._id },
          {
            $set: {
              "billing.mode": "subscription",
              "billing.subscriptionId": created.data.id,
              "billing.planId": planId,
              "billing.status": created.data.status ?? "created",
              "billing.cancelAtEnd": false,
            },
          },
        );
        sendJson(res, 200, {
          keyId: creds.id,
          mode: "subscription",
          subscriptionId: created.data.id,
          amount: AMOUNT_PAISE,
          currency: "INR",
          name: "MethodMind",
          description: "Monthly course subscription, ₹299",
          email: user.email,
          customerName: user.name,
        });
        return;
      }
      sendJson(res, 502, { error: "Automatic renewal is temporarily unavailable. Choose a one-time monthly payment instead." });
      return;
    }

    const order = await razorpay<{ id?: string; amount?: number; currency?: string }>("/orders", "POST", {
      amount: AMOUNT_PAISE,
      currency: "INR",
      receipt: `mm_${user._id.toHexString().slice(-12)}_${Date.now().toString().slice(-8)}`,
      notes: { userId: user._id.toHexString(), plan: PLAN_NAME },
    });
    if (!order.ok || !order.data.id) {
      sendJson(res, 502, { error: order.data.error?.description || "Checkout could not be started." });
      return;
    }
    await db.collection<UserDoc>("users").updateOne(
      { _id: user._id },
      { $set: { "billing.lastOrderId": order.data.id, "billing.mode": user.billing?.mode ?? "order" } },
    );
    sendJson(res, 200, {
      keyId: creds.id,
      mode: "order",
      orderId: order.data.id,
      amount: order.data.amount ?? AMOUNT_PAISE,
      currency: order.data.currency ?? "INR",
      name: "MethodMind",
      description: "One month of course access, ₹299",
      email: user.email,
      customerName: user.name,
    });
  } catch (error) {
    logError(error);
    sendJson(res, 502, { error: "Checkout could not be started." });
  }
}

export async function verifyCheckout(req: IncomingMessage, res: ServerResponse) {
  if (!guardWrite(req, res)) return;
  const creds = keys();
  if (!creds) {
    sendJson(res, 503, { error: "Payments are not configured." });
    return;
  }
  const user = await signedIn(req, res);
  if (!user) return;
  const body = (await readJson(req, 8_000)) as {
    razorpay_payment_id?: unknown;
    razorpay_order_id?: unknown;
    razorpay_subscription_id?: unknown;
    razorpay_signature?: unknown;
  };
  const paymentId = typeof body.razorpay_payment_id === "string" ? body.razorpay_payment_id : "";
  const orderId = typeof body.razorpay_order_id === "string" ? body.razorpay_order_id : "";
  const subscriptionId = typeof body.razorpay_subscription_id === "string" ? body.razorpay_subscription_id : "";
  const signature = typeof body.razorpay_signature === "string" ? body.razorpay_signature : "";
  if (!paymentId || !signature || (!orderId && !subscriptionId)) {
    sendJson(res, 400, { error: "The payment confirmation was incomplete." });
    return;
  }

  const expected = subscriptionId
    ? sign(`${paymentId}|${subscriptionId}`, creds.secret)
    : sign(`${orderId}|${paymentId}`, creds.secret);
  if (!signaturesMatch(expected, signature)) {
    sendJson(res, 400, { error: "The payment could not be verified." });
    return;
  }

  try {
    const db = await database();
    const payments = db.collection<PaymentDoc>("payments");
    await payments.createIndex({ paymentId: 1 }, { unique: true });
    const already = await payments.findOne({ paymentId });
    if (already) {
      const fresh = await db.collection<UserDoc>("users").findOne({ _id: user._id });
      sendJson(res, 200, { billing: publicBilling(fresh?.billing) });
      return;
    }

    if (subscriptionId) {
      if (user.billing?.subscriptionId && user.billing.subscriptionId !== subscriptionId) {
        sendJson(res, 400, { error: "That subscription does not belong to this account." });
        return;
      }
      const fetched = await razorpay<{ status?: string; current_end?: number | null; notes?: { userId?: string } }>(
        `/subscriptions/${encodeURIComponent(subscriptionId)}`,
        "GET",
      );
      if (!fetched.ok || (fetched.data.notes?.userId && fetched.data.notes.userId !== user._id.toHexString())) {
        sendJson(res, 400, { error: "That subscription does not belong to this account." });
        return;
      }
      const end = fetched.data.current_end;
      const paidUntil = typeof end === "number" && end > 0 ? new Date(end * 1000) : new Date(Date.now() + MONTH_MS);
      await payments.insertOne({ paymentId, userId: user._id, amount: AMOUNT_PAISE, createdAt: new Date() });
      const billing: BillingState = {
        mode: "subscription",
        subscriptionId,
        planId: user.billing?.planId,
        status: fetched.data.status ?? "active",
        paidUntil,
        cancelAtEnd: false,
        lastPaymentId: paymentId,
      };
      await db.collection<UserDoc>("users").updateOne({ _id: user._id }, { $set: { billing } });
      sendJson(res, 200, { billing: publicBilling(billing) });
      return;
    }

    const order = await razorpay<{ amount?: number; currency?: string; notes?: { userId?: string }; status?: string }>(
      `/orders/${encodeURIComponent(orderId)}`,
      "GET",
    );
    if (
      !order.ok ||
      order.data.amount !== AMOUNT_PAISE ||
      order.data.currency !== "INR" ||
      order.data.notes?.userId !== user._id.toHexString()
    ) {
      sendJson(res, 400, { error: "That payment does not match this account." });
      return;
    }
    const payment = await razorpay<{ status?: string; order_id?: string; amount?: number }>(
      `/payments/${encodeURIComponent(paymentId)}`,
      "GET",
    );
    if (!payment.ok || payment.data.order_id !== orderId || payment.data.amount !== AMOUNT_PAISE) {
      sendJson(res, 400, { error: "The payment could not be verified." });
      return;
    }
    if (payment.data.status !== "captured") {
      sendJson(res, 400, { error: "The payment is not complete yet." });
      return;
    }
    await payments.insertOne({ paymentId, userId: user._id, amount: AMOUNT_PAISE, createdAt: new Date() });
    const base = user.billing?.paidUntil && new Date(user.billing.paidUntil).getTime() > Date.now()
      ? new Date(user.billing.paidUntil).getTime()
      : Date.now();
    const billing: BillingState = {
      mode: "order",
      status: "active",
      paidUntil: new Date(base + MONTH_MS),
      cancelAtEnd: false,
      lastPaymentId: paymentId,
      lastOrderId: orderId,
    };
    await db.collection<UserDoc>("users").updateOne({ _id: user._id }, { $set: { billing } });
    sendJson(res, 200, { billing: publicBilling(billing) });
  } catch (error) {
    logError(error);
    sendJson(res, 503, { error: "The payment was received, but access could not be saved. Contact support with the payment reference." });
  }
}

export async function cancelSubscription(req: IncomingMessage, res: ServerResponse) {
  if (!guardWrite(req, res)) return;
  const user = await signedIn(req, res);
  if (!user) return;
  await readJson(req, 4_000);
  const billing = user.billing;
  if (!billing || !publicBilling(billing).active) {
    sendJson(res, 400, { error: "There is no active subscription to cancel." });
    return;
  }
  try {
    if (billing.mode === "subscription" && billing.subscriptionId && keys()) {
      const cancelled = await razorpay<{ status?: string }>(
        `/subscriptions/${encodeURIComponent(billing.subscriptionId)}/cancel`,
        "POST",
        { cancel_at_cycle_end: 1 },
      );
      if (!cancelled.ok) {
        sendJson(res, 502, { error: cancelled.data.error?.description || "The subscription could not be cancelled." });
        return;
      }
    }
    const next: BillingState = { ...billing, cancelAtEnd: true, status: billing.status ?? "active" };
    const db = await database();
    await db.collection<UserDoc>("users").updateOne({ _id: user._id }, { $set: { billing: next } });
    sendJson(res, 200, { billing: publicBilling(next) });
  } catch (error) {
    logError(error);
    sendJson(res, 502, { error: "The subscription could not be cancelled." });
  }
}
