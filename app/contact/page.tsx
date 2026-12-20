import type { Metadata } from "next";
import Faq from "@/components/home/Faq";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import { ArrowIcon } from "@/components/icons";
import { site } from "@/config/site";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description: `Call or email ${site.name}.`,
};

const mail = (subject: string) => `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;

const topics = [
  { title: "Get the app", text: "Ask for the Android or Windows app.", subject: "Please send me the Pomario app" },
  { title: "Walkthrough", text: "Have the app shown to you and your team.", subject: "Walkthrough for my team" },
  { title: "Plans and seats", text: "Questions about price, renewal or adding seats.", subject: "Question about plans and seats" },
  { title: "Help with the app", text: "Something is not working the way you expect.", subject: "Help with the app" },
] as const;

export default function ContactPage() {
  return (
    <>
      <PageHeader
        tag="Contact"
        title="Talk to us."
        lead="Call or write about plans, a walkthrough for your team, or help getting started on Android or Windows."
        photo="/photos/ship.webp"
      />

      <section className={styles.cards}>
        <div className={`container ${styles.pair}`}>
          <a href={site.phoneHref} className={styles.card}>
            <span>Call us</span>
            <strong>{site.phone}</strong>
            <ArrowIcon width={24} height={24} />
          </a>
          <a href={`mailto:${site.email}`} className={`${styles.card} ${styles.dark}`}>
            <span>Email us</span>
            <strong>{site.email}</strong>
            <ArrowIcon width={24} height={24} />
          </a>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="tag">What do you need?</p>
          <h2 className="section-title">Pick a topic and write to us.</h2>
          <ul className={styles.topics}>
            {topics.map((topic, index) => (
              <li key={topic.title}>
                <Reveal delay={index * 90} className={styles.slot}>
                  <a href={mail(topic.subject)} className={styles.topic}>
                    <h3>{topic.title}</h3>
                    <p>{topic.text}</p>
                    <ArrowIcon width={22} height={22} />
                  </a>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Faq />
    </>
  );
}
