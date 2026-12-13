import SeatPrices from "@/components/pricing/SeatPrices";
import Reveal from "@/components/Reveal";
import RiseTitle from "@/components/RiseTitle";
import styles from "./PricingSection.module.css";

export default function PricingSection() {
  return (
    <section id="pricing" className={`section ${styles.section}`}>
      <div className="container">
        <RiseTitle className="section-title">Pricing</RiseTitle>
        <Reveal delay={200}>
          <p className={styles.lead}>
            Pay once a year for each device you use, on Windows or Android.
          </p>
        </Reveal>

        <SeatPrices />
      </div>
    </section>
  );
}
