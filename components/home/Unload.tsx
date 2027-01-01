"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Unload.module.css";

// `at` is the point in the animation where the step begins.
const steps = [
  { at: 0, stage: "Ship arrives", help: "Know what is coming, and when.", tool: "Check Arrivals", text: "See your containers by week, month or year." },
  { at: 0.21, stage: "Unloading", help: "Know your cost per box.", tool: "Landed Calculator", text: "Work out the real cost before it leaves the port." },
  { at: 0.46, stage: "Customs", help: "Clear customs with the right agent.", tool: "Customs Duty and CHA quotes", text: "Check the duty, compare CHA offers and pick one." },
  { at: 0.62, stage: "Cold store", help: "No more guessing storage charges.", tool: "Cold Storage", text: "Rates for each facility, with charges worked out." },
  { at: 0.74, stage: "Stock", help: "Know every box you hold.", tool: "Inventory", text: "Stock and lots on hand, on your phone." },
  { at: 0.89, stage: "Billing", help: "Bill it, and track the money.", tool: "Sale bills and ledgers", text: "See what is paid and what is still outstanding." },
] as const;

/** How long the whole trip takes to play. */
const PLAY_MS = 32000;

/* Time (0 to 1) to animation position. The flat stretches hold the scene still on each step. */
const timeline = [
  [0, 0], [0.07, 0.165], [0.14, 0.165], [0.23, 0.33], [0.3, 0.33], [0.42, 0.57], [0.5, 0.57],
  [0.59, 0.7], [0.65, 0.7], [0.74, 0.86], [0.81, 0.86], [0.9, 1], [1, 1],
] as const;

function sceneAt(scroll: number) {
  const next = timeline.findIndex(([s]) => s >= scroll);
  if (next <= 0) return next === 0 ? 0 : 1;
  const [s0, p0] = timeline[next - 1];
  const [s1, p1] = timeline[next];
  return p0 + ((scroll - s0) / (s1 - s0)) * (p1 - p0);
}

/** The trip from ship to bill in 3D, plays by itself, showing where the app helps. */
export default function Unload() {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [unsupported, setUnsupported] = useState(false);

  useEffect(() => {
    const root = section.current;
    const element = canvas.current;
    if (!root || !element) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cleanup = () => {};
    let stopped = false;

    // three.js is only downloaded when the section is about to be seen.
    const loader = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return;
        loader.disconnect();
        try {
          const { createContainerScene } = await import("./scene/containerScene");
          if (stopped) return;
          const view = createContainerScene(element);
          // Plays by itself once the section is on screen, then rests on the last step.
          let played = 0;
          let last = 0;
          const goal = () => (still ? 0.57 : sceneAt(played));
          let shown = goal();
          let frame = 0;

          const draw = (now = performance.now()) => {
            played = Math.min(played + (now - last) / PLAY_MS, 1);
            last = now;
            const target = goal();
            shown += (target - shown) * 0.12;
            if (Math.abs(target - shown) < 0.001) shown = target;
            view.render(shown, now / 1000);
            const current = steps.findLastIndex((s) => shown >= s.at);
            setStep(current);
            const spot = view.anchor(current);
            if (pin.current) {
              pin.current.style.left = `${spot.x}%`;
              pin.current.style.top = `${spot.y}%`;
            }
            frame = requestAnimationFrame(draw);
          };
          const size = new ResizeObserver(() => view.resize(element.clientWidth, element.clientHeight));
          size.observe(element);
          // Frames are only drawn while the section is on screen.
          const visible = new IntersectionObserver(
            ([e]) => {
              cancelAnimationFrame(frame);
              if (!e.isIntersecting) return;
              if (played >= 1) played = 0;
              last = performance.now();
              frame = requestAnimationFrame(draw);
            },
            { threshold: 0.4 },
          );
          visible.observe(root);

          cleanup = () => {
            cancelAnimationFrame(frame);
            size.disconnect();
            visible.disconnect();
            view.dispose();
          };
        } catch {
          setUnsupported(true);
        }
      },
      { rootMargin: "600px" },
    );
    loader.observe(root);

    return () => {
      stopped = true;
      loader.disconnect();
      cleanup();
    };
  }, []);

  const current = steps[step];

  return (
    <section ref={section} className={styles.section} aria-label="Where Pomario helps, from ship to bill">
      <div className={styles.sticky}>
        <div className={styles.panel}>
          {!unsupported && (
            <>
              <canvas ref={canvas} className={styles.canvas} aria-hidden="true" />
              <div ref={pin} className={styles.pin} aria-hidden="true">
                <span key={step} />
              </div>
            </>
          )}

          {/* A new key on each step replays the two-second highlight. */}
          <div key={step} className={styles.callout} aria-live="polite">
            <p className={styles.helps}>
              Pomario helps here · {step + 1} of {steps.length}
            </p>
            <h3>{current.help}</h3>
            <p className={styles.tool}>{current.tool}</p>
            <p className={styles.text}>{current.text}</p>
          </div>

          <ol className={styles.steps}>
            {steps.map((item, index) => (
              <li key={item.stage} data-active={index === step} data-done={index <= step}>
                {item.stage}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
