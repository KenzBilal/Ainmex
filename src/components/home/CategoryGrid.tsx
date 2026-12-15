import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { categories, type Category } from "@/data/categories";
import { number, enquiry } from "@/lib/links";
export function ProductArt({ slug }: { slug: string }) {
  const index = categories.findIndex((c) => c.slug === slug);
  return (
    <span
      aria-hidden="true"
      className="productArt"
      style={{
        backgroundPosition:
          (index % 3) * 50 + "% " + Math.floor(index / 3) * 100 + "%",
      }}
    />
  );
}
export default function CategoryGrid({
  items,
  actions = false,
}: {
  items: Category[];
  actions?: boolean;
}) {
  return (
    <div className="cards">
      {items.map((c) => (
        <article className="card" key={c.slug} id={c.slug}>
          <Link href={"/products/" + c.slug}>
            <div className="cardText">
              <small>
                {number(
                  categories.findIndex((item) => item.slug === c.slug) + 1,
                )}
              </small>
              <h3>{c.name}</h3>
              <ArrowUpRight />
              <p>{c.items.join(" · ")}</p>
            </div>
            <div className="drawing">
              <ProductArt slug={c.slug} />
            </div>
          </Link>
          {actions && (
            <Link
              href={enquiry({ category: c.name, subject: "Catalog Enquiry" })}
              className="cardAction"
            >
              Enquire about {c.name.toLowerCase()} <ArrowUpRight size={16} />
            </Link>
          )}
        </article>
      ))}
    </div>
  );
}
