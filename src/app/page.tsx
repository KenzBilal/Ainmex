import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import CategoryGrid from "@/components/home/CategoryGrid";
import AboutIndustries from "@/components/home/AboutIndustries";
import BrandsStrip from "@/components/home/BrandsStrip";
import {
  CustomerFeedbackSection,
  LocationSection,
  SourcingProcess,
} from "@/components/home/TrustSections";

export const metadata: Metadata = {
  title: "Industrial Equipment & Parts Sourcing in Dubai | AINMEX",
  description:
    "Source electrical, mechanical, automation, construction, oil and gas, and safety equipment through AINMEX in Dubai, UAE. Share your specification to request a quote.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoryGrid />
      <AboutIndustries />
      <BrandsStrip />
      <SourcingProcess />
      <LocationSection />
      <CustomerFeedbackSection />
    </>
  );
}
