import type { Metadata } from "next";
import { Suspense } from "react";
import CheckoutFlow from "@/components/checkout/CheckoutFlow";
import styles from "./checkout.module.css";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Buy Pomario seats.",
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return (
    <>
      <section className={styles.header}>
        <div className={`container ${styles.headerInner}`}>
          <h1 className={styles.title}>Checkout</h1>
        </div>
      </section>
      <section className={styles.body}>
        <div className="container">
          <Suspense fallback={null}>
            <CheckoutFlow />
          </Suspense>
        </div>
      </section>
    </>
  );
}
