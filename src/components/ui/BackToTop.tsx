"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      style={{
        position: "fixed",
        bottom: 90,
        right: 28,
        zIndex: 89,
        width: 40,
        height: 40,
        borderRadius: "50%",
        background: "var(--bg-card)",
        border: "1.5px solid var(--border-2)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        boxShadow: "0 2px 12px rgba(0,0,0,0.12)",
        color: "var(--text-2)",
        transition: "opacity 0.25s ease, transform 0.25s ease",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(12px)",
        pointerEvents: visible ? "auto" : "none",
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLButtonElement).style.background = "var(--brand)";
        (e.currentTarget as HTMLButtonElement).style.color = "white";
        (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--brand)";
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLButtonElement).style.background = "var(--bg-card)";
        (e.currentTarget as HTMLButtonElement).style.color = "var(--text-2)";
        (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--border-2)";
      }}
    >
      <ArrowUp size={16} />
    </button>
  );
}
