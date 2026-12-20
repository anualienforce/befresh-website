import { site } from "@/config/site";
import styles from "./Faq.module.css";

const questions = [
  { q: "Is there a free trial?", a: "Yes. It starts the first time you use the app on a device. After it ends, a seat keeps the features unlocked." },
  { q: "Can I pay customs duty in the app?", a: "No. Importers can compare offers from customs house agents and pay a fee to choose one. The fee is not the customs duty." },
  { q: "Does it work without internet?", a: "Entries you make offline are kept and upload when you sync." },
  { q: "Do importers and distributors get the same features?", a: "Not all. Arrivals, the Landed Calculator, Customs Duty, supplier payments and ledger, and CHA quotes are for importer accounts." },
  { q: "Which devices does it run on?", a: "Android phones and tablets, and Windows computers." },
  { q: "How is it priced?", a: "Per seat, once a year. A seat is one Windows computer or one Android device signed in to your account." },
  { q: "Can I add more seats later?", a: "Yes. You can add or renew seats from the Pricing page, up to the limit shown there." },
  { q: "Will my phone and computer show the same data?", a: "Yes. Both apps sync on the same account." },
  { q: "Where do I create an account?", a: "Inside the app. The website signs you in with your email, password and a code sent to your email." },
  { q: "I have another question.", a: `Call ${site.phone} or write to ${site.email}.` },
] as const;

export default function Faq() {
  return (
    <section id="faq" className={`section ${styles.section}`}>
      <div className={`container ${styles.grid}`}>
        <div>
          <p className="tag">FAQ</p>
          <h2 className="section-title">Questions, answered.</h2>
        </div>

        <div>
          {questions.map((item) => (
            <details key={item.q} className={styles.item} name="faq">
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
