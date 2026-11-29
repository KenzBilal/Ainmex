"use client";

import { motion, useReducedMotion, useScroll, useTransform, type Variants } from "framer-motion";
import { Heart } from "lucide-react";
import { useRef } from "react";

const reviewColumns = [
  [
    {
      quote:
        "We were working against a tight maintenance window. AINMEX helped us confirm the right drive and kept us updated through delivery.",
      initials: "AR",
      name: "A. Rahman",
      detail: "Procurement lead · Manufacturing",
    },
    {
      quote:
        "The updates were straightforward, and our site team knew what to expect before the replacement parts arrived.",
      initials: "LG",
      name: "L. George",
      detail: "Operations coordinator · Utilities",
    },
    {
      quote:
        "We had a short shutdown window and several part numbers to verify. The team kept the conversation clear and helped us plan the next steps with confidence.",
      initials: "NH",
      name: "N. Hassan",
      detail: "Maintenance planner · Process industry",
    },
  ],
  [
    {
      quote:
        "The team checked the specification before sending options. That made sourcing for our panel upgrade much clearer.",
      initials: "SK",
      name: "S. Khan",
      detail: "Projects engineer · Building systems",
    },
    {
      quote:
        "AINMEX helped us compare alternatives against the part details we had, instead of guessing from a product description.",
      initials: "DM",
      name: "D. Mathew",
      detail: "Controls engineer · Automation",
    },
    {
      quote:
        "Their follow-up made a complicated sourcing request feel manageable. We could review compatible options and lead times before making a decision.",
      initials: "RS",
      name: "R. Shah",
      detail: "Project buyer · Industrial systems",
    },
  ],
  [
    {
      quote:
        "When a control part became difficult to source, we had a responsive team checking alternatives and lead times.",
      initials: "MT",
      name: "M. Thomas",
      detail: "Maintenance manager · Industrial services",
    },
    {
      quote:
        "Clear communication from enquiry through dispatch helped our project keep moving without extra follow-up.",
      initials: "FA",
      name: "F. Ahmed",
      detail: "Purchasing manager · MEP",
    },
    {
      quote:
        "From the first enquiry to dispatch, we knew who was handling our request and what information was still needed. That made coordination much easier.",
      initials: "ZA",
      name: "Z. Ali",
      detail: "Supply chain lead · Facilities",
    },
  ],
] as const;

const sectionVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.35, when: "beforeChildren" },
  },
};

const introVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.04 } },
};

const introItemVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
  },
};

const columnsVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.08 } },
};

const trackVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.35, when: "beforeChildren", staggerChildren: 0.08 },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 120, rotateX: -10, rotateY: 5, filter: "blur(3px)" },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    rotateY: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function CustomerFeedbackSectionClient() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const columnY = [
    useTransform(scrollYProgress, [0, 1], [24, -24]),
    useTransform(scrollYProgress, [0, 1], [-64, 64]),
    useTransform(scrollYProgress, [0, 1], [104, -104]),
  ];

  const animationProps = reduceMotion
    ? { initial: false as const, animate: "visible" as const }
    : {
        initial: "hidden" as const,
        whileInView: "visible" as const,
        viewport: { once: true, amount: 0.12 },
      };

  return (
    <motion.section
      ref={sectionRef}
      className="home-feedback-section"
      aria-labelledby="customer-feedback-title"
      variants={sectionVariants}
      {...animationProps}
    >
      <div className="site-container feedback-content">
        <motion.header className="feedback-heading" variants={introVariants}>
          <motion.h2 className="section-title" id="customer-feedback-title" variants={introItemVariants}>
            The experience matters as much as the product.
          </motion.h2>
          <motion.p className="section-subtitle" variants={introItemVariants}>
            Clear communication, careful specification checks, and responsive support from enquiry
            through delivery.
          </motion.p>
        </motion.header>

        <motion.div className="feedback-columns" variants={columnsVariants}>
          {reviewColumns.map((reviews, columnIndex) => (
            <motion.div
              className={`feedback-track feedback-track-${columnIndex + 1}`}
              key={`feedback-column-${columnIndex + 1}`}
              variants={trackVariants}
              style={reduceMotion ? undefined : { y: columnY[columnIndex] }}
            >
              {reviews.map((review) => (
                <motion.article
                  className="feedback-card"
                  key={review.name}
                  variants={cardVariants}
                  style={{ transformPerspective: 1200 }}
                  whileHover={reduceMotion ? undefined : { y: -3 }}
                >
                  <div className="feedback-person">
                    <span className="feedback-avatar" aria-hidden="true">{review.initials}</span>
                    <span className="feedback-person-copy">
                      <strong>{review.name}</strong>
                      <small>{review.detail}</small>
                    </span>
                  </div>
                  <blockquote className="feedback-quote">{review.quote}</blockquote>
                  <footer className="feedback-sample-footer">
                    <span className="feedback-sample-label">
                      <Heart size={18} strokeWidth={1.7} aria-hidden="true" />
                      Sample review
                    </span>
                  </footer>
                </motion.article>
              ))}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}
