import type { Metadata } from "next";
import { industries } from "@/data/industries";
import { categories } from "@/data/categories";
import { brands } from "@/data/brands";
import IndustryCards from "./IndustryCards";
import {
  IndustriesCtaSection,
  IndustriesHero,
  IndustriesStandardsSection,
} from "./IndustriesSectionsClient";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "AINMEX supplies industrial automation and electrical components across Oil & Gas, Manufacturing, Power & Energy, Water, Food & Beverage, Construction, Marine, and Building Automation sectors.",
};

const heroStats = [
  { value: industries.length, padZero: true, label: "Industries served", detail: "Onshore, offshore & plant ops" },
  { value: categories.length, padZero: true, label: "Supply categories", detail: "Electrical, mechanical & safety" },
  { value: brands.length, suffix: "+", label: "Global brands", detail: "Traceable OEM equipment" },
  { value: 1, suffix: " Day", label: "Typical response", detail: "Dubai procurement desk" },
];

export default function IndustriesPage() {
  return (
    <div className="industries-page">
      <IndustriesHero stats={heroStats} />

      <section className="industries-directory-section" aria-label="Industries directory">
        <div className="site-container">
          <IndustryCards industries={industries} />
        </div>
      </section>

      <IndustriesStandardsSection />
      <IndustriesCtaSection />
    </div>
  );
}
