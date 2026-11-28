import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ClipboardList,
  FileCheck2,
  MapPin,
  SearchCheck,
  Send,
} from "lucide-react";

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

const reviewPlaceholders = [
  {
    quote: "Add a verified customer quote about product sourcing and communication.",
    name: "Customer name",
    detail: "Company or industry",
    className: "review-card review-card-one",
  },
  {
    quote: "Replace this sample with approved feedback from an AINMEX customer.",
    name: "Customer name",
    detail: "Company or industry",
    className: "review-card review-card-two",
  },
  {
    quote: "Use a real customer comment here, with permission to publish it.",
    name: "Customer name",
    detail: "Company or industry",
    className: "review-card review-card-three",
  },
];

const mapQuery = encodeURIComponent("Union Co-op, Al Twar 1, Dubai, UAE");
const mapEmbedUrl = `https://www.google.com/maps?q=${mapQuery}&output=embed`;
const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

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
  return (
    <section className="home-feedback-section">
      <div className="site-container feedback-layout">
        <div className="feedback-intro">
          <span className="section-accent" />
          <p className="home-section-eyebrow">Customer feedback</p>
          <h2 className="section-title">The experience matters as much as the product.</h2>
          <p className="section-subtitle">
            These cards are sample placeholders. Replace them with approved customer feedback
            before publishing testimonials.
          </p>
          <a className="feedback-link" href="mailto:info@ainmex.com?subject=AINMEX%20Website%20Feedback">
            Share feedback <ArrowUpRight size={15} />
          </a>
        </div>

        <div className="floating-review-gallery">
          {reviewPlaceholders.map((review) => (
            <article className={review.className} key={review.name + review.quote}>
              <span className="review-placeholder-label">Sample review · replace before launch</span>
              <p className="review-quote">“{review.quote}”</p>
              <div className="review-person">
                <span className="review-avatar" aria-hidden="true">?</span>
                <span><strong>{review.name}</strong><small>{review.detail}</small></span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LocationSection() {
  return (
    <section className="home-location-section">
      <div className="site-container">
        <div className="home-section-heading location-heading">
          <span className="section-accent" />
          <p className="home-section-eyebrow">Our Dubai location</p>
          <h2 className="section-title">Find AINMEX in Al Twar</h2>
          <p className="section-subtitle">Use the map to find Union Co-op, Al Twar 1, Dubai.</p>
        </div>

        <div className="location-card">
          <div className="location-details">
            <span className="location-pin"><MapPin size={20} /></span>
            <p className="home-section-eyebrow">AINMEX · Dubai, UAE</p>
            <h3>Visit or get directions</h3>
            <address>
              FZ LLC, Union Co-op — 1st Floor<br />
              Al Twar 1, Dubai, UAE
            </address>
            <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="btn-blue">
              Open directions <ArrowUpRight size={15} />
            </a>
          </div>
          <div className="location-map-wrap">
            <iframe
              src={mapEmbedUrl}
              title="Map showing Union Co-op in Al Twar 1, Dubai"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
