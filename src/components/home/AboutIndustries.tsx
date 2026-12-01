"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { TextAnimate } from "@/registry/magicui/text-animate";
import { ArrowRight, Factory, Flame, Zap, HardHat, Stethoscope, Anchor, Droplets, UtensilsCrossed } from "lucide-react";

const industryItems = [
  { icon: Factory,         label: "Manufacturing" },
  { icon: Flame,           label: "Oil & Gas" },
  { icon: Zap,             label: "Energy & Utilities" },
  { icon: HardHat,         label: "Infrastructure" },
  { icon: Stethoscope,     label: "Healthcare" },
  { icon: Anchor,          label: "Marine" },
  { icon: Droplets,        label: "Water Treatment" },
  { icon: UtensilsCrossed, label: "Food & Beverage" },
];

export default function AboutIndustriesSection() {
  return (
    <section style={{ padding: "0 0 60px", background: "var(--bg)" }}>
      <div
        className="site-container about-industries-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 20,
          alignItems: "stretch",
        }}
      >
        {/* ── About card ─────────────────────── */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          style={{
            position: "relative",
            borderRadius: 16,
            overflow: "hidden",
            background: "var(--brand-dark)",
            minHeight: 240,
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
          }}
        >
          {/* Background building image — right half */}
          <div
            style={{
              position: "absolute",
              right: 0,
              top: 0,
              bottom: 0,
              width: "55%",
              overflow: "hidden",
            }}
          >
            <Image
              src="/home/ainmex-building.jpg"
              alt="AINMEX building exterior"
              fill
              style={{ objectFit: "cover", objectPosition: "center", opacity: 0.35 }}
            />
            {/* gradient overlay */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(to right, #001d5e 0%, transparent 100%)",
              }}
            />
          </div>

          {/* Content */}
          <div style={{ position: "relative", zIndex: 2, padding: "32px 36px" }}>
            <p
              style={{
                fontSize: "0.75rem",
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.55)",
                marginBottom: 10,
              }}
            >
              <TextAnimate by="character">About AINMEX</TextAnimate>
            </p>
            <h2
              style={{
                fontFamily: "Manrope, system-ui, sans-serif",
                fontSize: "clamp(1.25rem, 2.5vw, 1.75rem)",
                fontWeight: 800,
                color: "white",
                lineHeight: 1.2,
                letterSpacing: "-0.02em",
                marginBottom: 12,
              }}
            >
              <TextAnimate by="character">Driving Industrial</TextAnimate><br />
              <TextAnimate by="character">Innovation</TextAnimate>
            </h2>
            <p
              style={{
                fontSize: "0.875rem",
                color: "rgba(255,255,255,0.65)",
                lineHeight: 1.6,
                marginBottom: 24,
                maxWidth: 300,
              }}
            >
              <TextAnimate by="word">We connect businesses with dependable industrial supply and sourcing solutions.</TextAnimate>
            </p>
            <Link
              href="/about"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "9px 20px",
                background: "white",
                color: "var(--brand-dark)",
                fontFamily: "Manrope, system-ui, sans-serif",
                fontWeight: 700,
                fontSize: "0.875rem",
                borderRadius: 8,
                textDecoration: "none",
                transition: "opacity 0.15s",
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.opacity = "0.9"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.opacity = "1"; }}
            >
              About Us <ArrowRight size={14} />
            </Link>
          </div>
        </motion.div>

        {/* ── Industries We Serve ─────────────── */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          style={{
            background: "var(--bg)",
            border: "1px solid var(--border)",
            borderRadius: 16,
            padding: "32px 36px",
          }}
        >
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 24 }}>
            <div>
              <h2
                style={{
                  fontFamily: "Manrope, system-ui, sans-serif",
                  fontSize: "1.25rem",
                  fontWeight: 800,
                  color: "var(--text-1)",
                  letterSpacing: "-0.02em",
                }}
              >
                <TextAnimate by="character">Industries We Serve</TextAnimate>
              </h2>
              <p style={{ fontSize: "0.8125rem", color: "var(--text-3)", marginTop: 4 }}>
                <TextAnimate by="word">Supporting diverse industries with reliable solutions</TextAnimate>
              </p>
            </div>
            <Link
              href="/industries"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 5,
                fontSize: "0.8125rem",
                fontWeight: 600,
                color: "var(--brand)",
                textDecoration: "none",
                whiteSpace: "nowrap",
                marginTop: 2,
              }}
            >
              Explore Industries <ArrowRight size={13} />
            </Link>
          </div>

          {/* Industry icons grid */}
          <div
            className="home-stats-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 12,
            }}
          >
            {industryItems.map((ind) => (
              <Link
                key={ind.label}
                href="/industries"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 8,
                  padding: "16px 8px",
                  borderRadius: 10,
                  border: "1px solid var(--border)",
                  textDecoration: "none",
                  background: "var(--bg-2)",
                  transition: "border-color 0.15s, background 0.15s, transform 0.15s",
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "var(--brand)";
                  el.style.background = "var(--brand-lighter)";
                  el.style.transform = "translateY(-2px)";
                  const box = el.querySelector("div") as HTMLElement;
                  if (box) box.style.background = "var(--brand)";
                  const icon = el.querySelector("svg") as SVGElement;
                  if (icon) icon.style.color = "white";
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "var(--border)";
                  el.style.background = "var(--bg-2)";
                  el.style.transform = "";
                  const box = el.querySelector("div") as HTMLElement;
                  if (box) box.style.background = "var(--brand-light)";
                  const icon = el.querySelector("svg") as SVGElement;
                  if (icon) icon.style.color = "var(--brand)";
                }}
              >
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 8,
                    background: "var(--brand-light)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    transition: "background 0.15s",
                  }}
                >
                  <ind.icon size={18} style={{ color: "var(--brand)" }} />
                </div>
                <span
                  style={{
                    fontFamily: "Manrope, system-ui, sans-serif",
                    fontSize: "0.6875rem",
                    fontWeight: 700,
                    color: "var(--text-2)",
                    textAlign: "center",
                    lineHeight: 1.3,
                  }}
                >
                  {ind.label}
                </span>
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
