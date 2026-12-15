import Hero from "@/components/home/Hero";
import CategoryGrid from "@/components/home/CategoryGrid";
import BrandsStrip from "@/components/home/BrandsStrip";
import AboutIndustries from "@/components/home/AboutIndustries";
import BuyerFaqSection from "@/components/home/BuyerFaqSection";
import { Location, SectionTitle } from "@/components/layout/PageHero";
import { Process } from "./services/ServicesContent";
import { categories } from "@/data/categories";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandsStrip />
      <section className="wrap pad" id="categories">
        <SectionTitle
          label="Product catalogue"
          title="What we source"
          href="/products"
          action="Browse catalogue"
        />
        <CategoryGrid items={categories} />
      </section>
      <AboutIndustries />
      <section className="wrap split pad story">
        <div>
          <div className="tag">About AINMEX</div>
          <h2>
            One sourcing team in Dubai<em>.</em>
          </h2>
        </div>
        <div>
          <p>
            Replacing a failed drive starts with a model code. Equipping a new
            facility might start with hundreds of line items. Our independent
            sourcing team helps you check the specification, compare supply
            options and plan delivery for either job.
          </p>
          <Link href="/about" className="lineLink">
            About our company <ArrowUpRight />
          </Link>
        </div>
      </section>
      <Process compact />
      <BuyerFaqSection />
      <Location />
    </>
  );
}
