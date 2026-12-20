import Image from "next/image";
import Reveal from "@/components/Reveal";
import styles from "./Audience.module.css";

const groups = [
  {
    name: "Importers",
    text: "Know what is on the water, what it will cost when it lands and what it costs to hold.",
    photo: "/photos/port.webp",
    tools: ["Plan Arrival", "Check Arrivals", "Landed Calculator", "Customs Duty", "Cold Storage"],
  },
  {
    name: "Distributors",
    text: "Price with today's market in front of you, bill customers and keep track of stock and money owed.",
    photo: "/photos/apples.webp",
    tools: ["Sale Bills", "Purchase Bills", "Inventory", "Market Value", "Cold Storage", "Courier Service"],
  },
] as const;

export default function Audience() {
  return (
    <section className="section">
      <div className="container">
        <p className="tag">Who it&apos;s for</p>
        <h2 className="section-title">Two sides of the same trade.</h2>

        <div className={styles.grid}>
          {groups.map((group, index) => (
            <Reveal key={group.name} delay={index * 140} className={styles.slot}>
              <article className={styles.card}>
                <Image
                  src={group.photo}
                  alt=""
                  fill
                  sizes="(max-width: 800px) 100vw, 590px"
                  className={styles.photo}
                />
                <div className={styles.body}>
                  <h3>{group.name}</h3>
                  <p>{group.text}</p>
                  <ul>
                    {group.tools.map((tool) => (
                      <li key={tool}>{tool}</li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
