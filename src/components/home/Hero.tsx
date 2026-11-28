"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";

const slides = [
  {
    id: 0,
    eyebrow: "Industrial Equipment Supplier",
    title: "Connecting Industries",
    titleBlue: "Without Limits.",
    subtitle: "Your trusted partner for industrial products and innovative solutions. Based in Dubai, UAE.",
    image: "/hero-refinery.jpg",
    position: "center",
  },
  {
    id: 1,
    eyebrow: "Global Sourcing Network",
    title: "Genuine Components,",
    titleBlue: "Delivered Globally.",
    subtitle: "19+ leading manufacturers. VFDs, PLCs, switchgear and more for every industrial requirement.",
    image: "/hero-control-room.jpg",
    position: "center left",
  },
  {
    id: 2,
    eyebrow: "11 Product Categories",
    title: "Every Component",
    titleBlue: "Your Operation Needs.",
    subtitle: "From automation to instrumentation — the full spectrum of industrial components, in stock.",
    image: "/hero-port.jpg",
    position: "center",
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(c => (c + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[current];

  return (
    <section
      style={{
        position: "relative",
        width: "100%",
        overflow: "hidden",
        background: "var(--bg-2)",
      }}
    >
      {/* Mobile: stacked layout */}
      <style>{`
        .hero-inner {
          display: flex;
          height: clamp(420px, 56vh, 600px);
        }
        .hero-left {
          position: relative;
          z-index: 2;
          width: clamp(300px, 42%, 520px);
          flex-shrink: 0;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 0 48px;
          background: var(--bg);
          clip-path: polygon(0 0, 92% 0, 100% 100%, 0 100%);
        }
        .hero-right {
          position: relative;
          flex: 1;
          overflow: hidden;
        }
        @media (max-width: 768px) {
          .hero-inner {
            flex-direction: column;
            height: auto;
          }
          .hero-left {
            width: 100%;
            clip-path: none;
            padding: 36px 24px 32px;
            order: 2;
          }
          .hero-right {
            height: 220px;
            order: 1;
          }
        }
      `}</style>

      <div className="hero-inner">
        {/* Left content panel */}
        <div className="hero-left">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
            >
              <p style={{
                fontSize: "0.6875rem",
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "var(--brand)",
                marginBottom: 10,
              }}>
                {slide.eyebrow}
              </p>

              <h1
                style={{
                  fontFamily: "Manrope, system-ui, sans-serif",
                  fontSize: "clamp(1.625rem, 3.5vw, 2.75rem)",
                  fontWeight: 800,
                  lineHeight: 1.1,
                  letterSpacing: "-0.025em",
                  color: "var(--text-1)",
                  marginBottom: 4,
                }}
              >
                {slide.title}
                <br />
                <span style={{ color: "var(--brand)" }}>{slide.titleBlue}</span>
              </h1>

              <p
                style={{
                  fontSize: "0.9375rem",
                  color: "var(--text-3)",
                  lineHeight: 1.6,
                  margin: "16px 0 28px",
                  maxWidth: 340,
                }}
              >
                {slide.subtitle}
              </p>

              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <Link href="/products" className="btn-blue">
                  Browse Products <ArrowRight size={15} />
                </Link>
                <Link href="/contact" className="btn-outline-white">
                  Enquire Now <ArrowRight size={15} />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Slide dots */}
          <div style={{ display: "flex", gap: 8, marginTop: 32 }}>
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                style={{
                  width: i === current ? 24 : 8,
                  height: 8,
                  borderRadius: 4,
                  background: i === current ? "var(--brand)" : "var(--border-2)",
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  padding: 0,
                }}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Right image panel */}
        <div className="hero-right">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              style={{ position: "absolute", inset: 0 }}
            >
              <Image
                src={slide.image}
                alt="Industrial facility"
                fill
                style={{ objectFit: "cover", objectPosition: slide.position }}
                priority
              />
              {/* Dark mode overlay so image doesn't blast light at night */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "rgba(0,0,0,0)",
                  transition: "background 0.3s",
                }}
                className="hero-img-overlay"
              />
            </motion.div>
          </AnimatePresence>
          <div className="hero-floating-gallery" aria-hidden="true">
            <div className="hero-floating-card hero-floating-card-one">
              <Image src="/cat-electrical.jpg" alt="" fill sizes="(max-width: 768px) 0px, 28vw" />
              <span>Power &amp; protection</span>
            </div>
            <div className="hero-floating-card hero-floating-card-two">
              <Image src="/cat-automation.jpg" alt="" fill sizes="(max-width: 768px) 0px, 30vw" />
              <span>Industrial automation</span>
            </div>
            <div className="hero-floating-card hero-floating-card-three">
              <Image src="/cat-sensors.jpg" alt="" fill sizes="(max-width: 768px) 0px, 22vw" />
              <span>Sensors &amp; instrumentation</span>
            </div>
            <div className="hero-gallery-stamp"><strong>19+</strong><span>global manufacturers</span></div>
          </div>
        </div>
      </div>

      <style>{`
        .dark .hero-img-overlay {
          background: rgba(0, 0, 0, 0.35) !important;
        }
      `}</style>
    </section>
  );
}
