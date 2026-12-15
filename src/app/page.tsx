import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import CategoryGrid from "@/components/home/CategoryGrid";
import BrandsStrip from "@/components/home/BrandsStrip";
import AboutIndustries from "@/components/home/AboutIndustries";
import BuyerFaqSection from "@/components/home/BuyerFaqSection";
import QuickEnquirySection from "@/components/home/QuickEnquirySection";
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
      <BrandsStrip />
      <AboutIndustries />
      <SourcingProcess />
      <CustomerFeedbackSection />
      <BuyerFaqSection />
      <QuickEnquirySection />
      <LocationSection />
    </>
  );
}
