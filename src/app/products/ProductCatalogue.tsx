import Link from "next/link";
import { ArrowRight, Cog, Cpu, Droplets, HardHat, ShieldCheck, Zap } from "lucide-react";
import PageHero from "@/components/layout/PageHero";
import { categories } from "@/data/categories";
import HorizontalScrollRegion from "@/components/ui/HorizontalScrollRegion";
import { BlurFade } from "@/components/magicui/blur-fade";
import { BorderBeam } from "@/components/magicui/border-beam";

const categoryIcons = { Zap, Cog, Cpu, HardHat, Droplets, ShieldCheck };

export default function ProductCatalogue() {
  return (
    <div>
      <PageHero
        eyebrow="Our catalog"
        title="Comprehensive industrial solutions"
        description="Explore six focused sourcing categories, organized around the equipment and supplies your operations rely on."
      />

      <section className="catalog-overview" aria-label="Catalog categories">
        <div className="site-container">
          <div className="catalog-overview-heading">
            <div>
              <span className="section-accent" />
              <p className="catalog-eyebrow">AINMEX supply capabilities</p>
              <h2 className="section-title">Browse by category</h2>
            </div>
            <p className="catalog-overview-copy">
              Select a category to see the range of solutions we can help you source.
            </p>
          </div>

          <HorizontalScrollRegion className="catalog-section-grid" label="Catalog categories">
            {categories.map((category, index) => {
              const Icon = categoryIcons[category.icon as keyof typeof categoryIcons];

              return (
                <BlurFade key={category.slug} inView delay={index * 0.05} duration={0.35} direction="up">
                  <article id={category.slug} className="catalog-section-card">
                    <div className="catalog-card-topline">
                      <span className="catalog-card-number">{String(index + 1).padStart(2, "0")}</span>
                      <span className="catalog-card-icon" aria-hidden="true">
                        <Icon size={22} />
                      </span>
                    </div>
                    <h3>{category.name}</h3>
                    <p className="catalog-card-description">{category.description}</p>
                    <ul aria-label={`${category.name} categories`}>
                      {category.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <Link
                      className="catalog-card-link"
                      href={`/contact?subject=Catalog%20Enquiry&category=${encodeURIComponent(category.name)}`}
                    >
                      Enquire about this category <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </article>
                </BlurFade>
              );
            })}
          </HorizontalScrollRegion>

          <BlurFade inView delay={0.15} duration={0.4}>
            <div className="cta-banner catalog-cta">
              <BorderBeam size={130} duration={10} colorFrom="#3b82f6" colorTo="#93c5fd" borderWidth={1.5} />
              <div className="cta-banner-grid" aria-hidden="true" />
              <p className="cta-banner-eyebrow">Custom sourcing</p>
              <h2>Need a specific brand or part number?</h2>
              <p className="cta-banner-copy">
                Share the manufacturer reference, quantity, and delivery location — our sourcing team responds within one business day.
              </p>
              <div className="cta-banner-actions">
                <Link href="/contact?subject=Request%20a%20Quote" className="btn-blue">
                  Request a Quote <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <Link href="/industries" className="btn-ghost-light">
                  Explore Industries
                </Link>
              </div>
            </div>
          </BlurFade>
        </div>
      </section>
    </div>
  );
}
