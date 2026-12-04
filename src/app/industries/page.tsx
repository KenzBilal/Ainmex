import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { industries } from "@/data/industries";
import PageHero from "@/components/layout/PageHero";
import IndustryCards from "./IndustryCards";
import { BlurFade } from "@/components/magicui/blur-fade";
import { BorderBeam } from "@/components/magicui/border-beam";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "AINMEX supplies industrial automation and electrical components across Oil & Gas, Manufacturing, Power & Energy, Water, Food & Beverage, Construction, Marine, and Building Automation sectors.",
};

export default function IndustriesPage() {
  return (
    <div>
      <PageHero
        eyebrow="Sector focus"
        title="Industries We Serve"
        description="AINMEX supplies industrial automation and electrical components to operations across eight demanding sectors. Every environment is different — we source accordingly."
      />

      <section className="section-band section-band-bg">
        <div className="site-container">
          <IndustryCards industries={industries} />
        </div>
      </section>

      <section className="section-band-bottom section-band-bg">
        <div className="site-container">
          <BlurFade inView delay={0.15} duration={0.45}>
            <div className="cta-banner">
              <BorderBeam size={130} duration={10} colorFrom="#3b82f6" colorTo="#93c5fd" borderWidth={1.5} />
              <div className="cta-banner-grid" aria-hidden="true" />
              <p className="cta-banner-eyebrow">Sector Sourcing</p>
              <h2>Operating in one of these sectors?</h2>
              <p className="cta-banner-copy">
                Tell us what you need. We&apos;ll help you source the right components.
              </p>
              <div className="cta-banner-actions">
                <Link href="/products" className="btn-blue">
                  Browse Catalog <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <Link href="/contact?subject=General%20Enquiry" className="btn-ghost-light">
                  Contact Us
                </Link>
              </div>
            </div>
          </BlurFade>
        </div>
      </section>
    </div>
  );
}
