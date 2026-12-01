import Link from "next/link";
import { ArrowUpRight, ClipboardList, PackageSearch, Send } from "lucide-react";

const buyerPriorities = [
  {
    icon: ClipboardList,
    title: "Make the specification clear",
    description: "Include a part number, manufacturer, datasheet, or the equipment it needs to fit.",
  },
  {
    icon: PackageSearch,
    title: "Give context for sourcing",
    description: "Share the quantity, delivery destination, and timing so the team can review your request.",
  },
  {
    icon: Send,
    title: "Get a useful next step",
    description: "Send one enquiry across AINMEX supply categories and explain what your project needs.",
  },
];

export default function CustomerFeedbackSectionClient() {
  return (
    <section className="home-feedback-section buyer-priorities-section" aria-labelledby="customer-feedback-title">
      <div className="site-container feedback-content">
        <div className="feedback-heading">
          <p className="home-section-eyebrow">A better enquiry starts with the right details</p>
          <h2 className="section-title" id="customer-feedback-title">
            Built around what buyers need to know.
          </h2>
          <p className="section-subtitle">
            Clear product details make it easier to review availability and sourcing options. Start with the information you have.
          </p>
        </div>

        <div className="buyer-priorities-grid">
          {buyerPriorities.map(({ icon: Icon, title, description }, index) => (
            <article className="buyer-priority-card" key={title}>
              <span className="buyer-priority-number">0{index + 1}</span>
              <span className="buyer-priority-icon" aria-hidden="true"><Icon size={21} /></span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>

        <div className="buyer-priorities-cta">
          <p>Have a customer story to share? We&apos;d like to hear from you.</p>
          <Link href="/contact?subject=General%20Enquiry">
            Talk to AINMEX <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
