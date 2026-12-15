"use client";
import { categories } from "@/data/categories";
export default function CategoryFilter({
  value,
  change,
}: {
  value: string;
  change: (category: string) => void;
}) {
  return (
    <div className="filters" role="group" aria-label="Filter by category">
      {[{ slug: "", name: "All categories" }, ...categories].map((c) => (
        <button
          key={c.slug}
          aria-pressed={value === c.slug}
          onClick={() => change(c.slug)}
        >
          {c.name}
        </button>
      ))}
    </div>
  );
}
