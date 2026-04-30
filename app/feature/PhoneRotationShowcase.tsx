"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import styles from "./feature-page.module.css";

const videoShowcases = [
  {
    src: "/video/dashboard_compressed.webm",
    label: "Dashboard",
    eyebrow: "Operations overview",
    description:
      "A single control layer for arrivals, billing follow-ups, live updates, and task shortcuts.",
    value: "Track shipments, tasks, and pending actions from one screen.",
    accent: "blue",
    highlights: [
      "Live shipment arrival status at a glance",
      "Pending billing and follow-up alerts",
      "Quick-access shortcuts to every workflow",
      "Recent activity feed across all operations",
    ],
    animVariant: "Dashboard",
    animStats: [
      { value: "6", label: "Panels" },
      { value: "24/7", label: "Monitoring" },
      { value: "Live", label: "Updates" },
    ],
  },
  {
    src: "/video/calculator_compressed.webm",
    label: "Landing Cost Calculator",
    eyebrow: "Margin clarity",
    description:
      "Break freight, duty, transport, and clearing into a clean landed-cost view without spreadsheet work.",
    value: "Get accurate per-unit cost before finalizing a deal.",
    accent: "green",
    highlights: [
      "Freight, customs duty & clearing broken out per lot",
      "Auto-calculated per-carton landed cost",
      "Profit margin visible before deal confirmation",
      "Compare costs across multiple shipments",
    ],
    animVariant: "Calculator",
    animStats: [
      { value: "4", label: "Cost heads" },
      { value: "1", label: "Final landed cost" },
      { value: "+Margin", label: "Instant view" },
    ],
  },
  {
    src: "/video/market_compressed.webm",
    label: "Market Rates",
    eyebrow: "Daily intelligence",
    description:
      "Compare locations, monitor fruit pricing, and respond faster when market conditions move.",
    value: "Make pricing decisions based on current market signals.",
    accent: "blue",
    highlights: [
      "Rates updated by location and fruit variety",
      "Historical rate trends to spot seasonal patterns",
      "Compare mandi prices across multiple cities",
      "Share rate snapshots directly with buyers",
    ],
    animVariant: "Market",
    animStats: [
      { value: "12+", label: "Cities" },
      { value: "Daily", label: "Rate refresh" },
      { value: "Trend", label: "Tracking" },
    ],
  },
  {
    src: "/video/billing_compressed.webm",
    label: "Billing Flow",
    eyebrow: "Commercial control",
    description:
      "Create invoices, review balances, and keep customer-side paperwork tied to the underlying shipment.",
    value: "Reduce billing delays with traceable invoice workflows.",
    accent: "green",
    highlights: [
      "Invoice generation linked to shipment records",
      "Party-wise outstanding balance view",
      "Commission bill creation for agents",
      "Full payment and receipt tracking",
    ],
    animVariant: "Billing",
    animStats: [
      { value: "Fast", label: "Invoicing" },
      { value: "100%", label: "Traceable" },
      { value: "Clear", label: "Outstanding" },
    ],
  },
  {
    src: "/video/analytics_compressed.mp4",
    label: "Analytics",
    eyebrow: "Performance visibility",
    description:
      "Track movement across sales, purchases, and profitability with a visual reporting layer built for traders.",
    value: "See profitability trends early and act before margins drop.",
    accent: "blue",
    highlights: [
      "Profit and margin breakdown by shipment",
      "Sales volume trends over time",
      "Top-performing fruit varieties and origins",
      "Exportable reports for review meetings",
    ],
    animVariant: "Analytics",
    animStats: [
      { value: "ROI", label: "Visibility" },
      { value: "Weekly", label: "Insights" },
      { value: "Forecast", label: "Signals" },
    ],
  },
  {
    src: "/video/coldstore_compressed.webm",
    label: "Cold Storage",
    eyebrow: "Inventory discipline",
    description:
      "See storage movement and stock handling in a format that matches how operational teams actually work.",
    value: "Maintain stock accuracy across store-in, movement, and dispatch.",
    accent: "green",
    highlights: [
      "Store-in and dispatch entries per lot",
      "Cold store charge calculation per day",
      "Stock-level visibility across multiple stores",
      "Dispatch history tied to billing records",
    ],
    animVariant: "ColdStore",
    animStats: [
      { value: "3", label: "Storage actions" },
      { value: "Per day", label: "Charge logic" },
      { value: "Stock", label: "Accuracy" },
    ],
  },
];

export default function PhoneRotationShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const featured = videoShowcases[activeIndex];
  const animVariantClass =
    styles[`animVariant${featured.animVariant}` as keyof typeof styles] || "";

  const handleTabSelect = useCallback((index: number) => {
    setActiveIndex(index);
  }, []);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.play().catch(() => {});
  }, [activeIndex]);

  return (
    <section className={`sec ${styles.interactiveSection}`} id="features">
      <div className="wrap">
        {/* Section header */}
        <div className={styles.sectionHeader}>
          <span className="label">Platform features</span>
          <h2 className="h1">See how every workflow operates — live.</h2>
          <p className="lead">
            Select any feature below to watch a real application recording. Use the built-in
            controls to pause, scrub, or replay at your own pace.
          </p>
        </div>

        {/* Tab navigation */}
        <nav className={styles.tabNav} aria-label="Feature tabs">
          {videoShowcases.map((video, index) => (
            <button
              key={video.label}
              className={`${styles.tabBtn} ${index === activeIndex ? styles.tabBtnActive : ""}`}
              onClick={() => handleTabSelect(index)}
              aria-pressed={index === activeIndex}
            >
              <span className={styles.tabIndex}>0{index + 1}</span>
              <span className={styles.tabLabel}>{video.label}</span>
            </button>
          ))}
        </nav>

        {/* Main player shell */}
        <div className={`${styles.playerShell} ${featured.accent === "green" ? styles.playerShellGreen : styles.playerShellBlue}`}>
          {/* Left: meta panel */}
          <div className={styles.playerMeta}>
            <div className={styles.playerMetaTop}>
              <p className={styles.playerEyebrow}>{featured.eyebrow}</p>
              <h3 className={styles.playerTitle}>{featured.label}</h3>
              <p className={styles.playerDesc}>{featured.description}</p>
            </div>

            <div className={styles.playerValueBox}>
              <span className={styles.playerValueLabel}>Business outcome</span>
              <p className={styles.playerValue}>{featured.value}</p>
            </div>

            <ul className={styles.highlightList} aria-label="Key capabilities">
              {featured.highlights.map((h) => (
                <li key={h} className={styles.highlightItem}>
                  <span className={`${styles.highlightDot} ${featured.accent === "green" ? styles.highlightDotGreen : ""}`} aria-hidden="true" />
                  {h}
                </li>
              ))}
            </ul>

            {/* Feature list pills */}
            <div className={styles.featurePills}>
              {videoShowcases.map((v, i) => (
                <button
                  key={v.label}
                  className={`${styles.featurePill} ${i === activeIndex ? styles.featurePillActive : ""}`}
                  onClick={() => handleTabSelect(i)}
                >
                  {v.label}
                </button>
              ))}
            </div>

            {/* Animated SVG stats strip */}
            <div className={`${styles.animStrip} ${animVariantClass}`} aria-hidden="true">
              {/* Modules */}
              <div className={`${styles.animTile} ${styles.animTile1}`}>
                <svg className={styles.animIcon} viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="3" y="3" width="13" height="13" rx="3.5" fill="currentColor" opacity="0.9"/>
                  <rect x="20" y="3" width="13" height="13" rx="3.5" fill="currentColor" opacity="0.55"/>
                  <rect x="3" y="20" width="13" height="13" rx="3.5" fill="currentColor" opacity="0.55"/>
                  <rect x="20" y="20" width="13" height="13" rx="3.5" fill="currentColor" opacity="0.9"/>
                </svg>
                <div>
                  <span className={styles.animNum}>{featured.animStats[0].value}</span>
                  <span className={styles.animLbl}>{featured.animStats[0].label}</span>
                </div>
              </div>

              <div className={styles.animDivider} />

              {/* Workflows */}
              <div className={`${styles.animTile} ${styles.animTile2}`}>
                <svg className={styles.animIcon} viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="6" cy="18" r="4" fill="currentColor" opacity="0.9"/>
                  <circle cx="18" cy="10" r="4" fill="currentColor" opacity="0.6"/>
                  <circle cx="30" cy="18" r="4" fill="currentColor" opacity="0.9"/>
                  <circle cx="18" cy="26" r="4" fill="currentColor" opacity="0.6"/>
                  <line x1="10" y1="16" x2="14" y2="12" stroke="currentColor" strokeWidth="1.8" opacity="0.4"/>
                  <line x1="22" y1="12" x2="26" y2="16" stroke="currentColor" strokeWidth="1.8" opacity="0.4"/>
                  <line x1="26" y1="20" x2="22" y2="24" stroke="currentColor" strokeWidth="1.8" opacity="0.4"/>
                  <line x1="14" y1="24" x2="10" y2="20" stroke="currentColor" strokeWidth="1.8" opacity="0.4"/>
                </svg>
                <div>
                  <span className={styles.animNum}>{featured.animStats[1].value}</span>
                  <span className={styles.animLbl}>{featured.animStats[1].label}</span>
                </div>
              </div>

              <div className={styles.animDivider} />

              {/* Live */}
              <div className={`${styles.animTile} ${styles.animTile3}`}>
                <svg className={styles.animIcon} viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <polyline className={styles.trendLine} points="3,28 10,18 16,22 22,10 29,14 33,8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.85" fill="none"/>
                  <circle cx="33" cy="8" r="2.5" fill="currentColor" className={styles.pulseDot}/>
                </svg>
                <div>
                  <span className={`${styles.animNum} ${styles.animNumGreen}`}>{featured.animStats[2].value}</span>
                  <span className={styles.animLbl}>{featured.animStats[2].label}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: video player */}
          <div className={styles.playerVisual}>
            <div className={styles.mainPlayer}>
              <div className={styles.playerTopBar}>
                <span className={styles.playerTopLabel}>Now viewing</span>
                <span className={styles.playerTopValue}>{featured.label}</span>
              </div>

              <div className={styles.mainVideoWrap}>
                <video
                  key={featured.src}
                  ref={videoRef}
                  src={featured.src}
                  className={styles.mainVideo}
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls
                  preload="auto"
                  onLoadedData={() => {
                    videoRef.current?.play().catch(() => {});
                  }}
                  aria-label={`${featured.label} feature demonstration`}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Thumbnail grid — click to switch */}
        <div className={styles.thumbGrid}>
          {videoShowcases.map((video, index) => (
            <button
              key={video.label}
              className={`${styles.thumbCard} ${index === activeIndex ? styles.thumbCardActive : ""} ${video.accent === "green" ? styles.thumbCardGreen : styles.thumbCardBlue}`}
              onClick={() => handleTabSelect(index)}
              aria-label={`View ${video.label} feature`}
            >
              <div className={styles.thumbViewport}>
                <video
                  src={video.src}
                  className={styles.thumbVideo}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  tabIndex={-1}
                  aria-hidden="true"
                />
              </div>
              <div className={styles.thumbInfo}>
                <p className={styles.thumbEyebrow}>{video.eyebrow}</p>
                <p className={styles.thumbLabel}>{video.label}</p>
              </div>
              {index === activeIndex && (
                <span className={styles.thumbActiveBadge} aria-hidden="true">Viewing</span>
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
