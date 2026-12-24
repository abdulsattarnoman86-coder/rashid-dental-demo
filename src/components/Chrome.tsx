"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { clinic, navLinks, whatsappLink } from "@/data/site";

/* ---------- demo strip at the very top of every public page ---------- */
export function DemoBar() {
  const pathname = usePathname() ?? "/";
  if (pathname.startsWith("/admin")) return null;

  return (
    <div className="demo-bar">
      <div className="wrap demo-inner">
        <span className="demo-tag">DEMO</span>
        <span className="demo-text">
          {clinic.name} — preview (Tier A · WhatsApp booking)
        </span>
        <span className="demo-links">
          <Link href="/book">Patient booking →</Link>
          <Link href="/admin">Clinic admin →</Link>
        </span>
      </div>
    </div>
  );
}

/* ---------- sticky header with desktop nav + mobile hamburger ---------- */
export function SiteHeader() {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  if (pathname.startsWith("/admin")) return null;

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link href="/" className="brand" aria-label={`${clinic.name} — home`}>
          <span className="brand-mark" aria-hidden="true">
            R
          </span>
          <span className="brand-text">
            <span className="brand-name">{clinic.name}</span>
            <span className="brand-sub">
              {clinic.city} · {clinic.doctor}
            </span>
          </span>
        </Link>

        <nav className="nav-desktop" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`nav-link${isActive(link.href) ? " active" : ""}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <a
          className="btn-wa header-wa"
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
        >
          Book on WhatsApp
        </a>

        <button
          type="button"
          className={`menu-btn${open ? " open" : ""}`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>

      {open && (
        <div className="mobile-panel" id="mobile-menu">
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`mobile-link${isActive(link.href) ? " active" : ""}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <a
            className="btn-wa mobile-wa"
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
          >
            Book on WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}

/* ---------- big call-to-action band above the footer ---------- */
export function CtaBand() {
  const telHref = `tel:${clinic.phoneDisplay.replace(/[^\d+]/g, "")}`;

  return (
    <section className="cta-band">
      <div className="wrap">
        <div className="cta-inner">
          <div className="cta-copy">
            <p className="cta-eyebrow">
              {clinic.name} · {clinic.city}
            </p>
            <h2 className="cta-title">Tooth pain can’t wait.</h2>
            <p className="cta-text">
              Message us on WhatsApp — Dr. Fahad’s team will confirm a time
              that suits you.
            </p>
          </div>
          <div className="cta-actions">
            <a
              className="btn-wa"
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
            >
              Book on WhatsApp
            </a>
            <a className="btn-outline-light" href={telHref}>
              Call clinic
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- footer ---------- */
export function SiteFooter() {
  const pathname = usePathname() ?? "/";
  if (pathname.startsWith("/admin")) return null;

  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div className="footer-brand">
          <span className="footer-mark" aria-hidden="true">
            R
          </span>
          <p className="footer-name">{clinic.name}</p>
          <p className="footer-text">
            {clinic.doctor}, {clinic.qualification} · {clinic.city}
          </p>
        </div>

        <div className="footer-col">
          <p className="footer-head">Quick links</p>
          <nav className="footer-links" aria-label="Footer navigation">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="footer-col">
          <p className="footer-head">Visit us</p>
          <p className="footer-text">{clinic.address}</p>
          <p className="footer-text">{clinic.timings}</p>
        </div>
      </div>

      <div className="wrap footer-bottom">
        <p>
          © {new Date().getFullYear()} {clinic.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

/* ---------- floating WhatsApp bubble (bottom-right, all public pages) ---------- */
export function FloatingWhatsApp() {
  const pathname = usePathname() ?? "/";
  if (pathname.startsWith("/admin")) return null;

  return (
    <a
      className="float-wa"
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Book on WhatsApp"
    >
      <svg
        viewBox="0 0 24 24"
        width="26"
        height="26"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
      </svg>
    </a>
  );
}
