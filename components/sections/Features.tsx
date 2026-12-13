import Reveal from "@/components/Reveal";
import ScreenCrop from "@/components/ScreenCrop";
import styles from "./Features.module.css";

const android = { width: 1080, height: 2202 };
const desktop = { width: 1580, height: 889 };

// Each crop zooms into a region of a real screenshot (boxes are in source pixels).
// `layout` picks the grid shape, so the three rows are deliberately unequal.
const features = [
  {
    layout: "a",
    title: "Receivables, payables and loans on one screen",
    text: "Open Bill and see what customers owe you, what you owe vendors, loans to receive and loans to repay. A year of sales sits underneath.",
    src: "/screens/desktop-billing.webp",
    alt: "Windows billing screen with net position, receivables, payables, loans and a 365-day sales trend",
    size: desktop,
    box: { x: 320, y: 55, width: 1240, height: 715 },
  },
  {
    layout: "b",
    title: "Today's rate for each fruit, with a seven-day line",
    text: "Choose a market such as Vashi and every fruit shows its low and high rate and how it has moved this week.",
    src: "/screens/android-home.webp",
    alt: "Android home screen with market update cards and outstanding bill totals",
    size: android,
    box: { x: 20, y: 225, width: 1040, height: 870 },
  },
  {
    layout: "c",
    title: "Cold storage charges in one ledger",
    text: "Add rates for each facility, look them up by vendor, and calculate inward, crossing and storage fees without a spreadsheet.",
    src: "/screens/desktop-cold.webp",
    alt: "Windows cold storage ledger with add rates, view rates and calculate charge options",
    size: desktop,
    box: { x: 300, y: 30, width: 1280, height: 740 },
  },
] as const;

export default function Features() {
  return (
    <section id="features" className={`section ${styles.section}`} aria-label="Features">
      <div className={`container ${styles.rows}`}>
        {features.map((feature, index) => (
          <article key={feature.title} className={`${styles.row} ${styles[feature.layout]}`}>
            <Reveal variant="up" className={styles.text}>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </Reveal>

            <Reveal variant={index % 2 === 0 ? "left" : "right"} delay={120} className={styles.media}>
              <div className={styles.frame}>
                <ScreenCrop
                  src={feature.src}
                  alt={feature.alt}
                  size={feature.size}
                  box={feature.box}
                />
              </div>
            </Reveal>
          </article>
        ))}
      </div>
    </section>
  );
}
