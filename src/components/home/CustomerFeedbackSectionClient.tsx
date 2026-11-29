"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform, type Variants } from "framer-motion";
import { useRef } from "react";

type Testimonial = {
  id: string;
  name: string;
  role: string;
  quote: string;
  portraitSrc: string;
};

// Add only approved testimonials with portraits supplied by the customer.
const testimonials: Testimonial[] = [];

const testimonialColumns = [0, 1, 2].map((columnIndex) =>
  testimonials.filter((_, testimonialIndex) => testimonialIndex % 3 === columnIndex),
);

const headingVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 0.65, 0.25, 1] },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 120, rotateX: -10, rotateY: 5 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    rotateY: 0,
    transition: { type: "spring", duration: 0.7, bounce: 0.12 },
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
    useTransform(scrollYProgress, [0, 1], [-70, 70]),
    useTransform(scrollYProgress, [0, 1], [-200, 200]),
    useTransform(scrollYProgress, [0, 1], [-400, 400]),
  ];

  return (
    <section ref={sectionRef} className="home-feedback-section" aria-labelledby="customer-feedback-title">
      <div className="site-container feedback-content">
        <motion.header
          className="feedback-heading"
          variants={headingVariants}
          initial={reduceMotion ? false : "hidden"}
          animate={reduceMotion ? "visible" : undefined}
          whileInView={reduceMotion ? undefined : "visible"}
          viewport={{ once: true, amount: 0.4 }}
        >
          <h2 className="section-title" id="customer-feedback-title">
            Trusted Through <span className="feedback-title-accent">Experience.</span>
          </h2>
          <p className="section-subtitle">
            Strong partnerships are built on trust, collaboration, and results. Discover what
            working with AINMEX means.
          </p>
        </motion.header>

        {testimonials.length > 0 ? (
          <div className="feedback-wall" aria-label="Customer testimonials">
            {testimonialColumns.map((column, columnIndex) => (
              <motion.div
                className={`feedback-column feedback-column-${columnIndex + 1}`}
                key={`feedback-column-${columnIndex + 1}`}
                style={reduceMotion ? undefined : { y: columnY[columnIndex] }}
              >
                {column.map((testimonial) => (
                  <motion.article
                    className="feedback-card"
                    key={testimonial.id}
                    variants={cardVariants}
                    initial={reduceMotion ? false : "hidden"}
                    animate={reduceMotion ? "visible" : undefined}
                    whileInView={reduceMotion ? undefined : "visible"}
                    viewport={{ once: true, amount: 0.15 }}
                    style={{ transformPerspective: 1000 }}
                  >
                    <div className="feedback-identity">
                      <Image
                        className="feedback-portrait"
                        src={testimonial.portraitSrc}
                        alt=""
                        width={80}
                        height={80}
                        sizes="(max-width: 520px) 50px, 80px"
                      />
                      <div className="feedback-person-copy">
                        <strong>{testimonial.name}</strong>
                        <span>{testimonial.role}</span>
                      </div>
                    </div>
                    <blockquote className="feedback-quote">{testimonial.quote}</blockquote>
                  </motion.article>
                ))}
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="feedback-empty-state" role="status">
            <p>Verified customer stories will appear here.</p>
          </div>
        )}
      </div>
    </section>
  );
}
