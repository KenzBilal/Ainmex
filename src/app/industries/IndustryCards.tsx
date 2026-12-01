"use client";

import Link from "next/link";
import { ArrowRight, Flame, Factory, Zap, Droplets, UtensilsCrossed, HardHat, Anchor, Building2 } from "lucide-react";
import { BlurFade } from "@/components/magicui/blur-fade";
import { BorderBeam } from "@/components/magicui/border-beam";
import { categories } from "@/data/categories";
import HorizontalScrollRegion from "@/components/ui/HorizontalScrollRegion";

type Icon = React.ComponentType<{ size?: number; style?: React.CSSProperties }>;

const iconMap: Record<string, Icon> = {
  Flame, Factory, Zap, Droplets, UtensilsCrossed, HardHat, Anchor, Building2,
};

type Industry = {
  slug: string;
  name: string;
  icon: string;
  description: string;
  details: string;
  relatedCategories: string[];
};

export default function IndustryCards({ industries }: { industries: Industry[] }) {
  return (
    <HorizontalScrollRegion className="industries-list" label="Industries we serve" style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {industries.map((industry, i) => {
        const Icon = iconMap[industry.icon] ?? Factory;
        const relatedCats = industry.relatedCategories
          .map((slug) => categories.find((c) => c.slug === slug))
          .filter(Boolean);

        return (
          <BlurFade key={industry.slug} inView delay={i * 0.08} duration={0.5} direction="up">
            <div
              id={industry.slug}
              className="industries-grid"
              style={{
                borderRadius: 14,
                border: "1px solid var(--border)",
                overflow: "hidden",
                background: "var(--bg-card)",
                display: "grid",
                gridTemplateColumns: "280px 1fr",
                position: "relative",
              }}
            >
              {i === 0 && (
                <BorderBeam size={100} duration={8} colorFrom="var(--brand)" colorTo="var(--brand-mid)" borderWidth={1.5} />
              )}

              {/* Left — icon + name */}
              <div
                className="industry-summary"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  padding: "36px 32px",
                  borderRight: "1px solid var(--border)",
                  background: i % 2 === 0 ? "var(--bg-2)" : "var(--bg-3)",
                }}
              >
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 12,
                    background: "var(--brand-light)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 16,
                  }}
                >
                  <Icon size={24} style={{ color: "var(--brand)" }} />
                </div>
                <h2
                  style={{
                    fontFamily: "Manrope, system-ui, sans-serif",
                    fontSize: "1.125rem",
                    fontWeight: 800,
                    color: "var(--text-1)",
                    letterSpacing: "-0.02em",
                    marginBottom: 8,
                  }}
                >
                  {industry.name}
                </h2>
                <p style={{ fontSize: "0.8125rem", color: "var(--text-3)", lineHeight: 1.5 }}>
                  {industry.description}
                </p>
              </div>

              {/* Right — details + categories */}
              <div className="industry-details" style={{ padding: "32px 36px" }}>
                <p style={{ fontSize: "0.875rem", color: "var(--text-2)", lineHeight: 1.7, marginBottom: 24 }}>
                  {industry.details}
                </p>

                {relatedCats.length > 0 && (
                  <div>
                    <p style={{ fontSize: "0.6875rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--text-3)", marginBottom: 10 }}>
                      Related Catalog Sections
                    </p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                      {relatedCats.map((cat) => cat && (
                        <Link
                          key={cat.slug}
                          href={`/products#${cat.slug}`}
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 5,
                            padding: "5px 12px",
                            borderRadius: 6,
                            border: "1px solid var(--border)",
                            background: "var(--bg-2)",
                            fontSize: "0.75rem",
                            fontWeight: 600,
                            color: "var(--brand)",
                            textDecoration: "none",
                            transition: "border-color 0.15s, background 0.15s",
                          }}
                          onMouseEnter={e => {
                            (e.currentTarget as HTMLElement).style.borderColor = "var(--brand)";
                            (e.currentTarget as HTMLElement).style.background = "var(--brand-lighter)";
                          }}
                          onMouseLeave={e => {
                            (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
                            (e.currentTarget as HTMLElement).style.background = "var(--bg-2)";
                          }}
                        >
                          {cat.name} <ArrowRight size={11} />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </BlurFade>
        );
      })}
    </HorizontalScrollRegion>
  );
}
