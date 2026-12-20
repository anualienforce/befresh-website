import type { Metadata } from "next";
import Faq from "@/components/home/Faq";
import GetApp from "@/components/home/GetApp";
import PageHeader from "@/components/PageHeader";
import SeatPrices from "@/components/pricing/SeatPrices";
import Reveal from "@/components/Reveal";
import { CheckIcon } from "@/components/icons";
import styles from "./pricing.module.css";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Yearly seat prices for the Windows and Android apps.",
};

// From the app's access rules: the last four are for importer accounts.
const included = [
  "Sale bills, purchases and payments",
  "Outstandings, ledgers and inventory",
  "Cold Storage ledger and charges",
  "Market rates with a seven-day line",
  "GST and profit and loss reports",
  "Android and Windows on one account",
  "Importers: Plan and Check Arrivals",
  "Importers: Landed Calculator",
  "Importers: Customs Duty",
  "Importers: supplier payments and ledger",
] as const;

export default function PricingPage() {
  return (
    <>
      <PageHeader
        tag="Pricing"
        title="Pay for the devices you use."
        lead="Pay once a year. A seat is one Windows computer or one Android device signed in to your account."
        photo="/photos/port.webp"
      />

      <section className={styles.plans}>
        <div className="container">
          <SeatPrices buy />
        </div>
      </section>

      <section className="section">
        <div className={`container ${styles.included}`}>
          <div>
            <p className="tag">Included</p>
            <h2 className="section-title">What your seat opens.</h2>
          </div>
          <ul className={styles.list}>
            {included.map((item, index) => (
              <li key={item}>
                <Reveal delay={(index % 2) * 100} className={styles.item}>
                  <CheckIcon width={20} height={20} />
                  {item}
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Faq />
      <GetApp />
    </>
  );
}
