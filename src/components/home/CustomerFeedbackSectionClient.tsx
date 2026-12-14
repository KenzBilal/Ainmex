"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import MobileScrollStack from "@/components/ui/MobileScrollStack";

const testimonials = [
  {
    handle: "@arjun.menon",
    shortName: "Arjun",
    initials: "AM",
    quote:
      "Honestly, the communication made a big difference. Everything was explained clearly, and the process felt much easier than expected.",
  },
  {
    handle: "@sarah_williams",
    shortName: "Sarah",
    initials: "SW",
    quote:
      "Really appreciate the way the team approaches things. They actually take time to understand what you need instead of rushing into decisions.",
  },
  {
    handle: "@rahul.nair",
    shortName: "Rahul",
    initials: "RN",
    quote:
      "Good experience overall. Quick responses, clear discussions and a professional approach. Looking forward to working together again.",
  },
  {
    handle: "@daniel.thomas",
    shortName: "Daniel",
    initials: "DT",
    quote:
      "What I liked most was the attention to detail. Even the smaller requirements were taken seriously. That says a lot.",
  },
  {
    handle: "@meera.krishnan",
    shortName: "Meera",
    initials: "MK",
    quote:
      "Not every business interaction needs to be complicated. The team at AINMEX kept things straightforward, and I genuinely appreciated that.",
  },
  {
    handle: "@alex.martin",
    shortName: "Alex",
    initials: "AX",
    quote:
      "Had some productive conversations with the team. They were open to understanding our requirements and discussing practical solutions.",
  },
  {
    handle: "@fahad.kareem",
    shortName: "Fahad",
    initials: "FK",
    quote:
      "Building a good working relationship takes time, but the experience so far has been positive. Professional people and good communication.",
  },
  {
    handle: "@priya_sharma",
    shortName: "Priya",
    initials: "PS",
    quote:
      "I appreciate teams that listen before suggesting solutions. That's something I noticed during our interactions with AINMEX.",
  },
  {
    handle: "@james.anderson",
    shortName: "James",
    initials: "JA",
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
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const reduceMotion = useReducedMotion();

  const activeItem = testimonials[activeIndex];
  const progressRatio = (activeIndex + 1) / testimonials.length;

  const selectIndex = (nextIdx: number) => {
    const wrapped = (nextIdx + testimonials.length) % testimonials.length;
    setDirection(nextIdx >= activeIndex ? 1 : -1);
    setActiveIndex(wrapped);
  };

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

        {/* Mobile (< 768px): Tactile Architectural Perspective Deck + 3x3 Voice Selector */}
        <div className="testimonials-mobile-stage md:hidden" aria-label="Interactive client perspectives">
          <div className="feedback-deck-wrap">
            {/* Subtle layered card edges underneath for physical dossier depth */}
            <div className="feedback-deck-layer feedback-deck-layer-back" aria-hidden="true" />
            <div className="feedback-deck-layer feedback-deck-layer-mid" aria-hidden="true" />

            <div className="feedback-active-card">
              <div className="feedback-card-rail" aria-hidden="true">
                <motion.div
                  className="feedback-card-rail-fill"
                  initial={false}
                  animate={{ scaleX: progressRatio }}
                  transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 28 }}
                />
              </div>

              <div className="feedback-card-top">
                <span className="feedback-quote-mark" aria-hidden="true">
                  <Quote size={18} />
                </span>
                <div className="feedback-step-controls">
                  <span className="feedback-step-counter">
                    {String(activeIndex + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
                  </span>
                  <button
                    type="button"
                    className="feedback-nav-btn"
                    onClick={() => selectIndex(activeIndex - 1)}
                    aria-label="Previous client perspective"
                  >
                    <ChevronLeft size={16} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="feedback-nav-btn"
                    onClick={() => selectIndex(activeIndex + 1)}
                    aria-label="Next client perspective"
                  >
                    <ChevronRight size={16} aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="feedback-quote-viewport">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeItem.handle}
                    className="feedback-quote-slide"
                    initial={reduceMotion ? false : { opacity: 0, y: direction * 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: direction * -8 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <blockquote>{activeItem.quote}</blockquote>
                    <footer className="feedback-card-author">
                      <span className="testimonial-avatar" aria-hidden="true">
                        {activeItem.initials}
                      </span>
                      <div className="feedback-author-meta">
                        <strong>{activeItem.shortName}</strong>
                        <cite>{activeItem.handle}</cite>
                      </div>
                    </footer>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          <div className="feedback-voice-grid" role="tablist" aria-label="Select client voice">
            {testimonials.map((item, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={item.handle}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => selectIndex(idx)}
                  className={`feedback-voice-chip ${selected ? "is-active" : ""}`}
                >
                  {selected && (
                    <motion.span
                      layoutId="mobile-feedback-voice-pill"
                      className="feedback-voice-chip-bg"
                      transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 360, damping: 32 }}
                    />
                  )}
                  <span className="feedback-voice-chip-inner">
                    <span className="feedback-voice-num">{String(idx + 1).padStart(2, "0")}</span>
                    <span className="feedback-voice-name">{item.shortName}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop (>= 768px): 3-column bento grid untouched */}
        <div className="testimonials-desktop-only">
          <MobileScrollStack className="testimonials-grid" label="Customer testimonials">
            {testimonials.map(({ handle, quote }, index) => (
              <article
                key={handle}
                className={`testimonial-card ${getCardVariant(index, testimonials.length)}`}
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
          </MobileScrollStack>
        </div>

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
