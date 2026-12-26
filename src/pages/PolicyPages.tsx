import { useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../lib/auth";
import { AccountMenu } from "./HomePage";
import { BrainMark } from "./Marks";

export const CONTACT_EMAIL = "avipawar.dev@gmail.com";
export const SITE_URL = "https://method-mind.onrender.com";

export const plans = [
  {
    name: "Free",
    price: "₹0",
    detail: "These stay open without a subscription.",
    items: [
      "DSA sheet and its practice problems",
      "Aptitude chapters and checks",
      "Puzzles",
      "Streaks, marks, and ranking",
      "Practice pad",
      "Daily plan, daily challenge, and the weekly mock",
      "Company pattern pages",
      "First 4 Python lessons and their assignments",
      "First 4 JavaScript lessons",
      "First 4 algorithm lessons",
      "DSA sheet certificate",
      "Share progress",
    ],
  },
  {
    name: "Premium",
    price: "₹299 / month",
    detail: "Choose one-time access for 30 days or automatic monthly renewal. Courses are not sold separately.",
    items: [
      "Everything in the free plan",
      "Full Python course after the first 4 lessons",
      "Full JavaScript course after the first 4 lessons",
      "Full algorithms course after the first 4 lessons",
      "Assignments and practice for later lessons",
      "Python pad and JavaScript pad",
      "Company mocks and company coding sets",
      "Study plan and weak-topic practice",
      "Course certificates after a paid course is finished",
      "Weekly mentorship: one question each week, with a reply on the account",
      "Access stays on the account that subscribed",
    ],
  },
];

type Billing = {
  active: boolean;
  status: string;
  mode: string | null;
  paidUntil: string | null;
  cancelAtEnd: boolean;
};

type CheckoutStart = {
  keyId: string;
  mode: "subscription" | "order";
  subscriptionId?: string;
  orderId?: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  email: string;
  customerName: string;
  error?: string;
};

type RazorpayResult = {
  razorpay_payment_id: string;
  razorpay_order_id?: string;
  razorpay_subscription_id?: string;
  razorpay_signature: string;
};

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
      on?: (event: string, handler: (response: { error?: { description?: string } }) => void) => void;
    };
  }
}

function loadCheckout(): Promise<void> {
  if (window.Razorpay) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>("script[data-razorpay]");
    if (existing) {
      existing.addEventListener("load", () => resolve());
      existing.addEventListener("error", () => reject(new Error("Checkout could not be loaded.")));
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.dataset.razorpay = "1";
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Checkout could not be loaded."));
    document.body.appendChild(script);
  });
}

function SubscribeBox() {
  const auth = useAuth();
  const [billing, setBilling] = useState<Billing | null>(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!auth.user) {
      setBilling(null);
      return;
    }
    let stop = false;
    void fetch("/api/billing/status", { credentials: "same-origin" })
      .then(async (response) => {
        if (!response.ok) return;
        const body = (await response.json()) as { billing?: Billing };
        if (!stop && body.billing) setBilling(body.billing);
      })
      .catch(() => {});
    return () => {
      stop = true;
    };
  }, [auth.user]);

  async function subscribe(mode: "order" | "subscription") {
    setBusy(true);
    setMessage("");
    try {
      const response = await fetch("/api/billing/checkout", {
        method: "POST",
        credentials: "same-origin",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ mode }),
      });
      const started = (await response.json()) as CheckoutStart;
      if (!response.ok) {
        setMessage(started.error || "Checkout could not be started.");
        return;
      }
      if (started.mode !== mode) {
        setMessage("The selected payment option is unavailable. Please try again.");
        return;
      }
      await loadCheckout();
      if (!window.Razorpay) {
        setMessage("Checkout could not be loaded.");
        return;
      }
      await new Promise<void>((resolve) => {
        const checkout = new window.Razorpay!({
          key: started.keyId,
          name: started.name,
          description: started.description,
          ...(started.mode === "subscription"
            ? { subscription_id: started.subscriptionId }
            : { order_id: started.orderId, amount: started.amount, currency: started.currency }),
          prefill: { email: started.email, name: started.customerName },
          theme: { color: "#1f8a4c" },
          handler: (result: RazorpayResult) => {
            void fetch("/api/billing/verify", {
              method: "POST",
              credentials: "same-origin",
              headers: { "content-type": "application/json" },
              body: JSON.stringify(result),
            })
              .then(async (verified) => {
                const body = (await verified.json()) as { billing?: Billing; error?: string };
                if (!verified.ok) {
                  setMessage(body.error || "The payment could not be verified.");
                  return;
                }
                if (body.billing) setBilling(body.billing);
                setMessage("Payment received. Course access is on this account.");
              })
              .catch(() => setMessage("The payment was sent, but confirmation did not finish. Contact support with the payment reference."))
              .finally(() => resolve());
          },
          modal: { ondismiss: () => resolve() },
        });
        checkout.on?.("payment.failed", (failure) => {
          setMessage(failure.error?.description || "The payment did not go through.");
          resolve();
        });
        checkout.open();
      });
    } catch {
      setMessage("Checkout could not be started.");
    } finally {
      setBusy(false);
    }
  }

  async function cancel() {
    setBusy(true);
    setMessage("");
    try {
      const response = await fetch("/api/billing/cancel", {
        method: "POST",
        credentials: "same-origin",
        headers: { "content-type": "application/json" },
        body: "{}",
      });
      const body = (await response.json()) as { billing?: Billing; error?: string };
      if (!response.ok) {
        setMessage(body.error || "The subscription could not be cancelled.");
        return;
      }
      if (body.billing) setBilling(body.billing);
      setMessage("Cancellation is saved. Access continues until the paid month ends.");
    } catch {
      setMessage("The subscription could not be cancelled.");
    } finally {
      setBusy(false);
    }
  }

  if (!auth.ready) return <p className="muted">Checking your account…</p>;
  if (!auth.user) {
    return (
      <div className="subscribe-box">
        <Link to="/login?next=/pricing" className="btn-green">
          Sign in to subscribe
        </Link>
        <p className="muted">Sign in to subscribe. The free and premium lists stay on this page.</p>
      </div>
    );
  }
  if (billing?.active) {
    const until = billing.paidUntil ? new Date(billing.paidUntil).toLocaleDateString("en-IN") : "";
    return (
      <div className="subscribe-box">
        <p>
          This account has premium access{until ? ` until ${until}` : ""}.
          {billing.mode === "order" ? " This one-time payment will not renew automatically." : billing.cancelAtEnd ? " The subscription will not renew." : ""}
        </p>
        <Link to="/learn/mentorship" className="btn-green">
          Open weekly mentorship
        </Link>
        {billing.mode !== "subscription" || billing.cancelAtEnd ? null : (
          <button type="button" className="btn-ghost" disabled={busy} onClick={() => void cancel()}>
            Cancel subscription
          </button>
        )}
        {message ? <p role="status">{message}</p> : null}
      </div>
    );
  }
  return (
    <div className="subscribe-box">
      <button type="button" className="btn-green" disabled={busy} onClick={() => void subscribe("order")}>
        {busy ? "Opening checkout…" : "Pay ₹299 once"}
      </button>
      <p className="muted">30 days of premium access. No automatic renewal.</p>
      <button type="button" className="btn-ghost" disabled={busy} onClick={() => void subscribe("subscription")}>
        Auto-renew ₹299 / month
      </button>
      <p className="muted">Renews monthly until cancelled. Requires an eligible recurring payment method.</p>
      {message ? <p role="status">{message}</p> : null}
    </div>
  );
}

function PolicyLayout({ kicker, title, children }: { kicker: string; title: string; children: ReactNode }) {
  const auth = useAuth();
  const name = auth.user?.name.trim() || auth.user?.username || "You";
  return (
    <div className="policy-page">
      <header className="topbar">
        <Link to="/" className="brand">
          <span className="mark">
            <BrainMark />
          </span>
          MethodMind
        </Link>
        <nav className="top-links" aria-label="Company pages">
          <Link to="/about">About</Link>
          <Link to="/pricing">Pricing</Link>
          <Link to="/contact">Contact</Link>
          {auth.user ? <Link to="/learn/courses">Courses</Link> : null}
        </nav>
        <span className="spacer" />
        {!auth.ready ? (
          <span className="user-pill">…</span>
        ) : auth.user ? (
          <AccountMenu name={name} />
        ) : (
          <Link to="/login" className="user-pill">
            Sign in
          </Link>
        )}
      </header>
      <main className="wrap policy-main">
        <p className="kicker">{kicker}</p>
        <h1>{title}</h1>
        <div className="policy-copy">{children}</div>
      </main>
      <footer className="wrap site-footer">
        <div className="site-footer-card">
          <div className="site-footer-bar">
            <span>© {new Date().getFullYear()} MethodMind</span>
            <span className="policy-links">
              <Link to="/about">About</Link>
              <Link to="/contact">Contact</Link>
              <Link to="/pricing">Pricing</Link>
              <Link to="/terms">Terms</Link>
              <Link to="/privacy">Privacy</Link>
              <Link to="/refund">Refunds, delivery &amp; exchange</Link>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export function AboutPage() {
  return (
    <PolicyLayout kicker="About us" title="About MethodMind">
      <p>
        MethodMind is an online learning website at {SITE_URL}. It teaches one method at a time, then lets a student
        practice that method with questions and coding problems that run in the browser.
      </p>
      <p>
        The site is operated by Avinash Pawar. Students can study Python, JavaScript, algorithms, the DSA sheet,
        aptitude, and puzzles. The DSA sheet, aptitude, puzzles, streaks, and marks are free. Course access is sold
        as one monthly subscription, not as separate courses.
      </p>
      <h2>What we sell</h2>
      <p>
        MethodMind sells a monthly course subscription for ₹299. The DSA sheet, aptitude, puzzles, streaks, and marks
        are free services. Nothing is shipped. After a successful payment, subscription access is attached to the
        signed-in account that paid.
      </p>
      <h2>Who it is for</h2>
      <p>
        The courses are for learners who want a guided path through programming practice, including people preparing
        for interviews. A computer science degree is not required.
      </p>
      <p>
        Questions about the business or a purchase can be sent through the <Link to="/contact">contact page</Link>.
      </p>
    </PolicyLayout>
  );
}

export function ContactPage() {
  return (
    <PolicyLayout kicker="Contact us" title="Contact MethodMind">
      <p>Use these details for course, payment, refund, and account questions.</p>
      <ul>
        <li>
          Business name: MethodMind
        </li>
        <li>Operator: Avinash Pawar</li>
        <li>
          Email: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </li>
        <li>Website: {SITE_URL}</li>
        <li>Support hours: Monday to Saturday, 10:00 to 18:00 India Standard Time</li>
      </ul>
      <p>
        Signed-in students can also open Support from their account. Include the account email and, for a payment
        question, the Razorpay payment reference.
      </p>
      <p>We reply to payment and access questions within 2 business days.</p>
    </PolicyLayout>
  );
}

export function PricingPage() {
  return (
    <PolicyLayout kicker="Pricing" title="Free practice and the premium plan">
      <p>
        Start with the free rooms. Premium provides full courses, later lessons, and weekly mentorship. Pay ₹299 once
        for 30 days of access or choose an automatically renewing monthly subscription for ₹299 in Indian rupees.
        Courses are not sold separately. There is no shipping charge.
      </p>
      <div className="price-grid">
        {plans.map((plan) => (
          <article key={plan.name} className={plan.name === "Premium" ? "price-card premium-card" : "price-card"}>
            <span className={plan.name === "Premium" ? "plan-badge premium" : "plan-badge free"}>{plan.name}</span>
            <h2>{plan.name === "Premium" ? "Premium plan" : "Free plan"}</h2>
            <p className="price-amount">{plan.price}</p>
            <p>{plan.detail}</p>
            <ul>
              {plan.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {plan.name === "Premium" ? <SubscribeBox /> : (
              <Link to="/learn/free" className="btn-ghost price-start">
                Open free practice
              </Link>
            )}
          </article>
        ))}
      </div>
      <h2>How the subscription works</h2>
      <ol>
        <li>Sign in to the MethodMind account that should receive premium access.</li>
        <li>Choose a one-time ₹299 payment for 30 days or an automatically renewing ₹299 monthly subscription.</li>
        <li>Weekly mentorship is included while the subscription is active. One question can be sent each week.</li>
        <li>Automatic subscriptions renew each month until cancelled. One-time payments never renew automatically.</li>
        <li>Payments are processed by Razorpay. MethodMind does not store full card numbers.</li>
        <li>After the payment succeeds, premium access is added to that account for the paid month.</li>
      </ol>
      <p>
        See the <Link to="/refund">refund policy</Link> for cancellation and refund rules, and the{" "}
        <Link to="/terms">terms</Link> for account use.
      </p>
    </PolicyLayout>
  );
}

export function TermsPage() {
  return (
    <PolicyLayout kicker="Terms and conditions" title="Terms and conditions">
      <p>Last updated: 10 December 2026</p>
      <p>
        These terms apply to MethodMind at {SITE_URL}, operated by Avinash Pawar. By creating an account or starting
        a subscription, you agree to these terms.
      </p>
      <h2>Accounts</h2>
      <p>
        You need an account to keep progress and to use a paid subscription. Keep your login details private. You
        are responsible for activity on your account.
      </p>
      <h2>Subscription and payment</h2>
      <p>
        The DSA sheet, aptitude, puzzles, streaks, and marks are free. Premium is one monthly
        subscription for ₹299, including the full courses and weekly mentorship. Courses are not sold separately. The price on the pricing page is the amount charged,
        in Indian rupees. Payment is collected through Razorpay. Customers may choose a one-time payment for 30 days
        (no automatic renewal) or a monthly subscription that renews until cancelled. Access belongs to the
        account that paid and may not be shared or resold.
      </p>
      <h2>Access</h2>
      <p>
        After a successful payment, course access is added to that account for the paid month. If access does not
        appear, contact us with the payment reference and we will check the payment.
      </p>
      <h2>Acceptable use</h2>
      <p>
        Do not copy course material for resale, attack the site, or use another person’s account. We may suspend an
        account that breaks these terms.
      </p>
      <h2>Refunds</h2>
      <p>
        Refunds follow the <Link to="/refund">refund and cancellation policy</Link>.
      </p>
      <h2>Contact</h2>
      <p>
        Questions about these terms can be sent to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    </PolicyLayout>
  );
}

export function PrivacyPage() {
  return (
    <PolicyLayout kicker="Privacy policy" title="Privacy policy">
      <p>Last updated: 10 December 2026</p>
      <p>
        MethodMind collects only what the learning account and a purchase need. This policy explains what is stored
        and why.
      </p>
      <h2>Information we collect</h2>
      <ul>
        <li>Account details, such as name, email address, and sign-in method.</li>
        <li>Learning progress, including solved problems, notes, flags, drafts, streaks, and marks.</li>
        <li>Support messages you send from your account.</li>
        <li>Subscription records, such as the plan, amount, renewal status, payment status, and payment reference.</li>
      </ul>
      <h2>Payments</h2>
      <p>
        Card, UPI, and other payment details are entered on Razorpay’s checkout. MethodMind does not store full card
        numbers, CVV, or UPI PINs. We keep the payment reference and status so we can grant access and handle refunds.
      </p>
      <h2>How we use information</h2>
      <p>
        We use account and progress data to run the platform, show your marks, answer support requests, and provide
        the course access you have paid for. We do not sell personal information.
      </p>
      <h2>Sharing</h2>
      <p>
        Payment information is shared with Razorpay to process the payment. Hosting and database providers process
        data only to run the website. We may share information if the law requires it.
      </p>
      <h2>Retention</h2>
      <p>
        Account and progress data stay while the account is open. Subscription records are kept as needed for access,
        refunds, and accounting.
      </p>
      <h2>Your choices</h2>
      <p>
        You can ask to see or correct account details, or ask for the account to be closed, by writing to{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    </PolicyLayout>
  );
}

export function RefundPage() {
  return (
    <PolicyLayout kicker="Payment policies" title="Refund, cancellation, shipping and exchange policy">
      <p>Last updated: 10 December 2026</p>
      <p>
        The DSA sheet, aptitude, puzzles, streaks, and marks are free. Course access is a monthly subscription for
        ₹299. One-time payments provide 30 days of access without renewal. Recurring subscriptions renew monthly unless cancelled.
        There is no physical product or shipping. Refunds are handled under the rules below.
      </p>
      <h2>Shipping and exchange (digital delivery)</h2>
      <p>All MethodMind courses and mentorship are delivered digitally through the signed-in account. Premium access is added after a successful verified payment. No physical goods are shipped, no shipping fee is charged, and physical exchanges do not apply. If paid access is not available, contact us with your payment reference so we can resolve the issue or apply the refund policy below.</p>
      <h2>Before payment</h2>
      <p>You can leave checkout before paying. No charge is made until the payment is completed.</p>
      <h2>Cancelling the subscription</h2>
      <p>
        You can cancel an automatically renewing monthly subscription at any time from the <Link to="/pricing">pricing page</Link> while
        signed in, or by emailing us from the account email. Cancellation stops the next renewal. Access continues
        until the end of the paid period. One-time payments expire after 30 days with no further charge.
      </p>
      <h2>Refund window</h2>
      <p>
        You can request a refund within 7 days of a monthly charge if the paid courses have not been substantially
        used during that paid month. Substantial use means completing more than two lessons or assignments after that
        charge.
      </p>
      <h2>When a refund is given</h2>
      <ul>
        <li>The same subscription month was charged more than once.</li>
        <li>Payment succeeded but subscription access was not added, and we cannot add it.</li>
        <li>The request is within 7 days of the charge and the paid courses have not been substantially used.</li>
      </ul>
      <h2>When a refund is not given</h2>
      <p>
        A refund is not given after the 7-day window, or after substantial use, except where a payment was duplicated
        or access could not be provided. Cancelling stops future charges and does not refund a month that has already
        started, unless one of the refund conditions above applies.
      </p>
      <h2>How to ask</h2>
      <p>
        Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> from the account email. Include the payment
        reference, and say whether you want to cancel, request a refund, or both. We review the request within 2
        business days.
      </p>
      <h2>How the refund is paid</h2>
      <p>
        Approved refunds are returned through Razorpay to the original payment method. Bank or card processing time
        is set by the payment provider, and usually takes 5 to 7 business days after approval.
      </p>
      <h2>Cancellation of access</h2>
      <p>
        If a refund is approved, course access for that charge is removed from the account. After a cancellation,
        access ends when the paid month ends. The free DSA sheet, aptitude, puzzles, streaks, and marks stay
        available.
      </p>
    </PolicyLayout>
  );
}
