"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  ArrowRight,
  Factory,
  Flame,
  Zap,
  HardHat,
  Stethoscope,
  Anchor,
  Droplets,
  UtensilsCrossed,
} from "lucide-react";
import { useIsMobileViewport } from "@/lib/useMediaQuery";

const industryItems = [
  { icon: Factory, label: "Manufacturing", slug: "manufacturing" },
  { icon: Flame, label: "Oil & Gas", slug: "oil-gas" },
  { icon: Zap, label: "Energy & Utilities", slug: "power-energy" },
  { icon: HardHat, label: "Infrastructure", slug: "construction" },
  { icon: Stethoscope, label: "Healthcare", slug: "building-automation" },
  { icon: Anchor, label: "Marine", slug: "marine" },
  { icon: Droplets, label: "Water Treatment", slug: "water-wastewater" },
  { icon: UtensilsCrossed, label: "Food & Beverage", slug: "food-beverage" },
];

export default function AboutIndustriesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const isMobile = useIsMobileViewport();
  const disableParallax = Boolean(reduceMotion) || isMobile;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const springCfg = { stiffness: 90, damping: 25, mass: 0.35 };
  const imageY = useSpring(useTransform(scrollYProgress, [0, 1], [-16, 16]), springCfg);

  return (
    <section ref={sectionRef} className="home-about-industries-section">
      <div className="site-container about-industries-grid">
        <motion.div
          className="home-about-card"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="home-about-card-media"
            aria-hidden="true"
            style={disableParallax ? undefined : { y: imageY }}
          >
            <Image
              src="/home/ainmex-building.jpg"
              alt=""
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="home-about-card-img"
            />
            <div className="home-about-card-scrim" />
          </motion.div>

          <div className="home-about-card-content">
            <p className="home-about-eyebrow">About AINMEX</p>
            <h2>
              Driving Industrial
              <br />
              Innovation
            </h2>
            <p className="home-about-copy">
              We connect businesses with dependable industrial supply and sourcing solutions.
            </p>
            <Link href="/about" className="home-about-cta">
              About Us <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </motion.div>

        <motion.div
          className="home-industries-card"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.42, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="home-industries-header">
            <div>
              <h2>Industries We Serve</h2>
              <p>Supporting diverse industries with reliable solutions</p>
            </div>
            <Link href="/industries" className="home-industries-link">
              Explore Industries <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </div>

          <div className="home-stats-grid">
            {industryItems.map((ind) => (
              <Link key={ind.label} href={`/industries#${ind.slug}`} className="home-industry-tile">
                <div className="home-industry-tile-icon" aria-hidden="true">
                  <ind.icon size={18} />
                </div>
                <span>{ind.label}</span>
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
