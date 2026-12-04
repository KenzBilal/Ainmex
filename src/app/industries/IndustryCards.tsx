"use client";

import Link from "next/link";
import { ArrowRight, Flame, Factory, Zap, Droplets, UtensilsCrossed, HardHat, Anchor, Building2 } from "lucide-react";
import { BlurFade } from "@/components/magicui/blur-fade";
import { BorderBeam } from "@/components/magicui/border-beam";
import { categories } from "@/data/categories";
import HorizontalScrollRegion from "@/components/ui/HorizontalScrollRegion";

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
  slug: string;
  name: string;
  icon: string;
  description: string;
  details: string;
  relatedCategories: string[];
};

export default function IndustryCards({ industries }: { industries: Industry[] }) {
  return (
    <HorizontalScrollRegion className="industries-list" label="Industries we serve">
      {industries.map((industry, i) => {
        const Icon = iconMap[industry.icon] ?? Factory;
        const relatedCats = industry.relatedCategories
          .map((slug) => categories.find((c) => c.slug === slug))
          .filter(Boolean);

        return (
          <BlurFade key={industry.slug} inView delay={i * 0.06} duration={0.4} direction="up">
            <article id={industry.slug} className="industries-grid">
              {i === 0 && (
                <BorderBeam
                  size={105}
                  duration={8}
                  colorFrom="var(--brand)"
                  colorTo="var(--brand-accent-soft)"
                  borderWidth={1.5}
                />
              )}

              <div className={`industry-summary ${i % 2 === 1 ? "is-alt" : ""}`}>
                <div className="icon-badge-xl">
                  <Icon size={24} />
                </div>
                <h2>{industry.name}</h2>
                <p>{industry.description}</p>
              </div>

              <div className="industry-details">
                <p className="industry-details-copy">{industry.details}</p>

                {relatedCats.length > 0 && (
                  <div>
                    <p className="industry-related-label">Related Catalog Sections</p>
                    <div className="industry-chips">
                      {relatedCats.map(
                        (cat) =>
                          cat && (
                            <Link key={cat.slug} href={`/products#${cat.slug}`} className="industry-chip">
                              {cat.name} <ArrowRight size={11} aria-hidden="true" />
                            </Link>
                          ),
                      )}
                    </div>
                  </div>
                )}
              </div>
            </article>
          </BlurFade>
        );
      })}
    </HorizontalScrollRegion>
  );
}
