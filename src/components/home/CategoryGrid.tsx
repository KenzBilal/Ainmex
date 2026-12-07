"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Cog, Cpu, Droplets, HardHat, ShieldCheck, Zap } from "lucide-react";
import { categories } from "@/data/categories";
import HorizontalScrollRegion from "@/components/ui/HorizontalScrollRegion";

const categoryIcons = { Zap, Cog, Cpu, HardHat, Droplets, ShieldCheck };

export default function CatalogCategoriesSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="home-catalog-section">
      <div className="site-container">
        <motion.div
          className="home-catalog-heading"
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <span className="section-accent" />
            <h2 className="section-title">Our Catalog</h2>
            <p className="section-subtitle">Six focused categories for industrial sourcing.</p>
          </div>
          <Link href="/products" className="home-catalog-link">
            Explore the catalog <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </motion.div>

        <HorizontalScrollRegion className="home-catalog-grid" label="Browse product categories">
          {categories.map((category, index) => {
            const Icon = categoryIcons[category.icon as keyof typeof categoryIcons];

            return (
              <motion.div
                key={category.slug}
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.36, delay: index * 0.045, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link href={`/products#${category.slug}`} className="home-catalog-card">
                  <span className="home-catalog-icon" aria-hidden="true">
                    <Icon size={22} />
                  </span>
                  <span className="home-catalog-card-copy">
                    <strong>{category.name}</strong>
                    <span>{category.description}</span>
                    <span className="home-catalog-tags">{category.items.slice(0, 3).join(" · ")}</span>
                  </span>
                  <ArrowRight className="home-catalog-card-arrow" size={17} aria-hidden="true" />
                </Link>
              </motion.div>
            );
          })}
        </HorizontalScrollRegion>
      </div>
    </section>
  );
}
