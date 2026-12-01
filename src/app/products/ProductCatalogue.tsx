import Link from "next/link";
import { ArrowDown, ArrowRight, Cog, Cpu, Droplets, HardHat, ShieldCheck, Zap } from "lucide-react";
import PageHero from "@/components/layout/PageHero";
import { categories } from "@/data/categories";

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
            <p className="catalog-overview-copy">Select a category to see the range of solutions we can help you source.</p>
          </div>

          <nav className="catalog-jump-links" aria-label="Jump to a catalog category">
            {categories.map((category, index) => (
              <a key={category.slug} href={`#${category.slug}`}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {category.name}
                <ArrowDown size={14} aria-hidden="true" />
              </a>
            ))}
          </nav>

          <div className="catalog-section-grid">
            {categories.map((category, index) => {
              const Icon = categoryIcons[category.icon as keyof typeof categoryIcons];

              return (
                <article id={category.slug} className="catalog-section-card" key={category.slug}>
                  <div className="catalog-card-topline">
                    <span className="catalog-card-number">{String(index + 1).padStart(2, "0")}</span>
                    <span className="catalog-card-icon" aria-hidden="true"><Icon size={22} /></span>
                  </div>
                  <h3>{category.name}</h3>
                  <p className="catalog-card-description">{category.description}</p>
                  <ul aria-label={`${category.name} categories`}>
                    {category.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  <Link className="catalog-card-link" href="/contact">
                    Enquire about this category <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
