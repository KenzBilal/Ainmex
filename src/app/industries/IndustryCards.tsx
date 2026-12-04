"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Flame,
  Factory,
  Zap,
  Droplets,
  UtensilsCrossed,
  HardHat,
  Anchor,
  Building2,
  RotateCcw,
} from "lucide-react";
import { categories } from "@/data/categories";

type Icon = React.ComponentType<{ size?: number }>;

const iconMap: Record<string, Icon> = {
  Flame,
  Factory,
  Zap,
  Droplets,
  UtensilsCrossed,
  HardHat,
  Anchor,
  Building2,
};

type Industry = {
  id: string;
  slug: string;
  name: string;
  icon: string;
  description: string;
  details: string;
  relatedCategories: string[];
};

function IndustryRowCard({
  industry,
  sectorIndex,
}: {
  industry: Industry;
  sectorIndex: number;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const Icon = iconMap[industry.icon] ?? Factory;

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });
  const indexY = useSpring(useTransform(scrollYProgress, [0, 1], [10, -10]), {
    stiffness: 110,
    damping: 26,
    mass: 0.3,
  });

  const relatedCats = industry.relatedCategories
    .map((slug) => categories.find((c) => c.slug === slug))
    .filter((cat): cat is NonNullable<typeof cat> => Boolean(cat));
  const equipmentItems = Array.from(new Set(relatedCats.flatMap((cat) => cat.items))).slice(0, 6);

  return (
    <motion.article
      ref={cardRef}
      id={industry.slug}
      layout={!reduceMotion}
      className="industries-grid"
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={reduceMotion ? undefined : { opacity: 0, scale: 0.985, y: -8 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
      whileHover={reduceMotion ? undefined : { y: -2 }}
    >
      <div className="industry-summary">
        <div className="industry-summary-top">
          <motion.div
            className="icon-badge-lg industry-summary-icon"
            style={{ marginBottom: 0 }}
            whileHover={reduceMotion ? undefined : { scale: 1.06 }}
            transition={{ type: "spring", stiffness: 360, damping: 22 }}
          >
            <Icon size={22} />
          </motion.div>
          <motion.span
            className="industry-index"
            style={reduceMotion ? undefined : { y: indexY }}
          >
            {String(sectorIndex).padStart(2, "0")}
          </motion.span>
        </div>
        <h3>{industry.name}</h3>
        <p>{industry.description}</p>
      </div>

      <div className="industry-details">
        <p className="industry-details-copy">{industry.details}</p>

        {equipmentItems.length > 0 && (
          <div className="industry-equipment-block">
            <p className="industry-related-label">Typical Equipment Supplied</p>
            <ul className="industry-equipment-list">
              {equipmentItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="industry-details-footer">
          {relatedCats.length > 0 && (
            <div>
              <p className="industry-related-label">Catalog Categories</p>
              <div className="industry-chips">
                {relatedCats.map((cat) => (
                  <Link key={cat.slug} href={`/products#${cat.slug}`} className="industry-chip">
                    {cat.name} <ArrowRight size={11} aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          <motion.div
            whileHover={reduceMotion ? undefined : { y: -1 }}
            whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            className="industry-enquire-wrap"
          >
            <Link
              href={`/contact?subject=Request%20a%20Quote&sector=${encodeURIComponent(industry.name)}`}
              className="industry-enquire-link"
            >
              Enquire for {industry.name} <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </motion.div>
        </div>
      </div>
    </motion.article>
  );
}

export default function IndustryCards({ industries }: { industries: Industry[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const explorerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: explorerRef,
    offset: ["start 75%", "end 85%"],
  });
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });

  const filteredIndustries =
    selectedCategory === "all"
      ? industries
      : industries.filter((ind) => ind.relatedCategories.includes(selectedCategory));

  return (
    <div ref={explorerRef} className="industries-explorer">
      {/* Toolbar: Scroll progress rail + Category filter */}
      <div className="industries-toolbar">
        <div className="industries-progress-track" aria-hidden="true">
          <motion.div
            className="industries-progress-fill"
            style={reduceMotion ? { scaleX: 1 } : { scaleX }}
          />
        </div>

        <div className="industries-toolbar-header">
          <div>
            <span className="section-accent" />
            <h2 className="section-title">Sectors we support</h2>
            <p className="section-subtitle">
              Filter by supply category or select a sector to review sourcing scope.
            </p>
          </div>
          <div className="industries-count-row">
            <p className="industries-count" aria-live="polite">
              Showing <strong>{filteredIndustries.length}</strong> of {industries.length} sectors
            </p>
            {selectedCategory !== "all" && (
              <button
                type="button"
                className="industries-reset-btn"
                onClick={() => setSelectedCategory("all")}
              >
                <RotateCcw size={12} aria-hidden="true" /> Reset
              </button>
            )}
          </div>
        </div>

        <div className="industries-filter-bar" role="tablist" aria-label="Filter industries by supply category">
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            className={`industries-filter-pill ${selectedCategory === "all" ? "is-active" : ""}`}
            onClick={() => setSelectedCategory("all")}
          >
            {selectedCategory === "all" && (
              <motion.span
                layoutId="industry-filter-pill-bg"
                className="industries-filter-pill-bg"
                transition={
                  reduceMotion
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 380, damping: 32 }
                }
              />
            )}
            <span className="industries-filter-pill-label">All Sectors ({industries.length})</span>
          </button>

          {categories.map((cat) => {
            const count = industries.filter((ind) => ind.relatedCategories.includes(cat.slug)).length;
            const active = selectedCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                role="tab"
                aria-selected={active}
                className={`industries-filter-pill ${active ? "is-active" : ""}`}
                onClick={() => setSelectedCategory(cat.slug)}
              >
                {active && (
                  <motion.span
                    layoutId="industry-filter-pill-bg"
                    className="industries-filter-pill-bg"
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 380, damping: 32 }
                    }
                  />
                )}
                <span className="industries-filter-pill-label">
                  {cat.name} ({count})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Fluid Sector List */}
      <motion.div layout={!reduceMotion} className="industries-list">
        <AnimatePresence mode="popLayout" initial={false}>
          {filteredIndustries.map((industry) => {
            const sectorIndex = industries.findIndex((item) => item.slug === industry.slug) + 1;
            return (
              <IndustryRowCard
                key={industry.slug}
                industry={industry}
                sectorIndex={sectorIndex}
              />
            );
          })}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
