import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Hero from "@/components/home/Hero";
import Scope from "@/components/home/Scope";
import CategoryGrid from "@/components/home/CategoryGrid";
import BrandsStrip from "@/components/home/BrandsStrip";
import AboutIndustries from "@/components/home/AboutIndustries";
import BuyerFaqSection from "@/components/home/BuyerFaqSection";
import { Location, SectionTitle } from "@/components/layout/PageHero";
import { Process } from "./services/ServicesContent";
import { categories } from "@/data/categories";
export default function HomePage() {
  return (
    <>
      <Hero />
      <Scope />
      <section className="wrap pad" id="categories">
        <SectionTitle
          label="Product catalogue"
          title="What we source"
          href="/products"
          action="All products"
        />
        <CategoryGrid items={categories} />
      </section>
      <BrandsStrip />
      <section className="companyBand ink">
        <div className="wrap pad split">
          <div>
            <div className="tag">About AINMEX</div>
            <h2>Connecting industries without limits.</h2>
            <p>
              We’re an independent industrial supplier in Al Twar, Dubai. Our
              team works with maintenance engineers, contractors and procurement
              teams to source parts against a model number, a drawing or an
              entire project schedule.
            </p>
            <Link href="/about" className="lineLink">
              Meet AINMEX <ArrowRight />
            </Link>
          </div>
          <div className="companyImage">
            <Image
              src="/home/ainmex-building.jpg"
              alt="AINMEX branding on a glass façade"
              fill
              sizes="(max-width:760px) 95vw,40vw"
            />
          </div>
        </div>
      </section>
      <AboutIndustries />
      <Process compact />
      <BuyerFaqSection />
      <Location />
    </>
  );
}
