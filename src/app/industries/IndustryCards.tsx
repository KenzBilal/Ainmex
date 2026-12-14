"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Flame,
  Factory,
  Zap,
  Droplets,
  UtensilsCrossed,
  HardHat,
  Anchor,
  Building2,
  RotateCcw,
  SlidersHorizontal,
} from "lucide-react";
import MobileSheet from "@/components/ui/MobileSheet";
import { useIsMobileViewport } from "@/lib/useMediaQuery";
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

const shortCategoryNames: Record<string, string> = {
  "electrical-solutions": "Electrical",
  "mechanical-components": "Mechanical",
  "automation-control": "Automation",
  construction: "Construction",
  "oil-gas": "Oil & Gas",
  "fire-safety": "Fire & Safety",
};

export default function IndustryCards({ industries }: { industries: Industry[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [expandedSlug, setExpandedSlug] = useState<string>(industries[0]?.slug ?? "");
  const [filterSheetOpen, setFilterSheetOpen] = useState(false);

  const explorerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const isMobile = useIsMobileViewport();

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
      {/* Toolbar: Scroll progress rail + Compact Mobile Filter Sheet trigger / Desktop pill tabs */}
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
              Filter by supply category or tap any sector below for equipment details.
            </p>
          </div>
          <div className="industries-count-row">
            <p className="industries-count" aria-live="polite">
              Showing <strong>{filteredIndustries.length}</strong> of {industries.length} sectors
            </p>
            <button
              type="button"
              className="mobile-filter-trigger md:hidden"
              onClick={() => setFilterSheetOpen(true)}
              aria-label="Filter sectors by category"
            >
              <SlidersHorizontal size={15} aria-hidden="true" />
              <span>
                {selectedCategory === "all"
                  ? "Filter"
                  : shortCategoryNames[selectedCategory] ?? "Filtered"}
              </span>
              {selectedCategory !== "all" && <span className="mobile-filter-badge">1</span>}
            </button>
            {selectedCategory !== "all" && (
              <button
                type="button"
                className="industries-reset-btn hidden md:inline-flex"
                onClick={() => setSelectedCategory("all")}
              >
                <RotateCcw size={12} aria-hidden="true" /> Reset
              </button>
            )}
          </div>
        </div>

        {/* Mobile single-row scrollable quick-filter strip */}
        <div className="mobile-scroll-pills-wrap md:hidden" role="tablist" aria-label="Quick sector filter">
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            className={`mobile-scroll-pill ${selectedCategory === "all" ? "is-active" : ""}`}
            onClick={() => setSelectedCategory("all")}
          >
            All ({industries.length})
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
                className={`mobile-scroll-pill ${active ? "is-active" : ""}`}
                onClick={() => setSelectedCategory(cat.slug)}
              >
                {shortCategoryNames[cat.slug] ?? cat.name} ({count})
              </button>
            );
          })}
        </div>

        {/* Desktop animated pill bar */}
        <div className="industries-filter-bar hidden md:flex" role="tablist" aria-label="Filter industries by supply category">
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
            <span className="industries-filter-pill-label">All ({industries.length})</span>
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
                  {shortCategoryNames[cat.slug] ?? cat.name} ({count})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop clean 2-col cards | Mobile crisp expandable sector accordions */}
      <div className="industries-list" role="region" aria-label="Industries list">
        {filteredIndustries.map((industry) => {
          const Icon = iconMap[industry.icon] ?? Factory;
          const sectorIndex = industries.findIndex((item) => item.slug === industry.slug) + 1;
          const relatedCats = industry.relatedCategories
            .map((slug) => categories.find((c) => c.slug === slug))
            .filter((cat): cat is NonNullable<typeof cat> => Boolean(cat));
          const equipmentItems = Array.from(new Set(relatedCats.flatMap((cat) => cat.items))).slice(0, 6);
          const isExpanded = !isMobile || filteredIndustries.length <= 2 || expandedSlug === industry.slug;

          return (
            <article
              key={industry.slug}
              id={industry.slug}
              className={`industries-grid ${isExpanded ? "is-expanded" : ""}`}
            >
              {/* Mobile Interactive Accordion Trigger */}
              <button
                type="button"
                className="industry-mobile-trigger md:hidden"
                aria-expanded={isExpanded}
                onClick={() => setExpandedSlug((prev) => (prev === industry.slug ? "" : industry.slug))}
              >
                <div className="icon-badge-lg industry-summary-icon" style={{ marginBottom: 0 }}>
                  <Icon size={20} />
                </div>
                <div className="industry-mobile-trigger-copy">
                  <span className="industry-index">{String(sectorIndex).padStart(2, "0")}</span>
                  <h3>{industry.name}</h3>
                  <p>{industry.description}</p>
                </div>
                <ChevronDown
                  size={18}
                  aria-hidden="true"
                  className={`catalog-mobile-chevron ${isExpanded ? "is-open" : ""}`}
                />
              </button>

              {/* Desktop Static Left Column */}
              <div className="industry-summary hidden md:flex">
                <div className="industry-summary-top">
                  <div className="icon-badge-lg industry-summary-icon" style={{ marginBottom: 0 }}>
                    <Icon size={22} />
                  </div>
                  <span className="industry-index">{String(sectorIndex).padStart(2, "0")}</span>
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

                  <div className="industry-enquire-wrap">
                    <Link
                      href={`/contact?subject=Request%20a%20Quote&sector=${encodeURIComponent(industry.name)}`}
                      className="industry-enquire-link"
                    >
                      Enquire for {industry.name} <ArrowUpRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Vaul Filter Sheet */}
      <MobileSheet
        open={filterSheetOpen}
        onOpenChange={setFilterSheetOpen}
        title="Filter Sectors"
        description="Select a supply category to focus matching industrial sectors."
        headerAction={
          selectedCategory !== "all" ? (
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className="mobile-sheet-reset-link"
            >
              Reset
            </button>
          ) : null
        }
        footer={
          <button
            type="button"
            className="btn-blue mobile-drawer-cta"
            onClick={() => setFilterSheetOpen(false)}
          >
            Show {filteredIndustries.length} matching sectors
          </button>
        }
      >
        <div className="mobile-filter-chip-grid">
          <button
            type="button"
            className={`mobile-filter-option ${selectedCategory === "all" ? "is-active" : ""}`}
            onClick={() => setSelectedCategory("all")}
          >
            All ({industries.length})
          </button>
          {categories.map((cat) => {
            const count = industries.filter((ind) => ind.relatedCategories.includes(cat.slug)).length;
            return (
              <button
                key={cat.slug}
                type="button"
                className={`mobile-filter-option ${selectedCategory === cat.slug ? "is-active" : ""}`}
                onClick={() => setSelectedCategory(cat.slug)}
              >
                {shortCategoryNames[cat.slug] ?? cat.name} ({count})
              </button>
            );
          })}
        </div>
      </MobileSheet>
    </div>
  );
}
