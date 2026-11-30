"use client";

import { motion, useReducedMotion } from "motion/react";

type TextAnimateProps = {
  children: string;
  className?: string;
  by?: "character" | "word";
  animation?: "slideLeft";
  delay?: number;
  duration?: number;
  startOnView?: boolean;
};

export function TextAnimate({
  children,
  className,
  by = "word",
  animation = "slideLeft",
  delay = 0,
  duration = 0.35,
  startOnView = true,
}: TextAnimateProps) {
  const reduceMotion = useReducedMotion();
  const parts = children.match(/\s+|\S+/gu) ?? [];

  const motionProps = (index: number) => ({
    initial: reduceMotion ? false : { opacity: 0, x: animation === "slideLeft" ? 18 : 0 },
    ...(startOnView
      ? { whileInView: { opacity: 1, x: 0 }, viewport: { once: true, amount: 0.2 } }
      : { animate: { opacity: 1, x: 0 } }),
    transition: {
      duration: reduceMotion ? 0 : duration,
      delay: reduceMotion ? 0 : delay + index * (by === "character" ? 0.025 : 0.045),
      ease: "easeOut" as const,
    },
  });

  return (
    <span className={className}>
      <span className="sr-only">{children}</span>
      <span aria-hidden="true">
        {parts.map((part, partIndex) => {
          if (/^\s+$/u.test(part)) {
            return <span key={`space-${partIndex}`}>{part}</span>;
          }

          const priorWords = parts.slice(0, partIndex).filter((value) => !/^\s+$/u.test(value)).length;
          const priorCharacters = parts
            .slice(0, partIndex)
            .reduce((count, value) => count + Array.from(value).length, 0);

          if (by === "word") {
            return (
              <motion.span
                key={`word-${partIndex}`}
                {...motionProps(priorWords)}
                style={{ display: "inline-block", whiteSpace: "nowrap" }}
              >
                {part}
              </motion.span>
            );
          }

          return (
            <span key={`word-${partIndex}`} style={{ display: "inline-block", whiteSpace: "nowrap" }}>
              {Array.from(part).map((character, index) => (
                <motion.span
                  key={`character-${index}`}
                  {...motionProps(priorCharacters + index)}
                  style={{ display: "inline-block" }}
                >
                  {character}
                </motion.span>
              ))}
            </span>
          );
        })}
      </span>
    </span>
  );
}
