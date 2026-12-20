import Reveal from "@/components/Reveal";
import styles from "./Customs.module.css";

const points = [
  { title: "One request", text: "Send your fruit, quantity and rates to customs house agents (CHAs)." },
  { title: "Offers side by side", text: "Each offer shows the duty and totals at your minimum and maximum rate. The lowest is marked." },
  { title: "Pick and pay online", text: "Choose a CHA and pay the fee on our website. You then get each other's contact details." },
] as const;

// An illustration of the comparison screen. Bar lengths stand for totals; there are no real offers here.
const offers = [
  { name: "CHA 1", bar: "86%" },
  { name: "CHA 2", bar: "62%", lowest: true },
  { name: "CHA 3", bar: "96%" },
] as const;

export default function Customs() {
  return (
    <section id="customs" className={`section ${styles.section}`}>
      <div className="container">
        <p className="tag">New: CHA quotes for importers</p>
        <h2 className="section-title">Compare customs offers before you choose.</h2>

        <div className={styles.layout}>
          <ul className={styles.points}>
            {points.map((point) => (
              <li key={point.title}>
                <h3>{point.title}</h3>
                <p>{point.text}</p>
              </li>
            ))}
          </ul>

          <Reveal variant="right" className={styles.board}>
            <p className={styles.caption}>Illustration</p>
            {offers.map((offer, index) => (
              <div key={offer.name} className={styles.offer} data-lowest={"lowest" in offer}>
                <div className={styles.head}>
                  <strong>{offer.name}</strong>
                  {"lowest" in offer && <span>Lowest price offer</span>}
                </div>
                <div className={styles.meter}>
                  <i style={{ width: offer.bar, transitionDelay: `${300 + index * 180}ms` }} />
                </div>
              </div>
            ))}
            <p className={styles.note}>The fee is for choosing a CHA. It is not the customs duty.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
