"use client";
import Link from "next/link";
import { useRef } from "react";
import { ArrowUpRight, ArrowLeft, ArrowRight } from "lucide-react";
import { brands } from "@/data/brands";
import { enquiry } from "@/lib/links";
export default function BrandsStrip() {
  const ref = useRef<HTMLDivElement>(null);
  function move(d: number) {
    const el = ref.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const left =
      d === 1 && el.scrollLeft >= max - 2
        ? 0
        : d === -1 && el.scrollLeft <= 2
          ? max
          : el.scrollLeft + el.clientWidth * d;
    el.scrollTo({
      left,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }
  return (
    <section className="wrap supplierRail" aria-label="Manufacturers">
      <div className="row spread">
        <Link href="/products#brands-directory" className="row">
          Explore all {brands.length} manufacturers <ArrowUpRight size={18} />
        </Link>
        <div className="row">
          <button aria-label="Previous manufacturers" onClick={() => move(-1)}>
            <ArrowLeft />
          </button>
          <button aria-label="Next manufacturers" onClick={() => move(1)}>
            <ArrowRight />
          </button>
        </div>
      </div>
      <div ref={ref} className="marks">
        {brands.map((b) => (
          <Link
            key={b.id}
            href={enquiry({ brand: b.name })}
            data-brand={b.name}
          >
            {b.name === "Schneider Electric" ? (
              <span>
                Schneider <small>Electric</small>
              </span>
            ) : (
              b.name
            )}
          </Link>
        ))}
      </div>
    </section>
  );
}
