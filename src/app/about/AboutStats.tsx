"use client";

import Link from "next/link";
import { ArrowUpRight, Boxes, Clock, Factory, Layers3 } from "lucide-react";
import { BlurFade } from "@/components/magicui/blur-fade";
import { NumberTicker } from "@/components/magicui/number-ticker";

const stats = [
  {
    value: 19,
    suffix: "+",
    label: "Global brands",
    description: "Genuine components from leading manufacturers, including Schneider Electric, ABB, and Siemens.",
    action: "Explore the catalog",
    href: "/products",
    icon: Boxes,
    layout: "wide",
  },
  {
    value: 6,
    suffix: "",
    label: "Catalog sections",
    description: "Six focused categories covering the needs of industrial operations.",
    action: "Browse the catalog",
    href: "/products",
    icon: Layers3,
    layout: "compact",
  },
  {
    value: 1,
    suffix: " day",
    label: "Typical response",
    description: "Our team responds to sourcing enquiries within one business day.",
    action: "Start an enquiry",
    href: "/contact",
    icon: Clock,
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
    <section className="about-bento-section" aria-labelledby="about-bento-title">
      <div className="site-container">
        <div className="about-bento-heading">
          <span className="section-accent section-accent-centered" />
          <h2 id="about-bento-title" className="section-title">
            A supply network built for real operations
          </h2>
          <p className="section-subtitle">
            The category coverage and industry reach behind every sourcing request.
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
  );
}
