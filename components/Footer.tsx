import Link from "next/link";
import { navLinks, site } from "@/config/site";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div>
          <p className={styles.name}>{site.name}</p>
          <p className={styles.note}>
            Software for fruit importers and distributors. Android and Windows.
          </p>
        </div>

        <nav className={styles.column} aria-label="Footer">
          <p className={styles.heading}>Product</p>
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className={styles.column}>
          <p className={styles.heading}>Talk to us</p>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.phoneHref}>{site.phone}</a>
        </div>
      </div>

      <p className={styles.wordmark} aria-hidden="true">
        pomario
      </p>

      <div className={`container ${styles.legal}`}>
        © {new Date().getFullYear()} {site.name}. All rights reserved. Photos via Pexels.
      </div>
    </footer>
  );
}
