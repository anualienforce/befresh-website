import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import RiseTitle from "@/components/RiseTitle";
import { site } from "@/config/site";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description: `Call or email ${site.name}.`,
};

export default function ContactPage() {
  return (
    <section className={styles.section}>
      <div className={`container ${styles.grid}`}>
        <div>
          <RiseTitle as="h1" className={styles.title}>
            Contact us
          </RiseTitle>
          <Reveal delay={200}>
            <p className={styles.lead}>
              Call or write about plans, a walkthrough for your team, or help
              getting started on Android or Windows.
            </p>
          </Reveal>
        </div>

        <Reveal variant="right" delay={150} className={styles.details}>
          <dl className={styles.list}>
            <div className={styles.row}>
              <dt className="mono">Phone</dt>
              <dd>
                <a href={site.phoneHref}>{site.phone}</a>
              </dd>
            </div>
            <div className={styles.row}>
              <dt className="mono">Email</dt>
              <dd>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
