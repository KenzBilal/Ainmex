"use client";

import Link from "next/link";
import { ArrowRight, Cog, Cpu, Droplets, HardHat, ShieldCheck, Zap } from "lucide-react";
import { BlurFade } from "@/components/magicui/blur-fade";
import { TextAnimate } from "@/registry/magicui/text-animate";
import { categories } from "@/data/categories";
import HorizontalScrollRegion from "@/components/ui/HorizontalScrollRegion";

const categoryIcons = { Zap, Cog, Cpu, HardHat, Droplets, ShieldCheck };

export default function CatalogCategoriesSection() {
  return (
    <section className="home-catalog-section">
      <div className="site-container">
        <div className="home-catalog-heading">
          <div>
            <span className="section-accent" />
            <h2 className="section-title">
              <TextAnimate by="character">Our Catalog</TextAnimate>
            </h2>
            <p className="section-subtitle">
              <TextAnimate by="word">Six focused categories for industrial sourcing.</TextAnimate>
            </p>
          </div>
          <Link href="/products" className="home-catalog-link">
            Explore the catalog <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <HorizontalScrollRegion className="home-catalog-grid" label="Browse product categories">
          {categories.map((category, index) => {
            const Icon = categoryIcons[category.icon as keyof typeof categoryIcons];

            return (
              <BlurFade key={category.slug} inView delay={index * 0.05} duration={0.38} direction="up">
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
              </BlurFade>
            );
          })}
        </HorizontalScrollRegion>
      </div>
    </section>
  );
}
