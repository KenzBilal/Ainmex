"use client";

import React, { Fragment, useMemo, useSyncExternalStore } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

const MOBILE_QUERY = "(max-width: 767px)";

function subscribeMobile(callback: () => void) {
  const mql = window.matchMedia(MOBILE_QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getMobileSnapshot() {
  return window.matchMedia(MOBILE_QUERY).matches;
}

function useIsMobileViewport() {
  return useSyncExternalStore(subscribeMobile, getMobileSnapshot, () => false);
}

function StickyRevealAnimatedSlot({
  children,
  index,
  nextMarkerRef,
  reduceMotion,
}: {
  children: React.ReactNode;
  index: number;
  nextMarkerRef: React.RefObject<HTMLDivElement | null>;
  reduceMotion: boolean;
}) {
  const { scrollYProgress } = useScroll({
    target: nextMarkerRef,
    offset: ["start 58vh", "start 84px"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.93]);
  const opacity = useTransform(scrollYProgress, [0, 0.85, 1], [1, 0.32, 0]);

  return (
    <div className="mobile-stack-card-wrap" style={{ zIndex: index + 1 }}>
      <motion.div
        className="mobile-stack-card-inner"
        style={reduceMotion ? undefined : { scale, opacity, transformOrigin: "top center" }}
      >
        {children}
      </motion.div>
    </div>
  );
}

type MobileScrollStackProps = {
  children: React.ReactNode;
  className?: string;
  label?: string;
};

/**
 * Desktop (>= 768px): transparent layout wrapper (`display: contents` on items) so parent grid rules apply untouched.
 * Mobile (< 768px): vertical sticky scroll-stack — one card visible at a time, each next card smoothly
 * sliding up over and dissolving the previous card as you scroll down.
 */
export default function MobileScrollStack({
  children,
  className = "",
  label,
}: MobileScrollStackProps) {
  const isMobile = useIsMobileViewport();
  const reduceMotion = Boolean(useReducedMotion());
  const items = React.Children.toArray(children);

  const markers = useMemo(
    () => Array.from({ length: items.length }, () => React.createRef<HTMLDivElement>()),
    [items.length],
  );

  return (
    <div
      className={`mobile-scroll-stack ${className}`}
      role={label ? "region" : undefined}
      aria-label={label}
    >
      {items.map((child, index) => {
        const isLast = index === items.length - 1;
        const ownMarker = index > 0 ? markers[index] : null;
        const nextMarker = !isLast ? markers[index + 1] : null;

        return (
          <Fragment key={(child as React.ReactElement)?.key ?? index}>
            {isMobile && ownMarker && (
              <div ref={ownMarker} className="mobile-stack-marker" aria-hidden="true" />
            )}
            {isMobile && !isLast && nextMarker ? (
              <StickyRevealAnimatedSlot
                index={index}
                nextMarkerRef={nextMarker}
                reduceMotion={reduceMotion}
              >
                {child}
              </StickyRevealAnimatedSlot>
            ) : (
              <div
                className={`mobile-stack-card-wrap ${isLast ? "is-last" : ""}`}
                style={isMobile ? { zIndex: index + 1 } : undefined}
              >
                <div className="mobile-stack-card-inner">{child}</div>
              </div>
            )}
          </Fragment>
        );
      })}
    </div>
  );
}
