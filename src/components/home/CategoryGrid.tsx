import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { categories, type Category } from "@/data/categories";
import { number, enquiry } from "@/lib/links";
import Diagram from "./Diagram";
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
            <div className="drawing">
              <small>
                {number(
                  categories.findIndex((item) => item.slug === c.slug) + 1,
                )}
              </small>
              <Diagram slug={c.slug} />
            </div>
            <div className="cardText">
              <h3>
                {c.name}
                <ArrowUpRight />
              </h3>
              <p>{c.items.join(" · ")}</p>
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
