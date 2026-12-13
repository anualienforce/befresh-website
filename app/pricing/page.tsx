import type { Metadata } from "next";
import SeatPrices from "@/components/pricing/SeatPrices";
import Reveal from "@/components/Reveal";
import RiseTitle from "@/components/RiseTitle";
import TintedPhoto from "@/components/TintedPhoto";
import styles from "./pricing.module.css";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Yearly seat prices for the Windows and Android apps.",
};

export default function PricingPage() {
  return (
    <>
      <section className={styles.header}>
        <TintedPhoto src="/photos/port.webp" position="50% 35%" priority />
        <div className={styles.stripes} aria-hidden="true" />

        <div className={`container ${styles.headerInner}`}>
          <RiseTitle as="h1" className={styles.title}>
            Pricing
          </RiseTitle>
          <Reveal delay={200}>
            <p className={styles.lead}>
              Pay once a year for the devices you use. A seat is one Windows
              computer or one Android device signed in to your account.
            </p>
          </Reveal>
        </div>
      </section>

      <section className={styles.plans}>
        <div className="container">
          <SeatPrices buy />
        </div>
      </section>
    </>
  );
}
