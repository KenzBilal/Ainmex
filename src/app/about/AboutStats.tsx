"use client";

import { NumberTicker } from "@/components/magicui/number-ticker";
import { BlurFade } from "@/components/magicui/blur-fade";

const stats = [
  { value: 19, suffix: "+", label: "Global Brands" },
  { value: 11, suffix: "", label: "Product Categories" },
  { value: 46, suffix: "+", label: "Products Listed" },
  { value: 8, suffix: "", label: "Industries Served" },
];

export default function AboutStats() {
  return (
    <div
      className="stats-grid"
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 12,
      }}
    >
      {stats.map((stat, i) => (
        <BlurFade key={stat.label} inView delay={i * 0.1} duration={0.4}>
          <div
            style={{
              padding: "20px 16px",
              borderRadius: 10,
              border: "1px solid var(--border)",
              background: "var(--bg-2)",
              textAlign: "center",
            }}
          >
            <p
              style={{
                fontFamily: "Manrope, system-ui, sans-serif",
                fontSize: "1.5rem",
                fontWeight: 800,
                color: "var(--brand)",
                lineHeight: 1,
              }}
            >
              <NumberTicker value={stat.value} className="text-[var(--brand)] font-[800]" />
              {stat.suffix}
            </p>
            <p
              style={{
                fontSize: "0.75rem",
                color: "var(--text-3)",
                marginTop: 6,
                fontWeight: 500,
              }}
            >
              {stat.label}
            </p>
          </div>
        </BlurFade>
      ))}
    </div>
  );
}
