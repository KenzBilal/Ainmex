"use client";

import Link from "next/link";
import HorizontalScrollRegion from "@/components/ui/HorizontalScrollRegion";
import PageHero from "@/components/layout/PageHero";
import { ArrowRight, PackageSearch, Globe, Headphones, FileSearch } from "lucide-react";
import { BlurFade } from "@/components/magicui/blur-fade";
import { BorderBeam } from "@/components/magicui/border-beam";

const services = [
  {
    icon: PackageSearch,
    title: "Industrial Sourcing",
    body: "We source genuine industrial components from authorised distribution channels across 19+ global manufacturers. Submit a part number or description and our team will locate it.",
  },
  {
    icon: Globe,
    title: "Global Supply",
    body: "AINMEX maintains access to inventory across global supply chains, enabling reliable fulfilment for standard, hard-to-find, and large-volume requirements worldwide.",
  },
  {
    icon: FileSearch,
    title: "Technical Consultation",
    body: "Our team provides category guidance, compatibility checks, and technical alternatives for your specific operational requirements.",
  },
  {
    icon: Headphones,
    title: "Responsive Support",
    body: "Share your part number, quantity, delivery location, and priority date so our team can review the requirement and follow up with relevant sourcing options.",
  },
];

export default function ServicesContent() {
  return (
    <div>
      <PageHero
        eyebrow="What We Offer"
        title="Our Services"
        description="AINMEX delivers a focused set of industrial sourcing and supply services — designed to give your operations a dependable, responsive supply partner."
      />

      <section className="section-band section-band-bg">
        <div className="site-container">
          <HorizontalScrollRegion className="services-grid" label="AINMEX services">
            {services.map((svc, i) => (
              <BlurFade key={svc.title} inView delay={i * 0.08} duration={0.4} direction="up">
                <article className="card service-card">
                  <BorderBeam
                    size={88}
                    duration={8}
                    delay={i * 1.5}
                    colorFrom="var(--brand)"
                    colorTo="var(--brand-accent-soft)"
                    borderWidth={1.25}
                  />
                  <div className="icon-badge-lg">
                    <svc.icon size={22} />
                  </div>
                  <h3>{svc.title}</h3>
                  <p>{svc.body}</p>
                </article>
              </BlurFade>
            ))}
          </HorizontalScrollRegion>

          <BlurFade inView delay={0.2} duration={0.45}>
            <div className="cta-banner services-cta">
              <BorderBeam
                size={130}
                duration={10}
                colorFrom="#3b82f6"
                colorTo="#93c5fd"
                borderWidth={1.5}
              />
              <div className="cta-banner-grid" aria-hidden="true" />
              <p className="cta-banner-eyebrow">Get Started</p>
              <h2>Ready to source?</h2>
              <p className="cta-banner-copy">
                Send us your requirement and our team will follow up using the contact details you provide.
              </p>
              <div className="cta-banner-actions">
                <Link href="/contact?subject=Request%20a%20Quote" className="btn-blue">
                  Send an Enquiry <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <Link href="/products" className="btn-ghost-light">
                  Browse Catalog
                </Link>
              </div>
            </div>
          </BlurFade>
        </div>
      </section>
    </div>
  );
}
