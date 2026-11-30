"use client";

import Link from "next/link";
import { ArrowUpRight, Boxes, Factory, Layers3, PackageSearch } from "lucide-react";
import { BlurFade } from "@/components/magicui/blur-fade";
import { NumberTicker } from "@/components/magicui/number-ticker";

const aboutBentoStyles = `
  .about-bento-section { padding: 72px 0; background: var(--bg-2); border-block: 1px solid var(--border); }
  .about-bento-heading { max-width: 680px; margin: 0 auto 36px; text-align: center; }
  .about-bento-grid { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 16px; max-width: 1080px; margin: 0 auto; }
  .about-bento-grid > * { min-width: 0; }
  .about-bento-grid > :nth-child(1), .about-bento-grid > :nth-child(4) { grid-column: span 7; }
  .about-bento-grid > :nth-child(2), .about-bento-grid > :nth-child(3) { grid-column: span 5; }
  .about-bento-card { display: flex; min-height: 230px; height: 100%; flex-direction: column; justify-content: space-between; gap: 22px; padding: clamp(22px, 3vw, 32px); border: 1px solid var(--border); border-radius: 16px; background: var(--bg); box-shadow: var(--shadow-sm); transition: transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease; }
  .about-bento-card:hover { transform: translateY(-3px); border-color: var(--border-2); box-shadow: var(--shadow-md); }
  .about-bento-card-top { display: flex; align-items: center; gap: 12px; }
  .about-bento-icon { display: inline-flex; width: 42px; height: 42px; flex: 0 0 42px; align-items: center; justify-content: center; border-radius: 12px; background: var(--brand-light); color: var(--brand); }
  .about-bento-label { color: var(--text-2); font-size: 0.875rem; font-weight: 700; }
  .about-bento-value { margin: 0 0 8px; color: var(--brand); font-family: "Manrope", system-ui, sans-serif; font-size: clamp(2rem, 4vw, 2.75rem); font-weight: 800; letter-spacing: -0.045em; line-height: 1; }
  .about-bento-description { max-width: 460px; margin: 0; color: var(--text-3); font-size: 0.9rem; line-height: 1.65; }
  .about-bento-link { display: inline-flex; width: fit-content; align-items: center; gap: 7px; color: var(--brand); font-size: 0.8125rem; font-weight: 700; text-decoration: none; }
  .about-bento-link svg { transition: transform 180ms ease; }
  .about-bento-link:hover svg { transform: translate(2px, -2px); }
  .about-bento-card:focus-within { outline: 2px solid var(--brand); outline-offset: 3px; }
  @media (max-width: 900px) { .about-bento-grid > :nth-child(n) { grid-column: span 6; } }
  @media (max-width: 520px) {
    .about-bento-section { padding: 52px 0; }
    .about-bento-heading { margin-bottom: 26px; }
    .about-bento-grid { grid-template-columns: minmax(0, 1fr); gap: 12px; }
    .about-bento-grid > :nth-child(n) { grid-column: 1 / -1; }
    .about-bento-card { min-height: 210px; }
  }
  @media (prefers-reduced-motion: reduce) {
    .about-bento-card, .about-bento-link svg { transition: none; }
    .about-bento-card:hover, .about-bento-link:hover svg { transform: none; }
  }
`;

const stats = [
  {
    value: 19,
    suffix: "+",
    label: "Global brands",
    description: "Genuine components from leading manufacturers, including Schneider Electric, ABB, and Siemens.",
    action: "Explore products",
    href: "/products",
    icon: Boxes,
    layout: "wide",
  },
  {
    value: 11,
    suffix: "",
    label: "Product categories",
    description: "Automation, control, electrical, and networking essentials in one catalogue.",
    action: "Browse categories",
    href: "/products",
    icon: Layers3,
    layout: "compact",
  },
  {
    value: 46,
    suffix: "+",
    label: "Products listed",
    description: "A growing range of components for day-to-day operations and project needs.",
    action: "View the catalogue",
    href: "/products",
    icon: PackageSearch,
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
  return (
    <>
      <style>{aboutBentoStyles}</style>
      <section className="about-bento-section" aria-labelledby="about-bento-title">
      <div className="site-container">
        <div className="about-bento-heading">
          <span className="section-accent" style={{ margin: "0 auto 10px" }} />
          <h2 id="about-bento-title" className="section-title">
            A supply network built for real operations
          </h2>
          <p className="section-subtitle">
            The range, manufacturer access, and industry reach behind every sourcing request.
          </p>
        </div>

        <div className="about-bento-grid">
          {stats.map((stat, index) => (
            <BlurFade key={stat.label} inView delay={index * 0.08} duration={0.4}>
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
            </BlurFade>
          ))}
        </div>
      </div>
      </section>
    </>
  );
}
