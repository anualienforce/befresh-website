import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import styles from "./about.module.css";

export const metadata = {
  title: "About | xyz",
  description: "Learn about the team and mission behind xyz.",
};

const values = [
  {
    icon: "🎯",
    title: "Built for the trade",
    desc: "Every feature is designed around how fruit importers, distributors, and commission agents actually work — not how software companies imagine they do.",
  },
  {
    icon: "🔍",
    title: "Clarity over complexity",
    desc: "We strip out the noise. Landing cost, market rate, profit — visible in seconds, not buried in spreadsheet formulas.",
  },
  {
    icon: "🤝",
    title: "Operator-first thinking",
    desc: "We talk to buyers, godown managers, and accountants before writing a single line of code. The platform reflects real operational pain.",
  },
  {
    icon: "📈",
    title: "Continuous improvement",
    desc: "The fruit import business evolves season to season. So does the platform — faster releases, tighter feedback loops, no bloatware.",
  },
];

const stats = [
  { num: "8", label: "Core workflows" },
  { num: "1", label: "Unified platform" },
  { num: "0", label: "Spreadsheets needed" },
  { num: "∞", label: "Seasons supported" },
];

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <Navbar />

      <main>
        {/* ── Hero ──────────────────────────────────────────────── */}
        <section className={styles.hero}>
          <div className={styles.heroBlobA} aria-hidden="true" />
          <div className={styles.heroBlobB} aria-hidden="true" />
          <div className={`wrap ${styles.heroInner}`}>
            <span className={styles.heroLabel}>About us</span>
            <h1 className={styles.heroTitle}>
              Built for the{" "}
              <span className={styles.heroAccent}>fruit import trade</span>
            </h1>
            <p className={styles.heroLead}>
              xyz is a purpose-built operations platform for fruit importers,
              distributors, traders, and commission agents. We replace scattered
              spreadsheets with one connected workflow — from market rate to
              final profit.
            </p>
          </div>
        </section>

        {/* ── Stats strip ───────────────────────────────────────── */}
        <section className={styles.statsStrip}>
          <div className={`wrap ${styles.statsGrid}`}>
            {stats.map((s, i) => (
              <div key={i} className={styles.statItem}>
                <span className={styles.statNum}>{s.num}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── Mission ───────────────────────────────────────────── */}
        <section className={`sec ${styles.mission}`}>
          <div className={`wrap ${styles.missionGrid}`}>
            <div className={styles.missionText}>
              <span className="label">Our mission</span>
              <h2 className={`h1 ${styles.missionTitle}`}>
                One source of operational truth for every fruit business
              </h2>
              <p className="lead" style={{ marginTop: "20px" }}>
                The fruit import chain is fragmented — buying decisions happen on
                calls, costing on whiteboards, billing in Excel. xyz brings
                every step into a single, structured platform so your team
                always knows where things stand.
              </p>
              <p className="lead" style={{ marginTop: "16px" }}>
                We started by interviewing importers, godown managers, and
                commission agents across India. What we found was consistent:
                everyone needed the same thing — less chaos, more clarity.
              </p>
            </div>
            <div className={styles.missionVisual}>
              <div className={styles.visualCard}>
                <span className={styles.visualIcon}>🍊</span>
                <p className={styles.visualLine}>Market rate checked</p>
              </div>
              <div className={styles.visualCard}>
                <span className={styles.visualIcon}>🚢</span>
                <p className={styles.visualLine}>Shipment tracked</p>
              </div>
              <div className={styles.visualCard}>
                <span className={styles.visualIcon}>🧮</span>
                <p className={styles.visualLine}>Landing cost calculated</p>
              </div>
              <div className={styles.visualCard}>
                <span className={styles.visualIcon}>💹</span>
                <p className={styles.visualLine}>Profit visible instantly</p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Values ────────────────────────────────────────────── */}
        <section className={`sec alt ${styles.values}`}>
          <div className="wrap">
            <div className={styles.valuesHeader}>
              <span className="label">What drives us</span>
              <h2 className="h1" style={{ marginTop: "14px" }}>
                Principles we build by
              </h2>
            </div>
            <div className={styles.valuesGrid}>
              {values.map((v, i) => (
                <div key={i} className={styles.valueCard}>
                  <span className={styles.valueIcon} aria-hidden="true">
                    {v.icon}
                  </span>
                  <h3 className={styles.valueTitle}>{v.title}</h3>
                  <p className={styles.valueDesc}>{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ───────────────────────────────────────────────── */}
        <section className={styles.ctaSection}>
          <div className="wrap">
            <div className={styles.ctaCard}>
              <div className={styles.ctaBlobA} aria-hidden="true" />
              <div className={styles.ctaBlobB} aria-hidden="true" />
              <div className={styles.ctaContent}>
                <span className={styles.ctaLabel}>Get started</span>
                <h2 className={styles.ctaTitle}>
                  Ready to bring clarity to your operation?
                </h2>
                <p className={styles.ctaLead}>
                  Join fruit importers who replaced chaotic spreadsheets with
                  one connected platform. See the whole workflow in a live demo.
                </p>
              </div>
              <div className={styles.ctaActions}>
                <a href="/contact" className="btn btn-primary">
                  Request Demo
                </a>
                <a href="/contact" className="btn btn-white">
                  Contact Us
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
