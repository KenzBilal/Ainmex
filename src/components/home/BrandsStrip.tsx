"use client";

import { brands } from "@/data/brands";
import { Marquee } from "@/components/magicui/marquee";
import { BlurFade } from "@/components/magicui/blur-fade";
import { TextAnimate } from "@/registry/magicui/text-animate";

export default function BrandsStrip() {
  const half = Math.ceil(brands.length / 2);
  const row1 = brands.slice(0, half);
  const row2 = brands.slice(half);

  return (
    <section className="home-brands-section" aria-labelledby="brands-strip-title">
      <BlurFade inView delay={0} duration={0.45}>
        <div className="site-container home-brands-heading">
          <p className="home-section-eyebrow">
            <TextAnimate by="character">Product brands across industrial supply</TextAnimate>
          </p>
          <h2 id="brands-strip-title" className="section-title">
            <TextAnimate by="character">Explore brands in our sourcing catalogue</TextAnimate>
          </h2>
          <p className="home-brands-subtitle">
            <TextAnimate by="word">Use a manufacturer or part number to tell us exactly what you need.</TextAnimate>
          </p>
        </div>
      </BlurFade>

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
    <div title={`${brand.name} (${brand.country}) — ${brand.specialty}`} className="brand-pill">
      <span>{brand.name}</span>
      <span className="brand-pill-country">{brand.country}</span>
    </div>
  );
}
