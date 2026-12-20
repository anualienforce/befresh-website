import Reveal from "@/components/Reveal";
import styles from "./Steps.module.css";

const steps = [
  { title: "Install the app", text: "On your Android phone, your Windows computer or both." },
  { title: "Create your account", text: "Sign up inside the app. A free trial starts with your first device." },
  { title: "Choose your seats", text: "Pay yearly for the devices you use, here or with Subscribe in the app." },
  { title: "Start working", text: "Add an arrival or raise your first bill, and you are under way." },
] as const;

export default function Steps() {
  return (
    <section className="section">
      <div className="container">
        <p className="tag">Getting started</p>
        <h2 className="section-title">Four steps to get going.</h2>

        <ol className={styles.grid}>
          {steps.map((step, index) => (
            <li key={step.title}>
              <Reveal delay={index * 120} className={styles.step}>
                <span aria-hidden="true">{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
