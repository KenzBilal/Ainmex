"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronDown, Mail, MapPin, Phone } from "lucide-react";
import { categories } from "@/data/categories";

const companyLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Catalog", href: "/products" },
  { label: "Industries", href: "/industries" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  const [openGroup, setOpenGroup] = useState<"company" | "catalog" | null>(null);

  const toggleGroup = (group: "company" | "catalog") => {
    setOpenGroup((prev) => (prev === group ? null : group));
  };

  return (
    <footer className="site-footer">
      <div className="footer-cta">
        <div className="site-container footer-cta-inner">
          <p className="footer-cta-eyebrow">Start sourcing today</p>
          <h2>Find the components your operation needs.</h2>
          <Link href="/contact?subject=Request%20a%20Quote" className="footer-cta-button">
            Send an Enquiry <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="site-container footer-content">
        <div className="footer-grid">
          <div className="footer-brand-column">
            <Image
              src="/logo-light.png"
              alt="AINMEX"
              width={178}
              height={32}
              className="footer-logo"
              unoptimized
            />
            <p>
              Industrial sourcing support across electrical, mechanical, automation, construction, oil and gas, and
              safety categories.
            </p>
          </div>

          <div className={`footer-company-column footer-accordion-col ${openGroup === "company" ? "is-open" : ""}`}>
            <p className="footer-column-title hidden md:block">Company</p>
            <button
              type="button"
              className="footer-accordion-trigger md:hidden"
              aria-expanded={openGroup === "company"}
              onClick={() => toggleGroup("company")}
            >
              <span>Company ({companyLinks.length})</span>
              <ChevronDown size={16} aria-hidden="true" className="footer-accordion-chevron" />
            </button>
            <ul className="footer-links-list">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={`footer-catalog-column footer-accordion-col ${openGroup === "catalog" ? "is-open" : ""}`}>
            <p className="footer-column-title hidden md:block">Catalog</p>
            <button
              type="button"
              className="footer-accordion-trigger md:hidden"
              aria-expanded={openGroup === "catalog"}
              onClick={() => toggleGroup("catalog")}
            >
              <span>Catalog ({categories.length})</span>
              <ChevronDown size={16} aria-hidden="true" className="footer-accordion-chevron" />
            </button>
            <ul className="footer-links-list">
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link href={`/products#${cat.slug}`}>{cat.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-contact-column">
            <p className="footer-column-title">Contact</p>
            <div className="footer-contact-details">
              <a href="tel:+971509232916" className="footer-contact-link">
                <Phone size={14} aria-hidden="true" /> +971 50 923 2916
              </a>
              <a href="mailto:info@ainmex.com" className="footer-contact-link">
                <Mail size={14} aria-hidden="true" /> info@ainmex.com
              </a>
              <p className="footer-contact-address">
                <MapPin size={14} aria-hidden="true" />
                <span>
                  FZ LLC, Union Co-op — 1st Floor
                  <br />
                  Al Twar 1, Dubai, UAE
                </span>
              </p>
            </div>
            <Link href="/contact" className="btn-blue footer-enquire-btn">
              Enquire Now <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 AINMEX. All rights reserved.</p>
          <p>Industrial Equipment Supplier · Dubai, UAE</p>
        </div>
      </div>
    </footer>
  );
}
