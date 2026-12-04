import Link from "next/link";
import { ArrowRight, ClipboardList, SearchCheck, Send } from "lucide-react";
import CustomerFeedbackSectionClient from "@/components/home/CustomerFeedbackSectionClient";
import { TextAnimate } from "@/registry/magicui/text-animate";
import LocationSectionClient from "@/components/home/LocationSectionClient";
import HorizontalScrollRegion from "@/components/ui/HorizontalScrollRegion";
import { BlurFade } from "@/components/magicui/blur-fade";

const sourcingSteps = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Tell us what you need",
    description: "Tell us which catalog category and application best describe your requirement.",
  },
  {
    number: "02",
    icon: SearchCheck,
    title: "We check the details",
    description: "Our team reviews the requirement and checks the relevant sourcing options.",
  },
  {
    number: "03",
    icon: Send,
    title: "Receive a response",
    description: "We follow up using the contact details you share and clarify the next step.",
  },
];

export function SourcingProcess() {
  return (
    <section className="home-sourcing-section">
      <div className="site-container">
        <div className="home-section-heading">
          <span className="section-accent" />
          <p className="home-section-eyebrow">A clear process</p>
          <h2 className="section-title">
            <TextAnimate by="character">From enquiry to sourcing support</TextAnimate>
          </h2>
          <p className="section-subtitle">
            <TextAnimate by="word">A simple way to get help with industrial parts and equipment.</TextAnimate>
          </p>
        </div>

        <HorizontalScrollRegion className="sourcing-steps-grid" label="Sourcing process steps">
          {sourcingSteps.map(({ number, icon: Icon, title, description }, index) => (
            <BlurFade key={number} inView delay={index * 0.08} duration={0.4} direction="up">
              <article className="sourcing-step-card">
                <div className="sourcing-step-topline">
                  <span className="sourcing-step-icon" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <span className="sourcing-step-number">{number}</span>
                </div>
                <h3>
                  <TextAnimate by="character">{title}</TextAnimate>
                </h3>
                <p>
                  <TextAnimate by="word">{description}</TextAnimate>
                </p>
              </article>
            </BlurFade>
          ))}
        </HorizontalScrollRegion>

        <div className="sourcing-process-cta">
          <p>Have a sourcing or project requirement?</p>
          <Link href="/contact?subject=Request%20a%20Quote" className="btn-blue">
            Send an enquiry <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function CustomerFeedbackSection() {
  return <CustomerFeedbackSectionClient />;
}

export function LocationSection() {
  return <LocationSectionClient />;
}
