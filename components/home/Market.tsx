import PhoneFrame from "@/components/PhoneFrame";
import Reveal from "@/components/Reveal";
import styles from "./Market.module.css";

// Stand-ins for the ranked list; no real company is named.
const ranks = ["72%", "58%", "64%", "46%", "52%"] as const;

export default function Market() {
  return (
    <section id="market" className="section">
      <div className="container">
        <p className="tag">Market rates</p>
        <h2 className="section-title">See the rate, and who the top importers are.</h2>
        <p className={styles.lead}>
          Importers and distributors can open any fruit in a market to see its rates, how they have
          moved, and the top importers for it.
        </p>

        <div className={styles.grid}>
          <Reveal className={styles.card}>
            <h3>Rates by market and fruit</h3>
            <p>Low and high rates with a seven-day line.</p>
            <PhoneFrame
              className={styles.phone}
              screens={[{ src: "/screens/android-home.webp", alt: "Android home screen with market rate cards" }]}
            />
          </Reveal>

          <Reveal delay={140} className={`${styles.card} ${styles.dark}`}>
            <h3>Top importers</h3>
            <p>A ranked list of up to ten, for each fruit and location.</p>
            <ol className={styles.ranks} aria-label="Illustration of a ranked list">
              {ranks.map((width, index) => (
                <li key={index}>
                  <span>{index + 1}</span>
                  <i style={{ width, transitionDelay: `${250 + index * 120}ms` }} />
                </li>
              ))}
            </ol>
            <p className={styles.note}>Illustration. Names appear in the app.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
