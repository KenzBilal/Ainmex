"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import { ArrowUpRight, Lock, MapPin, Navigation } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useIsMobileViewport } from "@/lib/useMediaQuery";

const mapQuery = encodeURIComponent("Union Co-op, Al Twar 1, Dubai, UAE");
const mapEmbedUrl = `https://www.google.com/maps?q=${mapQuery}&output=embed`;
const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

const sectionVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.35, when: "beforeChildren" },
  },
};

const panelVariants: Variants = {
  hidden: { opacity: 0, x: -12 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

const copyVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.04 } },
};

const copyItemVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] },
  },
};

const mapVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.06 },
  },
};

export default function LocationSectionClient() {
  const sectionRef = useRef<HTMLElement>(null);
  const mapWrapRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const isMobile = useIsMobileViewport();
  const disableParallax = Boolean(reduceMotion) || isMobile;

  const [mapInteractive, setMapInteractive] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const spring = { stiffness: 90, damping: 26, mass: 0.35, restDelta: 0.001 };
  const panelY = useSpring(useTransform(scrollYProgress, [0, 1], [6, -6]), spring);
  const mapY = useSpring(useTransform(scrollYProgress, [0, 1], [-6, 8]), spring);
  const mapScale = useSpring(useTransform(scrollYProgress, [0, 0.45, 1], [0.99, 1, 1.008]), spring);
  const mapClipPath = useTransform(
    scrollYProgress,
    [0, 0.4],
    ["inset(0% 0% 0% 14% round 15px)", "inset(0% 0% 0% 0% round 15px)"],
  );

  // Re-lock map automatically on mobile when scrolled out of view so user never gets scroll-trapped
  useEffect(() => {
    if (!isMobile || !mapInteractive) return;
    const onScroll = () => {
      const el = mapWrapRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) {
        setMapInteractive(false);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isMobile, mapInteractive]);

  const animationProps = disableParallax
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
      <div className="site-container">
        <div className="location-card">
          <motion.div
            className="location-details"
            variants={panelVariants}
            style={disableParallax ? undefined : { y: panelY }}
          >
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
              <span>
                AINMEX <i aria-hidden="true">·</i> Dubai, UAE
              </span>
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
              whileHover={disableParallax ? undefined : { y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <span>Open Directions</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </motion.a>
          </motion.div>

          <motion.div
            ref={mapWrapRef}
            className={`location-map-wrap ${isMobile && !mapInteractive ? "is-scroll-locked" : ""}`}
            variants={mapVariants}
            style={disableParallax ? undefined : { y: mapY, scale: mapScale, clipPath: mapClipPath }}
          >
            <iframe
              src={mapEmbedUrl}
              title="Interactive Google Map showing Union Co-op in Al Twar 1, Dubai"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />

            {isMobile && !mapInteractive && (
              <button
                type="button"
                className="location-map-guard"
                onClick={() => setMapInteractive(true)}
                aria-label="Tap to interact with map"
              >
                <span className="location-map-guard-pill">
                  <Navigation size={15} aria-hidden="true" />
                  Tap to explore map
                </span>
              </button>
            )}

            {isMobile && mapInteractive && (
              <button
                type="button"
                className="location-map-relock"
                onClick={() => setMapInteractive(false)}
                aria-label="Lock map scroll"
              >
                <Lock size={13} aria-hidden="true" /> Lock map
              </button>
            )}
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
