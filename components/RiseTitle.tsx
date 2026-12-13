"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import styles from "./RiseTitle.module.css";

interface RiseTitleProps {
  /** The heading text. It is split into words, which rise into place one after another. */
  children: string;
  as?: "h1" | "h2";
  className?: string;
}

/** A heading whose words slide up out of a mask the first time it scrolls into view. */
export default function RiseTitle({ children, as: Tag = "h2", className = "" }: RiseTitleProps) {
  const ref = useRef<HTMLHeadingElement>(null);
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
      { threshold: 0.4 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag ref={ref} data-shown={shown} className={className} aria-label={children}>
      {children.split(" ").map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          {index > 0 ? " " : null}
          <span className={styles.word} aria-hidden="true">
            <span style={{ transitionDelay: `${index * 80}ms` }}>{word}</span>
          </span>
        </Fragment>
      ))}
    </Tag>
  );
}
