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
    "AINMEX supplies genuine industrial automation and electrical components — VFDs, PLCs, switchgear, sensors and more — from 19+ global manufacturers.",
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
