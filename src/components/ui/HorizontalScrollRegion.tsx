"use client";

import type { CSSProperties, KeyboardEvent, ReactNode } from "react";

type HorizontalScrollRegionProps = {
  children: ReactNode;
  className: string;
  label: string;
  style?: CSSProperties;
};

function handleHorizontalScrollKeyDown(event: KeyboardEvent<HTMLDivElement>) {
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

  event.preventDefault();
  const direction = event.key === "ArrowRight" ? 1 : -1;
  const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth";

  event.currentTarget.scrollBy({
    left: direction * event.currentTarget.clientWidth,
    behavior,
  });
}

export default function HorizontalScrollRegion({
  children,
  className,
  label,
  style,
}: HorizontalScrollRegionProps) {
  return (
    <div
      className={className}
      role="region"
      aria-label={label}
      tabIndex={0}
      onKeyDown={handleHorizontalScrollKeyDown}
      style={style}
    >
      {children}
    </div>
  );
}
