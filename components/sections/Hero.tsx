import Link from "next/link";
import LaptopFrame from "@/components/LaptopFrame";
import PhoneFrame from "@/components/PhoneFrame";
import TintedPhoto from "@/components/TintedPhoto";
import Tilt from "@/components/Tilt";
import { ArrowIcon } from "@/components/icons";
import { site } from "@/config/site";
import styles from "./Hero.module.css";

// One entry per line so each line can rise into place on its own.
const headline = ["Containers,", "bills and", "cold stores,", "in one app."] as const;

export default function Hero() {
  return (
    <section className={styles.hero}>
      <TintedPhoto src="/photos/ship.webp" priority />
      <div className={styles.stripes} aria-hidden="true" />

      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <h1 className={styles.title}>
            {headline.map((line, index) => (
              <span key={line} className={styles.line}>
                <span style={{ animationDelay: `${index * 120}ms` }}>{line}</span>
              </span>
            ))}
          </h1>

          <p className={styles.lead}>
            Built for fruit importers and distributors. Log arrivals, work out
            landed cost per box, bill customers, pay suppliers and check market
            rates, on Android and on Windows.
          </p>

          <div className={styles.actions}>
            <Link href="/pricing" className={`btn btn-light ${styles.buy}`}>
              Buy a plan <ArrowIcon width={18} height={18} />
            </Link>
            <Link href="/#story" className="btn btn-ghost">
              Follow a container
            </Link>
          </div>

          <p className={`mono ${styles.platforms}`}>Android / Windows</p>
        </div>

        {/* The outer wrapper lags behind the scroll; Tilt leans toward the mouse. */}
        <div className={styles.parallax}>
          <Tilt className={styles.stage}>
            <LaptopFrame
              screens={[
                {
                  src: "/screens/desktop-home.webp",
                  alt: `${site.name} Windows app showing quick actions and the management grid`,
                },
              ]}
              priority
              className={styles.laptop}
            />
            <PhoneFrame
              screens={[
                {
                  src: "/screens/android-home.webp",
                  alt: `${site.name} Android app showing market updates and outstanding bills`,
                },
              ]}
              priority
              className={styles.phone}
            />
          </Tilt>
        </div>
      </div>
    </section>
  );
}
