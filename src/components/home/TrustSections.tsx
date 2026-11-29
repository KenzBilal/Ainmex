import Link from "next/link";
import {
  ArrowRight,
  ClipboardList,
  FileCheck2,
  SearchCheck,
  Send,
} from "lucide-react";
import CustomerFeedbackSectionClient from "@/components/home/CustomerFeedbackSectionClient";
import LocationSectionClient from "@/components/home/LocationSectionClient";

const sourcingSteps = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Tell us what you need",
    description: "Share the product name, part number, brand, or application you are sourcing.",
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
    description: "We respond to enquiries within one business day with the next steps.",
  },
];

const certificates = ["Company certificate", "Product certificate", "Compliance document"];

export function SourcingProcess() {
  return (
    <section className="home-sourcing-section">
      <div className="site-container">
        <div className="home-section-heading">
          <span className="section-accent" />
          <p className="home-section-eyebrow">A clear process</p>
          <h2 className="section-title">From enquiry to sourcing support</h2>
          <p className="section-subtitle">
            A simple way to get help with industrial parts and equipment.
          </p>
        </div>

        <div className="sourcing-steps-grid">
          {sourcingSteps.map(({ number, icon: Icon, title, description }) => (
            <article className="sourcing-step-card" key={number}>
              <div className="sourcing-step-topline">
                <span className="sourcing-step-icon"><Icon size={20} /></span>
                <span className="sourcing-step-number">{number}</span>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>

        <div className="sourcing-process-cta">
          <p>Have a part number or project requirement?</p>
          <Link href="/contact" className="btn-blue">
            Send an enquiry <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function DocumentationSection() {
  return (
    <section className="home-documentation-section">
      <div className="site-container documentation-layout">
        <div className="documentation-copy">
          <span className="documentation-icon"><FileCheck2 size={22} /></span>
          <p className="home-section-eyebrow">Product documentation</p>
          <h2>Certificates and compliance documents</h2>
          <p>
            Need paperwork for a specific product? Send us the brand and part number, and we’ll
            check which manufacturer documents are available for your requirement.
          </p>
          <Link href="/contact" className="documentation-link">
            Ask about product documents <ArrowRight size={15} />
          </Link>
        </div>

        <div className="certificate-placeholder-grid" aria-label="Certificate placeholders">
          {certificates.map((certificate, index) => (
            <div className={`certificate-placeholder certificate-placeholder-${index + 1}`} key={certificate}>
              <span className="placeholder-badge">Placeholder</span>
              <FileCheck2 size={22} aria-hidden="true" />
              <strong>{certificate}</strong>
              <span>Add approved certificate artwork and details</span>
            </div>
          ))}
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
