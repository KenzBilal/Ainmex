"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { MetaballLoader } from "@/components/ui/metaball-loader";

// Mounted only in the root layout. The CSS timeline can finish before hydration.
export default function SitePreloader() {
  const [done, finish] = useState(false);
  useEffect(() => {
    if (done) return;
    const skip = () => finish(true);
    const keys = (event: KeyboardEvent) => {
      if (event.key === "Escape" || event.key === "Tab") skip();
    };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    // A fallback for blocked stylesheets or an animation ending before hydration.
    const timer = window.setTimeout(skip, reduced.matches ? 0 : 3600);
    document.addEventListener("keydown", keys);
    window.addEventListener("wheel", skip, { passive: true });
    reduced.addEventListener("change", skip);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", keys);
      window.removeEventListener("wheel", skip);
      reduced.removeEventListener("change", skip);
    };
  }, [done]);
  if (done) return null;
  return (
    <div
      className="site-preloader"
      aria-hidden="true"
      onAnimationStart={(e) => {
        if (e.target === e.currentTarget)
          e.currentTarget.classList.add("revealing");
      }}
      onClick={() => finish(true)}
      onTouchMove={() => finish(true)}
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) finish(true);
      }}
    >
      <div className="site-preloader-inner">
        <div className="site-preloader-loader-wrap">
          <MetaballLoader
            size={260}
            speed={1.15}
            color="#edebe3"
            label="Loading AINMEX"
            className="site-preloader-metaball"
          />
        </div>
        <div className="site-preloader-brand">
          <div className="site-preloader-pulse" />
          <Image
            src="/logo-light.png"
            alt=""
            width={2814}
            height={504}
            sizes="220px"
            preload
            className="site-preloader-logo"
          />
          <span className="site-preloader-line" />
          <p className="site-preloader-tagline">
            Industrial Equipment &amp; Sourcing · Dubai, UAE
          </p>
        </div>
      </div>
    </div>
  );
}
