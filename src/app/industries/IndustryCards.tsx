"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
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

export default function IndustryCards({ industries }: { industries: Industry[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const reduceMotion = useReducedMotion();

  const filteredIndustries =
    selectedCategory === "all"
      ? industries
      : industries.filter((ind) => ind.relatedCategories.includes(selectedCategory));

  return (
    <div className="industries-explorer">
      {/* Toolbar: Category filter + count */}
      <div className="industries-toolbar">
        <div className="industries-toolbar-header">
          <div>
            <span className="section-accent" />
            <h2 className="section-title">Sectors we support</h2>
            <p className="section-subtitle">Filter by supply category or select a sector to review sourcing scope.</p>
          </div>
          <p className="industries-count" aria-live="polite">
            Showing <strong>{filteredIndustries.length}</strong> of {industries.length} sectors
          </p>
        </div>

        <div className="industries-filter-bar" role="tablist" aria-label="Filter industries by supply category">
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            className={`industries-filter-pill ${selectedCategory === "all" ? "is-active" : ""}`}
            onClick={() => setSelectedCategory("all")}
          >
            All Sectors ({industries.length})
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
                {cat.name} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Sector Cards */}
      <div className="industries-list">
        {filteredIndustries.map((industry) => {
          const Icon = iconMap[industry.icon] ?? Factory;
          const sectorIndex = industries.findIndex((item) => item.slug === industry.slug) + 1;
          const relatedCats = industry.relatedCategories
            .map((slug) => categories.find((c) => c.slug === slug))
            .filter((cat): cat is NonNullable<typeof cat> => Boolean(cat));
          const equipmentItems = Array.from(new Set(relatedCats.flatMap((cat) => cat.items))).slice(0, 6);

          return (
            <motion.article
              key={industry.slug}
              id={industry.slug}
              className="industries-grid"
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Left architectural summary rail */}
              <div className="industry-summary">
                <div className="industry-summary-top">
                  <div className="icon-badge-lg" style={{ marginBottom: 0 }}>
                    <Icon size={22} />
                  </div>
                  <span className="industry-index">{String(sectorIndex).padStart(2, "0")}</span>
                </div>
                <h3>{industry.name}</h3>
                <p>{industry.description}</p>
              </div>

              {/* Right technical scope + equipment + actions */}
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

                  <Link
                    href={`/contact?subject=Request%20a%20Quote&sector=${encodeURIComponent(industry.name)}`}
                    className="industry-enquire-link"
                  >
                    Enquire for {industry.name} <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
