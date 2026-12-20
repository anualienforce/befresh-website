"use client";

import { FirebaseError } from "firebase/app";
import { signInWithCustomToken, signInWithEmailAndPassword, signOut, type User } from "firebase/auth";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { site } from "@/config/site";
import { ApiError, callFunction } from "@/lib/api";
import { webAuth } from "@/lib/firebase";
import { inr, quote, type SeatPrices } from "@/lib/money";
import { payWithRazorpay } from "@/lib/razorpay";
import styles from "./Checkout.module.css";

type TxStatus = "opened" | "pending" | "processing" | "success" | "failed" | "cancelled" | "expired" | "needs_refund" | "refunded";

/** "add" buys new seats; "renew" extends seats the account already has. */
type Mode = "add" | "renew";

interface Opened {
  txId: string;
  status: TxStatus;
  reason: string | null;
  prices: SeatPrices;
  seatsLeft: { windows: number; android: number };
  /** The least this order must contain: 1 of each kind the account does not hold yet, otherwise none. */
  minSeats: { windows: number; android: number };
  /** Seats due for renewal, and when each ends (the ones renewed first come first). */
  renewable: { windows: number; android: number; seats: { deviceType: "windows" | "android"; endsAt: string }[] };
  maskedEmail: string | null;
  /** Set for a courier payment, which has none of the seat fields above. */
  courier?: CourierCharge;
  /** Set for a CHA fee, which the app alone can start. */
  cha?: { code: string; amountPaise: number };
}

interface CourierCharge {
  /** The amount set for this account; null when the person types it. */
  amountPaise: number | null;
  minPaise: number;
  maxPaise: number;
}

interface OrderReply {
  orderId: string;
  amountPaise: number;
  currency: string;
  keyId: string;
}

/** The first choice shown: the required minimum, or one seat of the kind that still has room. */
function startingSeats(o: Opened) {
  const { minSeats: min, seatsLeft: left } = o;
  if (min.windows + min.android > 0) return min;
  return left.windows > 0 ? { windows: 1, android: 0 } : { windows: 0, android: 1 };
}

function seatDescription(mode: Mode, windows: number, android: number): string {
  const parts = [];
  if (windows > 0) parts.push(`${windows} Windows`);
  if (android > 0) parts.push(`${android} Android`);
  const what = `${parts.join(" + ")} seat${windows + android > 1 ? "s" : ""}`;
  return mode === "renew" ? `Renew ${what}, 1 year` : `${what}, 1 year`;
}

const endDate = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });

type Outcome = "success" | "failed" | "cancelled" | "expired" | "needs_refund" | "refunded" | "slow";
type Stage = "signin" | "code" | "loading" | "choose" | "confirming" | "done";

const TRACE = /^[A-Za-z0-9_-]{8,40}$/;
const POLL_MS = 4000;
const CONFIRM_GIVE_UP_MS = 90_000;

function signInMessage(e: unknown): string {
  if (e instanceof FirebaseError) {
    if (e.code === "auth/too-many-requests") return "Too many attempts. Wait a few minutes and try again.";
    if (e.code === "auth/network-request-failed") return "Cannot reach the server. Check your internet connection.";
    if (e.code === "auth/user-disabled") return "This account is disabled. Write to us for help.";
    return "Wrong email or password.";
  }
  return e instanceof ApiError ? e.message : "Could not sign in. Please try again.";
}

export default function CheckoutFlow() {
  const params = useSearchParams();
  const fromApp = params.get("src") === "windows";
  // A CHA fee is only ever started by the app's link: nothing on the website offers it.
  const [cha] = useState(() => (params.get("for") === "cha" ? { code: params.get("r") ?? "", chaUid: params.get("c") ?? "" } : null));
  // The app's links already say what is being paid; someone who came to the website picks here.
  const canSwitch = !params.get("src") && !cha;
  const [courier, setCourier] = useState(() => params.get("for") === "courier");

  // One id for this payment from the first tap in the app: it is the key of the payment record and
  // appears in every server log line, so a problem can be traced end to end.
  // (This part of the page is drawn in the browser only, so a random id here cannot differ from the server's.)
  const [traceId, setTraceId] = useState(() => {
    const given = params.get("t");
    return given && TRACE.test(given) ? given : crypto.randomUUID();
  });

  const user = useRef<User | null>(null);
  const signInStarted = useRef(false);
  const [stage, setStage] = useState<Stage>("loading");
  const [signedIn, setSignedIn] = useState(false);
  const [maskedEmail, setMaskedEmail] = useState<string | null>(null);
  const [resendIn, setResendIn] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [errorTrace, setErrorTrace] = useState<string | null>(null);
  const [opened, setOpened] = useState<Opened | null>(null);
  const [mode, setMode] = useState<Mode>("add");
  const [windows, setWindows] = useState(1);
  const [android, setAndroid] = useState(1);
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [failReason, setFailReason] = useState<string | null>(null);
  const [typed, setTyped] = useState("");
  const confirmStarted = useRef(0);

  const api = useCallback(
    async <T,>(name: string, body: object): Promise<T> => {
      const token = await user.current?.getIdToken();
      return callFunction<T>(name, body, { token, traceId });
    },
    [traceId],
  );

  const fail = (e: unknown) => {
    setError(e instanceof Error ? e.message : "Something went wrong. Please try again.");
    setErrorTrace(e instanceof ApiError ? e.traceId : null);
  };

  const run = async (work: () => Promise<void>) => {
    setBusy(true);
    setError(null);
    setErrorTrace(null);
    try {
      await work();
    } catch (e) {
      fail(e);
    } finally {
      setBusy(false);
    }
  };

  const finish = (kind: Outcome, reason: string | null = null) => {
    setOutcome(kind);
    setFailReason(reason);
    setStage("done");
  };

  const applyStatus = useCallback((status: TxStatus, reason: string | null) => {
    if (status === "success") finish("success");
    else if (status === "cancelled") finish("cancelled");
    else if (status === "expired") finish("expired");
    else if (status === "needs_refund") finish("needs_refund");
    else if (status === "refunded") finish("refunded");
    else if (status === "failed") finish("failed", reason);
  }, []);

  // While a payment is open, keep asking where it stands: the app may cancel it, or the payment
  // may be confirmed by the server a moment after the window closed.
  useEffect(() => {
    if ((stage !== "choose" && stage !== "confirming") || !opened) return;
    const timer = setInterval(async () => {
      if (stage === "confirming" && Date.now() - confirmStarted.current > CONFIRM_GIVE_UP_MS) {
        finish("slow");
        return;
      }
      try {
        const r = await api<{ status: TxStatus; reason: string | null }>("getTransaction", { txId: opened.txId });
        // A failed attempt while choosing is not the end: the person can try again.
        if (stage === "choose" && r.status === "failed") return;
        applyStatus(r.status, r.reason);
      } catch {
        // A missed check is fine; the next one tries again.
      }
    }, POLL_MS);
    return () => clearInterval(timer);
  }, [stage, opened, api, applyStatus]);

  /** Which seats the steppers start with. Renewing starts with every seat that is due. */
  const choose = (next: Mode, o: Opened) => {
    const start = next === "renew" ? o.renewable : startingSeats(o);
    setMode(next);
    setWindows(start.windows);
    setAndroid(start.android);
  };

  /** Starts (or finds) this payment on the server. */
  const openPayment = async (id: string = traceId, forCourier: boolean = courier) => {
    setStage("loading");
    const purpose = cha ? { purpose: "cha", ...cha } : forCourier ? { purpose: "courier" } : {};
    const r = await api<Opened>("openCheckout", { traceId: id, src: fromApp ? "windows" : "web", ...purpose });
    setOpened(r);
    if (r.status === "processing") {
      confirmStarted.current = Date.now();
      setStage("confirming");
    } else if (r.status === "opened" || r.status === "pending" || r.status === "failed") {
      if (!r.courier && !r.cha) choose(r.renewable.windows + r.renewable.android > 0 ? "renew" : "add", r);
      setStage("choose");
    } else {
      applyStatus(r.status, r.reason);
    }
  };

  /** Seats or courier. Each is its own payment, so the unpaid one is dropped and a new one opened. */
  const switchTo = (next: boolean) =>
    run(async () => {
      setStage("loading"); // first, so the status check does not report the dropped payment
      if (opened) {
        // A payment that cannot be cancelled any more is left as it is; it times out by itself.
        await api("cancelTransaction", { txId: opened.txId }).catch(() => {});
        setOpened(null);
      }
      const id = crypto.randomUUID();
      setTraceId(id);
      setCourier(next);
      setTyped("");
      await openPayment(id, next);
    });

  useEffect(() => {
    if (resendIn <= 0) return;
    const t = setTimeout(() => setResendIn((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [resendIn]);

  /**
   * Signs in with the one-time ticket the Windows app put after `#`. Without one, the login this tab
   * already has is used (a reloaded page), otherwise the person signs in with the form.
   */
  const start = async () => {
    const ticket = new URLSearchParams(window.location.hash.slice(1));
    const uid = ticket.get("u");
    const code = ticket.get("k");
    // Out of the address bar and the history at once: it is used up and nobody needs to see it.
    if (window.location.hash) window.history.replaceState(null, "", window.location.pathname + window.location.search);

    const auth = webAuth();
    try {
      if (uid && code) {
        const { token } = await callFunction<{ token: string }>("redeemWebTicket", { uid, code }, { traceId });
        user.current = (await signInWithCustomToken(auth, token)).user;
      } else {
        await auth.authStateReady();
        user.current = auth.currentUser;
      }
      if (!user.current) {
        setStage("signin");
        return;
      }
      setSignedIn(true);
      await openPayment();
    } catch (e) {
      // A used or expired ticket, or a login that never entered the code: the form takes over.
      if (e instanceof ApiError && e.status === 403) {
        await signOut(auth);
        user.current = null;
        setSignedIn(false);
        setStage("signin");
        if (uid && code) throw new Error("That sign-in link has expired. Sign in here instead.");
        return;
      }
      throw e;
    }
  };

  useEffect(() => {
    // Once: the ticket works a single time.
    if (signInStarted.current) return;
    signInStarted.current = true;
    void run(start);
  });

  const sendCode = async () => {
    const r = await api<{ maskedEmail: string; resendInSeconds: number }>("sendOtp", {});
    setMaskedEmail(r.maskedEmail);
    setResendIn(r.resendInSeconds);
    setStage("code");
  };

  const onSignIn = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    void run(async () => {
      try {
        const cred = await signInWithEmailAndPassword(webAuth(), String(form.get("email")).trim(), String(form.get("password")));
        user.current = cred.user;
      } catch (err) {
        throw new Error(signInMessage(err));
      }
      await sendCode();
    });
  };

  const onCode = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const code = String(new FormData(e.currentTarget).get("code")).trim();
    void run(async () => {
      await api("verifyOtp", { code });
      await user.current?.getIdToken(true); // the login now carries the "code entered" stamp
      setSignedIn(true);
      await openPayment();
    });
  };

  /** Opens the payment window for an order, then has the server confirm the payment. */
  const payOrder = async (txId: string, order: OrderReply, description: string) => {
      const result = await payWithRazorpay({
        key: order.keyId,
        order_id: order.orderId,
        amount: order.amountPaise,
        currency: order.currency,
        name: site.name,
        description,
        prefill: { email: user.current?.email ?? undefined },
        theme: { color: "#023ca3" },
      });
      if (!result) return; // the window was closed: nothing to confirm, the person can pay again

      confirmStarted.current = Date.now();
      setStage("confirming");
      const r = await api<{ status: TxStatus }>("verifyPayment", {
        txId,
        orderId: result.razorpay_order_id,
        paymentId: result.razorpay_payment_id,
        signature: result.razorpay_signature,
      });
      applyStatus(r.status, null);
  };

  const onPay = () =>
    run(async () => {
      if (!opened) return;
      const order = await api<OrderReply>("createSeatOrder", { txId: opened.txId, windows, android, kind: mode === "renew" ? "renew" : "new" });
      await payOrder(opened.txId, order, seatDescription(mode, windows, android));
    });

  const onPayCourier = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void run(async () => {
      if (!opened) return;
      const order = await api<OrderReply>("createCourierOrder", { txId: opened.txId, amountPaise: Math.round(Number(typed) * 100) });
      await payOrder(opened.txId, order, "Courier delivery");
    });
  };

  const onPayCha = () =>
    run(async () => {
      if (!opened) return;
      const order = await api<OrderReply>("createChaOrder", { txId: opened.txId });
      await payOrder(opened.txId, order, `CHA fee, request ${opened.cha?.code}`);
    });

  const onCancel = () =>
    run(async () => {
      if (!opened) return;
      await api("cancelTransaction", { txId: opened.txId });
      finish("cancelled");
    });

  const onSignOut = async () => {
    await signOut(webAuth());
    user.current = null;
    setOpened(null);
    setOutcome(null);
    setError(null);
    setSignedIn(false);
    setStage("signin");
  };

  const errorBox = error && (
    <p className={styles.error} role="alert">
      {error}
      {errorTrace && <span className={styles.ref}> Reference: {errorTrace}</span>}
    </p>
  );

  const purposeSwitch = canSwitch && (
    <div className={styles.modes} role="group" aria-label="What to pay for">
      <button type="button" aria-pressed={!courier} disabled={busy || !courier} onClick={() => switchTo(false)}>
        Seats
      </button>
      <button type="button" aria-pressed={courier} disabled={busy || courier} onClick={() => switchTo(true)}>
        Courier
      </button>
    </div>
  );

  if (stage === "signin") {
    return (
      <form key="signin" className={styles.card} onSubmit={onSignIn}>
        <h2 className={styles.title}>Sign in to continue</h2>
        <p className={styles.text}>Use the email and password of your Pomario account. New accounts are made in the app.</p>
        <label className={styles.field}>
          Email
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label className={styles.field}>
          Password
          <input name="password" type="password" autoComplete="current-password" required />
        </label>
        {errorBox}
        <button type="submit" className="btn btn-primary" disabled={busy}>
          {busy ? "Signing in…" : "Sign in"}
        </button>
      </form>
    );
  }

  if (stage === "code") {
    return (
      <form key="code" className={styles.card} onSubmit={onCode}>
        <h2 className={styles.title}>Enter the code we emailed you</h2>
        <p className={styles.text}>
          We sent a 6-digit code to <strong>{maskedEmail}</strong>. It works for 10 minutes.
        </p>
        <label className={styles.field}>
          Code
          <input name="code" inputMode="numeric" autoComplete="one-time-code" pattern="\d{6}" maxLength={6} required className={styles.code} />
        </label>
        {errorBox}
        <button type="submit" className="btn btn-primary" disabled={busy}>
          {busy ? "Checking…" : "Verify"}
        </button>
        <div className={styles.links}>
          <button type="button" className={styles.link} disabled={busy || resendIn > 0} onClick={() => run(sendCode)}>
            {resendIn > 0 ? `Send a new code in ${resendIn}s` : "Send a new code"}
          </button>
          <button type="button" className={styles.link} onClick={onSignOut}>
            Use another account
          </button>
        </div>
      </form>
    );
  }

  if (stage === "loading") {
    return (
      <div className={styles.card} role="status">
        {error && signedIn && purposeSwitch}
        <p className={styles.text}>{error ? "We could not get your checkout ready." : "Getting your checkout ready…"}</p>
        {errorBox}
        {error && signedIn && (
          <button type="button" className="btn btn-primary" disabled={busy} onClick={() => run(() => openPayment())}>
            Try again
          </button>
        )}
        {error && !signedIn && <p className={styles.text}>Refresh the page to try again.</p>}
      </div>
    );
  }

  if (stage === "confirming") {
    return (
      <div className={styles.card} role="status" aria-live="polite">
        <h2 className={styles.title}>Confirming your payment</h2>
        <p className={styles.text}>Please keep this page open. This usually takes a few seconds.</p>
        {errorBox}
      </div>
    );
  }

  if (stage === "done" && outcome) {
    return <Done outcome={outcome} courier={courier} cha={cha !== null} renewed={mode === "renew"} reason={failReason} reference={opened?.txId ?? traceId} onRetry={() => setStage("choose")} onSignOut={onSignOut} />;
  }

  if (!opened) return null;

  if (opened.cha) {
    return (
      <div className={styles.card}>
        <h2 className={styles.title}>Pay the CHA fee</h2>
        <p className={styles.text}>
          For custom request <strong>{opened.cha.code}</strong>. Signed in as <strong>{opened.maskedEmail}</strong>.{" "}
          <button type="button" className={styles.link} onClick={onSignOut}>
            Not you?
          </button>
        </p>
        <p className={styles.text}>After payment, you and the CHA you chose see each other&apos;s name, company, email, phone number and address in the app.</p>
        <dl className={styles.summary}>
          <div className={styles.total}>
            <dt>Amount due</dt>
            <dd>{inr(opened.cha.amountPaise)}</dd>
          </div>
        </dl>
        {errorBox}
        <button type="button" className="btn btn-primary" disabled={busy} onClick={onPayCha}>
          {busy ? "Opening payment…" : `Pay ${inr(opened.cha.amountPaise)}`}
        </button>
        <div className={styles.links}>
          <button type="button" className={styles.link} disabled={busy} onClick={onCancel}>
            Cancel this payment
          </button>
        </div>
      </div>
    );
  }

  if (opened.courier) {
    const { amountPaise, minPaise, maxPaise } = opened.courier;
    return (
      <form key="courier" className={styles.card} onSubmit={onPayCourier}>
        {purposeSwitch}
        <h2 className={styles.title}>Pay for your courier</h2>
        <p className={styles.text}>
          Signed in as <strong>{opened.maskedEmail}</strong>.{" "}
          <button type="button" className={styles.link} onClick={onSignOut}>
            Not you?
          </button>
        </p>
        {amountPaise === null ? (
          <>
            <p className={styles.text}>Enter the amount we confirmed with you for this delivery.</p>
            <label className={styles.field}>
              Amount (₹)
              <input
                type="number"
                inputMode="decimal"
                min={minPaise / 100}
                max={maxPaise / 100}
                step="0.01"
                required
                value={typed}
                onChange={(e) => setTyped(e.target.value)}
              />
            </label>
          </>
        ) : (
          <dl className={styles.summary}>
            <div className={styles.total}>
              <dt>Amount due</dt>
              <dd>{inr(amountPaise)}</dd>
            </div>
          </dl>
        )}
        {errorBox}
        <button type="submit" className="btn btn-primary" disabled={busy}>
          {busy ? "Opening payment…" : amountPaise === null ? "Pay" : `Pay ${inr(amountPaise)}`}
        </button>
        <div className={styles.links}>
          <button type="button" className={styles.link} disabled={busy} onClick={onCancel}>
            Cancel this payment
          </button>
        </div>
      </form>
    );
  }

  const { prices, seatsLeft, minSeats, renewable } = opened;
  const q = quote(prices, windows, android);
  const addOn = minSeats.windows + minSeats.android === 0;
  const renewing = mode === "renew";
  const canAdd = seatsLeft.windows + seatsLeft.android > 0;
  const canRenew = renewable.windows + renewable.android > 0;
  const year = Math.round(prices.seatDays / 365) === 1 ? "one year" : `${prices.seatDays} days`;
  const min = renewing ? { windows: 0, android: 0 } : minSeats;
  const max = renewing ? renewable : seatsLeft;
  const now = new Date();
  return (
    <div className={styles.card}>
      {purposeSwitch}
      <h2 className={styles.title}>{renewing ? "Renew your seats" : "Choose your seats"}</h2>
      <p className={styles.text}>
        Signed in as <strong>{opened.maskedEmail}</strong>.{" "}
        <button type="button" className={styles.link} onClick={onSignOut}>
          Not you?
        </button>
      </p>

      {canAdd && canRenew && (
        <div className={styles.modes} role="group" aria-label="What to buy">
          <button type="button" aria-pressed={renewing} disabled={busy} onClick={() => choose("renew", opened)}>
            Renew seats
          </button>
          <button type="button" aria-pressed={!renewing} disabled={busy} onClick={() => choose("add", opened)}>
            Add seats
          </button>
        </div>
      )}

      <p className={styles.text}>
        {renewing
          ? `Each renewal adds ${year} after the current end date, or from today if the seat has ended.`
          : `Each seat is one device for ${year}. ${
              addOn
                ? "Your account already has a Windows and an Android seat. Add more seats below."
                : "Your account needs at least one Windows seat and one Android seat."
            }`}
      </p>

      {renewing && (
        <ul className={styles.seats}>
          {renewable.seats.map((seat, i) => (
            <li key={i}>
              {seat.deviceType === "windows" ? "Windows" : "Android"} seat, {new Date(seat.endsAt) > now ? "ends" : "ended"}{" "}
              {endDate.format(new Date(seat.endsAt))}
            </li>
          ))}
        </ul>
      )}

      {max.windows > 0 && (
        <Stepper label="Windows seats" price={prices.windowsSeatPaise} value={windows} min={min.windows} max={max.windows} onChange={setWindows} />
      )}
      {max.android > 0 && (
        <Stepper label="Android seats" price={prices.androidSeatPaise} value={android} min={min.android} max={max.android} onChange={setAndroid} />
      )}

      <dl className={styles.summary}>
        <div>
          <dt>Windows, {windows} × {inr(prices.windowsSeatPaise)}</dt>
          <dd>{inr(q.windowsPaise)}</dd>
        </div>
        <div>
          <dt>Android, {android} × {inr(prices.androidSeatPaise)}</dt>
          <dd>{inr(q.androidPaise)}</dd>
        </div>
        {q.discountPaise > 0 && (
          <div>
            <dt>Rounding</dt>
            <dd>−{inr(q.discountPaise)}</dd>
          </div>
        )}
        <div className={styles.total}>
          <dt>Total</dt>
          <dd>{inr(q.totalPaise)}</dd>
        </div>
      </dl>

      {errorBox}
      <button type="button" className="btn btn-primary" disabled={busy || windows + android < 1} onClick={onPay}>
        {busy ? "Opening payment…" : windows + android < 1 ? "Choose at least one seat" : `Pay ${inr(q.totalPaise)}`}
      </button>
      <div className={styles.links}>
        <button type="button" className={styles.link} disabled={busy} onClick={onCancel}>
          Cancel this payment
        </button>
      </div>
    </div>
  );
}

function Stepper(props: { label: string; price: number; value: number; min: number; max: number; onChange: (n: number) => void }) {
  const { label, price, value, min, max, onChange } = props;
  return (
    <div className={styles.stepper}>
      <div>
        <div className={styles.stepLabel}>{label}</div>
        <div className={styles.stepNote}>
          {inr(price)} each, up to {max} here
        </div>
      </div>
      <div className={styles.stepControls}>
        <button type="button" aria-label={`Fewer ${label}`} disabled={value <= min} onClick={() => onChange(value - 1)}>
          −
        </button>
        <output aria-live="polite">{value}</output>
        <button type="button" aria-label={`More ${label}`} disabled={value >= max} onClick={() => onChange(value + 1)}>
          +
        </button>
      </div>
    </div>
  );
}

const messages: Record<Outcome, { title: string; text: string }> = {
  success: {
    title: "Payment received",
    text: "Your seats are added to your account. Go back to the Pomario app: it updates by itself.",
  },
  failed: { title: "The payment did not go through", text: "Nothing was charged. You can try again." },
  cancelled: { title: "Payment cancelled", text: "Nothing was charged. To start again, tap Subscribe in the app or Buy now on the pricing page." },
  expired: { title: "This payment timed out", text: "Nothing was charged. Start again with Subscribe in the app or Buy now on the pricing page." },
  needs_refund: {
    title: "We could not add the seats",
    text: `Your payment was received but the seats could not be added or renewed. We will refund you. Write to ${site.email} with the reference below if you do not hear from us.`,
  },
  refunded: { title: "This payment was refunded", text: "The money was returned and the seats it bought were removed." },
  slow: {
    title: "We are still confirming your payment",
    text: `You can close this page. The Pomario app shows the result as soon as it is confirmed. If nothing changes in a few minutes, write to ${site.email} with the reference below.`,
  },
};

/** Where a courier payment's result reads differently from a seat purchase's. */
const courierMessages: Partial<Record<Outcome, { title: string; text: string }>> = {
  success: { title: "Payment received", text: "Your courier payment is recorded. Thank you." },
  cancelled: { title: "Payment cancelled", text: "Nothing was charged." },
  expired: { title: "This payment timed out", text: "Nothing was charged. Please start again." },
};

/** The same for a CHA fee. */
const chaMessages: Partial<Record<Outcome, { title: string; text: string }>> = {
  success: { title: "Payment received", text: "Go back to the Pomario app and open your request to see your CHA's contact details." },
  cancelled: { title: "Payment cancelled", text: "Nothing was charged." },
  expired: { title: "This payment timed out", text: "Nothing was charged. Start again from your request in the app." },
  needs_refund: {
    title: "This offer could not be taken",
    text: `Your payment was received but the offer was no longer available. We will refund you. Write to ${site.email} with the reference below if you do not hear from us.`,
  },
  refunded: { title: "This payment was refunded", text: "The money was returned." },
};

function Done(props: { outcome: Outcome; courier: boolean; cha: boolean; renewed: boolean; reason: string | null; reference: string; onRetry: () => void; onSignOut: () => void }) {
  const m =
    (props.courier && courierMessages[props.outcome]) ||
    (props.cha && chaMessages[props.outcome]) ||
    (props.outcome === "success" && props.renewed
      ? { title: "Payment received", text: "Your seats are renewed. Go back to the Pomario app: it updates by itself." }
      : messages[props.outcome]);
  return (
    <div className={styles.card} role="status" aria-live="polite">
      <h2 className={styles.title}>{m.title}</h2>
      <p className={styles.text}>{m.text}</p>
      {props.outcome === "failed" && props.reason && <p className={styles.text}>Reason: {props.reason}</p>}
      <p className={`mono ${styles.ref}`}>Reference: {props.reference}</p>
      {props.outcome === "failed" && (
        <button type="button" className="btn btn-primary" onClick={props.onRetry}>
          Try again
        </button>
      )}
      <div className={styles.links}>
        <button type="button" className={styles.link} onClick={props.onSignOut}>
          Sign out
        </button>
      </div>
    </div>
  );
}
