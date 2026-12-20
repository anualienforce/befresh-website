import Link from "next/link";
import SeatPrices from "@/components/pricing/SeatPrices";
import { ArrowIcon } from "@/components/icons";
import styles from "./Pricing.module.css";

export default function Pricing() {
  return (
    <section id="pricing" className="section">
      <div className="container">
        <p className="tag">Pricing</p>
        <h2 className="section-title">Pay for the devices you use.</h2>
        <SeatPrices />
        <Link href="/pricing" className={`btn btn-primary ${styles.button}`}>
          Go to Pricing <ArrowIcon width={18} height={18} />
        </Link>
      </div>
    </section>
  );
}
