"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { NumberTicker } from "@/components/magicui/number-ticker";
import { useIsMobileViewport } from "@/lib/useMediaQuery";

const heroStats = [
  { value: 6, padZero: true, label: "Supply categories", sub: "Electrical to safety" },
  { value: 19, suffix: "+", label: "Global brands", sub: "Authorised OEMs" },
  { value: 8, padZero: true, label: "Core sectors", sub: "Plant, oil & marine" },
  { value: 1, suffix: " Day", label: "Response SLA", sub: "Dubai sourcing desk" },
];

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const isMobile = useIsMobileViewport();
  const disableParallax = Boolean(reduceMotion) || isMobile;

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const springCfg = { stiffness: 90, damping: 24, mass: 0.35 };
  const copyY = useSpring(useTransform(scrollYProgress, [0, 1], [0, -24]), springCfg);
  const mediaY = useSpring(useTransform(scrollYProgress, [0, 1], [0, 26]), springCfg);
  const mediaScale = useSpring(useTransform(scrollYProgress, [0, 1], [1, 1.05]), springCfg);

  return (
    <section ref={heroRef} className="buyer-hero" aria-labelledby="buyer-hero-title">
      <div className="site-container buyer-hero-inner">
        <motion.div
          className="buyer-hero-copy"
          style={disableParallax ? undefined : { y: copyY }}
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="buyer-hero-eyebrow">Industrial supply · Dubai, UAE</p>
          <h1 id="buyer-hero-title">
            Source industrial equipment with <span>more clarity.</span>
          </h1>
          <p className="buyer-hero-description">
            Find electrical, mechanical, automation, construction, oil and gas, and safety supplies through one
            straightforward enquiry.
          </p>
          <div className="buyer-hero-actions">
            <motion.div whileHover={reduceMotion ? undefined : { y: -1 }} whileTap={reduceMotion ? undefined : { scale: 0.98 }}>
              <Link href="/contact?subject=Request%20a%20Quote" className="btn-blue">
                Request a quote <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </motion.div>
            <Link href="/products" className="buyer-hero-secondary">
              Browse product categories <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
          <ul className="buyer-hero-points" aria-label="Enquiry information">
            <li>
              <Check size={15} aria-hidden="true" /> Share a part number or specification
            </li>
            <li>
              <Check size={15} aria-hidden="true" /> Tell us quantity and delivery location
            </li>
          </ul>
        </motion.div>

        <motion.div
          className="buyer-hero-image"
          style={disableParallax ? undefined : { y: mediaY }}
          initial={reduceMotion ? false : { opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.52, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="buyer-hero-image-frame"
            style={disableParallax ? undefined : { scale: mediaScale }}
          >
            <Image
              src="/hero-refinery.jpg"
              alt="Industrial refinery at dusk"
              fill
              priority
              sizes="(max-width: 760px) 100vw, 52vw"
              style={{ objectFit: "cover", objectPosition: "center" }}
            />
          </motion.div>
          <div className="buyer-hero-image-label">
            <span>AINMEX</span>
            <span>Industrial sourcing · UAE</span>
          </div>
        </motion.div>
      </div>

      {/* Capability Strip */}
      <div className="buyer-hero-kpi-bar">
        <div className="site-container buyer-hero-kpi-grid">
          {heroStats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              className="buyer-hero-kpi-item"
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.36, delay: 0.14 + idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="buyer-hero-kpi-value" aria-label={`${stat.value}${stat.suffix ?? ""}`}>
                {stat.padZero && stat.value < 10 ? "0" : ""}
                <NumberTicker value={stat.value} />
                {stat.suffix ?? ""}
              </span>
              <div className="buyer-hero-kpi-copy">
                <strong>{stat.label}</strong>
                <span>{stat.sub}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
