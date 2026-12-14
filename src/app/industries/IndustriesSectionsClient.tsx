"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight, CheckCircle2, Layers3, ShieldCheck } from "lucide-react";
import { NumberTicker } from "@/components/magicui/number-ticker";
import { useIsMobileViewport } from "@/lib/useMediaQuery";

type HeroStat = {
  value: number;
  padZero?: boolean;
  suffix?: string;
  label: string;
  detail: string;
};

const sectorStandards = [
  {
    icon: ShieldCheck,
    title: "Authorised Channel Sourcing",
    body: "Genuine equipment sourced through verified distribution channels across 19+ global manufacturers including Schneider Electric, ABB, Siemens, and Allen-Bradley.",
  },
  {
    icon: Layers3,
    title: "Technical Cross-Referencing",
    body: "Compatibility checks, category guidance, and practical alternatives reviewed by our sourcing desk before you commit to an order.",
  },
  {
    icon: CheckCircle2,
    title: "Single Parts to Project Supply",
    body: "Responsive fulfilment supporting urgent maintenance replacements, shutdown windows, and multi-line capital procurement.",
  },
];

export function IndustriesHero({ stats }: { stats: HeroStat[] }) {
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
  const metricsY = useSpring(useTransform(scrollYProgress, [0, 1], [0, 28]), springCfg);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.82]);

  return (
    <section ref={heroRef} className="industries-hero" aria-labelledby="industries-hero-title">
      <motion.div
        className="site-container industries-hero-inner"
        style={disableParallax ? undefined : { opacity: heroOpacity }}
      >
        <motion.div
          className="industries-hero-copy"
          style={disableParallax ? undefined : { y: copyY }}
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.p
            className="industries-hero-eyebrow"
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.04 }}
          >
            Sector Focus · 8 Core Industries
          </motion.p>
          <h1 id="industries-hero-title">Industrial supply built for demanding sectors.</h1>
          <p className="industries-hero-description">
            AINMEX supplies electrical, automation, mechanical, and safety components to teams operating across eight
            critical industries. Every environment carries different constraints — we source accordingly.
          </p>
          <div className="industries-hero-actions">
            <motion.div
              whileHover={reduceMotion ? undefined : { y: -1 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            >
              <Link href="/contact?subject=Request%20a%20Quote" className="btn-blue">
                Request Sector Quote <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </motion.div>
            <motion.div
              whileHover={reduceMotion ? undefined : { y: -1 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            >
              <Link href="/products" className="btn-ghost-light">
                Browse Catalog
              </Link>
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          className="industries-hero-metrics"
          aria-label="AINMEX sector coverage summary"
          style={disableParallax ? undefined : { y: metricsY }}
          initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="industries-hero-metric"
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.14 + index * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="industries-hero-metric-value" aria-label={`${stat.value}${stat.suffix ?? ""}`}>
                {stat.padZero && stat.value < 10 ? "0" : ""}
                <NumberTicker value={stat.value} />
                {stat.suffix ?? ""}
              </span>
              <strong>{stat.label}</strong>
              <span>{stat.detail}</span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

export function IndustriesStandardsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const isMobile = useIsMobileViewport();
  const disableParallax = Boolean(reduceMotion) || isMobile;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const springCfg = { stiffness: 85, damping: 24, mass: 0.35 };
  const middleOffset = useSpring(useTransform(scrollYProgress, [0, 0.5, 1], [14, 0, -10]), springCfg);
  const outerOffset = useSpring(useTransform(scrollYProgress, [0, 0.5, 1], [24, 0, -16]), springCfg);

  return (
    <section ref={sectionRef} className="industries-standards-section" aria-labelledby="industries-standards-title">
      <div className="site-container">
        <motion.div
          className="industries-standards-heading"
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-accent" />
          <h2 id="industries-standards-title" className="section-title">
            Built for procurement clarity across every sector
          </h2>
          <p className="section-subtitle">
            Consistent sourcing standards applied whether you operate a refinery, plant, vessel, or commercial facility.
          </p>
        </motion.div>

        <div className="industries-standards-grid">
          {sectorStandards.map((item, index) => (
            <motion.article
              key={item.title}
              className="industries-standard-card"
              style={disableParallax ? undefined : { y: index === 1 ? middleOffset : outerOffset }}
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.42, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={reduceMotion ? undefined : { y: -3 }}
            >
              <div className="icon-badge-md" aria-hidden="true">
                <item.icon size={19} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function IndustriesCtaSection() {
  const ctaRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const isMobile = useIsMobileViewport();
  const disableParallax = Boolean(reduceMotion) || isMobile;
  const { scrollYProgress } = useScroll({
    target: ctaRef,
    offset: ["start end", "center center"],
  });
  const springCfg = { stiffness: 95, damping: 24, mass: 0.3 };
  const bannerScale = useSpring(useTransform(scrollYProgress, [0, 1], [0.975, 1]), springCfg);

  return (
    <section ref={ctaRef} className="section-band section-band-bg">
      <div className="site-container">
        <motion.div
          className="industries-cta-banner"
          style={disableParallax ? undefined : { scale: bannerScale }}
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="industries-cta-copy">
            <p className="industries-cta-eyebrow">Sector Sourcing</p>
            <h2>Operating in one of these sectors?</h2>
            <p>
              Share your part number, specification, or project schedule and our team will follow up with relevant
              sourcing options.
            </p>
          </div>
          <div className="industries-cta-actions">
            <motion.div
              whileHover={reduceMotion ? undefined : { y: -1 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            >
              <Link href="/contact?subject=Request%20a%20Quote" className="btn-blue">
                Start an Enquiry <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </motion.div>
            <motion.div
              whileHover={reduceMotion ? undefined : { y: -1 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            >
              <Link href="/products" className="btn-ghost-light">
                Browse Catalog
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
