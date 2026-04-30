import Image from "next/image";

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="brand">
              <span className="brand-logo">
                <Image src="/logo.jpeg" alt="xyz" width={44} height={44} />
              </span>
              <span>
                <p className="brand-name">xyz</p>
                <p className="brand-tag">Fruit import platform</p>
              </span>
            </div>
            <p className="footer-desc">
              Built for fruit importers, distributors, traders, and commission agents who want one source of operational truth.
            </p>
            <div className="footer-socials">
              <a href="#" className="s-badge">in</a>
              <a href="#" className="s-badge">X</a>
              <a href="#" className="s-badge">ig</a>
            </div>
          </div>

          <div>
            <p className="footer-head">Product</p>
            <div className="footer-list">
              <a href="/feature" className="footer-link">Features</a>
              <a href="/how-it-works-flow" className="footer-link">How It Works</a>
              <a href="/contact" className="footer-link">Request Demo</a>
            </div>
          </div>

          <div>
            <p className="footer-head">Company</p>
            <div className="footer-list">
              <a href="/aboutus" className="footer-link">About</a>
              <a href="/contact" className="footer-link">Contact</a>
              <a href="#" className="footer-link">Privacy Policy</a>
            </div>
          </div>

          <div>
            <p className="footer-head">Contact</p>
            <div className="footer-list">
              <a href="mailto:hello@xyz.com" className="footer-link">hello@xyz.com</a>
              <a href="tel:+910000000000" className="footer-link">+91 00000 00000</a>
              <span className="footer-link">Available for demos &amp; onboarding</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 xyz. All rights reserved.</span>
          <span>Run your entire fruit import business from one platform.</span>
        </div>
      </div>
    </footer>
  );
}
