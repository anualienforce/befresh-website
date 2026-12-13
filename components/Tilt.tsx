"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import styles from "./Tilt.module.css";

interface TiltProps {
  children: ReactNode;
  className?: string;
}

/** Leans its children toward the mouse pointer. Touch and pen input are ignored. */
export default function Tilt({ children, className = "" }: TiltProps) {
  const ref = useRef<HTMLDivElement>(null);

  function lean(event: PointerEvent<HTMLDivElement>) {
    const element = ref.current;
    if (!element || event.pointerType !== "mouse") return;
    const box = element.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    element.style.setProperty("--ry", `${x * 5}deg`);
    element.style.setProperty("--rx", `${-y * 4}deg`);
  }

  function reset() {
    ref.current?.style.setProperty("--ry", "0deg");
    ref.current?.style.setProperty("--rx", "0deg");
  }

  return (
    <div
      ref={ref}
      className={`${styles.tilt} ${className}`}
      onPointerMove={lean}
      onPointerLeave={reset}
    >
      {children}
    </div>
  );
}
