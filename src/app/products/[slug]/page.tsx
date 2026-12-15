import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { categories, getCategoryBySlug } from "@/data/categories";
import { industries } from "@/data/industries";
import { categoryBrandMap, specifications } from "@/data/specifications";
import { enquiry, number } from "@/lib/links";
import ProductView from "../ProductView";
import { AddPart } from "@/components/QuoteList";
import { SectionTitle } from "@/components/layout/PageHero";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return categories.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const c = getCategoryBySlug((await params).slug);
  return c
    ? {
        title: c.name,
        description: c.description,
        alternates: { canonical: "/products/" + c.slug },
      }
    : {};
}
export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const c = getCategoryBySlug(slug);
  if (!c) redirect("/products");
  const category = c.name;
  return (
    <>
      <section className="productTitle">
        <div className="wrap split detail pad">
          <div className="enter">
            <Link className="row" href="/products">
              <ArrowLeft size={17} />
              Product catalogue
            </Link>
            <h1>
              {category}
              <em>.</em>
            </h1>
            <p>{c.description}</p>
            <Link href={enquiry({ category })} className="btn">
              Request a quote <ArrowUpRight />
            </Link>
          </div>
          <ProductView slug={slug} />
        </div>
      </section>
      <div className="wrap pad">
        <SectionTitle label="Quote preparation" title="What to specify" />
        <p>
          Select an item for a single enquiry or add several to your parts list.
        </p>
        <div className="specs">
          {c.items.map((item, i) => (
            <div className="specRow" key={item}>
              <Link href={enquiry({ category, item })}>
                <small>{number(i + 1)}</small>
                <strong>{item}</strong>
                <span>{specifications[slug][i]}</span>
                <ArrowUpRight />
              </Link>
              <AddPart item={item} />
            </div>
          ))}
        </div>
      </div>
      <section className="tint">
        <div className="wrap pad split related">
          <div>
            <h2>Related brands</h2>
            <p>Select a manufacturer to add it to your request.</p>
            {categoryBrandMap[slug].map((brand) => (
              <Link key={brand} href={enquiry({ category, brand })}>
                {brand}
                <ArrowUpRight />
              </Link>
            ))}
          </div>
          <div>
            <h2>Applications</h2>
            <p>Explore related industry requirements.</p>
            {industries
              .filter((i) => i.relatedCategories.includes(slug))
              .map((i) => (
                <Link key={i.id} href={"/industries#" + i.slug}>
                  {i.name}
                  <ArrowUpRight />
                </Link>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
