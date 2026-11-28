import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, Tag, Package } from "lucide-react";
import { getProductBySlug, products } from "@/data/products";
import { getCategoryBySlug } from "@/data/categories";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };
  return { title: product.name, description: product.description };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const category = getCategoryBySlug(product.categorySlug);

  return (
    <div>
      {/* Breadcrumb */}
      <div
        style={{
          borderBottom: "1px solid var(--border)",
          background: "var(--bg-2)",
          padding: "14px 0",
        }}
      >
        <div
          className="site-container product-breadcrumb"
          style={{ display: "flex", alignItems: "center", gap: 8, fontSize: "0.8125rem", color: "var(--text-3)" }}
        >
          <Link href="/products" style={{ display: "flex", alignItems: "center", gap: 5, color: "var(--text-3)", textDecoration: "none" }}>
            <ArrowLeft size={13} /> Products
          </Link>
          <span>/</span>
          {category && (
            <>
              <Link href={`/products?category=${category.slug}`} style={{ color: "var(--text-3)", textDecoration: "none" }}>
                {category.name}
              </Link>
              <span>/</span>
            </>
          )}
          <span style={{ color: "var(--text-1)" }}>{product.name}</span>
        </div>
      </div>

      {/* Content */}
      <div
        className="site-container product-detail-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 300px",
          gap: 32,
          padding: "48px 40px",
          alignItems: "start",
        }}
      >
        {/* Main */}
        <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
          {/* Header */}
          <div>
            {category && (
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 10 }}>
                <Tag size={11} style={{ color: "var(--brand)" }} />
                <Link
                  href={`/products?category=${category.slug}`}
                  style={{ fontSize: "0.6875rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--brand)", textDecoration: "none" }}
                >
                  {category.name}
                </Link>
              </div>
            )}
            <h1
              style={{
                fontFamily: "Manrope, system-ui, sans-serif",
                fontSize: "clamp(1.375rem, 3vw, 2rem)",
                fontWeight: 800,
                color: "var(--text-1)",
                letterSpacing: "-0.02em",
                lineHeight: 1.2,
                marginBottom: 10,
              }}
            >
              {product.name}
            </h1>
            <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
              <span style={{ display: "flex", alignItems: "center", gap: 6, fontSize: "0.875rem", color: "var(--text-2)" }}>
                <Package size={14} style={{ color: "var(--brand)" }} />
                <strong style={{ fontFamily: "Manrope, system-ui, sans-serif", color: "var(--text-1)" }}>{product.brand}</strong>
              </span>
              {product.partNumber && (
                <span style={{ padding: "3px 10px", borderRadius: 6, fontSize: "0.75rem", fontWeight: 600, background: "var(--bg-3)", color: "var(--text-2)", border: "1px solid var(--border)", fontFamily: "monospace" }}>
                  {product.partNumber}
                </span>
              )}
            </div>
          </div>

          {/* Description */}
          <div>
            <span className="section-accent" />
            <h2 style={{ fontFamily: "Manrope, system-ui, sans-serif", fontSize: "1rem", fontWeight: 800, color: "var(--text-1)", marginBottom: 12 }}>
              Description
            </h2>
            <p style={{ fontSize: "0.9375rem", color: "var(--text-2)", lineHeight: 1.75 }}>
              {product.description}
            </p>
          </div>

          {/* Specs */}
          {product.specs && Object.keys(product.specs).length > 0 && (
            <div>
              <span className="section-accent" />
              <h2 style={{ fontFamily: "Manrope, system-ui, sans-serif", fontSize: "1rem", fontWeight: 800, color: "var(--text-1)", marginBottom: 16 }}>
                Technical Specifications
              </h2>
              <div style={{ border: "1px solid var(--border)", borderRadius: 10, overflow: "hidden" }}>
                {Object.entries(product.specs).map(([key, value], i) => (
                  <div
                    key={key}
                    className="product-spec-row"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "180px 1fr",
                      borderBottom: i < Object.keys(product.specs!).length - 1 ? "1px solid var(--border)" : "none",
                      background: i % 2 === 0 ? "var(--bg-2)" : "var(--bg-card)",
                    }}
                  >
                    <div style={{ padding: "12px 16px", fontSize: "0.8125rem", fontWeight: 600, color: "var(--text-2)", borderRight: "1px solid var(--border)" }}>
                      {key}
                    </div>
                    <div style={{ padding: "12px 16px", fontSize: "0.8125rem", color: "var(--text-1)" }}>
                      {value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Applications */}
          {product.applications && product.applications.length > 0 && (
            <div>
              <span className="section-accent" />
              <h2 style={{ fontFamily: "Manrope, system-ui, sans-serif", fontSize: "1rem", fontWeight: 800, color: "var(--text-1)", marginBottom: 14 }}>
                Typical Applications
              </h2>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {product.applications.map((app) => (
                  <span
                    key={app}
                    style={{
                      padding: "6px 14px",
                      borderRadius: 20,
                      fontSize: "0.8125rem",
                      fontWeight: 500,
                      background: "var(--brand-light)",
                      color: "var(--brand)",
                      border: "1px solid var(--border)",
                    }}
                  >
                    {app}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="product-sidebar" style={{ display: "flex", flexDirection: "column", gap: 16, position: "sticky", top: 84 }}>
          {/* Enquiry CTA */}
          <div
            style={{
              borderRadius: 12,
              background: "var(--brand-dark)",
              padding: "28px 24px",
              textAlign: "center",
            }}
          >
            <p style={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.45)", marginBottom: 10 }}>
              Enquire About This Product
            </p>
            <h3 style={{ fontFamily: "Manrope, system-ui, sans-serif", fontSize: "1rem", fontWeight: 800, color: "white", marginBottom: 8, lineHeight: 1.3 }}>
              {product.name}
            </h3>
            <p style={{ fontSize: "0.8125rem", color: "rgba(255,255,255,0.55)", marginBottom: 20, lineHeight: 1.5 }}>
              Request pricing, availability, or technical details.
            </p>
            <Link
              href={`/contact?subject=${encodeURIComponent(`Product Enquiry: ${product.name}`)}`}
              style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, padding: "11px", background: "white", color: "var(--brand-dark)", borderRadius: 8, fontFamily: "Manrope, system-ui, sans-serif", fontWeight: 700, fontSize: "0.875rem", textDecoration: "none" }}
            >
              Send Enquiry →
            </Link>
          </div>

          {/* Response time */}
          <div
            style={{
              borderRadius: 12,
              padding: "20px",
              background: "var(--brand-light)",
              border: "1px solid var(--border)",
            }}
          >
            <h4 style={{ fontFamily: "Manrope, system-ui, sans-serif", fontSize: "0.875rem", fontWeight: 800, color: "var(--brand)", marginBottom: 8 }}>
              Response Time
            </h4>
            <p style={{ fontSize: "0.8125rem", color: "var(--brand)", lineHeight: 1.6 }}>
              Enquiries are reviewed within <strong>1 business day</strong>. For urgent requirements, note it in your message.
            </p>
          </div>

          {/* Back to catalogue */}
          <Link
            href="/products"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "10px 16px",
              borderRadius: 8,
              border: "1px solid var(--border)",
              background: "var(--bg-card)",
              fontSize: "0.875rem",
              fontWeight: 500,
              color: "var(--text-2)",
              textDecoration: "none",
              justifyContent: "center",
            }}
          >
            <ArrowLeft size={14} /> Back to Catalogue
          </Link>
        </div>
      </div>
    </div>
  );
}
