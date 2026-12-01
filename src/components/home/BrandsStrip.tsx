"use client";

import { brands } from "@/data/brands";
import { Marquee } from "@/components/magicui/marquee";
import { BlurFade } from "@/components/magicui/blur-fade";
import { TextAnimate } from "@/registry/magicui/text-animate";

export default function BrandsStrip() {
  const half = Math.ceil(brands.length / 2);
  const row1 = brands.slice(0, half);
  const row2 = brands.slice(half);

  return (
    <section
      style={{
        padding: "56px 0",
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
        background: "var(--bg-2)",
        overflow: "hidden",
      }}
    >
      <BlurFade inView delay={0} duration={0.5}>
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <p
            style={{
              fontSize: "0.6875rem",
              fontWeight: 700,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "var(--brand)",
              marginBottom: 8,
            }}
          >
            <TextAnimate by="character">Product brands across industrial supply</TextAnimate>
          </p>
          <h2
            style={{
              fontFamily: "Manrope, system-ui, sans-serif",
              fontSize: "clamp(1.25rem, 2.5vw, 1.625rem)",
              fontWeight: 800,
              color: "var(--text-1)",
              letterSpacing: "-0.02em",
            }}
          >
            <TextAnimate by="character">Explore brands in our sourcing catalogue</TextAnimate>
          </h2>
          <p style={{ color: "var(--text-3)", fontSize: "0.875rem", marginTop: 6 }}>
            <TextAnimate by="word">Use a manufacturer or part number to tell us exactly what you need.</TextAnimate>
          </p>
        </div>
      </BlurFade>

      {/* Row 1 — left to right */}
      <Marquee pauseOnHover className="[--duration:35s] [--gap:12px]">
        {row1.map((brand) => (
          <BrandCard key={brand.id} brand={brand} />
        ))}
      </Marquee>

      {/* Row 2 — right to left */}
      <Marquee reverse pauseOnHover className="[--duration:30s] [--gap:12px] mt-3">
        {row2.map((brand) => (
          <BrandCard key={brand.id} brand={brand} />
        ))}
      </Marquee>
    </section>
  );
}

function BrandCard({ brand }: { brand: { id: string; name: string; specialty: string } }) {
  return (
    <div
      title={brand.specialty}
      style={{
        padding: "10px 20px",
        borderRadius: 10,
        border: "1px solid var(--border)",
        background: "var(--bg-card)",
        fontSize: "0.8125rem",
        fontWeight: 700,
        fontFamily: "Manrope, system-ui, sans-serif",
        color: "var(--text-2)",
        whiteSpace: "nowrap",
        cursor: "default",
        transition: "border-color 0.2s, color 0.2s, box-shadow 0.2s",
        userSelect: "none",
      }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = "var(--brand)";
        el.style.color = "var(--brand)";
        el.style.boxShadow = "0 2px 12px rgba(6,67,132,0.12)";
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = "var(--border)";
        el.style.color = "var(--text-2)";
        el.style.boxShadow = "none";
      }}
    >
      {brand.name}
    </div>
  );
}
