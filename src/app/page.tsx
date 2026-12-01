import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import CategoryGrid from "@/components/home/CategoryGrid";
import AboutIndustries from "@/components/home/AboutIndustries";
import BrandsStrip from "@/components/home/BrandsStrip";
import {
  CustomerFeedbackSection,
  DocumentationSection,
  LocationSection,
  SourcingProcess,
} from "@/components/home/TrustSections";

export const metadata: Metadata = {
  title: "AINMEX | Connecting Industries Without Limits",
  description:
    "AINMEX helps businesses source electrical solutions, mechanical components, automation and control systems, construction supplies, oil and gas essentials, and fire safety equipment."
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoryGrid />
      <AboutIndustries />
      <BrandsStrip />
      <SourcingProcess />
      <DocumentationSection />
      <LocationSection />
      <CustomerFeedbackSection />
    </>
  );
}
