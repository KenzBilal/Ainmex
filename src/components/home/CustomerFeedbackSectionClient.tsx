"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Quote } from "lucide-react";
import HorizontalScrollRegion from "@/components/ui/HorizontalScrollRegion";

const testimonials = [
  {
    handle: "@arjun.menon",
    quote: "Honestly, the communication made a big difference. Everything was explained clearly, and the process felt much easier than expected.",
  },
  {
    handle: "@sarah_williams",
    quote: "Really appreciate the way the team approaches things. They actually take time to understand what you need instead of rushing into decisions.",
  },
  {
    handle: "@rahul.nair",
    quote: "Good experience overall. Quick responses, clear discussions and a professional approach. Looking forward to working together again.",
  },
  {
    handle: "@daniel.thomas",
    quote: "What I liked most was the attention to detail. Even the smaller requirements were taken seriously. That says a lot.",
  },
  {
    handle: "@meera.krishnan",
    quote: "Not every business interaction needs to be complicated. The team at AINMEX kept things straightforward, and I genuinely appreciated that.",
  },
  {
    handle: "@alex.martin",
    quote: "Had some productive conversations with the team. They were open to understanding our requirements and discussing practical solutions.",
  },
  {
    handle: "@fahad.kareem",
    quote: "Building a good working relationship takes time, but the experience so far has been positive. Professional people and good communication.",
  },
  {
    handle: "@priya_sharma",
    quote: "I appreciate teams that listen before suggesting solutions. That's something I noticed during our interactions with AINMEX.",
  },
  {
    handle: "@james.anderson",
    quote: "Overall, a positive impression. The team has been approachable, responsive and clear throughout our discussions.",
  },
];

function getCardVariant(index: number, total: number) {
  if (index === 0) return "testimonial-card--featured";
  if (index === total - 1) return "testimonial-card--wide";
  return "";
}

export default function CustomerFeedbackSectionClient() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const activeTestimonial = testimonials[activeIndex];

  const moveReview = (direction: number) => {
    setActiveIndex((current) => (current + direction + testimonials.length) % testimonials.length);
  };

  const handleSwipe = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -50) moveReview(1);
    if (info.offset.x > 50) moveReview(-1);
  };

  return (
    <section className="home-feedback-section testimonials-section bg-[var(--bg-2)]" aria-labelledby="customer-feedback-title">
      <div className="site-container testimonials-content max-w-[1400px]">
        <div className="testimonials-heading mb-6 flex flex-col items-start gap-3 lg:mb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="home-section-eyebrow">Client perspectives</p>
            <h2 className="section-title" id="customer-feedback-title">
              Good work starts with good conversations.
            </h2>
          </div>
          <p className="testimonials-intro">
            A few words from people who have spoken with the AINMEX team.
          </p>
        </div>

        <div className="testimonials-mobile" aria-label="Customer testimonials carousel">
          <div className="testimonial-stack" aria-live="polite">
            <span className="testimonial-stack-shadow testimonial-stack-shadow--back" aria-hidden="true" />
            <span className="testimonial-stack-shadow testimonial-stack-shadow--middle" aria-hidden="true" />
            <AnimatePresence mode="wait" initial={false}>
              <motion.article
                key={activeTestimonial.handle}
                className="testimonial-card testimonial-stack-card"
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.16}
                onDragEnd={handleSwipe}
                initial={{ opacity: 0, x: 36, scale: 0.97 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -36, scale: 0.97 }}
                transition={prefersReducedMotion ? { duration: 0 } : { type: "spring", stiffness: 300, damping: 28 }}
                aria-label={`Review ${activeIndex + 1} of ${testimonials.length}`}
              >
                <div className="testimonial-card-topline">
                  <Quote size={20} aria-hidden="true" />
                  <span>{String(activeIndex + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}</span>
                </div>
                <blockquote>{activeTestimonial.quote}</blockquote>
                <footer>
                  <span className="testimonial-avatar" aria-hidden="true">{activeTestimonial.handle.slice(1, 2).toUpperCase()}</span>
                  <cite>{activeTestimonial.handle}</cite>
                </footer>
              </motion.article>
            </AnimatePresence>
          </div>
          <div className="testimonial-stack-controls">
            <button type="button" className="testimonial-nav-button" onClick={() => moveReview(-1)} aria-label="Previous review">
              <ArrowLeft size={18} aria-hidden="true" />
            </button>
            <div className="testimonial-pagination" aria-label={`Review ${activeIndex + 1} of ${testimonials.length}`}>
              {testimonials.map(({ handle }, index) => (
                <button
                  type="button"
                  key={handle}
                  className={index === activeIndex ? "is-active" : ""}
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Show review ${index + 1}`}
                  aria-current={index === activeIndex ? "true" : undefined}
                />
              ))}
            </div>
            <button type="button" className="testimonial-nav-button" onClick={() => moveReview(1)} aria-label="Next review">
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
          <p className="testimonial-swipe-hint">Swipe to explore client reviews</p>
        </div>

        <HorizontalScrollRegion className="testimonials-grid grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3" label="Customer testimonials">
          {testimonials.map(({ handle, quote }, index) => (
            <article className={`testimonial-card flex min-w-0 flex-col rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-5 shadow-sm transition-shadow hover:shadow-md ${getCardVariant(index, testimonials.length)}`} key={handle}>
              <div className="testimonial-card-topline flex items-center justify-between text-[var(--brand)]">
                <Quote size={20} aria-hidden="true" />
                <span>{String(index + 1).padStart(2, "0")}</span>
              </div>
              <blockquote className="m-0 mt-4 flex-1 text-[0.92rem] leading-[1.7] text-[var(--text-1)]">{quote}</blockquote>
              <footer className="mt-4 flex items-center gap-2 border-t border-[var(--border)] pt-3">
                <span className="testimonial-avatar inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-[var(--brand-light)] text-sm font-extrabold text-[var(--brand)]" aria-hidden="true">{handle.slice(1, 2).toUpperCase()}</span>
                <cite className="text-xs font-bold not-italic text-[var(--text-2)]">{handle}</cite>
              </footer>
            </article>
          ))}
        </HorizontalScrollRegion>

        <div className="testimonials-cta">
          <p>Start a conversation with our team.</p>
          <Link href="/contact?subject=General%20Enquiry">
            Talk to AINMEX <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
