"use client";

import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

export function AnimatedThemeToggler() {
  const { setTheme, resolvedTheme } = useTheme();
  const isReady = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const isDark = isReady && resolvedTheme === "dark";

  const handleToggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    const nextTheme = isDark ? "light" : "dark";
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!("startViewTransition" in document) || reduceMotion) {
      setTheme(nextTheme);
      return;
    }

    const buttonRect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX || buttonRect.left + buttonRect.width / 2;
    const y = event.clientY || buttonRect.top + buttonRect.height / 2;

    document.documentElement.style.setProperty("--vt-x", `${x}px`);
    document.documentElement.style.setProperty("--vt-y", `${y}px`);
    document.documentElement.dataset.vtDark = nextTheme === "dark" ? "1" : "0";

    (
      document as Document & {
        startViewTransition: (callback: () => void) => void;
      }
    ).startViewTransition(() => flushSync(() => setTheme(nextTheme)));
  };

  return (
    <button
      type="button"
      className="mode"
      onClick={handleToggle}
      aria-label="Toggle light and dark theme"
      aria-pressed={isDark}
      disabled={!isReady}
    >
      {isDark ? (
        <Sun size={19} aria-hidden="true" />
      ) : (
        <Moon size={19} aria-hidden="true" />
      )}
    </button>
  );
}
