import IndustryCards from "./IndustryCards";
import PageHero from "@/components/layout/PageHero";
import { Readiness } from "../services/ServicesContent";
export const metadata = {
  title: "Industries",
  description:
    "Explore industrial equipment applications across eight sectors, from marine and oil and gas to building automation.",
  alternates: { canonical: "/industries" },
};
export default function Industries() {
  return (
    <>
      <PageHero
        label="Industries"
        title="Supply by sector"
        photo="/hero-refinery.jpg"
        description="Find equipment for your operating environment and narrow the list by the type of part you need."
      />
      <IndustryCards />
      <Readiness />
    </>
  );
}
