"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import { useRef } from "react";
import { TextAnimate } from "@/registry/magicui/text-animate";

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
  hidden: { opacity: 0, x: -12, filter: "blur(5px)" },
  visible: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: { duration: 0.72, ease: [0.22, 0.65, 0.25, 1] },
  },
};

const copyVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.11, delayChildren: 0.06 } },
};

const copyItemVariants: Variants = {
  hidden: { opacity: 0, y: 10, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.5, ease: [0.22, 0.65, 0.25, 1] },
  },
};

const mapVariants: Variants = {
  hidden: { opacity: 0, filter: "blur(5px)" },
  visible: {
    opacity: 1,
    filter: "blur(0px)",
    transition: { duration: 0.75, ease: [0.22, 0.65, 0.25, 1], delay: 0.08 },
  },
};

export default function LocationSectionClient() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const spring = { stiffness: 82, damping: 25, mass: 0.35, restDelta: 0.001 };
  const panelY = useSpring(useTransform(scrollYProgress, [0, 1], [7, -7]), spring);
  const mapY = useSpring(useTransform(scrollYProgress, [0, 1], [-8, 10]), spring);
  const mapScale = useSpring(
    useTransform(scrollYProgress, [0, 0.45, 1], [0.985, 1, 1.01]),
    spring,
  );
  const mapClipPath = useTransform(
    scrollYProgress,
    [0, 0.42],
    ["inset(0% 0% 0% 22% round 15px)", "inset(0% 0% 0% 0% round 15px)"],
  );
  const atmosphereY = useTransform(scrollYProgress, [0, 1], [16, -16]);
  const atmosphereOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.45, 1, 0.5]);
  const animationProps = reduceMotion
    ? { initial: false as const, animate: "visible" as const }
    : {
        initial: "hidden" as const,
        whileInView: "visible" as const,
        viewport: { once: true, amount: 0.18 },
      };

  return (
    <motion.section
      ref={sectionRef}
      className="home-location-section"
      aria-labelledby="location-section-title"
      variants={sectionVariants}
      {...animationProps}
    >
      <motion.div
        className="location-atmosphere"
        aria-hidden="true"
        style={reduceMotion ? undefined : { y: atmosphereY, opacity: atmosphereOpacity }}
      />
      <div className="site-container">
        <div className="location-card">
          <motion.div
            className="location-details"
            variants={panelVariants}
            style={reduceMotion ? undefined : { y: panelY }}
          >
            <motion.div className="location-intro" variants={copyVariants}>
              <motion.p className="location-eyebrow" variants={copyItemVariants}>
                Our Dubai location
              </motion.p>
              <motion.h2 id="location-section-title" variants={copyItemVariants}>
                <TextAnimate by="character">Find AINMEX in Al Twar</TextAnimate>
              </motion.h2>
              <motion.p className="location-intro-copy" variants={copyItemVariants}>
                <TextAnimate by="word">Use the map to find Union Co-op in Al Twar 1, Dubai.</TextAnimate>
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

          <motion.div
            className="location-map-wrap"
            variants={mapVariants}
            style={
              reduceMotion
                ? undefined
                : { y: mapY, scale: mapScale, clipPath: mapClipPath }
            }
          >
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
