import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import styles from "./contact.module.css";

export const metadata = {
  title: "Contact | xyz",
  description: "Get in touch with the xyz team.",
};

export default function ContactPage() {
  return (
    <div className={styles.page}>
      <Navbar />

      <main>
        {/* ── Hero ───────────────────────────────────────────────── */}
        <section className={styles.hero}>
          <div className={styles.heroBlobA} aria-hidden="true" />
          <div className={styles.heroBlobB} aria-hidden="true" />
          <div className={`wrap ${styles.heroInner}`}>
            <span className={styles.heroLabel}>Contact us</span>
            <h1 className={styles.heroTitle}>
              Get in <span className={styles.heroAccent}>Touch</span>
            </h1>
            <p className={styles.heroLead}>
              Have a question about the platform, want a live demo, or need help
              getting started? We'd love to hear from you.
            </p>
          </div>
        </section>

        {/* ── Main content ───────────────────────────────────────── */}
        <section className={styles.body}>
          <div className={`wrap ${styles.bodyGrid}`}>

            {/* Contact form */}
            <div className={styles.formCard}>
              <h2 className={styles.formTitle}>Send us a message</h2>
              <p className={styles.formDesc}>
                Fill in the form and our team will get back to you within one
                business day.
              </p>

              <form className={styles.form} noValidate>
                <div className={styles.fieldRow}>
                  <div className={styles.field}>
                    <label htmlFor="name" className={styles.label}>
                      Full Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Your full name"
                      className={styles.input}
                      autoComplete="name"
                      required
                    />
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="email" className={styles.label}>
                      Email Address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="you@company.com"
                      className={styles.input}
                      autoComplete="email"
                      required
                    />
                  </div>
                </div>

                <div className={styles.field}>
                  <label htmlFor="phone" className={styles.label}>
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+91 00000 00000"
                    className={styles.input}
                    autoComplete="tel"
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="message" className={styles.label}>
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Tell us what you're looking for…"
                    className={`${styles.input} ${styles.textarea}`}
                    required
                  />
                </div>

                <button type="submit" className={`btn btn-primary ${styles.submitBtn}`}>
                  Send Message &rarr;
                </button>
              </form>
            </div>

            {/* Contact details */}
            <aside className={styles.details}>
              <div className={styles.detailCard}>
                <span className={styles.detailIcon} aria-hidden="true">✉️</span>
                <div>
                  <p className={styles.detailLabel}>Email</p>
                  <a href="mailto:hello@xyz.com" className={styles.detailValue}>
                    hello@xyz.com
                  </a>
                </div>
              </div>

              <div className={styles.detailCard}>
                <span className={styles.detailIcon} aria-hidden="true">📞</span>
                <div>
                  <p className={styles.detailLabel}>Phone</p>
                  <a href="tel:+910000000000" className={styles.detailValue}>
                    +91 00000 00000
                  </a>
                </div>
              </div>

              <div className={styles.detailCard}>
                <span className={styles.detailIcon} aria-hidden="true">🕐</span>
                <div>
                  <p className={styles.detailLabel}>Response time</p>
                  <p className={styles.detailValue}>Within 1 business day</p>
                </div>
              </div>

              <div className={styles.detailCard}>
                <span className={styles.detailIcon} aria-hidden="true">📍</span>
                <div>
                  <p className={styles.detailLabel}>Location</p>
                  <p className={styles.detailValue}>India</p>
                </div>
              </div>

              <div className={styles.demoCta}>
                <p className={styles.demoCtaTitle}>Want a live walkthrough?</p>
                <p className={styles.demoCtaDesc}>
                  Book a personalised demo and see how the platform fits your
                  operation.
                </p>
                <a href="#cta" className="btn btn-outline" style={{ marginTop: "18px" }}>
                  Request Demo
                </a>
              </div>
            </aside>

          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
