"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ArrowRight, ClipboardList, SearchCheck, Send } from "lucide-react";
import CustomerFeedbackSectionClient from "@/components/home/CustomerFeedbackSectionClient";
import LocationSectionClient from "@/components/home/LocationSectionClient";
import MobileScrollStack from "@/components/ui/MobileScrollStack";

const sourcingSteps = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Tell us what you need",
    description: "Tell us which catalog category and application best describe your requirement.",
    actionDetail: "Part code, quantity & delivery location",
  },
  {
    number: "02",
    icon: SearchCheck,
    title: "We check the details",
    description: "Our team reviews the requirement and checks the relevant sourcing options.",
    actionDetail: "OEM availability, specs & alternatives",
  },
  {
    number: "03",
    icon: Send,
    title: "Receive a response",
    description: "We follow up using the contact details you share and clarify the next step.",
    actionDetail: "Clear pricing, lead time & dispatch plan",
  },
];

export function SourcingProcess() {
  const sectionRef = useRef<HTMLElement>(null);
  const mobileTimelineRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 80%", "center 48%"],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 110, damping: 26, restDelta: 0.001 });

  const { scrollYProgress: mobileScrollProgress } = useScroll({
    target: mobileTimelineRef,
    offset: ["start 75%", "end 62%"],
  });
  const mobileLineScale = useSpring(mobileScrollProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <section ref={sectionRef} className="home-sourcing-section">
      <div className="site-container">
        <motion.div
          className="home-section-heading"
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-accent" />
          <p className="home-section-eyebrow">A clear process</p>
          <h2 className="section-title">From enquiry to sourcing support</h2>
          <p className="section-subtitle">A simple way to get help with industrial parts and equipment.</p>
        </motion.div>

        {/* Mobile (< 768px): Scroll-drawn vertical engineering rail — no step counters */}
        <div
          ref={mobileTimelineRef}
          className="sourcing-mobile-timeline"
          role="region"
          aria-label="Sourcing process flow"
        >
          <div className="sourcing-mobile-rail" aria-hidden="true">
            <motion.div
              className="sourcing-mobile-rail-fill"
              style={reduceMotion ? { scaleY: 1 } : { scaleY: mobileLineScale }}
            />
          </div>

          {sourcingSteps.map(({ icon: Icon, title, description, actionDetail }, index) => (
            <motion.article
              key={title}
              className="sourcing-mobile-step"
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.42, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.span
                className="sourcing-mobile-node"
                aria-hidden="true"
                initial={reduceMotion ? false : { scale: 0.85, opacity: 0.5 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <Icon size={18} />
              </motion.span>

              <div className="sourcing-mobile-step-body">
                <h3>{title}</h3>
                <p>{description}</p>
                <span className="sourcing-mobile-detail">{actionDetail}</span>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Desktop (>= 768px): Horizontal 3-step card grid untouched */}
        <div className="sourcing-steps-shell">
          <div className="sourcing-connector-track" aria-hidden="true">
            <motion.div
              className="sourcing-connector-fill"
              style={reduceMotion ? { scaleX: 1 } : { scaleX: lineScale }}
            />
          </div>

          <MobileScrollStack className="sourcing-steps-grid" label="Sourcing process steps">
            {sourcingSteps.map(({ number, icon: Icon, title, description }) => (
              <article key={number} className="sourcing-step-card">
                <div className="sourcing-step-topline">
                  <span className="sourcing-step-icon" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <span className="sourcing-step-number">{number}</span>
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </MobileScrollStack>
        </div>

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
