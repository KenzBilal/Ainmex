import Link from "next/link";
import { ArrowUpRight, Tag } from "lucide-react";
import type { Product } from "@/data/products";

export default function ProductCard({ product, categoryName }: { product: Product; categoryName: string }) {
  const [highlightLabel, highlightValue] = Object.entries(product.specs ?? {})[0] ?? [];

  return (
    <Link
      href={`/products/${product.slug}`}
      className="product-card-link"
      aria-label={`View ${product.name}${product.partNumber ? `, part number ${product.partNumber}` : ""}`}
    >
      <article className="product-card">
        <div className="product-card-topline">
          <span className="product-card-category">
            <Tag size={12} aria-hidden="true" />
            {categoryName}
          </span>
          <span className="product-card-brand">{product.brand}</span>
        </div>
        <h3 className="product-card-title">{product.name}</h3>
        {product.partNumber && (
          <p className="product-card-part-number">
            <span>Part number</span>
            <strong>{product.partNumber}</strong>
          </p>
        )}
        <p className="product-card-description">{product.description}</p>
        {highlightLabel && highlightValue && (
          <div className="product-card-highlight">
            <span>{highlightLabel}</span>
            <strong>{highlightValue}</strong>
          </div>
        )}
        <span className="product-card-action">
          View product details <ArrowUpRight size={16} aria-hidden="true" />
        </span>
      </article>
    </Link>
  );
}
