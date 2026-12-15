import type { Metadata } from "next";
import ProductCatalogue from "./ProductCatalogue";

export const metadata: Metadata = {
  alternates: { canonical: "/products" },
  title: "Catalog",
  description:
    "Explore AINMEX industrial supply categories: electrical solutions, mechanical components, automation and control, construction, oil and gas, and fire and safety.",
};

export default function CatalogPage() {
  return <ProductCatalogue />;
}
