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

        <nav className={styles.links} aria-label="Footer">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className={styles.contact}>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.phoneHref}>{site.phone}</a>
        </div>
      </div>

      <div className={`container ${styles.legal}`}>
        © {new Date().getFullYear()} {site.name}. All rights reserved. Photos via Pexels.
      </div>
    </footer>
  );
}
