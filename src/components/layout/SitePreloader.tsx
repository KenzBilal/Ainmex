"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MetaballLoader } from "@/components/ui/metaball-loader";

type PreloaderStage = "loading" | "morph" | "exit" | "done";

export default function SitePreloader() {
  const [stage, setStage] = useState<PreloaderStage>("loading");
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    let alreadySeen = false;
    try {
      alreadySeen = window.sessionStorage.getItem("ainmex_preloader_seen") === "1";
    } catch {
      alreadySeen = false;
    }

    if (alreadySeen) {
      const immediateTimer = window.setTimeout(() => setStage("done"), 0);
      return () => window.clearTimeout(immediateTimer);
    }

    const prevOverflow = document.documentElement.style.overflow;
    if (!isMobile) {
      document.documentElement.style.overflow = "hidden";
    }

    const markSeen = () => {
      try {
        window.sessionStorage.setItem("ainmex_preloader_seen", "1");
      } catch {
        // Ignore storage restrictions
      }
    };

    if (reduceMotion) {
      const morphTimer = window.setTimeout(() => setStage("morph"), 160);
      const exitTimer = window.setTimeout(() => setStage("exit"), 420);
      const doneTimer = window.setTimeout(() => {
        document.documentElement.style.overflow = prevOverflow;
        markSeen();
        setStage("done");
      }, 680);
      return () => {
        window.clearTimeout(morphTimer);
        window.clearTimeout(exitTimer);
        window.clearTimeout(doneTimer);
        document.documentElement.style.overflow = prevOverflow;
      };
    }

    // Fast non-blocking reveal on mobile to protect Core Web Vitals (LCP / FCP)
    const morphMs = isMobile ? 280 : 1450;
    const exitMs = isMobile ? 620 : 2600;
    const doneMs = isMobile ? 960 : 3180;

    const morphTimer = window.setTimeout(() => setStage("morph"), morphMs);
    const exitTimer = window.setTimeout(() => setStage("exit"), exitMs);
    const doneTimer = window.setTimeout(() => {
      document.documentElement.style.overflow = prevOverflow;
      markSeen();
      setStage("done");
    }, doneMs);

    return () => {
      window.clearTimeout(morphTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
      document.documentElement.style.overflow = prevOverflow;
    };
  }, [reduceMotion]);

  if (stage === "done") return null;

  const isMorphing = stage === "morph" || stage === "exit";

  return (
    <motion.div
      className="site-preloader"
      aria-hidden={stage === "exit"}
      initial={false}
      animate={
        stage === "exit"
          ? { opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }
          : { opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }
      }
      transition={{ duration: reduceMotion ? 0.25 : 0.56, ease: [0.76, 0, 0.24, 1] }}
      style={{ pointerEvents: stage === "exit" ? "none" : "auto" }}
    >
      <div className="site-preloader-inner">
        <AnimatePresence mode="wait">
          {!isMorphing ? (
            <motion.div
              key="metaball"
              className="site-preloader-loader-wrap"
              initial={{ opacity: 1, scale: 1 }}
              exit={
                reduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.24, filter: "blur(10px)" }
              }
              transition={{ duration: 0.48, ease: [0.4, 0, 0.2, 1] }}
            >
              <MetaballLoader
                size={260}
                speed={1.15}
                color="#edebe3"
                label="Loading AINMEX"
                className="site-preloader-metaball"
              />
            </motion.div>
          ) : (
            <motion.div
              key="brand"
              className="site-preloader-brand"
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.84, filter: "blur(8px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: reduceMotion ? 0.2 : 0.52, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="site-preloader-pulse" aria-hidden="true" />
              <Image
                src="/logo-light.png"
                alt="AINMEX"
                width={260}
                height={72}
                priority
                className="site-preloader-logo"
              />
              <motion.span
                className="site-preloader-line"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: reduceMotion ? 0.15 : 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.p
                className="site-preloader-tagline"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduceMotion ? 0.15 : 0.4, delay: 0.22 }}
              >
                Industrial Equipment &amp; Sourcing · Dubai, UAE
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
