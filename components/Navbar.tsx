"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Features", href: "/feature" },
    { label: "How It Works", href: "/how-it-works-flow" },
    { label: "About", href: "/aboutus" },
    { label: "Contact", href: "/contact" },
  ] as const;

  const isActive = (href: (typeof navItems)[number]["href"]) => {
    if (href === "/") return pathname === "/";
    if (href === "/aboutus") return pathname === "/aboutus" || pathname === "/about";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="navbar">
      <div className="wrap navbar-inner">
        <Link href="/" className="brand" onClick={() => setMenuOpen(false)}>
          <span className="brand-logo">
            <Image src="/logo.jpeg" alt="xyz" width={44} height={44} priority />
          </span>
          <span>
            <p className="brand-name">xyz</p>
            <p className="brand-tag">Fruit import platform</p>
          </span>
        </Link>

        <nav className="nav-links" aria-label="Primary">
          {navItems.map((item) => {
            const active = isActive(item.href);

            if (active) {
              return (
                <span key={item.href} className="nav-link nav-link-active" aria-current="page">
                  {item.label}
                </span>
              );
            }

            return (
              <Link key={item.href} href={item.href} className="nav-link">
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="nav-end">
          <Link href="/contact" className="btn btn-primary nav-cta">Request Demo</Link>
          <button
            className={`hamburger${menuOpen ? " ham-open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <span className="ham-lines">
              <span className="ham-line ham-line-a" />
              <span className="ham-line ham-line-b" />
            </span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="mobile-menu" aria-label="Mobile navigation">
          {navItems.map((item) => {
            const active = isActive(item.href);
            if (active) {
              return (
                <span key={item.href} className="mobile-link mobile-link-active" aria-current="page">
                  {item.label}
                </span>
              );
            }
            
            return (
              <Link key={item.href} href={item.href} className="mobile-link" onClick={() => setMenuOpen(false)}>
                {item.label}
              </Link>
            );
          })}
          <Link href="/contact" className="btn btn-primary mobile-menu-cta" onClick={() => setMenuOpen(false)}>
            Request Demo
          </Link>
        </nav>
      )}
    </header>
  );
}
