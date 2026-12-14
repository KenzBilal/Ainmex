"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Boxes, Clock, Factory, Layers3 } from "lucide-react";
import { NumberTicker } from "@/components/magicui/number-ticker";
import { useIsMobileViewport } from "@/lib/useMediaQuery";

const stats = [
  {
    value: 19,
    suffix: "+",
    label: "Global brands",
    description: "Genuine components from leading manufacturers, including Schneider Electric, ABB, and Siemens.",
    action: "Explore the catalog",
    href: "/products",
    icon: Boxes,
    layout: "wide",
  },
  {
    value: 6,
    suffix: "",
    label: "Catalog sections",
    description: "Six focused categories covering the needs of industrial operations.",
    action: "Browse the catalog",
    href: "/products",
    icon: Layers3,
    layout: "compact",
  },
  {
    value: 1,
    suffix: " day",
    label: "Typical response",
    description: "Our team responds to sourcing enquiries within one business day.",
    action: "Start an enquiry",
    href: "/contact",
    icon: Clock,
    layout: "compact",
  },
  {
    value: 8,
    suffix: "",
    label: "Industries served",
    description: "Supporting teams across manufacturing, energy, infrastructure, marine, and more.",
    action: "Explore industries",
    href: "/industries",
    icon: Factory,
    layout: "wide",
  },
];

export default function AboutStats() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const isMobile = useIsMobileViewport();
  const disableParallax = Boolean(reduceMotion) || isMobile;
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const springCfg = { stiffness: 90, damping: 25, mass: 0.35 };
  const wideY = useSpring(useTransform(scrollYProgress, [0, 0.5, 1], [12, 0, -10]), springCfg);
  const compactY = useSpring(useTransform(scrollYProgress, [0, 0.5, 1], [22, 0, -16]), springCfg);

  return (
    <section ref={sectionRef} className="about-bento-section" aria-labelledby="about-bento-title">
      <div className="site-container">
        <div className="about-bento-heading">
          <span className="section-accent section-accent-centered" />
          <h2 id="about-bento-title" className="section-title">
            A supply network built for real operations
          </h2>
          <p className="section-subtitle">
            The category coverage and industry reach behind every sourcing request.
          </p>
        </div>

        <div className="about-bento-grid">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              style={disableParallax ? undefined : { y: stat.layout === "wide" ? wideY : compactY }}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.16 }}
              transition={{ duration: 0.4, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <article className={`about-bento-card about-bento-card-${stat.layout}`}>
                <div className="about-bento-card-top">
                  <span className="about-bento-icon" aria-hidden="true">
                    <stat.icon size={20} />
                  </span>
                  <span className="about-bento-label">{stat.label}</span>
                </div>
                <div>
                  <p className="about-bento-value" aria-label={`${stat.value}${stat.suffix}`}>
                    <NumberTicker value={stat.value} />
                    {stat.suffix}
                  </p>
                  <p className="about-bento-description">{stat.description}</p>
                </div>
                <Link className="about-bento-link" href={stat.href}>
                  {stat.action}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </article>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
