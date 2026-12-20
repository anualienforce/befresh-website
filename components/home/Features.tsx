import Reveal from "@/components/Reveal";
import ScreenCrop from "@/components/ScreenCrop";
import styles from "./Features.module.css";

const android = { width: 1080, height: 2202 };
const desktop = { width: 1580, height: 889 };

// Crop boxes are in source pixels of the real screenshots.
const shots = [
  {
    area: "billing",
    title: "Receivables, payables and loans",
    text: "What customers owe you, what you owe vendors and where your net position stands.",
    src: "/screens/desktop-billing.webp",
    alt: "Windows billing screen with net position, receivables and payables",
    size: desktop,
    box: { x: 320, y: 55, width: 1240, height: 715 },
  },
  {
    area: "market",
    title: "Today's rate for each fruit",
    text: "Low, high and a seven-day line for every market you trade in.",
    src: "/screens/android-home.webp",
    alt: "Android home screen with market update cards",
    size: android,
    box: { x: 20, y: 225, width: 1040, height: 870 },
  },
  {
    area: "cold",
    title: "Cold storage in one ledger",
    text: "Rates for each facility, and inward, crossing and storage fees worked out for you.",
    src: "/screens/desktop-cold.webp",
    alt: "Windows cold storage ledger",
    size: desktop,
    box: { x: 300, y: 30, width: 1280, height: 740 },
  },
] as const;

const notes = [
  { title: "Landed Calculator", text: "For importers: what each box really costs, customs duty included." },
  { title: "Excel and print", text: "Export your figures and print from the desk." },
  { title: "Phone and desk", text: "The Android and Windows apps sync on the same account." },
] as const;

export default function Features() {
  return (
    <section id="features" className={styles.wrap}>
      <div className={`section ${styles.panel}`}>
        <div className="container">
          <p className={`tag ${styles.tag}`}>Features</p>
          <h2 className="section-title">Every number you need, before you need it.</h2>

          <div className={styles.grid}>
            {shots.map((shot) => (
              <Reveal key={shot.area} className={`${styles.tile} ${styles[shot.area]}`}>
                <h3>{shot.title}</h3>
                <p>{shot.text}</p>
                <div className={styles.shot}>
                  <ScreenCrop src={shot.src} alt={shot.alt} size={shot.size} box={shot.box} />
                </div>
              </Reveal>
            ))}
            {notes.map((note, index) => (
              <Reveal key={note.title} delay={index * 120} className={`${styles.tile} ${styles.note}`}>
                <h3>{note.title}</h3>
                <p>{note.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
