import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import PhoneRotationShowcase from "./PhoneRotationShowcase";
import styles from "./feature-page.module.css";

export default function FeaturePage() {
  return (
    <>
      <Navbar />
      <main id="home" className={styles.featurePage}>
        <section className={`hero ${styles.featureHero}`}>
          <div className={`wrap ${styles.featureHeroWrap}`}>
            <div className="hero-label">
              <span className="label">Platform features</span>
            </div>
            <h1 className="h-hero">
              Clear product capabilities for <span className="hero-accent">importers, traders, and operations teams</span>
            </h1>
            <p className="lead hero-sub">
              Explore every core workflow with real in-app videos and practical descriptions,
              so users can quickly understand what the platform does and how it helps day-to-day operations.
            </p>

            <ul className={styles.topFeatureList}>
              <li>Dashboard control for live operations and follow-ups</li>
              <li>Landed-cost calculator for faster pricing decisions</li>
              <li>Market rates, billing, analytics, and cold-store tracking</li>
            </ul>

            <div className="btn-row hero-cta">
              <a href="#features" className="btn btn-primary">View Features</a>
              <a href="/contact" className="btn btn-outline">Request Demo</a>
            </div>
          </div>
        </section>

        <PhoneRotationShowcase />
      </main>
      <Footer />
    </>
  );
}
