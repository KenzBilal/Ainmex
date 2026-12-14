"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowRight, Factory, Layers, MessageCircle } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/971509232916?text=Hello%20AINMEX%2C%20I%20have%20an%20enquiry.";

/**
 * Persistent bottom thumb-zone bar rendered exclusively below 768px.
 * Hidden on /contact to preserve clean typing height above the virtual keyboard.
 */
export default function MobileThumbDock() {
  const pathname = usePathname();
  const [scrolledPastHero, setScrolledPastHero] = useState(false);

  const isContactPage = pathname.startsWith("/contact");
  const isHomePage = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolledPastHero(window.scrollY > 220);
    const frame = window.requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  if (isContactPage) return null;

  const visible = !isHomePage || scrolledPastHero;
  const isProducts = pathname.startsWith("/products");
  const isIndustries = pathname.startsWith("/industries");

  return (
    <div className={`mobile-thumb-dock-wrap md:hidden ${visible ? "is-visible" : ""}`}>
      <nav className="mobile-thumb-dock" aria-label="Quick procurement actions">
        <Link
          href="/products"
          className={`mobile-dock-item ${isProducts ? "is-active" : ""}`}
        >
          <Layers size={18} aria-hidden="true" />
          <span>Catalog</span>
        </Link>

        <Link
          href="/industries"
          className={`mobile-dock-item ${isIndustries ? "is-active" : ""}`}
        >
          <Factory size={18} aria-hidden="true" />
          <span>Sectors</span>
        </Link>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mobile-dock-item mobile-dock-wa"
          aria-label="WhatsApp sourcing desk"
        >
          <MessageCircle size={18} aria-hidden="true" />
          <span>WhatsApp</span>
        </a>

        <Link
          href="/contact?subject=Request%20a%20Quote"
          className="mobile-dock-cta"
        >
          <span>Quote</span>
          <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </nav>
    </div>
  );
}
