"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function QuickEnquirySection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="home-enquiry-section" aria-labelledby="home-contact-cta-title">
      <div className="site-container">
        <motion.div
          className="home-contact-banner"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="home-contact-banner-copy">
            <span className="section-accent" />
            <p className="home-section-eyebrow">Start an enquiry</p>
            <h2 id="home-contact-cta-title">
              Ready to source industrial equipment?
            </h2>
            <p>
              Share your part number, quantity, and delivery location on our contact page — our Dubai desk responds
              within one business day.
            </p>
          </div>

          <div className="home-contact-banner-actions">
            <Link href="/contact?subject=Request%20a%20Quote" className="btn-blue home-contact-primary-btn">
              Contact Us <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link href="/products" className="home-contact-secondary-link">
              Browse Catalog
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
