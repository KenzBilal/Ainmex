import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { industries } from "@/data/industries";
import PageHero from "@/components/layout/PageHero";
import IndustryCards from "./IndustryCards";
import { BlurFade } from "@/components/magicui/blur-fade";
import { BorderBeam } from "@/components/magicui/border-beam";

export const metadata: Metadata = {
  title: "Industries",
  description: "AINMEX supplies industrial automation and electrical components across Oil & Gas, Manufacturing, Power & Energy, Water, Food & Beverage, Construction, Marine, and Building Automation sectors.",
};

export default function IndustriesPage() {
  return (
    <div>
      <PageHero
        eyebrow="Sector focus"
        title="Industries We Serve"
        description="AINMEX supplies industrial automation and electrical components to operations across eight demanding sectors. Every environment is different — we source accordingly."
      />

      {/* Industry cards */}
      <section style={{ padding: "64px 0", background: "var(--bg)" }}>
        <div className="site-container">
          <IndustryCards industries={industries} />
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "0 0 64px", background: "var(--bg)" }}>
        <div className="site-container">
          <BlurFade inView delay={0.2} duration={0.5}>
            <div
              style={{
                borderRadius: 20,
                background: "var(--brand-dark)",
                padding: "48px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: 16,
                position: "relative",
                overflow: "hidden",
              }}
            >
              <BorderBeam size={120} duration={10} colorFrom="#2b6fd4" colorTo="#ffffff" borderWidth={1.5} />
              <div style={{
                position: "absolute", inset: 0, opacity: 0.05,
                backgroundImage: "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
                backgroundSize: "32px 32px",
                borderRadius: 20,
              }} />
              <h2 style={{ position: "relative", zIndex: 1, fontFamily: "Manrope, system-ui, sans-serif", fontSize: "clamp(1.375rem, 2.5vw, 1.875rem)", fontWeight: 800, color: "white", letterSpacing: "-0.02em" }}>
                Operating in one of these sectors?
              </h2>
              <p style={{ position: "relative", zIndex: 1, fontSize: "0.9375rem", color: "rgba(255,255,255,0.6)", maxWidth: 440 }}>
                Tell us what you need. We&apos;ll help you source the right components.
              </p>
              <div style={{ position: "relative", zIndex: 1, display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
                <Link href="/products" className="btn-blue">Browse Products <ArrowRight size={15} /></Link>
                <Link href="/contact" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "9px 20px", background: "rgba(255,255,255,0.1)", color: "white", borderRadius: 8, fontWeight: 700, fontSize: "0.875rem", textDecoration: "none", border: "1.5px solid rgba(255,255,255,0.2)" }}>
                  Contact Us
                </Link>
              </div>
            </div>
          </BlurFade>
        </div>
      </section>
    </div>
  );
}
