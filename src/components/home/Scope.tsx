"use client";
import { useRef, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { brands } from "@/data/brands";
import { categories } from "@/data/categories";
import { industries } from "@/data/industries";
import { number } from "@/lib/links";
const figures = [
  { n: categories.length, label: "Product categories", href: "/products" },
  {
    n: brands.length,
    label: "Manufacturers",
    href: "/products#brands-directory",
  },
  { n: industries.length, label: "Industries served", href: "/industries" },
  { n: 4, label: "Sourcing stages", href: "/services#process" },
];
export default function Scope() {
  const ref = useRef<HTMLDivElement>(null);
  const [ratio, set] = useState(1);
  useEffect(() => {
    if (!ref.current || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      function update(time: number) {
        const t = Math.max(0, Math.min(1, (time - start) / 950));
        set(1 - (1 - t) ** 3);
        if (t < 1) frame = requestAnimationFrame(update);
      }
      frame = requestAnimationFrame(update);
    });
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <div ref={ref} className="scope">
      <div className="wrap">
        {figures.map((f) => (
          <Link key={f.label} href={f.href} aria-label={f.n + " " + f.label}>
            <strong>{number(Math.round(f.n * ratio))}</strong>
            <span>{f.label}</span>
            <ArrowUpRight />
          </Link>
        ))}
      </div>
    </div>
  );
}
