"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ArrowRight, ClipboardList, SearchCheck, Send } from "lucide-react";
import CustomerFeedbackSectionClient from "@/components/home/CustomerFeedbackSectionClient";
import LocationSectionClient from "@/components/home/LocationSectionClient";
import HorizontalScrollRegion from "@/components/ui/HorizontalScrollRegion";

const sourcingSteps = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Tell us what you need",
    description: "Tell us which catalog category and application best describe your requirement.",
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
    description: "We follow up using the contact details you share and clarify the next step.",
  },
];

export function SourcingProcess() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 80%", "center 48%"],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 110, damping: 26, restDelta: 0.001 });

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

        <div className="sourcing-steps-shell">
          <div className="sourcing-connector-track" aria-hidden="true">
            <motion.div
              className="sourcing-connector-fill"
              style={reduceMotion ? { scaleX: 1 } : { scaleX: lineScale }}
            />
          </div>

          <HorizontalScrollRegion className="sourcing-steps-grid" label="Sourcing process steps">
            {sourcingSteps.map(({ number, icon: Icon, title, description }, index) => (
              <motion.article
                key={number}
                className="sourcing-step-card"
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.38, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="sourcing-step-topline">
                  <span className="sourcing-step-icon" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <span className="sourcing-step-number">{number}</span>
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
              </motion.article>
            ))}
          </HorizontalScrollRegion>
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
