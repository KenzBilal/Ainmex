"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { brands } from "@/data/brands";
import { Marquee } from "@/components/magicui/marquee";

export default function BrandsStrip() {
  const reduceMotion = useReducedMotion();
  const half = Math.ceil(brands.length / 2);
  const row1 = brands.slice(0, half);
  const row2 = brands.slice(half);

  return (
    <section className="home-brands-section" aria-labelledby="brands-strip-title">
      <motion.div
        className="site-container home-brands-heading"
        initial={reduceMotion ? false : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="home-section-eyebrow">Product brands across industrial supply</p>
        <h2 id="brands-strip-title" className="section-title">
          Explore brands in our sourcing catalogue
        </h2>
        <p className="home-brands-subtitle">
          Select any manufacturer to request parts or browse our full OEM directory.
        </p>
        <Link href="/products#brands-directory" className="home-brands-cta-link">
          View all {brands.length} manufacturers <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </motion.div>

      <div className="brands-marquee-wrap">
        <Marquee pauseOnHover className="[--duration:38s] [--gap:12px]">
          {row1.map((brand) => (
            <BrandCard key={brand.id} brand={brand} />
          ))}
        </Marquee>

        <Marquee reverse pauseOnHover className="[--duration:34s] [--gap:12px] mt-3">
          {row2.map((brand) => (
            <BrandCard key={brand.id} brand={brand} />
          ))}
        </Marquee>
      </div>
    </section>
  );
}

function BrandCard({ brand }: { brand: { id: string; name: string; country: string; specialty: string } }) {
  return (
    <Link
      href={`/contact?subject=Request%20a%20Quote&brand=${encodeURIComponent(brand.name)}`}
      title={`${brand.name} (${brand.country}) — ${brand.specialty}`}
      className="brand-pill"
    >
      <span>{brand.name}</span>
      <span className="brand-pill-country">{brand.country}</span>
    </Link>
  );
}
