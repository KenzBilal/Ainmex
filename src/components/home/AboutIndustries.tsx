"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { TextAnimate } from "@/registry/magicui/text-animate";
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
  const reduceMotion = useReducedMotion();

  return (
    <section className="home-about-industries-section">
      <div className="site-container about-industries-grid">
        <motion.div
          className="home-about-card"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="home-about-card-media" aria-hidden="true">
            <Image
              src="/home/ainmex-building.jpg"
              alt=""
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="home-about-card-img"
            />
            <div className="home-about-card-scrim" />
          </div>

          <div className="home-about-card-content">
            <p className="home-about-eyebrow">
              <TextAnimate by="character">About AINMEX</TextAnimate>
            </p>
            <h2>
              <TextAnimate by="character">Driving Industrial</TextAnimate>
              <br />
              <TextAnimate by="character">Innovation</TextAnimate>
            </h2>
            <p className="home-about-copy">
              <TextAnimate by="word">
                We connect businesses with dependable industrial supply and sourcing solutions.
              </TextAnimate>
            </p>
            <Link href="/about" className="home-about-cta">
              About Us <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </motion.div>

        <motion.div
          className="home-industries-card"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="home-industries-header">
            <div>
              <h2>
                <TextAnimate by="character">Industries We Serve</TextAnimate>
              </h2>
              <p>
                <TextAnimate by="word">Supporting diverse industries with reliable solutions</TextAnimate>
              </p>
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
