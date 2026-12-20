"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Statement.module.css";

const words =
  "Importing fruit means containers on the water, boxes in cold storage and money owed both ways. Pomario keeps all of it in one place, so the number you need is already on your phone.".split(
    " ",
  );

/** A large paragraph whose words light up one by one as the page is scrolled. */
export default function Statement() {
  const ref = useRef<HTMLParagraphElement>(null);
  const [lit, setLit] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const update = () => {
      const { top, height } = element.getBoundingClientRect();
      // 0 when the paragraph enters low on the screen, 1 when its end passes the middle.
      const progress = (window.innerHeight * 0.85 - top) / (height + window.innerHeight * 0.3);
      setLit(still ? words.length : Math.round(Math.min(Math.max(progress, 0), 1) * words.length));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section className={`section ${styles.section}`}>
      <p ref={ref} className={`container ${styles.text}`}>
        {words.map((word, index) => (
          <span key={index} className={index < lit ? styles.lit : undefined}>
            {word}{" "}
          </span>
        ))}
      </p>
    </section>
  );
}
