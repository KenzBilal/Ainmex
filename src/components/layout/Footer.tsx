"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { categories } from "@/data/categories";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

const companyLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Catalog", href: "/products" },
  { label: "Industries", href: "/industries" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  const { resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const isDark = mounted && resolvedTheme === "dark";

  return (
    <footer style={{ background: "var(--bg-2)", borderTop: "1px solid var(--border)" }}>
      {/* CTA banner */}
      <div className="footer-cta" style={{ background: "var(--brand-dark)", padding: "52px 0" }}>
        <div
          className="site-container"
          style={{ textAlign: "center" }}
        >
          <p style={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginBottom: 12 }}>
            Start sourcing today
          </p>
          <h2 style={{ fontFamily: "Manrope, system-ui, sans-serif", fontSize: "clamp(1.375rem, 2.5vw, 2rem)", fontWeight: 800, color: "white", letterSpacing: "-0.02em", marginBottom: 20 }}>
            Find the components your operation needs.
          </h2>
          <Link
            href="/contact"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "11px 28px",
              background: "white",
              color: "var(--brand-dark)",
              fontFamily: "Manrope, system-ui, sans-serif",
              fontWeight: 700,
              fontSize: "0.9375rem",
              borderRadius: 8,
              textDecoration: "none",
              transition: "opacity 0.15s",
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.opacity = "0.9"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.opacity = "1"; }}
          >
            Send an Enquiry <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      {/* Footer body */}
      <div className="site-container footer-content" style={{ padding: "52px 40px 32px" }}>
        <div className="footer-grid" style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr 1fr 1fr", gap: 40, marginBottom: 40 }}>
          {/* Brand */}
          <div className="footer-brand-column">
            <Image
              src="/logo-light.png"
              alt="AINMEX"
              width={136}
              height={38}
              style={{
                height: 32,
                width: "auto",
                filter: isDark ? "brightness(0) invert(1)" : "none",
                transition: "filter 0.2s",
              }}
            />
            <p style={{ marginTop: 16, fontSize: "0.875rem", color: "var(--text-3)", lineHeight: 1.65, maxWidth: 280 }}>
              Industrial sourcing support across electrical, mechanical, automation, construction, oil and gas, and safety categories.
            </p>
          </div>

          {/* Company */}
          <div className="footer-company-column">
            <p style={{ fontFamily: "Manrope, system-ui, sans-serif", fontSize: "0.8125rem", fontWeight: 800, color: "var(--text-1)", marginBottom: 16, letterSpacing: "-0.01em" }}>
              Company
            </p>
            <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 10 }}>
              {companyLinks.map(link => (
                <li key={link.href}>
                  <Link href={link.href} style={{ fontSize: "0.875rem", color: "var(--text-3)", textDecoration: "none", transition: "color 0.15s" }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "var(--brand)"; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "var(--text-3)"; }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Catalog */}
          <div className="footer-catalog-column">
            <p style={{ fontFamily: "Manrope, system-ui, sans-serif", fontSize: "0.8125rem", fontWeight: 800, color: "var(--text-1)", marginBottom: 16, letterSpacing: "-0.01em" }}>
              Catalog
            </p>
            <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 10 }}>
              {categories.map(cat => (
                <li key={cat.slug}>
                  <Link href={`/products#${cat.slug}`} style={{ fontSize: "0.875rem", color: "var(--text-3)", textDecoration: "none", transition: "color 0.15s" }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "var(--brand)"; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "var(--text-3)"; }}
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-contact-column">
            <p style={{ fontFamily: "Manrope, system-ui, sans-serif", fontSize: "0.8125rem", fontWeight: 800, color: "var(--text-1)", marginBottom: 16, letterSpacing: "-0.01em" }}>
              Contact
            </p>
            <div className="footer-contact-details" style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 }}>
              <a href="tel:+971509232916" style={{ display: "flex", alignItems: "center", gap: 8, fontSize: "0.875rem", color: "var(--text-3)", textDecoration: "none" }}>
                <Phone size={14} aria-hidden="true" /> +971 50 923 2916
              </a>
              <a href="mailto:info@ainmex.com" style={{ display: "flex", alignItems: "center", gap: 8, fontSize: "0.875rem", color: "var(--text-3)", textDecoration: "none" }}>
                <Mail size={14} aria-hidden="true" /> info@ainmex.com
              </a>
              <p className="footer-contact-address" style={{ display: "flex", alignItems: "flex-start", gap: 8, fontSize: "0.8125rem", color: "var(--text-3)", lineHeight: 1.6, margin: 0 }}>
                <MapPin size={14} aria-hidden="true" />
                <span>FZ LLC, Union Co-op — 1st Floor<br />Al Twar 1, Dubai, UAE</span>
              </p>
            </div>
            <Link href="/contact" style={{ display: "inline-flex", alignItems: "center", gap: 7, padding: "9px 18px", background: "var(--brand)", color: "white", borderRadius: 8, fontFamily: "Manrope, system-ui, sans-serif", fontWeight: 700, fontSize: "0.8125rem", textDecoration: "none" }}>
              Enquire Now <ArrowRight size={13} />
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer-bottom" style={{ borderTop: "1px solid var(--border)", paddingTop: 24, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <p style={{ fontSize: "0.8125rem", color: "var(--text-3)" }}>
            © 2026 AINMEX. All rights reserved.
          </p>
          <p style={{ fontSize: "0.8125rem", color: "var(--text-3)" }}>
            Industrial Equipment Supplier
          </p>
        </div>
      </div>
    </footer>
  );
}
