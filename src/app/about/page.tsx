import type { Metadata } from "next";
import Link from "next/link";
import { Target, Eye, Shield, Handshake, Star, Users, ArrowRight } from "lucide-react";
import PageHero from "@/components/layout/PageHero";
import AboutStats from "./AboutStats";
import HorizontalScrollRegion from "@/components/ui/HorizontalScrollRegion";
import { BlurFade } from "@/components/magicui/blur-fade";
import { BorderBeam } from "@/components/magicui/border-beam";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about AINMEX — an independent industrial equipment supplier dedicated to genuine components, global sourcing, and reliable supply partnerships.",
};

const values = [
  {
    icon: Shield,
    title: "Reliability",
    body: "We deliver what we commit to — the right solution, the right quality, on time.",
  },
  {
    icon: Star,
    title: "Quality",
    body: "Only genuine components from authorised distribution channels make it into our supply chain.",
  },
  {
    icon: Handshake,
    title: "Integrity",
    body: "Transparent communication, accurate information, and honest pricing on every enquiry.",
  },
  {
    icon: Users,
    title: "Partnership",
    body: "We work as an extension of your procurement team — not just as a transactional supplier.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <PageHero
        eyebrow="Who we are"
        title="About AINMEX"
        description="An independent industrial supply partner connecting manufacturing, infrastructure, and energy operations with the genuine components they depend on."
      />

      <section className="section-band section-band-bg">
        <div className="site-container">
          <div className="about-intro-grid">
            <div>
              <span className="section-accent" />
              <h2 className="about-story-title">An independent supplier built on trust.</h2>
              <div className="about-story-copy">
                <p>
                  AINMEX operates as a focused industrial supply partner, helping teams source the equipment and supplies
                  their operations rely on. Our catalog is organized around six areas: electrical solutions, mechanical
                  components, automation and control, construction, oil and gas, and fire and safety.
                </p>
                <p>
                  We work with leading global manufacturers including Schneider Electric, ABB, Siemens, Allen-Bradley,
                  Omron, Danfoss, SICK, Pepperl+Fuchs, and more — ensuring every component is authentic, traceable, and
                  fit for demanding environments.
                </p>
                <p>
                  Whether you need a single replacement part or a structured supply agreement for an ongoing capital
                  project, AINMEX provides responsive, technically-informed sourcing support.
                </p>
              </div>

              <Link href="/contact" className="btn-blue about-story-cta">
                Get in Touch <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>

            <div className="about-mv-stack">
              <BlurFade inView delay={0.05} duration={0.4} direction="up">
                <article className="card about-mv-card">
                  <div className="about-mv-header">
                    <div className="icon-badge-md">
                      <Target size={18} />
                    </div>
                    <h3>Our Mission</h3>
                  </div>
                  <p>
                    &ldquo;To be the most reliable and responsive industrial equipment supplier for operations that
                    cannot afford uncertainty in their supply chain.&rdquo;
                  </p>
                </article>
              </BlurFade>

              <BlurFade inView delay={0.12} duration={0.4} direction="up">
                <article className="card about-mv-card">
                  <div className="about-mv-header">
                    <div className="icon-badge-md">
                      <Eye size={18} />
                    </div>
                    <h3>Our Vision</h3>
                  </div>
                  <p>
                    &ldquo;To build long-term supply partnerships with industrial operations globally — recognised for
                    genuine quality, accurate information, and dependable delivery.&rdquo;
                  </p>
                </article>
              </BlurFade>
            </div>
          </div>
        </div>
      </section>

      <AboutStats />

      <section className="section-band section-band-subtle section-band-bordered-top">
        <div className="site-container">
          <div className="section-heading-centered">
            <span className="section-accent section-accent-centered" />
            <h2 className="section-title">What guides everything we do</h2>
            <p className="section-subtitle">Our values, applied to every enquiry and every delivery.</p>
          </div>

          <HorizontalScrollRegion className="values-grid" label="AINMEX values">
            {values.map((v, i) => (
              <BlurFade key={v.title} inView delay={i * 0.06} duration={0.38} direction="up">
                <article className="card value-card">
                  <div className="icon-badge-lg">
                    <v.icon size={20} />
                  </div>
                  <h3>{v.title}</h3>
                  <p>{v.body}</p>
                </article>
              </BlurFade>
            ))}
          </HorizontalScrollRegion>
        </div>
      </section>

      <section className="section-band section-band-bg">
        <div className="site-container">
          <BlurFade inView delay={0.15} duration={0.4}>
            <div className="cta-banner">
              <BorderBeam size={130} duration={10} colorFrom="#3b82f6" colorTo="#93c5fd" borderWidth={1.5} />
              <div className="cta-banner-grid" aria-hidden="true" />
              <p className="cta-banner-eyebrow">Start sourcing</p>
              <h2>Ready to source?</h2>
              <p className="cta-banner-copy">
                Send us your requirement to ask about product availability and pricing.
              </p>
              <div className="cta-banner-actions">
                <Link href="/contact?subject=Request%20a%20Quote" className="btn-blue">
                  Send an Enquiry <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <Link href="/products" className="btn-ghost-light">
                  Explore Catalog
                </Link>
              </div>
            </div>
          </BlurFade>
        </div>
      </section>
    </div>
  );
}
