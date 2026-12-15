"use client";
import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Search, ArrowUpRight } from "lucide-react";
import { categories } from "@/data/categories";
import { brands } from "@/data/brands";
import { enquiry } from "@/lib/links";
import { AddPart } from "@/components/QuoteList";
const entries = [
  ...categories.flatMap((c) =>
    [c.name, ...c.items].map((name) => ({
      name,
      detail: name === c.name ? "Category" : c.name,
      url: "/products/" + c.slug,
    })),
  ),
  ...brands.map((b) => ({
    name: b.name,
    detail: "Request a quote",
    url: enquiry({ brand: b.name }),
  })),
];
export default function PartFinder() {
  const [term, search] = useState("");
  const [open, show] = useState(false);
  const field = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const q = term.trim();
  const matches = entries
    .filter((item) => item.name.toLowerCase().includes(q.toLowerCase()))
    .slice(0, 4);
  const fallback = enquiry({ item: q });
  return (
    <div
      className="finder"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) show(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          field.current?.focus();
          show(false);
        }
      }}
    >
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          router.push(!q ? "/products" : (matches[0]?.url ?? fallback));
        }}
      >
        <Search size={21} />
        <input
          ref={field}
          type="search"
          maxLength={90}
          placeholder="Search parts, brands or models"
          aria-label="Search parts, brands or a model number"
          value={term}
          onChange={(e) => {
            search(e.target.value);
            show(true);
          }}
          onFocus={() => show(true)}
        />
        <button aria-label="Open best match" className="btn">
          <ArrowRight />
        </button>
      </form>
      {open && q && (
        <div className="suggestions">
          <span role="status">
            {matches.length
              ? "Suggested matches"
              : "No exact match in the catalogue"}
          </span>
          {matches.map((item) => (
            <Link href={item.url} key={item.name}>
              {item.name}
              <small>{item.detail}</small>
            </Link>
          ))}
          <Link href={fallback}>
            Enquire about “{q}” <ArrowUpRight size={17} />
          </Link>
          <AddPart item={q} />
        </div>
      )}
    </div>
  );
}
