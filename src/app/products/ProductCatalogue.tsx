"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Cog,
  Cpu,
  Droplets,
  HardHat,
  RotateCcw,
  Search,
  ShieldCheck,
  Zap,
} from "lucide-react";
import PageHero from "@/components/layout/PageHero";
import MobileScrollStack from "@/components/ui/MobileScrollStack";
import { categories } from "@/data/categories";
import { brands } from "@/data/brands";

const categoryIcons = { Zap, Cog, Cpu, HardHat, Droplets, ShieldCheck };

const categoryBrandMap: Record<string, string[]> = {
  "electrical-solutions": ["Schneider Electric", "ABB", "General Electric", "Hensel", "Fumagalli", "Fluke"],
  "mechanical-components": ["ABB", "Festo", "Parker Hannifin", "Endress+Hauser", "Bently Nevada"],
  "automation-control": ["Siemens", "Allen-Bradley", "Schneider Electric", "Omron", "Danfoss", "ifm electronic"],
  construction: ["Hensel", "Fumagalli", "Fluke", "General Electric", "Parker Hannifin"],
  "oil-gas": ["Pepperl+Fuchs", "Endress+Hauser", "Bently Nevada", "ABB", "ifm electronic"],
  "fire-safety": ["Pilz", "SICK", "Omron", "Pepperl+Fuchs", "Autonics"],
};

const ORIGIN_REGIONS = [
  { id: "All", label: "All", match: () => true },
  { id: "Germany", label: "Germany", match: (country: string) => country === "Germany" },
  { id: "USA", label: "USA", match: (country: string) => country === "USA" },
  {
    id: "Europe",
    label: "Europe",
    match: (country: string) => ["France", "Switzerland", "Denmark", "Italy"].includes(country),
  },
  { id: "Asia", label: "Asia", match: (country: string) => ["Japan", "South Korea"].includes(country) },
] as const;

const heroMetrics = [
  { value: categories.length, padZero: true, label: "Supply categories", detail: "Electrical to safety" },
  { value: brands.length, suffix: "+", label: "Global brands", detail: "Authorised OEM channels" },
  { value: 8, padZero: true, label: "Industries served", detail: "Across regional ops" },
  { value: 1, suffix: " Day", label: "Typical response", detail: "Dubai sourcing desk" },
];

export default function ProductCatalogue() {
  const [query, setQuery] = useState("");
  const [selectedSlug, setSelectedSlug] = useState<string>("all");
  const [selectedRegion, setSelectedRegion] = useState<string>("All");
  const [showAllBrandsMobile, setShowAllBrandsMobile] = useState(false);
  const catalogRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: catalogRef,
    offset: ["start 80%", "end 85%"],
  });
  const progressScaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });

  const normalizedQuery = query.trim().toLowerCase();

  const filteredCategories = useMemo(() => {
    return categories.filter((cat) => {
      if (selectedSlug !== "all" && cat.slug !== selectedSlug) return false;
      if (!normalizedQuery) return true;
      const relatedBrands = categoryBrandMap[cat.slug] ?? [];
      const haystack = [cat.name, cat.description, ...cat.items, ...relatedBrands].join(" ").toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [selectedSlug, normalizedQuery]);

  const filteredBrands = useMemo(() => {
    const region = ORIGIN_REGIONS.find((r) => r.id === selectedRegion) ?? ORIGIN_REGIONS[0];
    return brands.filter((brand) => {
      if (!region.match(brand.country)) return false;
      if (!normalizedQuery) return true;
      const haystack = `${brand.name} ${brand.country} ${brand.specialty}`.toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [selectedRegion, normalizedQuery]);

  const hasFilters = selectedSlug !== "all" || selectedRegion !== "All" || normalizedQuery.length > 0;

  return (
    <div>
      <PageHero
        eyebrow="Our Catalog · Industrial Supply"
        title="Comprehensive industrial solutions"
        description="Explore six focused sourcing categories and 19+ global manufacturers, organized around the equipment and components your operations depend on."
        primaryAction={{ label: "Request a Quote", href: "/contact?subject=Request%20a%20Quote" }}
        secondaryAction={{ label: "Explore Industries", href: "/industries" }}
        metrics={heroMetrics}
      />

      <section ref={catalogRef} className="catalog-overview" aria-label="Catalog categories">
        <div className="site-container">
          <div className="industries-progress-track" aria-hidden="true">
            <motion.div
              className="industries-progress-fill"
              style={reduceMotion ? { scaleX: 1 } : { scaleX: progressScaleX }}
            />
          </div>

          {/* Search + Category Filter Controls */}
          <div className="catalog-controls">
            <div className="catalog-controls-top">
              <div>
                <span className="section-accent" />
                <p className="catalog-eyebrow">AINMEX supply capabilities</p>
                <h2 className="section-title">Browse by category</h2>
              </div>

              <div className="catalog-search-wrap">
                <Search size={16} className="catalog-search-icon" aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search equipment, category, or brand…"
                  aria-label="Search catalog categories and brands"
                  className="catalog-search-input"
                />
                {hasFilters && (
                  <button
                    type="button"
                    className="industries-reset-btn"
                    onClick={() => {
                      setQuery("");
                      setSelectedSlug("all");
                      setSelectedRegion("All");
                    }}
                  >
                    <RotateCcw size={12} aria-hidden="true" /> Reset
                  </button>
                )}
              </div>
            </div>

            <div className="industries-filter-bar" role="tablist" aria-label="Filter catalog by category">
              <button
                type="button"
                role="tab"
                aria-selected={selectedSlug === "all"}
                className={`industries-filter-pill ${selectedSlug === "all" ? "is-active" : ""}`}
                onClick={() => setSelectedSlug("all")}
              >
                {selectedSlug === "all" && (
                  <motion.span
                    layoutId="catalog-filter-pill-bg"
                    className="industries-filter-pill-bg"
                    transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="industries-filter-pill-label">All ({categories.length})</span>
              </button>

              {categories.map((cat) => {
                const active = selectedSlug === cat.slug;
                return (
                  <button
                    key={cat.slug}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`industries-filter-pill ${active ? "is-active" : ""}`}
                    onClick={() => setSelectedSlug(cat.slug)}
                  >
                    {active && (
                      <motion.span
                        layoutId="catalog-filter-pill-bg"
                        className="industries-filter-pill-bg"
                        transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="industries-filter-pill-label">{cat.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Categories Grid (Desktop) / Sticky Scroll Stack (Mobile) */}
          {filteredCategories.length === 0 ? (
            <div className="catalog-empty-state">
              <p>No catalog categories match &ldquo;{query}&rdquo;.</p>
              <button
                type="button"
                className="btn-outline-white"
                onClick={() => {
                  setQuery("");
                  setSelectedSlug("all");
                }}
              >
                Show all categories
              </button>
            </div>
          ) : (
            <MobileScrollStack
              key={`${selectedSlug}-${normalizedQuery}`}
              className="catalog-section-grid"
              label="Catalog categories"
            >
              {filteredCategories.map((category) => {
                const Icon = categoryIcons[category.icon as keyof typeof categoryIcons];
                const categoryIndex = categories.findIndex((c) => c.slug === category.slug) + 1;
                const relatedBrands = categoryBrandMap[category.slug] ?? [];

                return (
                  <article id={category.slug} key={category.slug} className="catalog-section-card">
                    <div className="catalog-card-topline">
                      <span className="catalog-card-number">{String(categoryIndex).padStart(2, "0")}</span>
                      <span className="catalog-card-icon" aria-hidden="true">
                        <Icon size={22} />
                      </span>
                    </div>
                    <h3>{category.name}</h3>
                    <p className="catalog-card-description">{category.description}</p>

                    <p className="catalog-card-sublabel">Core Equipment</p>
                    <ul aria-label={`${category.name} items`}>
                      {category.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>

                    {relatedBrands.length > 0 && (
                      <div className="catalog-card-brands">
                        <p className="catalog-card-sublabel">Key OEMs</p>
                        <p className="catalog-card-brands-list">{relatedBrands.join(" · ")}</p>
                      </div>
                    )}

                    <Link
                      className="catalog-card-link"
                      href={`/contact?subject=Catalog%20Enquiry&category=${encodeURIComponent(category.name)}`}
                    >
                      Enquire about {category.name} <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </article>
                );
              })}
            </MobileScrollStack>
          )}

          {/* OEM Brands Directory */}
          <div id="brands-directory" className="catalog-brands-section">
            <div className="catalog-brands-header">
              <div>
                <span className="section-accent" />
                <p className="catalog-eyebrow">Authorised OEM Coverage · Sourced via Dubai, UAE</p>
                <h2 className="section-title">Manufacturers we source</h2>
                <p className="section-subtitle">
                  Filter by region or select any brand to request availability and pricing.
                </p>
              </div>
              <p className="industries-count">
                Showing <strong>{filteredBrands.length}</strong> of {brands.length} brands
              </p>
            </div>

            <div className="industries-filter-bar" role="tablist" aria-label="Filter manufacturers by region">
              {ORIGIN_REGIONS.map((region) => {
                const count = brands.filter((b) => region.match(b.country)).length;
                const active = selectedRegion === region.id;
                return (
                  <button
                    key={region.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`industries-filter-pill ${active ? "is-active" : ""}`}
                    onClick={() => setSelectedRegion(region.id)}
                  >
                    {active && (
                      <motion.span
                        layoutId="brand-region-pill-bg"
                        className="industries-filter-pill-bg"
                        transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="industries-filter-pill-label">
                      {region.label} ({count})
                    </span>
                  </button>
                );
              })}
            </div>

            <motion.div
              layout={!reduceMotion}
              className={`catalog-brands-grid ${showAllBrandsMobile || hasFilters ? "is-expanded" : ""}`}
            >
              <AnimatePresence mode="popLayout" initial={false}>
                {filteredBrands.map((brand) => (
                  <motion.div
                    key={brand.id}
                    layout={!reduceMotion}
                    className="catalog-brand-item"
                    initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, scale: 0.96 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      href={`/contact?subject=Request%20a%20Quote&brand=${encodeURIComponent(brand.name)}`}
                      className="catalog-brand-card"
                    >
                      <div className="catalog-brand-card-top">
                        <strong>{brand.name}</strong>
                        <span className="catalog-brand-country">{brand.country}</span>
                      </div>
                      <p>{brand.specialty}</p>
                      <span className="catalog-brand-action">
                        Request parts <ArrowUpRight size={14} aria-hidden="true" />
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {!hasFilters && filteredBrands.length > 6 && (
              <div className="catalog-brands-mobile-toggle">
                <button
                  type="button"
                  className="btn-outline-white"
                  onClick={() => setShowAllBrandsMobile((prev) => !prev)}
                >
                  {showAllBrandsMobile ? (
                    <>
                      Show fewer brands <ChevronUp size={15} aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      Show all {filteredBrands.length} manufacturers <ChevronDown size={15} aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            )}
          </div>

          {/* Clean Solid Navy Closing CTA */}
          <div className="industries-cta-banner catalog-cta">
            <div className="industries-cta-copy">
              <p className="industries-cta-eyebrow">Custom Sourcing</p>
              <h2>Need a specific brand or part number?</h2>
              <p>
                Share the manufacturer reference, quantity, and delivery location — our sourcing team responds within
                one business day.
              </p>
            </div>
            <div className="industries-cta-actions">
              <Link href="/contact?subject=Request%20a%20Quote" className="btn-blue">
                Request a Quote <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link href="/industries" className="btn-ghost-light">
                Explore Industries
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
