"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="buyer-hero" aria-labelledby="buyer-hero-title">
      <div className="buyer-hero-bg-grid" aria-hidden="true" />
      <div className="site-container buyer-hero-inner">
        <motion.div
          className="buyer-hero-copy"
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="buyer-hero-eyebrow">Industrial supply · Dubai, UAE</p>
          <h1 id="buyer-hero-title">
            Source industrial equipment with <span>more clarity.</span>
          </h1>
          <p className="buyer-hero-description">
            Find electrical, mechanical, automation, construction, oil and gas, and safety supplies through one
            straightforward enquiry.
          </p>
          <div className="buyer-hero-actions">
            <Link href="/contact?subject=Request%20a%20Quote" className="btn-blue">
              Request a quote <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link href="/products" className="buyer-hero-secondary">
              Browse product categories <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
          <ul className="buyer-hero-points" aria-label="Enquiry information">
            <li>
              <Check size={15} aria-hidden="true" /> Share a part number or specification
            </li>
            <li>
              <Check size={15} aria-hidden="true" /> Tell us quantity and delivery location
            </li>
          </ul>
        </motion.div>

        <motion.div
          className="buyer-hero-image"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src="/hero-refinery.jpg"
            alt="Industrial refinery at dusk"
            fill
            priority
            sizes="(max-width: 760px) 100vw, 52vw"
            style={{ objectFit: "cover", objectPosition: "center" }}
          />
          <div className="buyer-hero-image-label">
            <span>AINMEX</span>
            <span>Industrial sourcing · UAE</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
