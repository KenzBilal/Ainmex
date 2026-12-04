import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Layers3, ShieldCheck } from "lucide-react";
import { industries } from "@/data/industries";
import { categories } from "@/data/categories";
import { brands } from "@/data/brands";
import IndustryCards from "./IndustryCards";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "AINMEX supplies industrial automation and electrical components across Oil & Gas, Manufacturing, Power & Energy, Water, Food & Beverage, Construction, Marine, and Building Automation sectors.",
};

const sectorStandards = [
  {
    icon: ShieldCheck,
    title: "Authorised Channel Sourcing",
    body: "Genuine equipment sourced through verified distribution channels across 19+ global manufacturers including Schneider Electric, ABB, Siemens, and Allen-Bradley.",
  },
  {
    icon: Layers3,
    title: "Technical Cross-Referencing",
    body: "Compatibility checks, category guidance, and practical alternatives reviewed by our sourcing desk before you commit to an order.",
  },
  {
    icon: CheckCircle2,
    title: "Single Parts to Project Supply",
    body: "Responsive fulfilment supporting urgent maintenance replacements, shutdown windows, and multi-line capital procurement.",
  },
];

const heroStats = [
  { value: String(industries.length).padStart(2, "0"), label: "Industries served", detail: "Onshore, offshore & plant ops" },
  { value: String(categories.length).padStart(2, "0"), label: "Supply categories", detail: "Electrical, mechanical & safety" },
  { value: `${brands.length}+`, label: "Global brands", detail: "Traceable OEM equipment" },
  { value: "1 Day", label: "Typical response", detail: "Dubai procurement desk" },
];

export default function IndustriesPage() {
  return (
    <div className="industries-page">
      {/* Architectural Solid Navy Hero — No glow, no grid */}
      <section className="industries-hero" aria-labelledby="industries-hero-title">
        <div className="site-container industries-hero-inner">
          <div className="industries-hero-copy">
            <p className="industries-hero-eyebrow">Sector Focus · 8 Core Industries</p>
            <h1 id="industries-hero-title">Industrial supply built for demanding sectors.</h1>
            <p className="industries-hero-description">
              AINMEX supplies electrical, automation, mechanical, and safety components to teams operating across eight
              critical industries. Every environment carries different constraints — we source accordingly.
            </p>
            <div className="industries-hero-actions">
              <Link href="/contact?subject=Request%20a%20Quote" className="btn-blue">
                Request Sector Quote <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link href="/products" className="btn-ghost-light">
                Browse Catalog
              </Link>
            </div>
          </div>

          <div className="industries-hero-metrics" aria-label="AINMEX sector coverage summary">
            {heroStats.map((stat) => (
              <div key={stat.label} className="industries-hero-metric">
                <span className="industries-hero-metric-value">{stat.value}</span>
                <strong>{stat.label}</strong>
                <span>{stat.detail}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Sector Explorer */}
      <section className="industries-directory-section" aria-label="Industries directory">
        <div className="site-container">
          <IndustryCards industries={industries} />
        </div>
      </section>

      {/* Cross-Sector Procurement Standards */}
      <section className="industries-standards-section" aria-labelledby="industries-standards-title">
        <div className="site-container">
          <div className="industries-standards-heading">
            <span className="section-accent" />
            <h2 id="industries-standards-title" className="section-title">
              Built for procurement clarity across every sector
            </h2>
            <p className="section-subtitle">
              Consistent sourcing standards applied whether you operate a refinery, plant, vessel, or commercial facility.
            </p>
          </div>

          <div className="industries-standards-grid">
            {sectorStandards.map((item) => (
              <article key={item.title} className="industries-standard-card">
                <div className="icon-badge-md" aria-hidden="true">
                  <item.icon size={19} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Clean Solid Navy Closing CTA — No BorderBeam, no grid */}
      <section className="section-band section-band-bg">
        <div className="site-container">
          <div className="industries-cta-banner">
            <div className="industries-cta-copy">
              <p className="industries-cta-eyebrow">Sector Sourcing</p>
              <h2>Operating in one of these sectors?</h2>
              <p>
                Share your part number, specification, or project schedule and our team will follow up with relevant
                sourcing options.
              </p>
            </div>
            <div className="industries-cta-actions">
              <Link href="/contact?subject=Request%20a%20Quote" className="btn-blue">
                Start an Enquiry <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link href="/products" className="btn-ghost-light">
                Browse Catalog
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
