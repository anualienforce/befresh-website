"use client";

import { useEffect, useRef } from "react";
import { scrollProgress } from "./scrollProgress";
import styles from "./Everything.module.css";

// Taken from the app's own menus. "Importers" marks what distributor accounts do not get.
const groups = [
  {
    title: "Billing",
    text: "Make and review every bill.",
    items: ["Sale bills and purchase bills", "Credit and debit notes", "Fill a bill from an uploaded PDF", "Share bills as PDF"],
  },
  {
    title: "Money",
    text: "Who owes whom, at a glance.",
    items: ["Sales and purchase outstanding", "Payment In and Payment Out", "Sales and purchase ledgers", "Party statements"],
  },
  {
    title: "Stock and cold store",
    text: "What you hold and what it costs to hold it.",
    items: ["Inventory and lots on hand", "Cold storage rates by facility", "Inward, crossing and storage charges", "Cold bill charges from billing"],
  },
  {
    title: "Reports and tax",
    text: "The numbers your accountant asks for.",
    items: ["GSTR-1, GSTR-2 and GSTR-3B reports", "Profit and loss by container", "Day-wise and transaction reports", "Sales and purchase data by container"],
  },
  {
    title: "Arrivals",
    text: "For importers, before the ship docks.",
    items: ["Plan Arrival and Check Arrivals", "Landed Calculator", "Customs Duty", "Compare CHA quotes and pay online"],
  },
  {
    title: "Market",
    text: "Price with today in front of you.",
    items: ["Rates by fruit and location", "Seven-day price lines and top importers", "Sales, purchase, profit and rate charts", "Courier service contacts"],
  },
  {
    title: "Your data",
    text: "Bring it in and keep it with you.",
    items: ["Import from Excel", "Keep entries made offline, then sync", "Android and Windows on one account", "Money you lent and borrowed"],
  },
] as const;

/** Scrolling down slides the cards sideways. */
export default function Everything() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const root = section.current;
    const list = track.current;
    if (!root || !list) return;
    // The same condition as the pinned layout in the stylesheet.
    const pinned = window.matchMedia("(min-width: 901px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)");
    let distance = 0;

    const move = () => {
      list.style.transform = pinned.matches ? `translateX(${-distance * scrollProgress(root)}px)` : "";
    };
    const measure = () => {
      distance = Math.max(list.scrollWidth - list.parentElement!.clientWidth, 0);
      root.style.height = pinned.matches ? `${distance + window.innerHeight}px` : "";
      move();
    };

    measure();
    window.addEventListener("scroll", move, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("scroll", move);
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <section ref={section} id="everything" className={styles.section}>
      <div className={styles.sticky}>
        <div className="container">
          <p className="tag">Everything in the app</p>
          <h2 className={`section-title ${styles.title}`}>Far more than a billing book.</h2>
        </div>
        <div className={styles.viewport}>
          <ul ref={track} className={styles.track}>
            {groups.map((group, index) => (
              <li key={group.title} className={styles.card}>
                <span className="mono">
                  {index + 1} / {groups.length}
                </span>
                <h3>{group.title}</h3>
                <p>{group.text}</p>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
