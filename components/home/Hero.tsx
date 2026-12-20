import Image from "next/image";
import Link from "next/link";
import LaptopFrame from "@/components/LaptopFrame";
import PhoneFrame from "@/components/PhoneFrame";
import { ArrowIcon } from "@/components/icons";
import { site } from "@/config/site";
import styles from "./Hero.module.css";

const facts = [
  { figure: "5", label: "stages covered, from arrival to bill" },
  { figure: "2", label: "apps: Android and Windows" },
  { figure: "1", label: "account shared by phone and desk" },
  { figure: "₹ / $", label: "view arrivals in rupees or dollars" },
] as const;

export default function Hero() {
  return (
    <section className={styles.wrap}>
      <div className={styles.panel}>
        <Image src="/photos/ship.webp" alt="" fill priority sizes="100vw" className={styles.photo} />

        <div className={styles.copy}>
          <p className={styles.badge}>Built for fruit importers and distributors</p>
          <h1 className={styles.title}>
            From the ship to the bill, <span>in one app.</span>
          </h1>
          <p className={styles.lead}>
            Log arrivals, work out landed cost per box, track cold storage, bill customers and check
            market rates, on your phone and at your desk.
          </p>
          <p className={styles.trial}>Starts with a free trial.</p>
          <div className={styles.actions}>
            <Link href="/#get" className={`btn btn-light ${styles.primary}`}>
              Get the app <ArrowIcon width={18} height={18} />
            </Link>
            <Link href="/#journey" className="btn btn-ghost">
              See how it works
            </Link>
          </div>
        </div>

        <div className={styles.stage}>
          <LaptopFrame
            priority
            screens={[{ src: "/screens/desktop-home.webp", alt: `${site.name} Windows app home screen` }]}
          />
          <PhoneFrame
            priority
            className={styles.phone}
            screens={[{ src: "/screens/android-home.webp", alt: `${site.name} Android app home screen` }]}
          />
        </div>
      </div>

      <dl className={`container ${styles.facts}`}>
        {facts.map((fact) => (
          <div key={fact.label} className={styles.fact}>
            <dt>{fact.label}</dt>
            <dd>{fact.figure}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
