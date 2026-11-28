"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  const isDark = mounted && resolvedTheme === "dark";

  const handleToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const next = isDark ? "light" : "dark";

    // Grab click coordinates for the ripple origin
    const x = e.clientX;
    const y = e.clientY;

    // Fallback: no View Transitions support
    if (!("startViewTransition" in document)) {
      setTheme(next);
      return;
    }

    // Set CSS custom props so the keyframe knows where to start the circle
    document.documentElement.style.setProperty("--vt-x", `${x}px`);
    document.documentElement.style.setProperty("--vt-y", `${y}px`);

    // Dark → light: new theme reveals from click point (default)
    // Light → dark: invert — old theme wipes away from click point
    document.documentElement.dataset.vtDark = next === "dark" ? "1" : "0";

    (document as Document & { startViewTransition: (cb: () => void) => void })
      .startViewTransition(() => {
        setTheme(next);
      });
  };

  if (!mounted) return <div style={{ width: 36, height: 36 }} />;

  return (
    <button
      onClick={handleToggle}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      style={{
        width: 36,
        height: 36,
        borderRadius: "50%",
        border: "1.5px solid var(--border-2)",
        background: "var(--bg-2)",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        transition: "background 0.2s, border-color 0.2s, transform 0.15s",
        color: "var(--text-2)",
      }}
      onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.1)"; }}
      onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)"; }}
    >
      {isDark
        ? <Moon size={16} style={{ color: "var(--text-2)" }} />
        : <Sun  size={16} style={{ color: "#f59e0b" }} />
      }
    </button>
  );
}
