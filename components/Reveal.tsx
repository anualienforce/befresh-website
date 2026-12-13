"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./Reveal.module.css";

type Variant = "up" | "left" | "right" | "fade";

interface RevealProps {
  children: ReactNode;
  variant?: Variant;
  /** Stagger in milliseconds. */
  delay?: number;
  className?: string;
}

/**
 * Brings its children into view the first time they scroll onscreen. It sets
 * `data-shown` so a parent stylesheet can trigger its own effects, such as
 * drawing a rule, off the same moment.
 */
export default function Reveal({
  children,
  variant = "up",
  delay = 0,
  className = "",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-shown={shown}
      className={`${styles.reveal} ${styles[variant]} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
