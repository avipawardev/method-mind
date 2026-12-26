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
  billingPaymentIds?: string[];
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
  const next: BillingState = {
    ...billing,
    status: fetched.data.status ?? billing.status,
    cancelAtEnd: fetched.data.status === "cancelled" ? true : billing.cancelAtEnd,
  };
  const db = await database();
  await db.collection<UserDoc>("users").updateOne({ _id: user._id, "billing.subscriptionId": billing.subscriptionId }, { $set: { "billing.status": next.status, "billing.cancelAtEnd": next.cancelAtEnd } });
  return (await db.collection<UserDoc>("users").findOne({ _id: user._id }))?.billing;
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
    const payment = await razorpay<CapturedPayment>("/payments/" + encodeURIComponent(paymentId), "GET");
    if (!payment.ok || payment.data.id !== paymentId || !isCapturedMonthlyPayment(payment.data)) {
      sendJson(res, 400, { error: "The ₹299 payment is not captured yet." }); return;
    }
    let billing: BillingState | null | undefined;
    if (subscriptionId) {
      const fetched = await razorpay<ProviderSubscription>("/subscriptions/" + encodeURIComponent(subscriptionId), "GET");
      if (!fetched.ok || fetched.data.id !== subscriptionId) {
        sendJson(res, 400, { error: "Subscription could not be verified." }); return;
      }
      billing = await reconcileSubscription(payment.data, fetched.data, user._id);
    } else {
      billing = await reconcileOrder(payment.data, orderId, user._id);
    }
    if (!billing) { sendJson(res, 400, { error: "That payment does not match this account." }); return; }
    sendJson(res, 200, { billing: publicBilling(billing) });
  } catch (error) {
    logError(error);
    sendJson(res, 503, { error: "Payment verification is temporarily unavailable. Please retry." });
  }
}


type CapturedPayment = { id?: string; status?: string; amount?: number; currency?: string; order_id?: string };
type ProviderOrder = { id?: string; amount?: number; currency?: string; receipt?: string; notes?: { userId?: string; plan?: string } };
type ProviderSubscription = { id?: string; status?: string; plan_id?: string; current_end?: number; paid_count?: number; notes?: { userId?: string; plan?: string } };

export function isCapturedMonthlyPayment(payment: CapturedPayment) {
  return typeof payment.id === "string" && /^pay_[A-Za-z0-9]+$/.test(payment.id)
    && payment.status === "captured" && payment.amount === AMOUNT_PAISE && payment.currency === "INR";
}
export function verifyWebhookSignature(raw: Buffer, signature: string, secret: string) {
  return /^[a-f0-9]{64}$/i.test(signature) && signaturesMatch(createHmac("sha256", secret).update(raw).digest("hex"), signature);
}

async function grantPayment(userId: ObjectId, paymentId: string, details: BillingState, end?: Date) {
  const db = await database();
  const users = db.collection<UserDoc>("users");
  const payments = db.collection<PaymentDoc>("payments");
  await payments.createIndex({ paymentId: 1 }, { unique: true });
  const prior = await payments.findOne({ paymentId });
  if (prior && !prior.userId.equals(userId)) throw new Error("Payment owner mismatch");
  if (!prior) {
    const now = new Date();
    const base = { $max: [{ $ifNull: ["$billing.paidUntil", now] }, now] };
    const paidUntil = end ? { $max: [{ $ifNull: ["$billing.paidUntil", end] }, end] } : { $add: [base, MONTH_MS] };
    // The receipt marker and entitlement change occur atomically on the same user.
    await users.updateOne(
      { _id: userId, billingPaymentIds: { $ne: paymentId }, "billing.lastPaymentId": { $ne: paymentId } },
      [{ $set: {
        billingPaymentIds: { $concatArrays: [{ $ifNull: ["$billingPaymentIds", []] }, [paymentId]] },
        billing: { $mergeObjects: ["$billing", details, { paidUntil, lastPaymentId: paymentId }] },
      } }],
    );
    await payments.updateOne({ paymentId }, { $setOnInsert: { paymentId, userId, amount: AMOUNT_PAISE, createdAt: now } }, { upsert: true });
  }
  return (await users.findOne({ _id: userId }))?.billing;
}
async function reconcileOrder(payment: CapturedPayment, orderId: string, expectedUser?: ObjectId) {
  if (!isCapturedMonthlyPayment(payment) || payment.order_id !== orderId) return null;
  const result = await razorpay<ProviderOrder>("/orders/" + encodeURIComponent(orderId), "GET");
  if (!result.ok) throw new Error("Could not retrieve payment order");
  const order = result.data;
  if (order.amount !== AMOUNT_PAISE || order.currency !== "INR" || order.notes?.plan !== PLAN_NAME ||
      !order.receipt?.startsWith("mm_") || !/^[a-f0-9]{24}$/i.test(order.notes?.userId ?? "")) return null;
  const userId = new ObjectId(order.notes!.userId!);
  if (expectedUser && !expectedUser.equals(userId)) return null;
  const user = await (await database()).collection<UserDoc>("users").findOne({ _id: userId });
  if (!user) return null;
  const recurring = user.billing?.mode === "subscription" && user.billing.status === "active" && !user.billing.cancelAtEnd;
  return grantPayment(userId, payment.id!, recurring
    ? { lastOrderId: orderId }
    : { mode: "order", status: "active", cancelAtEnd: false, lastOrderId: orderId });
}
async function reconcileSubscription(payment: CapturedPayment, subscription: ProviderSubscription, expectedUser?: ObjectId) {
  if (!isCapturedMonthlyPayment(payment) || !subscription.id || subscription.notes?.plan !== PLAN_NAME ||
      !/^[a-f0-9]{24}$/i.test(subscription.notes?.userId ?? "") ||
      !subscription.current_end || !subscription.paid_count || !subscription.plan_id) return null;
  const userId = new ObjectId(subscription.notes!.userId!);
  if (expectedUser && !expectedUser.equals(userId)) return null;
  const user = await (await database()).collection<UserDoc>("users").findOne({ _id: userId });
  if (!user || user.billing?.subscriptionId !== subscription.id || user.billing.planId !== subscription.plan_id) return null;
  return grantPayment(userId, payment.id!, {
    mode: "subscription", subscriptionId: subscription.id, planId: subscription.plan_id,
    status: subscription.status ?? "active", cancelAtEnd: subscription.status === "cancelled",
  }, new Date(subscription.current_end * 1000));
}

export async function razorpayWebhook(req: IncomingMessage, res: ServerResponse) {
  loadLocalEnv();
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!secret) { sendJson(res, 503, { error: "Webhook unavailable." }); return; }
  const signature = req.headers["x-razorpay-signature"];
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of req) {
    const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    size += buffer.length;
    if (size > 256_000) { sendJson(res, 413, { error: "Payload too large." }); return; }
    chunks.push(buffer);
  }
  const raw = Buffer.concat(chunks);
  if (typeof signature !== "string" || !verifyWebhookSignature(raw, signature, secret)) {
    sendJson(res, 401, { error: "Invalid webhook signature." }); return;
  }
  try {
    const event = JSON.parse(raw.toString("utf8")) as { event?: string; payload?: { payment?: { entity?: CapturedPayment }; subscription?: { entity?: ProviderSubscription } } };
    const payment = event.payload?.payment?.entity;
    const subscription = event.payload?.subscription?.entity;
    if (event.event === "payment.captured" && payment?.order_id) {
      await reconcileOrder(payment, payment.order_id);
    } else if (event.event === "subscription.charged" && payment && subscription) {
      await reconcileSubscription(payment, subscription);
    }
    sendJson(res, 200, { received: true });
  } catch (error) {
    logError(error);
    sendJson(res, 503, { error: "Webhook processing failed. Please retry." });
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
