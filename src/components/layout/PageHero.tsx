"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { NumberTicker } from "@/components/magicui/number-ticker";
import { useIsMobileViewport } from "@/lib/useMediaQuery";

export type PageHeroMetric = {
  value: number;
  padZero?: boolean;
  suffix?: string;
  label: string;
  detail: string;
};

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  primaryAction?: { label: string; href: string };
  secondaryAction?: { label: string; href: string };
  metrics?: PageHeroMetric[];
};

export default function PageHero({
  eyebrow,
  title,
  description,
  primaryAction,
  secondaryAction,
  metrics,
}: PageHeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const isMobile = useIsMobileViewport();
  const disableParallax = Boolean(reduceMotion) || isMobile;
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const springCfg = { stiffness: 95, damping: 26, mass: 0.35 };
  const copyY = useSpring(useTransform(scrollYProgress, [0, 1], [0, -20]), springCfg);
  const metricsY = useSpring(useTransform(scrollYProgress, [0, 1], [0, 22]), springCfg);

  const hasMetrics = Boolean(metrics && metrics.length > 0);

  return (
    <section ref={heroRef} className="page-hero">
      <div className={`site-container page-hero-inner ${hasMetrics ? "has-metrics" : ""}`}>
        <motion.div
          className="page-hero-copy"
          style={disableParallax ? undefined : { y: copyY }}
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        >
          {eyebrow && <p className="page-hero-eyebrow">{eyebrow}</p>}
          <h1 className="page-hero-title">{title}</h1>
          {description && <p className="page-hero-description">{description}</p>}
          {(primaryAction || secondaryAction) && (
            <div className="page-hero-actions">
              {primaryAction && (
                <Link href={primaryAction.href} className="btn-blue">
                  {primaryAction.label} <ArrowRight size={15} aria-hidden="true" />
                </Link>
              )}
              {secondaryAction && (
                <Link href={secondaryAction.href} className="btn-ghost-light">
                  {secondaryAction.label}
                </Link>
              )}
            </div>
          )}
        </motion.div>

        {hasMetrics && metrics && (
          <motion.div
            className="industries-hero-metrics"
            style={disableParallax ? undefined : { y: metricsY }}
            initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.48, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            {metrics.map((stat, idx) => (
              <motion.div
                key={stat.label}
                className="industries-hero-metric"
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.34, delay: 0.12 + idx * 0.05 }}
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
        )}
      </div>
    </section>
  );
}
