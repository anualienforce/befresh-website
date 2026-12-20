"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Reveal from "@/components/Reveal";
import { callFunction } from "@/lib/api";
import { inr, quote, type SeatPrices as Prices } from "@/lib/money";
import styles from "./SeatPrices.module.css";

/**
 * The seat prices, read from the server every time the page opens, so a price changed in the
 * database shows here at once. With `buy`, a button leads to the checkout.
 */
export default function SeatPrices({ buy = false }: { buy?: boolean }) {
  const [prices, setPrices] = useState<Prices | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let alive = true;
    callFunction<{ prices: Prices }>("getPricing", {}, { traceId: crypto.randomUUID() })
      .then((r) => alive && setPrices(r.prices))
      .catch(() => alive && setFailed(true));
    return () => {
      alive = false;
    };
  }, []);

  if (failed) {
    return <p className={styles.note}>Prices could not be loaded just now. Please refresh the page.</p>;
  }

  const years = prices ? (prices.seatDays === 365 ? "year" : `${prices.seatDays} days`) : "year";
  const start = prices ? quote(prices, 1, 1) : null;

  return (
    <div className={styles.wrap}>
      <div className={styles.grid}>
        <Reveal className={styles.slot}>
          <article className={styles.card}>
            <h3 className={styles.name}>Windows seat</h3>
            <p className={styles.audience}>One Windows computer signed in to your account.</p>
            <p className={styles.price}>
              <span className={styles.amount}>{prices ? inr(prices.windowsSeatPaise) : "…"}</span> / {years}
            </p>
            <p className={`mono ${styles.limit}`}>{prices ? `Up to ${prices.maxWindowsSeats} seats` : " "}</p>
          </article>
        </Reveal>
        <Reveal delay={160} className={styles.slot}>
          <article className={styles.card}>
            <h3 className={styles.name}>Android seat</h3>
            <p className={styles.audience}>One Android phone or tablet signed in to your account.</p>
            <p className={styles.price}>
              <span className={styles.amount}>{prices ? inr(prices.androidSeatPaise) : "…"}</span> / {years}
            </p>
            <p className={`mono ${styles.limit}`}>{prices ? `Up to ${prices.maxAndroidSeats} seats` : " "}</p>
          </article>
        </Reveal>
        <Reveal delay={320} className={styles.slot}>
          <article className={`${styles.card} ${styles.pair}`}>
            <h3 className={styles.name}>Desk and phone</h3>
            <p className={styles.audience}>One Windows seat and one Android seat together.</p>
            <p className={styles.price}>
              <span className={styles.amount}>{start ? inr(start.totalPaise) : "…"}</span> / {years}
            </p>
            <p className={`mono ${styles.limit}`}>Add more seats up to the limits</p>
          </article>
        </Reveal>
      </div>

      <div className={styles.buy}>
        {buy && (
          <Link href="/checkout" className="btn btn-primary">
            Buy now
          </Link>
        )}
        <p className={styles.note}>
          {buy ? "Sign in with your Pomario account to buy. New accounts are made in the app." : "Buy from the Pricing page with your Pomario account, or choose Subscribe in the app."}
        </p>
      </div>
    </div>
  );
}
