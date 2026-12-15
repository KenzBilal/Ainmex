"use client";

import { useEffect, useState } from "react";
import { whatsapp } from "@/lib/links";
import { ArrowUp, MessageCircle } from "lucide-react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <a
        aria-label="Open WhatsApp chat with AINMEX"
        href={whatsapp}
        className={`back-to-top-btn quick-chat ${visible ? "is-visible" : ""}`}
        tabIndex={visible ? 0 : -1}
      >
        <MessageCircle size={20} />
      </a>
      <button
        type="button"
        onClick={() => {
          document
            .getElementById("main-content")
            ?.focus({ preventScroll: true });
          window.scrollTo({ top: 0 });
        }}
        aria-label="Back to top"
        className={`back-to-top-btn ${visible ? "is-visible" : ""}`}
        tabIndex={visible ? 0 : -1}
      >
        <ArrowUp size={16} aria-hidden="true" />
      </button>
    </>
  );
}
