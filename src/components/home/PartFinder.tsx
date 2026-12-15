"use client";
import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Search } from "lucide-react";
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
        if (e.key === "Escape" && open && q) {
          e.preventDefault();
          field.current?.focus();
          show(false);
          return;
        }
        if (!q || (e.key !== "ArrowDown" && e.key !== "ArrowUp")) return;
        e.preventDefault();
        if (!open) {
          show(true);
          return;
        }
        const options = Array.from(
          e.currentTarget.querySelectorAll<HTMLElement>(
            ".suggestions a, .suggestions button",
          ),
        );
        const current = options.indexOf(e.target as HTMLElement);
        const next =
          e.key === "ArrowDown"
            ? current + 1
            : current < 0
              ? options.length - 1
              : current - 1;
        (options[next] ?? field.current)?.focus();
      }}
    >
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          router.push(!q ? "/products" : (matches[0]?.url ?? fallback));
        }}
      >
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
          <Search />
        </button>
      </form>
      {open && q && (
        <div
          className="suggestions"
          onMouseDown={(e) => {
            // Keep focus inside the finder while pressing a suggestion in Safari.
            if (e.button === 0) e.preventDefault();
          }}
        >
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
          <Link href={fallback}>Enquire about “{q}”</Link>
          <AddPart item={q} />
        </div>
      )}
    </div>
  );
}
