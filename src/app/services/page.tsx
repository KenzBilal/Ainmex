import type { Metadata } from "next";
import ServicesContent from "./ServicesContent";

export const metadata: Metadata = {
  alternates: { canonical: "/services" },
  title: "Services",
  description:
    "Industrial equipment sourcing, global supply fulfilment, technical consultation, and responsive procurement support from AINMEX in Dubai, UAE.",
};

export default function ServicesPage() {
  return <ServicesContent />;
}
