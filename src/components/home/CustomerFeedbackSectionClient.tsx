"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, MessageSquareText, Quote } from "lucide-react";
import MobileSheet from "@/components/ui/MobileSheet";

const testimonials = [
  {
    handle: "@arjun.menon",
    quote:
      "Honestly, the communication made a big difference. Everything was explained clearly, and the process felt much easier than expected.",
  },
  {
    handle: "@sarah_williams",
    quote:
      "Really appreciate the way the team approaches things. They actually take time to understand what you need instead of rushing into decisions.",
  },
  {
    handle: "@rahul.nair",
    quote:
      "Good experience overall. Quick responses, clear discussions and a professional approach. Looking forward to working together again.",
  },
  {
    handle: "@daniel.thomas",
    quote:
      "What I liked most was the attention to detail. Even the smaller requirements were taken seriously. That says a lot.",
  },
  {
    handle: "@meera.krishnan",
    quote:
      "Not every business interaction needs to be complicated. The team at AINMEX kept things straightforward, and I genuinely appreciated that.",
  },
  {
    handle: "@alex.martin",
    quote:
      "Had some productive conversations with the team. They were open to understanding our requirements and discussing practical solutions.",
  },
  {
    handle: "@fahad.kareem",
    quote:
      "Building a good working relationship takes time, but the experience so far has been positive. Professional people and good communication.",
  },
  {
    handle: "@priya_sharma",
    quote:
      "I appreciate teams that listen before suggesting solutions. That's something I noticed during our interactions with AINMEX.",
  },
  {
    handle: "@james.anderson",
    quote:
      "Overall, a positive impression. The team has been approachable, responsive and clear throughout our discussions.",
  },
];

function getCardVariant(index: number, total: number) {
  if (index === 0) return "testimonial-card--featured";
  if (index === total - 1) return "testimonial-card--wide";
  return "";
}

export default function CustomerFeedbackSectionClient() {
  const [sheetOpen, setSheetOpen] = useState(false);

  return (
    <section className="home-feedback-section testimonials-section" aria-labelledby="customer-feedback-title">
      <div className="site-container testimonials-content">
        <div className="testimonials-heading">
          <div>
            <span className="section-accent" />
            <p className="home-section-eyebrow">Client perspectives</p>
            <h2 className="section-title" id="customer-feedback-title">
              Good work starts with good conversations.
            </h2>
          </div>
          <p className="testimonials-intro">
            A few words from people who have spoken with the AINMEX team.
          </p>
        </div>

        {/* Desktop: 3-column bento grid | Mobile: top 3 scannable cards + Vaul drawer for all 9 */}
        <div className="testimonials-grid" role="region" aria-label="Customer testimonials">
          {testimonials.map(({ handle, quote }, index) => (
            <article
              key={handle}
              className={`testimonial-card ${getCardVariant(index, testimonials.length)} ${index >= 3 ? "testimonial-card-mobile-extra" : ""}`}
            >
              <div className="testimonial-card-topline">
                <Quote size={20} aria-hidden="true" />
                <span>
                  {String(index + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
                </span>
              </div>
              <blockquote>{quote}</blockquote>
              <footer>
                <span className="testimonial-avatar" aria-hidden="true">
                  {handle.slice(1, 2).toUpperCase()}
                </span>
                <cite>{handle}</cite>
              </footer>
            </article>
          ))}
        </div>

        <div className="testimonials-mobile-more md:hidden">
          <button
            type="button"
            className="btn-outline-white mobile-full-btn"
            onClick={() => setSheetOpen(true)}
          >
            <MessageSquareText size={16} aria-hidden="true" />
            Read all {testimonials.length} client perspectives
          </button>
        </div>

        <div className="testimonials-cta">
          <p>Start a conversation with our team.</p>
          <Link href="/contact?subject=General%20Enquiry">
            Talk to AINMEX <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>

      <MobileSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        title="Client Perspectives"
        description={`All ${testimonials.length} feedback notes from AINMEX procurement discussions.`}
      >
        <div className="mobile-testimonials-sheet-list">
          {testimonials.map(({ handle, quote }, index) => (
            <article key={handle} className="testimonial-card mobile-sheet-quote-card">
              <div className="testimonial-card-topline">
                <Quote size={18} aria-hidden="true" />
                <span>
                  {String(index + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
                </span>
              </div>
              <blockquote>{quote}</blockquote>
              <footer>
                <span className="testimonial-avatar" aria-hidden="true">
                  {handle.slice(1, 2).toUpperCase()}
                </span>
                <cite>{handle}</cite>
              </footer>
            </article>
          ))}
        </div>
      </MobileSheet>
    </section>
  );
}
