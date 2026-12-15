"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { industries } from "@/data/industries";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { getCategoryBySlug } from "@/data/categories";
import { sectorPhotos } from "@/data/sectors";
import { SectionTitle } from "@/components/layout/PageHero";
export default function AboutIndustries() {
  const [current, choose] = useState(industries[0]);
  return (
    <section className="wrap pad explorer">
      <SectionTitle
        label="Applications"
        title="Supply by industry"
        href="/industries"
        action="View all industries"
      />
      <div className="sectorLayout">
        <div className="sectorChoices">
          {industries.map((i) => (
            <button
              key={i.slug}
              aria-pressed={current === i}
              onClick={() => choose(i)}
            >
              <small aria-hidden="true">{i.id.slice(-2)}</small>
              {i.name}
              <ArrowRight />
            </button>
          ))}
        </div>
        <div aria-live="polite" className="sectorView ink">
          <div className="enter" key={current.id}>
            <Image
              src={sectorPhotos[current.slug]}
              alt=""
              fill
              sizes="(max-width:800px) 90vw, 52vw"
            />
            <div>
              <h3>{current.name}</h3>
              <p>{current.description}</p>
              <div className="chips">
                {current.relatedCategories.map((slug) => (
                  <Link href={"/products/" + slug} key={slug}>
                    {getCategoryBySlug(slug)?.name}
                  </Link>
                ))}
              </div>
              <Link className="lineLink" href={"/industries#" + current.slug}>
                Explore sector <ArrowUpRight />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
