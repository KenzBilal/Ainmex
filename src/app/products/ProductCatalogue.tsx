"use client";

import { useState, useMemo, useTransition } from "react";
import Link from "next/link";
import { Search, X, Tag, ArrowRight } from "lucide-react";
import { products, searchProducts, PRODUCTS_PER_PAGE } from "@/data/products";
import { categories } from "@/data/categories";
import PageHero from "@/components/layout/PageHero";

export default function ProductCatalogue({
  initialCategory = "all",
  initialQuery = "",
}: {
  initialCategory?: string;
  initialQuery?: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [activeCategory, setActiveCategory] = useState<string>(initialCategory);
  const [page, setPage] = useState(1);
  const [isPending, startTransition] = useTransition();

  const filtered = useMemo(() => {
    let result = query ? searchProducts(query) : products;
    if (activeCategory !== "all") {
      result = result.filter((p) => p.categorySlug === activeCategory);
    }
    return result;
  }, [query, activeCategory]);

  const totalPages = Math.ceil(filtered.length / PRODUCTS_PER_PAGE);
  const paginated = filtered.slice((page - 1) * PRODUCTS_PER_PAGE, page * PRODUCTS_PER_PAGE);

  const handleCategoryChange = (slug: string) => {
    startTransition(() => { setActiveCategory(slug); setPage(1); });
  };
  const handleSearch = (value: string) => {
    startTransition(() => { setQuery(value); setPage(1); });
  };

  return (
    <div>
      <PageHero
        eyebrow="Product catalogue"
        title="Industrial Equipment Catalogue"
        description="Browse genuine automation and electrical components from 19+ global manufacturers across 11 product categories."
      />

      {/* Search bar below hero */}
      <div style={{ background: "var(--brand-dark)", paddingBottom: 28 }}>
        <div className="site-container">
          <div style={{ position: "relative", maxWidth: 520 }}>
            <Search
              size={16}
              style={{
                position: "absolute",
                left: 14,
                top: "50%",
                transform: "translateY(-50%)",
                color: "rgba(255,255,255,0.4)",
                pointerEvents: "none",
              }}
            />
            <input
              type="search"
              id="product-search"
              value={query}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Search by product name, brand, or part number…"
              style={{
                width: "100%",
                paddingLeft: 40,
                paddingRight: 16,
                paddingTop: 12,
                paddingBottom: 12,
                borderRadius: 8,
                fontSize: "0.875rem",
                outline: "none",
                backgroundColor: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.15)",
                color: "white",
              }}
            />
          </div>
        </div>
      </div>

      {/* Main layout */}
      <div
        className="site-container catalogue-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "220px 1fr",
          gap: 28,
          padding: "36px 40px",
          alignItems: "start",
        }}
      >
        {/* Sidebar */}
        <aside
          className="catalogue-sidebar"
          style={{
            background: "var(--bg-card)",
            border: "1px solid var(--border)",
            borderRadius: 12,
            padding: "20px 16px",
            position: "sticky",
            top: 84,
          }}
        >
          <p style={{ fontSize: "0.6875rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--text-3)", marginBottom: 10, padding: "0 4px" }}>
            Categories
          </p>
          <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 2 }}>
            <li>
              <button
                onClick={() => handleCategoryChange("all")}
                style={{
                  width: "100%",
                  textAlign: "left",
                  padding: "8px 10px",
                  borderRadius: 8,
                  fontSize: "0.875rem",
                  fontWeight: 500,
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.15s",
                  backgroundColor: activeCategory === "all" ? "var(--brand)" : "transparent",
                  color: activeCategory === "all" ? "white" : "var(--text-2)",
                }}
              >
                All Products
                <span style={{ marginLeft: 6, fontSize: "0.75rem", opacity: 0.65 }}>
                  ({products.length})
                </span>
              </button>
            </li>
            {categories.map((cat) => {
              const count = products.filter((p) => p.categorySlug === cat.slug).length;
              const isActive = activeCategory === cat.slug;
              return (
                <li key={cat.slug}>
                  <button
                    onClick={() => handleCategoryChange(cat.slug)}
                    style={{
                      width: "100%",
                      textAlign: "left",
                      padding: "8px 10px",
                      borderRadius: 8,
                      fontSize: "0.875rem",
                      fontWeight: 500,
                      border: "none",
                      cursor: "pointer",
                      transition: "all 0.15s",
                      backgroundColor: isActive ? "var(--brand)" : "transparent",
                      color: isActive ? "white" : "var(--text-2)",
                    }}
                  >
                    {cat.name}
                    <span style={{ marginLeft: 6, fontSize: "0.75rem", opacity: 0.65 }}>
                      ({count})
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

        {/* Product grid */}
        <div style={{ minWidth: 0 }}>
          {/* Result bar */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 20,
              paddingBottom: 16,
              borderBottom: "1px solid var(--border)",
            }}
          >
            <p style={{ fontSize: "0.875rem", color: "var(--text-3)" }}>
              <strong style={{ color: "var(--text-1)" }}>{filtered.length}</strong> product{filtered.length !== 1 ? "s" : ""} found
              {query && <> for &ldquo;<strong style={{ color: "var(--text-1)" }}>{query}</strong>&rdquo;</>}
            </p>
            {(query || activeCategory !== "all") && (
              <button
                onClick={() => { handleSearch(""); handleCategoryChange("all"); }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 5,
                  fontSize: "0.8125rem",
                  color: "var(--text-3)",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  transition: "color 0.15s",
                }}
              >
                <X size={13} /> Clear filters
              </button>
            )}
          </div>

          {isPending ? (
            /* Skeleton loading grid */
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
              {Array.from({ length: 6 }, (_, i) => (
                <div key={i} style={{ borderRadius: 12, border: "1px solid var(--border)", padding: 20, background: "var(--bg-card)" }}>
                  <div style={{ height: 12, width: "40%", borderRadius: 6, background: "var(--border-2)", marginBottom: 12, animation: "skeleton-pulse 1.4s ease-in-out infinite" }} />
                  <div style={{ height: 16, width: "85%", borderRadius: 6, background: "var(--border-2)", marginBottom: 8, animation: "skeleton-pulse 1.4s ease-in-out infinite 0.1s" }} />
                  <div style={{ height: 12, width: "55%", borderRadius: 6, background: "var(--border-2)", marginBottom: 16, animation: "skeleton-pulse 1.4s ease-in-out infinite 0.2s" }} />
                  <div style={{ height: 48, borderRadius: 6, background: "var(--border-2)", marginBottom: 16, animation: "skeleton-pulse 1.4s ease-in-out infinite 0.3s" }} />
                  <div style={{ height: 12, width: "30%", borderRadius: 6, background: "var(--border-2)", animation: "skeleton-pulse 1.4s ease-in-out infinite 0.4s" }} />
                </div>
              ))}
              <style>{`@keyframes skeleton-pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }`}</style>
            </div>
          ) : paginated.length === 0 ? (
            <div
              style={{
                textAlign: "center",
                padding: "80px 0",
                borderRadius: 12,
                border: "1px solid var(--border)",
                color: "var(--text-3)",
              }}
            >
              <Search size={36} style={{ margin: "0 auto 16px", opacity: 0.3 }} />
              <p style={{ fontWeight: 700, color: "var(--text-1)", marginBottom: 6 }}>No products found</p>
              <p style={{ fontSize: "0.875rem" }}>Try a different search term or category.</p>
            </div>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
                gap: 16,
              }}
            >
              {paginated.map((product) => {
                const catName = categories.find((c) => c.slug === product.categorySlug)?.name ?? "";
                return (
                  <Link
                    key={product.id}
                    href={`/products/${product.slug}`}
                    className="card"
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      padding: "20px",
                      textDecoration: "none",
                    }}
                  >
                    {/* Category badge */}
                    <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 10 }}>
                      <Tag size={10} style={{ color: "var(--brand)" }} />
                      <span className="product-card-category" style={{ fontSize: "0.6875rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--brand)" }}>
                        {catName}
                      </span>
                    </div>
                    <h3 style={{ fontFamily: "Manrope, system-ui, sans-serif", fontSize: "0.875rem", fontWeight: 700, color: "var(--text-1)", lineHeight: 1.3, marginBottom: 6 }}>
                      {product.name}
                    </h3>
                    <p style={{ fontSize: "0.75rem", color: "var(--text-3)", marginBottom: 10 }}>
                      {product.brand}{product.partNumber && <span> · {product.partNumber}</span>}
                    </p>
                    <p style={{ fontSize: "0.8125rem", color: "var(--text-2)", lineHeight: 1.6, flex: 1, marginBottom: 16, display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                      {product.description}
                    </p>
                    <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: "0.8125rem", fontWeight: 600, color: "var(--brand)", marginTop: "auto" }}>
                      View details <ArrowRight size={13} />
                    </div>
                  </Link>
                );
              })}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="catalogue-pagination" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginTop: 36 }}>
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                style={{ padding: "8px 16px", borderRadius: 8, fontSize: "0.875rem", fontWeight: 500, border: "1px solid var(--border)", background: "var(--bg-card)", color: "var(--text-2)", cursor: "pointer", opacity: page === 1 ? 0.35 : 1 }}
              >
                Previous
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 8,
                    fontSize: "0.875rem",
                    fontWeight: 600,
                    border: p === page ? "none" : "1px solid var(--border)",
                    background: p === page ? "var(--brand)" : "var(--bg-card)",
                    color: p === page ? "white" : "var(--text-2)",
                    cursor: "pointer",
                  }}
                >
                  {p}
                </button>
              ))}
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                style={{ padding: "8px 16px", borderRadius: 8, fontSize: "0.875rem", fontWeight: 500, border: "1px solid var(--border)", background: "var(--bg-card)", color: "var(--text-2)", cursor: "pointer", opacity: page === totalPages ? 0.35 : 1 }}
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
