"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, X } from "lucide-react";
import { categories } from "@/data/categories";
import { brands } from "@/data/brands";
import { categoryBrandMap } from "@/data/specifications";
import { enquiry } from "@/lib/links";
import CategoryGrid from "@/components/home/CategoryGrid";
import CategoryFilter from "@/components/ui/CategoryFilter";
import PageHero from "@/components/layout/PageHero";

const regions: Record<string, string[]> = {
  Germany: ["Germany"],
  USA: ["USA"],
  Europe: ["Germany", "France", "Switzerland", "Denmark", "Italy"],
  Asia: ["Japan", "South Korea"],
};
export default function ProductCatalogue() {
  const [query, search] = useState("");
  const [category, select] = useState("");
  const [expanded, expand] = useState(false);
  const [region, filter] = useState("");
  function reset() {
    search("");
    select("");
    filter("");
    expand(false);
  }
  const q = query.trim().toLowerCase();
  const matches = (...words: string[]) =>
    words.join(" ").toLowerCase().includes(q);
  const groups = categories.filter(
    (c) =>
      (!category || c.slug === category) &&
      matches(c.name, c.description, ...c.items, ...categoryBrandMap[c.slug]),
  );
  const results = brands.filter(
    (b) =>
      (!region || regions[region].includes(b.country)) &&
      (!category || categoryBrandMap[category].includes(b.name)) &&
      matches(b.name, b.country, b.specialty),
  );
  const selected = categories.find((c) => c.slug === category);
  return (
    <>
      <PageHero
        label="Products"
        title="Industrial catalogue"
        description="Find a product family or manufacturer. Open a category to see what specifications to include with your request."
        photo="/hero-control-room.jpg"
      />
      <div className="wrap pad">
        <div className="row spread searchRow">
          <label className="search">
            <Search size={20} />
            <input
              aria-label="Search products and manufacturers"
              type="search"
              placeholder="Search products or manufacturers"
              value={query}
              onChange={(e) => search(e.target.value)}
            />
          </label>
          <a className="lineLink" href="#brands-directory">
            Manufacturer directory <ArrowUpRight />
          </a>
        </div>
        <CategoryFilter value={category} change={select} />
        <div className="row spread status">
          <span role="status">
            {groups.length} {groups.length === 1 ? "category" : "categories"} ·{" "}
            {results.length}{" "}
            {results.length === 1 ? "manufacturer" : "manufacturers"}
          </span>
          {(category || query || region) && (
            <button onClick={reset}>
              Reset filters <X size={15} />
            </button>
          )}
        </div>
        <section aria-label="Product categories">
          {groups.length ? (
            <CategoryGrid items={groups} actions />
          ) : (
            <div className="missing">
              <p>
                No matching categories. Check the manufacturer list or send the
                part reference to our sourcing team.
              </p>
              <Link
                className="lineLink"
                href={enquiry({ item: query.trim().slice(0, 90) })}
              >
                Request a part lookup <ArrowUpRight />
              </Link>
            </div>
          )}
        </section>
        <section id="brands-directory" className="directoryList">
          <div className="tag">Brand directory</div>
          <div className="row spread sectionHead">
            <h2>Manufacturers</h2>
            <label>
              Origin{" "}
              <select value={region} onChange={(e) => filter(e.target.value)}>
                <option value="">All regions</option>
                {Object.keys(regions).map((r) => (
                  <option key={r}>{r}</option>
                ))}
              </select>
            </label>
          </div>
          <p>
            Select a manufacturer to request a quote. Listings are for
            identification and do not imply authorised distribution.
          </p>
          {(query || category || region) && (
            <button className="reset" onClick={reset}>
              Show all {brands.length} manufacturers <X size={16} />
            </button>
          )}
          <div
            id="manufacturers"
            className={expanded ? "brands" : "brands collapsed"}
          >
            {results.map((b) => (
              <Link
                key={b.id}
                href={enquiry({
                  brand: b.name,
                  ...(selected ? { category: selected.name } : {}),
                })}
              >
                <span>
                  <strong>{b.name}</strong>
                  <small>{b.country}</small>
                </span>
                <span>{b.specialty}</span>
                <ArrowUpRight size={19} />
              </Link>
            ))}
          </div>
          {results.length > 6 && (
            <button
              className="expandBrands reset"
              aria-controls="manufacturers"
              aria-expanded={expanded}
              onClick={() => expand(!expanded)}
            >
              {expanded
                ? "Show fewer manufacturers"
                : "Show all " + results.length + " manufacturers"}
            </button>
          )}
          {!results.length && (
            <p role="status">No manufacturers match these filters.</p>
          )}
        </section>
      </div>
    </>
  );
}
