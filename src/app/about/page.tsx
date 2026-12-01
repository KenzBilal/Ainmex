import type { Metadata } from "next";
import { Target, Eye, Shield, Handshake, Star, Users } from "lucide-react";
import PageHero from "@/components/layout/PageHero";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AboutStats from "./AboutStats";
import HorizontalScrollRegion from "@/components/ui/HorizontalScrollRegion";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about AINMEX — an independent industrial equipment supplier dedicated to genuine components, global sourcing, and reliable supply partnerships.",
};

const values = [
  {
    icon: Shield,
    title: "Reliability",
    body: "We deliver what we commit to — the right solution, the right quality, on time.",
  },
  {
    icon: Star,
    title: "Quality",
    body: "Only genuine components from authorised distribution channels make it into our supply chain.",
  },
  {
    icon: Handshake,
    title: "Integrity",
    body: "Transparent communication, accurate information, and honest pricing on every enquiry.",
  },
  {
    icon: Users,
    title: "Partnership",
    body: "We work as an extension of your procurement team — not just as a transactional supplier.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <PageHero
        eyebrow="Who we are"
        title="About AINMEX"
        description="An independent industrial supply partner connecting manufacturing, infrastructure, and energy operations with the genuine components they depend on."
      />

      {/* Company intro */}
      <section style={{ padding: "72px 0", background: "var(--bg)" }}>
        <div className="site-container">
          <div
            className="about-intro-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: 48,
              alignItems: "start",
            }}
          >
            {/* Left — story */}
            <div>
              <span className="section-accent" />
              <h2
                style={{
                  fontFamily: "Manrope, system-ui, sans-serif",
                  fontSize: "clamp(1.375rem, 2.5vw, 1.875rem)",
                  fontWeight: 800,
                  color: "var(--text-1)",
                  letterSpacing: "-0.02em",
                  lineHeight: 1.2,
                  marginBottom: 24,
                }}
              >
                An independent supplier built on trust.
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <p style={{ fontSize: "0.9375rem", color: "var(--text-2)", lineHeight: 1.7 }}>
                  AINMEX operates as a focused industrial supply partner, helping teams source the equipment and supplies their operations rely on. Our catalog is organized around six areas: electrical solutions, mechanical components, automation and control, construction, oil and gas, and fire and safety.
                </p>
                <p style={{ fontSize: "0.9375rem", color: "var(--text-2)", lineHeight: 1.7 }}>
                  We work with leading global manufacturers including Schneider Electric, ABB, Siemens, Allen-Bradley, Omron, Danfoss, SICK, Pepperl+Fuchs, and more — ensuring every component is authentic, traceable, and fit for demanding environments.
                </p>
                <p style={{ fontSize: "0.9375rem", color: "var(--text-2)", lineHeight: 1.7 }}>
                  Whether you need a single replacement part or a structured supply agreement for an ongoing capital project, AINMEX provides responsive, technically-informed sourcing support.
                </p>
              </div>

              <Link
                href="/contact"
                className="btn-blue"
                style={{ display: "inline-flex", marginTop: 32 }}
              >
                Get in Touch <ArrowRight size={15} />
              </Link>
            </div>

            {/* Right — mission & vision */}
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {/* Mission */}
              <div
                className="card"
                style={{ padding: "28px 28px" }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                  <div
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: 10,
                      background: "var(--brand-light)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Target size={18} style={{ color: "var(--brand)" }} />
                  </div>
                  <h3 style={{ fontFamily: "Manrope, system-ui, sans-serif", fontWeight: 800, fontSize: "1rem", color: "var(--text-1)" }}>
                    Our Mission
                  </h3>
                </div>
                <p style={{ fontSize: "0.9rem", color: "var(--text-2)", lineHeight: 1.7, fontStyle: "italic" }}>
                  &ldquo;To be the most reliable and responsive industrial equipment supplier for operations that cannot afford uncertainty in their supply chain.&rdquo;
                </p>
              </div>

              {/* Vision */}
              <div
                className="card"
                style={{ padding: "28px 28px" }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                  <div
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: 10,
                      background: "var(--brand-light)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Eye size={18} style={{ color: "var(--brand)" }} />
                  </div>
                  <h3 style={{ fontFamily: "Manrope, system-ui, sans-serif", fontWeight: 800, fontSize: "1rem", color: "var(--text-1)" }}>
                    Our Vision
                  </h3>
                </div>
                <p style={{ fontSize: "0.9rem", color: "var(--text-2)", lineHeight: 1.7, fontStyle: "italic" }}>
                  &ldquo;To build long-term supply partnerships with industrial operations globally — recognised for genuine quality, accurate information, and dependable delivery.&rdquo;
                </p>
              </div>

            </div>
          </div>
        </div>
      </section>

      <AboutStats />

      {/* Values */}
      <section style={{ padding: "64px 0", background: "var(--bg-2)", borderTop: "1px solid var(--border)" }}>
        <div className="site-container">
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <span className="section-accent" style={{ margin: "0 auto 10px" }} />
            <h2 className="section-title">What guides everything we do</h2>
            <p className="section-subtitle">Our values, applied to every enquiry and every delivery.</p>
          </div>

          <HorizontalScrollRegion
            className="values-grid"
            label="AINMEX values"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
              gap: 16,
            }}
          >
            {values.map((v) => (
              <div
                key={v.title}
                className="card"
                style={{ padding: "28px 24px" }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 10,
                    background: "var(--brand-light)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 20,
                  }}
                >
                  <v.icon size={20} style={{ color: "var(--brand)" }} />
                </div>
                <h3 style={{ fontFamily: "Manrope, system-ui, sans-serif", fontWeight: 800, fontSize: "0.9375rem", color: "var(--text-1)", marginBottom: 10 }}>
                  {v.title}
                </h3>
                <p style={{ fontSize: "0.875rem", color: "var(--text-3)", lineHeight: 1.65 }}>
                  {v.body}
                </p>
              </div>
            ))}
          </HorizontalScrollRegion>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "64px 0", background: "var(--bg)" }}>
        <div className="site-container">
          <div
            style={{
              borderRadius: 16,
              background: "var(--brand-dark)",
              padding: "52px 48px",
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 16,
            }}
          >
            <h2 style={{ fontFamily: "Manrope, system-ui, sans-serif", fontSize: "clamp(1.375rem, 2.5vw, 1.875rem)", fontWeight: 800, color: "white", letterSpacing: "-0.02em" }}>
              Ready to source?
            </h2>
            <p style={{ fontSize: "0.9375rem", color: "rgba(255,255,255,0.6)", maxWidth: 440 }}>
              Send us your requirement to ask about product availability and pricing.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
              <Link href="/contact" className="btn-blue">Send an Enquiry <ArrowRight size={15} /></Link>
              <Link href="/products" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "9px 20px", background: "rgba(255,255,255,0.1)", color: "white", borderRadius: 8, fontWeight: 700, fontSize: "0.875rem", textDecoration: "none", border: "1.5px solid rgba(255,255,255,0.2)" }}>
                Explore Catalog
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
