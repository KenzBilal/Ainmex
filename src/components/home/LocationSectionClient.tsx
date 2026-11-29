"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";

const mapQuery = encodeURIComponent("Union Co-op, Al Twar 1, Dubai, UAE");
const mapEmbedUrl = `https://www.google.com/maps?q=${mapQuery}&output=embed`;
const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

const sectionVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.4, when: "beforeChildren" },
  },
};

const panelVariants: Variants = {
  hidden: { opacity: 0, x: -24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.58, ease: "easeOut" },
  },
};

const copyVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.11, delayChildren: 0.06 } },
};

const copyItemVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.42, ease: "easeOut" } },
};

const mapVariants: Variants = {
  hidden: { opacity: 0, clipPath: "inset(0 0 0 12% round 18px)" },
  visible: {
    opacity: 1,
    clipPath: "inset(0 0 0 0 round 18px)",
    transition: { duration: 0.72, ease: "easeOut", delay: 0.12 },
  },
};

export default function LocationSectionClient() {
  const reduceMotion = useReducedMotion();
  const animationProps = reduceMotion
    ? { initial: false as const }
    : {
        initial: "hidden" as const,
        whileInView: "visible" as const,
        viewport: { once: true, amount: 0.18 },
      };

  return (
    <motion.section
      className="home-location-section"
      aria-labelledby="location-section-title"
      variants={sectionVariants}
      {...animationProps}
    >
      <div className="site-container">
        <div className="location-card">
          <motion.div className="location-details" variants={panelVariants}>
            <motion.div className="location-intro" variants={copyVariants}>
              <motion.p className="location-eyebrow" variants={copyItemVariants}>
                Our Dubai location
              </motion.p>
              <motion.h2 id="location-section-title" variants={copyItemVariants}>
                Find AINMEX in Al Twar
              </motion.h2>
              <motion.p className="location-intro-copy" variants={copyItemVariants}>
                Use the map to find Union Co-op in Al Twar 1, Dubai.
              </motion.p>
            </motion.div>

            <motion.div className="location-meta" variants={copyItemVariants}>
              <span className="location-pin" aria-hidden="true">
                <MapPin size={20} strokeWidth={1.8} />
              </span>
              <span>AINMEX <i aria-hidden="true">·</i> Dubai, UAE</span>
            </motion.div>

            <motion.div className="location-visit" variants={copyVariants}>
              <motion.h3 variants={copyItemVariants}>Visit or get directions</motion.h3>
              <motion.address variants={copyItemVariants}>
                FZ LLC, Union Co-op — 1st Floor
                <br />
                Al Twar 1, Dubai, UAE
              </motion.address>
            </motion.div>

            <motion.a
              className="location-directions"
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open directions to Union Co-op, Al Twar 1, Dubai in Google Maps"
              variants={copyItemVariants}
              whileHover={reduceMotion ? undefined : { y: -2 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            >
              <span>Open Directions</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </motion.a>
          </motion.div>

          <motion.div className="location-map-wrap" variants={mapVariants}>
            <iframe
              src={mapEmbedUrl}
              title="Interactive Google Map showing Union Co-op in Al Twar 1, Dubai"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
