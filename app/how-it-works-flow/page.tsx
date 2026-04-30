import { Fragment } from "react";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import styles from "./how-it-works.module.css";

const phase1 = [
  {
    icon: "📊",
    num: 1,
    title: "Check market value",
    detail:
      "Review fruit rates by location and variety before committing volume or price.",
    phase: "Intelligence",
  },
  {
    icon: "🗓️",
    num: 2,
    title: "Plan your arrival",
    detail:
      "Set expected arrival windows, assign lots, and prepare your execution plan.",
    phase: "Planning",
  },
  {
    icon: "🚢",
    num: 3,
    title: "Check arrival",
    detail:
      "Track vessel and container arrival updates so your team can respond quickly.",
    phase: "Logistics",
  },
  {
    icon: "🧮",
    num: 4,
    title: "Calculate landing cost",
    detail:
      "Combine freight, duty, clearing, and local costs for accurate per-unit landed value.",
    phase: "Costing",
  },
];

const phase2 = [
  {
    icon: "❄️",
    num: 5,
    title: "Cold store charges",
    detail:
      "Add, view, and delete cold store charge entries for each fruit lot in one flow.",
    phase: "Inventory",
  },
  {
    icon: "🧾",
    num: 6,
    title: "Create bills",
    detail:
      "Generate invoices quickly with shipment context and customer account linkage.",
    phase: "Billing",
  },
  {
    icon: "💹",
    num: 7,
    title: "See profit",
    detail:
      "View margin and profit clearly after costs and billing are captured.",
    phase: "Profitability",
  },
  {
    icon: "📈",
    num: 8,
    title: "Analyze",
    detail:
      "Use analytics to improve buying decisions, pricing timing, and operational discipline.",
    phase: "Analytics",
  },
];

const flowStages = [
  "Market",
  "Arrival",
  "Costs",
  "Cold Store",
  "Billing",
  "Profit",
  "Analyze",
];

export default function HowItWorksFlowPage() {
  return (
    <div className={styles.page}>
      <Navbar />

      <main>
        {/* ── HERO ───────────────────────────────────────────── */}
        <section className={styles.hero}>
          <div className={styles.heroBlobA} aria-hidden="true" />
          <div className={styles.heroBlobB} aria-hidden="true" />
          <div className="wrap">
            <div className={styles.heroInner}>
              <span className={styles.heroLabel}>How it works</span>

              <h1 className={styles.heroTitle}>
                One clear workflow from{" "}
                <span className={styles.heroAccent}>market signal</span> to
                final profit
              </h1>

              <p className={styles.heroLead}>
                Eight connected steps your operations team follows every day —
                from checking market rates to analyzing profit trends.
              </p>

              <div className={styles.heroFlow} aria-label="Workflow stages">
                {flowStages.map((stage, i) => (
                  <Fragment key={stage}>
                    <span className={styles.flowPill}>{stage}</span>
                    {i < flowStages.length - 1 && (
                      <span className={styles.flowSep} aria-hidden="true">
                        ›
                      </span>
                    )}
                  </Fragment>
                ))}
              </div>

              <div className={styles.heroStats}>
                <div className={styles.heroStat}>
                  <span className={styles.heroStatNum}>8</span>
                  <span className={styles.heroStatLbl}>Connected steps</span>
                </div>
                <div className={styles.heroStatDiv} aria-hidden="true" />
                <div className={styles.heroStat}>
                  <span className={styles.heroStatNum}>1</span>
                  <span className={styles.heroStatLbl}>Unified platform</span>
                </div>
                <div className={styles.heroStatDiv} aria-hidden="true" />
                <div className={styles.heroStat}>
                  <span className={styles.heroStatNum}>0</span>
                  <span className={styles.heroStatLbl}>Spreadsheets needed</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── STEPS ──────────────────────────────────────────── */}
        <section className={`sec alt ${styles.stepsSection}`} id="how-it-works-flow">
          <div className="wrap">
            {/* Phase 1 */}
            <div className={styles.phaseHeader}>
              <span className={styles.phaseBadge}>Phase 1</span>
              <div>
                <h2 className={styles.phaseTitle}>
                  Pre-arrival &amp; cost intelligence
                </h2>
                <p className={styles.phaseDesc}>
                  Understand your market position and true cost before the
                  shipment lands.
                </p>
              </div>
            </div>

            <div className={styles.stepsGrid}>
              {phase1.map((step, i) => (
                <article
                  key={step.title}
                  className={`${styles.stepCard} ${styles.stepCardBlue}`}
                >
                  <span className={styles.bgNum} aria-hidden="true">
                    {step.num}
                  </span>

                  <div className={styles.cardTop}>
                    <span className={styles.stepNum}>
                      {String(step.num).padStart(2, "0")}
                    </span>
                    <span className={styles.phasePill}>{step.phase}</span>
                  </div>

                  <div className={styles.stepIconWrap}>
                    <span className={styles.stepIcon} aria-hidden="true">
                      {step.icon}
                    </span>
                  </div>

                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepDetail}>{step.detail}</p>

                  {i < phase1.length - 1 && (
                    <span className={styles.stepArrow} aria-hidden="true">
                      →
                    </span>
                  )}
                </article>
              ))}
            </div>

            {/* Phase bridge */}
            <div className={styles.phaseBridge} aria-hidden="true">
              <div className={styles.bridgeLine} />
              <div className={styles.bridgeCenter}>
                <span className={styles.bridgeDown}>↓</span>
                <span className={styles.bridgeText}>
                  Continue to commercial execution
                </span>
              </div>
              <div className={styles.bridgeLine} />
            </div>

            {/* Phase 2 */}
            <div className={styles.phaseHeader}>
              <span className={`${styles.phaseBadge} ${styles.phaseBadgeGreen}`}>
                Phase 2
              </span>
              <div>
                <h2 className={styles.phaseTitle}>
                  Commercial execution &amp; analysis
                </h2>
                <p className={styles.phaseDesc}>
                  Manage inventory, bill customers, and track profitability in
                  one workflow.
                </p>
              </div>
            </div>

            <div className={styles.stepsGrid}>
              {phase2.map((step, i) => (
                <article
                  key={step.title}
                  className={`${styles.stepCard} ${styles.stepCardGreen}`}
                >
                  <span className={styles.bgNum} aria-hidden="true">
                    {step.num}
                  </span>

                  <div className={styles.cardTop}>
                    <span
                      className={`${styles.stepNum} ${styles.stepNumGreen}`}
                    >
                      {String(step.num).padStart(2, "0")}
                    </span>
                    <span
                      className={`${styles.phasePill} ${styles.phasePillGreen}`}
                    >
                      {step.phase}
                    </span>
                  </div>

                  <div className={`${styles.stepIconWrap} ${styles.stepIconWrapGreen}`}>
                    <span className={styles.stepIcon} aria-hidden="true">
                      {step.icon}
                    </span>
                  </div>

                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepDetail}>{step.detail}</p>

                  {i < phase2.length - 1 && (
                    <span
                      className={`${styles.stepArrow} ${styles.stepArrowGreen}`}
                      aria-hidden="true"
                    >
                      →
                    </span>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ────────────────────────────────────────────── */}
        <section className={styles.ctaSection} id="cta">
          <div className="wrap">
            <div className={styles.ctaCard}>
              <div className={styles.ctaBlobA} aria-hidden="true" />
              <div className={styles.ctaBlobB} aria-hidden="true" />
              <div className={styles.ctaContent}>
                <span className={styles.ctaLabel}>Get started</span>
                <h2 className={styles.ctaTitle}>
                  Ready to run this flow inside one platform?
                </h2>
                <p className={styles.ctaLead}>
                  Replace disconnected spreadsheets with a structured workflow
                  for market tracking, cost control, billing, and profit
                  analysis.
                </p>
              </div>
              <div className={styles.ctaActions}>
                <a href="/contact" className="btn btn-primary">
                  Request Demo
                </a>
                <a href="/feature" className="btn btn-white">
                  View Feature Videos
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
