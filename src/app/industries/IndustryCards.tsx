"use client";
import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Flame,
  Factory,
  Zap,
  Droplets,
  UtensilsCrossed,
  HardHat,
  Anchor,
  Building2,
} from "lucide-react";
import CategoryFilter from "@/components/ui/CategoryFilter";
import { getCategoryBySlug } from "@/data/categories";
import Image from "next/image";
import { sectorPhotos, sectorPrompts } from "@/data/sectors";
import { industries } from "@/data/industries";
import { enquiry } from "@/lib/links";
const icons = {
  Flame,
  Factory,
  Zap,
  Droplets,
  UtensilsCrossed,
  HardHat,
  Anchor,
  Building2,
};
export default function IndustryCards() {
  const [category, select] = useState("");
  const visible = industries.filter(
    (i) => !category || i.relatedCategories.includes(category),
  );
  return (
    <section className="wrap pad">
      <div className="tag">Filter by product family</div>
      <CategoryFilter value={category} change={select} />
      <p className="status" role="status">
        {visible.length} of {industries.length} sectors
      </p>
      {visible.map((i) => {
        const Icon = icons[i.icon as keyof typeof icons];
        const choice = getCategoryBySlug(category);
        return (
          <article id={i.slug} key={i.id} className="industry">
            <div className="sectorShot">
              <Image
                sizes="(max-width: 760px) 90vw, 33vw"
                src={sectorPhotos[i.slug]}
                fill
                alt=""
              />
              <h2>
                <Icon size={25} />
                {i.name}
              </h2>
            </div>
            <div>
              <h3>{i.description}</h3>
              <p>{i.details}</p>
              <div className="prompt">
                <strong>Include in your enquiry</strong>
                {sectorPrompts[i.slug]}
              </div>
              <div className="chips">
                {i.relatedCategories.map((slug) => (
                  <Link key={slug} href={"/products/" + slug}>
                    {getCategoryBySlug(slug)?.name} <ArrowUpRight size={14} />
                  </Link>
                ))}
              </div>
              <Link
                className="lineLink"
                href={enquiry({
                  sector: i.name,
                  ...(choice ? { category: choice.name } : {}),
                })}
              >
                Request a quote <ArrowUpRight />
              </Link>
            </div>
          </article>
        );
      })}
    </section>
  );
}
