import type { Metadata } from "next";
import { Suspense } from "react";
import ProductCatalogue from "./ProductCatalogue";
import { getCategoryBySlug } from "@/data/categories";

export const metadata: Metadata = {
  title: "Products",
  description: "Browse AINMEX industrial automation and electrical components by category, brand, or part number.",
};

type ProductsPageProps = {
  searchParams: Promise<{ category?: string | string[]; q?: string | string[] }>;
};

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  return (
    <Suspense fallback={<CatalogueFallback />}>
      <ProductsPageContent searchParams={searchParams} />
    </Suspense>
  );
}

async function ProductsPageContent({ searchParams }: ProductsPageProps) {
  const { category, q } = await searchParams;
  const selectedCategory =
    typeof category === "string" && getCategoryBySlug(category) ? category : "all";
  const selectedQuery = typeof q === "string" ? q : "";

  return (
    <ProductCatalogue
      key={`${selectedCategory}:${selectedQuery}`}
      initialCategory={selectedCategory}
      initialQuery={selectedQuery}
    />
  );
}

function CatalogueFallback() {
  return (
    <div style={{ minHeight: "70vh", background: "var(--bg)" }}>
      <div style={{ height: 220, background: "var(--brand-dark)", animation: "pulse 1.5s infinite" }} />
      <div
        className="site-container"
        style={{
          display: "grid",
          gridTemplateColumns: "220px 1fr",
          gap: 28,
          padding: "36px 40px",
        }}
      >
        <div style={{ height: 320, borderRadius: 12, background: "var(--bg-2)", animation: "pulse 1.5s infinite" }} />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} style={{ height: 180, borderRadius: 12, background: "var(--bg-2)", animation: "pulse 1.5s infinite" }} />
          ))}
        </div>
      </div>
    </div>
  );
}
