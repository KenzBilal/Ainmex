"use client";

import Image from "next/image";
import Link from "next/link";
import { BlurFade } from "@/components/magicui/blur-fade";
import { TextAnimate } from "@/registry/magicui/text-animate";
import { ArrowRight } from "lucide-react";

const catData = [
  {
    slug: "lv-switchgear",
    label: "Electrical\nComponents",
    image: "/cat-electrical.jpg",
  },
  {
    slug: "vfd-drives",
    label: "Industrial\nAutomation",
    image: "/cat-automation.jpg",
  },
  {
    slug: "sensors",
    label: "Sensors &\nInstrumentation",
    image: "/cat-sensors.jpg",
  },
  {
    slug: "relays",
    label: "Mechanical\nComponents",
    image: "/cat-mechanical.jpg",
  },
  {
    slug: "plc-hmi-scada",
    label: "Enclosures &\nPanels",
    image: "/cat-enclosures.jpg",
  },
  {
    slug: "networking-communication",
    label: "Power\nSupplies",
    image: "/cat-electrical.jpg",
  },
];

export default function ProductCategoriesSection() {
  return (
    <section style={{ padding: "56px 0 60px", background: "var(--bg)" }}>
      <div className="site-container">
        {/* Header */}
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 32 }}>
          <div>
            <span className="section-accent" />
            <h2 className="section-title">
              <TextAnimate by="character">Our Product Categories</TextAnimate>
            </h2>
            <p className="section-subtitle">
              <TextAnimate by="word">Explore our comprehensive range of industrial products</TextAnimate>
            </p>
          </div>
          <Link
            href="/products"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              fontSize: "0.875rem",
              fontWeight: 600,
              color: "var(--brand)",
              textDecoration: "none",
              whiteSpace: "nowrap",
              marginBottom: 4,
            }}
          >
            View All Products <ArrowRight size={15} />
          </Link>
        </div>

        {/* Grid */}
        <div
          className="category-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(190px, 1fr))",
            gap: 16,
          }}
        >
          {catData.map((cat, i) => (
            <BlurFade key={cat.slug} inView delay={i * 0.07} duration={0.4} direction="up">
              <Link
                href={`/products?category=${cat.slug}`}
                className="card"
                style={{
                  display: "block",
                  textDecoration: "none",
                  overflow: "hidden",
                }}
              >
                {/* Image area */}
                <div
                  className="category-card-image"
                  style={{
                    position: "relative",
                    height: 140,
                    background: "var(--bg-2)",
                    overflow: "hidden",
                  }}
                >
                  <Image
                    src={cat.image}
                    alt={cat.label.replace("\n", " ")}
                    fill
                    style={{ objectFit: "cover", transition: "transform 0.35s ease" }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "scale(1.06)"; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = "scale(1)"; }}
                  />
                </div>

                {/* Label + arrow */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "14px 16px",
                    borderTop: "1px solid var(--border)",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "Manrope, system-ui, sans-serif",
                      fontWeight: 700,
                      fontSize: "0.8125rem",
                      color: "var(--text-1)",
                      whiteSpace: "pre-line",
                      lineHeight: 1.3,
                    }}
                  >
                    {cat.label}
                  </span>
                  <ArrowRight size={16} style={{ color: "var(--brand)", flexShrink: 0 }} />
                </div>
              </Link>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
