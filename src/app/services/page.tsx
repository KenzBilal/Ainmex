"use client";

import Link from "next/link";
import HorizontalScrollRegion from "@/components/ui/HorizontalScrollRegion";
import { ArrowRight, PackageSearch, Globe, Headphones, FileSearch } from "lucide-react";
import { BlurFade } from "@/components/magicui/blur-fade";
import { BorderBeam } from "@/components/magicui/border-beam";

const services = [
  {
    icon: PackageSearch,
    title: "Industrial Sourcing",
    body: "We source genuine industrial components from authorised distribution channels across 19+ global manufacturers. Submit a part number or description and our team will locate it.",
  },
  {
    icon: Globe,
    title: "Global Supply",
    body: "AINMEX maintains access to inventory across global supply chains, enabling reliable fulfilment for standard, hard-to-find, and large-volume requirements worldwide.",
  },
  {
    icon: FileSearch,
    title: "Technical Consultation",
    body: "Our team provides category guidance, compatibility checks, and technical alternatives for your specific operational requirements.",
  },
  {
    icon: Headphones,
    title: "Responsive Support",
    body: "Share your part number, quantity, delivery location, and priority date so our team can review the requirement and follow up with relevant sourcing options.",
  },
];

export default function ServicesPage() {
  return (
    <div>
      {/* Hero */}
      <section style={{ padding: "72px 0 60px", background: "var(--brand-dark)", position: "relative", overflow: "hidden" }}>
        {/* Subtle grid pattern */}
        <div style={{
          position: "absolute", inset: 0, opacity: 0.04,
          backgroundImage: "linear-gradient(var(--brand) 1px, transparent 1px), linear-gradient(90deg, var(--brand) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }} />
        <div className="site-container" style={{ position: "relative", zIndex: 1 }}>
          <BlurFade inView delay={0} duration={0.5}>
            <p style={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,255,255,0.45)", marginBottom: 12 }}>
              What We Offer
            </p>
            <h1 style={{ fontFamily: "Manrope, system-ui, sans-serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, color: "white", letterSpacing: "-0.025em", lineHeight: 1.1, maxWidth: 540, marginBottom: 16 }}>
              Our Services
            </h1>
            <p style={{ fontSize: "0.9375rem", color: "rgba(255,255,255,0.6)", maxWidth: 520, lineHeight: 1.65 }}>
              AINMEX delivers a focused set of industrial sourcing and supply services — designed to give your operations a dependable, responsive supply partner.
            </p>
          </BlurFade>
        </div>
      </section>

      {/* Service cards */}
      <section style={{ padding: "64px 0", background: "var(--bg)" }}>
        <div className="site-container">
          <HorizontalScrollRegion
            className="services-grid"
            label="AINMEX services"
            style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20, marginBottom: 48 }}
          >
            {services.map((svc, i) => (
              <BlurFade key={svc.title} inView delay={i * 0.1} duration={0.45} direction="up">
                <div
                  className="card"
                  style={{ padding: "32px 28px", position: "relative", overflow: "hidden", height: "100%" }}
                >
                  <BorderBeam
                    size={80}
                    duration={8}
                    delay={i * 1.5}
                    colorFrom="var(--brand)"
                    colorTo="var(--brand-mid)"
                    borderWidth={1}
                  />
                  <div style={{ width: 48, height: 48, borderRadius: 10, background: "var(--brand-light)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>
                    <svc.icon size={22} style={{ color: "var(--brand)" }} />
                  </div>
                  <h3 style={{ fontFamily: "Manrope, system-ui, sans-serif", fontSize: "1rem", fontWeight: 800, color: "var(--text-1)", marginBottom: 10 }}>
                    {svc.title}
                  </h3>
                  <p style={{ fontSize: "0.875rem", color: "var(--text-3)", lineHeight: 1.65 }}>
                    {svc.body}
                  </p>
                </div>
              </BlurFade>
            ))}
          </HorizontalScrollRegion>

          {/* CTA block with BorderBeam */}
          <BlurFade inView delay={0.4} duration={0.5}>
            <div className="services-cta" style={{ position: "relative", padding: "48px 40px", borderRadius: 20, background: "var(--brand-dark)", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 16, overflow: "hidden" }}>
              <BorderBeam size={120} duration={10} colorFrom="#2b6fd4" colorTo="#ffffff" borderWidth={1.5} />
              {/* Grid texture */}
              <div style={{
                position: "absolute", inset: 0, opacity: 0.05,
                backgroundImage: "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
                backgroundSize: "32px 32px",
                borderRadius: 20,
              }} />
              <p style={{ position: "relative", zIndex: 1, fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.45)", marginBottom: 4 }}>
                Get Started
              </p>
              <h2 style={{ position: "relative", zIndex: 1, fontFamily: "Manrope, system-ui, sans-serif", fontSize: "clamp(1.375rem, 2.5vw, 1.875rem)", fontWeight: 800, color: "white", letterSpacing: "-0.02em" }}>
                Ready to source?
              </h2>
              <p style={{ position: "relative", zIndex: 1, fontSize: "0.9375rem", color: "rgba(255,255,255,0.6)", maxWidth: 420 }}>
                Send us your requirement and our team will follow up using the contact details you provide.
              </p>
              <div style={{ position: "relative", zIndex: 1, display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center", marginTop: 8 }}>
                <Link href="/contact" className="btn-blue">Send an Enquiry <ArrowRight size={15} /></Link>
                <Link href="/products" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "9px 20px", background: "rgba(255,255,255,0.1)", color: "white", borderRadius: 8, fontWeight: 700, fontSize: "0.875rem", textDecoration: "none", border: "1.5px solid rgba(255,255,255,0.2)", transition: "background 0.2s" }}>
                  Browse Catalog
                </Link>
              </div>
            </div>
          </BlurFade>
        </div>
      </section>
    </div>
  );
}
