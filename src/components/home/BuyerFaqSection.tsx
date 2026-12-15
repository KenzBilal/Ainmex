"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Plus } from "lucide-react";

const faqs = [
  {
    q: "What details help speed up a sourcing quote?",
    a: "Share the manufacturer name, exact model or part number, required quantity, and delivery city or port. If you have a target schedule or shutdown date, include that as well.",
  },
  {
    q: "How quickly does AINMEX respond to enquiries?",
    a: "Our Dubai sourcing desk reviews incoming enquiries and typically responds within one business day with stock status, pricing, and confirmed lead times.",
  },
  {
    q: "Are supplied parts sourced from authorised OEM channels?",
    a: "Yes. We source genuine industrial components across 19+ global manufacturers including Schneider Electric, ABB, Siemens, Allen-Bradley, Omron, and Danfoss.",
  },
  {
    q: "Can you suggest technical alternatives for discontinued items?",
    a: "Yes. Share the nameplate details along with voltage, enclosure rating, or application context, and our team will review verified cross-reference options before you order.",
  },
  {
    q: "Do you handle single urgent spares as well as project orders?",
    a: "Yes. We support single emergency replacement items for maintenance teams alongside scheduled multi-category supply for new installations across UAE and international destinations.",
  },
];

export default function BuyerFaqSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);
  const reduceMotion = useReducedMotion();

  return (
    <section className="home-faq-section" aria-labelledby="home-faq-title">
      <div className="site-container home-faq-grid">
        <motion.div
          className="home-faq-intro"
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-accent" />
          <p className="home-section-eyebrow">Procurement answers</p>
          <h2 id="home-faq-title" className="section-title">
            Common questions from buying teams
          </h2>
          <p className="home-faq-subtitle">
            Clear answers on part numbers, manufacturer verification, lead times, and delivery coverage.
          </p>
          <Link href="/services" className="home-faq-link">
            See full procurement lifecycle <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </motion.div>

        <div className="home-faq-list" role="region" aria-label="Frequently asked questions">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <motion.div
                key={item.q}
                className={`home-faq-item ${isOpen ? "is-open" : ""}`}
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.34, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
              >
                <button
                  type="button"
                  className="home-faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex((prev) => (prev === idx ? -1 : idx))}
                >
                  <span>{item.q}</span>
                  <motion.span
                    className="home-faq-icon"
                    aria-hidden="true"
                    animate={reduceMotion ? undefined : { rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Plus size={16} />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      style={{ overflow: "hidden" }}
                    >
                      <div className="home-faq-answer">
                        <p>{item.a}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
