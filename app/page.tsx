import Image from "next/image";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

const problems = [
  {
    num: "01",
    title: "Scattered shipment data",
    description:
      "Container arrivals, freight costs, and customs charges tracked in disconnected spreadsheets with no single view.",
  },
  {
    num: "02",
    title: "Manual landing cost math",
    description:
      "Calculating the true cost per box — freight, duty, clearing, transport — done by hand, prone to errors.",
  },
  {
    num: "03",
    title: "No market price visibility",
    description:
      "Buying and selling decisions made without real-time data on prevailing market rates across locations.",
  },
  {
    num: "04",
    title: "Billing and ledger delays",
    description:
      "Customer invoices, commission bills, and party balances tracked separately, causing cash flow blind spots.",
  },
];

const features = [
  {
    icon: "📦",
    title: "Shipment & container tracking",
    description:
      "Log every container from booking to landing. Track vessel ETA, port arrival, clearing status, and freight costs in one place.",
  },
  {
    icon: "🧮",
    title: "Landing cost calculator",
    description:
      "Get the true cost per carton — freight, customs duty, clearing charges, and transport — with profit margin calculated automatically.",
  },
  {
    icon: "📈",
    title: "Market price monitor",
    description:
      "Update and view daily rates by fruit, variety, and location. Know when to hold or sell before your competition does.",
  },
  {
    icon: "🧾",
    title: "Billing & ledger",
    description:
      "Generate invoices, track party-wise balances, and manage commission bills. Every rupee, accounted for.",
  },
];

const previews = [
  {
    title: "Main dashboard",
    subtitle: "Overview at a glance",
    image: "/dashboard-ss.png",
  },
  {
    title: "Landing cost calculator",
    subtitle: "Cost and profit per container",
    image: "/landing-ss.png",
  },
  {
    title: "Analytics & reports",
    subtitle: "Sales and purchase insights",
    image: "/analytics-ss.png",
  },
];

const whyChoose = [
  {
    icon: "⚡",
    iconClass: "icon-blue",
    title: "Faster decisions",
    description:
      "Live data on shipments, costs, and market rates means you always know what to do next.",
  },
  {
    icon: "✅",
    iconClass: "icon-green",
    title: "No more manual math",
    description:
      "Landing costs, margins, and billing are calculated automatically — no spreadsheets, no errors.",
  },
  {
    icon: "👁",
    iconClass: "icon-blue",
    title: "Everything in one place",
    description:
      "Every container, every party balance, every market movement — one dashboard, no switching.",
  },
  
  {
    icon: "🔒",
    iconClass: "icon-green",
    title: "Built for this industry",
    description:
      "Designed around how fruit import actually works — not a generic tool stretched to fit.",
  },
];

const steps = [
  {
    num: "1",
    title: "Add your shipment",
    description:
      "Log container details — origin, variety, quantity, freight cost, and expected landing date.",
  },
  {
    num: "2",
    title: "Track arrival & costs",
    description:
      "Monitor vessel ETA, clearing charges, and transport. The system calculates your real landed cost.",
  },
  {
    num: "3",
    title: "Check market rates",
    description:
      "Review daily prices by variety and location. Decide the right time and rate to sell.",
  },
  {
    num: "4",
    title: "Bill and track profit",
    description:
      "Generate invoices, settle party accounts, and view profit per container in one click.",
  },
];
    


export default function Home() {
  return ( 
    <div>
      <Navbar />
      <main id="home">
        {/* ── HERO ───────────────────────────────────────── */}
        <section className="hero">
          <span className="hero-blob hero-blob-a" aria-hidden="true" />
          <span className="hero-blob hero-blob-b" aria-hidden="true" />
          <div className="wrap hero-grid">
            {/* left copy */}
            <div className="hero-left">
              <div className="hero-label">
                <span className="label">Fruit import business platform</span>
              </div>

              <h1 className="h-hero">
                Run your entire fruit import business in <span className="hero-accent">one place</span>
              </h1>

              <p className="lead hero-sub">
                Manage shipments, calculate landing costs, track market prices,
                and handle billing — all from one dashboard.
              </p>

              <div className="btn-row hero-cta">
                <a href="#cta" className="btn btn-primary">Request Demo</a>
                <a href="#features" className="btn btn-outline">Explore Features</a>
              </div>

              <div className="hero-stats">
                <div className="stat">
                  <div className="stat-val">1</div>
                  <div className="stat-lbl">Platform for shipments, billing &amp; market tracking</div>
                </div>
                <div className="stat">
                  <div className="stat-val">24/7</div>
                  <div className="stat-lbl">Operational visibility for importers &amp; distributors</div>
                </div>
                <div className="stat">
                  <div className="stat-val">100%</div>
                  <div className="stat-lbl">Business flow from arrival to final profit</div>
                </div>
              </div>
            </div>

            {/* right annotated dashboard */}
            <div className="hero-right hero-annotated">
              <div className="hero-phone-wrap">
                <Image
                  src="/dashboard-ss.png"
                  alt="Home dashboard with live events and quick actions"
                  width={360}
                  height={720}
                  className="hero-phone-shot"
                  priority
                />
              </div>

              <div className="hero-callout callout-quick">
                <p className="callout-title">Quick actions</p>
                <p className="callout-subtitle">Fast navigation to calculator, tracking, market and reports</p>
                <span className="callout-line callout-line-r" />
                <span className="callout-line callout-line-v-down" />
                <span className="callout-tip"  />
              </div>

              <div className="hero-callout callout-live">
                <p className="callout-title">Live events</p>
                <p className="callout-subtitle">Top panel highlights latest shipment and operation updates</p>
                <span className="callout-line callout-line-l" />
                <span className="callout-line callout-line-v-up" />
                <span className="callout-tip" />
              </div>

              <div className="hero-callout callout-billing">
                <p className="callout-title">Advanced billing section</p>
                <p className="callout-subtitle">Bill management and ledger controls in one workflow</p>
                <span className="callout-line callout-line-l" />
                <span className="callout-line callout-line-v-up" />
                <span className="callout-tip" />
              </div>

              <div className="hero-callout callout-duty">
                <p className="callout-title">Custom duty charges</p>
                <p className="callout-subtitle">Category-wise duty entries for each fruit type</p>
                <span className="callout-line callout-line-r" />
                <span className="callout-line callout-line-v-down" />
                <span className="callout-tip" />
              </div>

              <div className="hero-callout callout-more">
                <p className="callout-title">And many more</p>
                <p className="callout-subtitle">Extra tools for deal flow, analytics and profile operations</p>
                <span className="callout-line callout-line-r" />
                <span className="callout-tip" />
              </div>
            </div >
          </div>
        </section>

        {/* ── PROBLEMS ─────────────────────────────────── */}
        <section className="sec alt" id="problems">
          <div className="wrap">
            <div className="sec-header">
              <span className="label">The problem</span>
              <h2 className="h1">
                Fruit trading is complex.<br />Your tools shouldn&apos;t be.
              </h2>
              <p className="lead">
                Most importers run their business across disconnected tools — spreadsheets, WhatsApp, and memory. That stops here.
              </p>
            </div>

            <div className="problem-grid">
              {problems.map((p) => (
                <div key={p.num} className="card card-hover problem-card">
                  <div className="problem-num">{p.num}</div>
                  <h3 className="h2">{p.title}</h3>
                  <p className="lead problem-copy">{p.description}</p>
                </div>
              ))}
            </div>

            <div className="sol-banner">
              <div className="sol-inner">
                <div>
                  <span className="label sol-label">Solution</span>
                  <h2 className="h1 sol-title">One platform. Total control.</h2>
                  <p className="lead sol-desc">
                    From arrival to final profit — every part of your operation, handled in one place.
                  </p>
                </div>
                <a href="#cta" className="btn btn-white">Request Demo →</a>
              </div>
            </div>
          </div>
        </section>

        {/* ── FEATURES ────────────────────────────────── */}
        <section className="sec" id="features">
          <div className="wrap">
            <div className="sec-header">
              <span className="label">Features</span>
              <h2 className="h1">Everything for your trading floor and back office</h2>
              <p className="lead">
                Built for importers, distributors, traders, and commission agents who want less noise and more control.
              </p>
            </div>

            <div className="feature-grid">
              {features.map((f) => (
                <div key={f.title} className="card card-hover feature-card">
                  <div className="icon icon-blue feature-icon">{f.icon}</div>
                  <h3 className="feat-title">{f.title}</h3>
                  <p className="feat-desc">{f.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── APP PREVIEW ───────────────────────────── */}
        <section className="sec alt">
          <div className="wrap">
            <div className="sec-header">
              <span className="label">App preview</span>
              <h2 className="h1">See it in action</h2>
              <p className="lead">
                Dashboard, calculator, analytics, and market workflows — all in one view.
              </p>
            </div>

            <div className="preview-grid">
              {previews.map((p) => (
                <div key={p.title} className="card">
                  <p className="sm">{p.subtitle}</p>
                  <h3 className="h2 prev-title">{p.title}</h3>
                  <div className="prev-screen">
                    <div className="prev-bar">
                      <span className="prev-dot" />
                      <span className="prev-dot" />
                      <span className="prev-dot" />
                    </div>
                    <div className="prev-shot-wrap">
                      <Image
                        src={p.image}
                        alt={`${p.title} screenshot`}
                        width={1200}
                        height={740}
                        className="prev-shot"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── WHY CHOOSE ──────────────────────────────── */}
        <section className="sec" id="about">
          <div className="wrap">
            <div className="sec-header">
              <span className="label">Why xyz</span>
              <h2 className="h1">Built for real fruit traders</h2>
              <p className="lead">
                Not a generic tool — designed around how fruit import actually works, from arrival to settlement.
              </p>
            </div>

            <div className="why-grid">
              {whyChoose.map((w, i) => (
                <div key={w.title} className={`card card-hover why-card${i === 0 ? " why-featured" : ""}`}>
                  <div className={`icon ${w.iconClass}`}>{w.icon}</div>
                  <h3 className="why-title">{w.title}</h3>
                  <p className="why-desc">{w.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── HOW IT WORKS ────────────────────────────── */}
        <section className="sec alt" id="how-it-works">
          <div className="wrap">
            <div className="sec-header">
              <span className="label">How it works</span>
              <h2 className="h1">A simple flow for your daily operations</h2>
            </div>

            <div className="steps-grid">
              {steps.map((s) => (
                <div key={s.num} className="step-card">
                  <div className="step-num">{s.num}</div>
                  <h3 className="step-title">{s.title}</h3>
                  <p className="step-desc">{s.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ──────────────────────────────────────── */}
        <section className="sec" id="cta">
          <div className="wrap">
            <div className="cta-box">
              <span className="cta-orb cta-orb-a" aria-hidden="true" />
              <span className="cta-orb cta-orb-b" aria-hidden="true" />
              <span className="label">Get started</span>
              <h2 className="h1">Ready to run your fruit business better?</h2>
              <p className="lead">
                Shipment tracking, landing costs, billing, analytics, and market rates — all in one platform.
              </p>
              <div className="btn-row">
                <a href="#contact" className="btn btn-primary">Request Demo</a>
                <a href="#contact" className="btn btn-outline">Contact Us</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
