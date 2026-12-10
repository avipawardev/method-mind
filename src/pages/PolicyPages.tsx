import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { BrainMark } from "./Marks";

export const CONTACT_EMAIL = "avipawar.dev@gmail.com";
export const SITE_URL = "https://method-mind.onrender.com";

export const plans = [
  {
    name: "MethodMind monthly",
    price: "₹299 / month",
    detail: "One monthly subscription for the whole platform. Courses are not sold separately.",
    items: [
      "Python, JavaScript, algorithms, and the DSA sheet",
      "Aptitude, puzzles, streaks, and marks",
      "Access stays on the account that subscribed",
      "Digital access, no shipping",
    ],
  },
];

function PolicyLayout({ kicker, title, children }: { kicker: string; title: string; children: ReactNode }) {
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
        </nav>
        <span className="spacer" />
        <Link to="/login" className="user-pill">
          Sign in
        </Link>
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
              <Link to="/refund">Refunds</Link>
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
        aptitude, and puzzles. Access to the platform is sold as one monthly subscription, not as separate courses.
      </p>
      <h2>What we sell</h2>
      <p>
        MethodMind sells a monthly platform subscription for ₹299. Nothing is shipped. After a successful payment,
        subscription access is attached to the signed-in account that paid.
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
    <PolicyLayout kicker="Pricing" title="Platform pricing">
      <p>
        MethodMind uses one monthly subscription for the whole platform. The price is ₹299 per month, in Indian
        rupees, and that is the amount charged at checkout. Courses are not sold separately. There is no shipping
        charge.
      </p>
      <div className="price-grid">
        {plans.map((plan) => (
          <article key={plan.name} className="price-card">
            <h2>{plan.name}</h2>
            <p className="price-amount">{plan.price}</p>
            <p>{plan.detail}</p>
            <ul>
              {plan.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <h2>How the subscription works</h2>
      <ol>
        <li>Sign in to the MethodMind account that should receive platform access.</li>
        <li>Subscribe for ₹299 for one month of access to the platform.</li>
        <li>The subscription renews each month until it is cancelled.</li>
        <li>Payments are processed by Razorpay. MethodMind does not store full card numbers.</li>
        <li>After the payment succeeds, access is added to that account for the paid month.</li>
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
        MethodMind is sold as one monthly platform subscription for ₹299. Courses are not sold separately. The price
        on the pricing page is the amount charged, in Indian rupees. Payment is collected through Razorpay. The
        subscription renews each month until it is cancelled. A subscription belongs to the account that paid and may
        not be shared or resold.
      </p>
      <h2>Access</h2>
      <p>
        After a successful payment, subscription access is added to that account for the paid month. If access does
        not appear, contact us with the payment reference and we will check the payment.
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
        the subscription access you have paid for. We do not sell personal information.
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
    <PolicyLayout kicker="Refund policy" title="Refund and cancellation policy">
      <p>Last updated: 10 December 2026</p>
      <p>
        MethodMind is a monthly platform subscription for ₹299. There is no physical product and no shipping, so
        cancellation means stopping future monthly charges or asking for a refund under the rules below.
      </p>
      <h2>Before payment</h2>
      <p>You can leave checkout before paying. No charge is made until the payment is completed.</p>
      <h2>Cancelling the subscription</h2>
      <p>
        You can cancel the monthly subscription at any time by emailing us from the account email. Cancellation stops
        the next renewal. Access continues until the end of the month that has already been paid.
      </p>
      <h2>Refund window</h2>
      <p>
        You can request a refund within 7 days of a monthly charge if the platform has not been substantially used
        during that paid month. Substantial use means completing more than two lessons or assignments after that
        charge.
      </p>
      <h2>When a refund is given</h2>
      <ul>
        <li>The same subscription month was charged more than once.</li>
        <li>Payment succeeded but subscription access was not added, and we cannot add it.</li>
        <li>The request is within 7 days of the charge and the platform has not been substantially used.</li>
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
        If a refund is approved, subscription access for that charge is removed from the account. After a
        cancellation, access ends when the paid month ends.
      </p>
    </PolicyLayout>
  );
}
