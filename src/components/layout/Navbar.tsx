"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ArrowRight, ChevronDown, Mail, Menu, Phone, Search } from "lucide-react";
import { AnimatedThemeToggler as ThemeToggle } from "@/registry/magicui/animated-theme-toggler";
import MobileSheet from "@/components/ui/MobileSheet";
import { categories } from "@/data/categories";

const NAV_H = 68;

const navItems = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Catalog", href: "/products", hasDropdown: true },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Contact", href: "/contact" },
];

const shortCategoryNames: Record<string, string> = {
  "electrical-solutions": "Electrical",
  "mechanical-components": "Mechanical",
  "automation-control": "Automation",
  construction: "Construction",
  "oil-gas": "Oil & Gas",
  "fire-safety": "Fire & Safety",
};

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const reduceMotion = useReducedMotion();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [catalogOpen, setCatalogOpen] = useState(false);
  const [drawerQuery, setDrawerQuery] = useState("");

  const { scrollYProgress } = useScroll();
  const progressX = useSpring(scrollYProgress, { stiffness: 180, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!catalogOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setCatalogOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [catalogOpen]);

  const isActive = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(href));

  const handleDrawerSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = drawerQuery.trim();
    setMobileOpen(false);
    setDrawerQuery("");
    router.push(trimmed ? `/products?q=${encodeURIComponent(trimmed)}` : "/products");
  };

  return (
    <>
      <a href="#main-content" className="skip-to-content">
        Skip to content
      </a>

      <header className={`site-navbar ${scrolled ? "is-scrolled" : ""}`} style={{ height: NAV_H }}>
        <div className="site-container navbar-container">
          <Link href="/" className="navbar-logo-link" aria-label="AINMEX Home">
            <Image
              src="/logo-light.png"
              alt="AINMEX"
              width={201}
              height={36}
              className="navbar-logo"
              priority
              unoptimized
            />
          </Link>

          <nav aria-label="Primary navigation" className="navbar-links hidden lg:flex">
            {navItems.map((item) => {
              const active = isActive(item.href);

              if (item.hasDropdown) {
                return (
                  <div
                    key={item.href}
                    className="navbar-dropdown-wrap"
                    onMouseEnter={() => setCatalogOpen(true)}
                    onMouseLeave={() => setCatalogOpen(false)}
                  >
                    <Link
                      href={item.href}
                      className={`navbar-link ${active ? "is-active" : ""}`}
                      aria-expanded={catalogOpen}
                      onFocus={() => setCatalogOpen(true)}
                    >
                      {item.label}
                      <ChevronDown
                        size={13}
                        aria-hidden="true"
                        className={`navbar-chevron ${catalogOpen ? "is-open" : ""}`}
                      />
                    </Link>

                    {catalogOpen && (
                      <div className="navbar-dropdown" role="region" aria-label="Catalog categories">
                        <div className="navbar-dropdown-grid">
                          {categories.map((cat) => (
                            <Link
                              key={cat.slug}
                              href={`/products#${cat.slug}`}
                              className="navbar-dropdown-item"
                              onClick={() => setCatalogOpen(false)}
                            >
                              <strong>{cat.name}</strong>
                              <span>{cat.items.slice(0, 3).join(" · ")}</span>
                            </Link>
                          ))}
                        </div>
                        <Link
                          href="/products"
                          className="navbar-dropdown-cta"
                          onClick={() => setCatalogOpen(false)}
                        >
                          Browse full catalog <ArrowRight size={14} aria-hidden="true" />
                        </Link>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link key={item.href} href={item.href} className={`navbar-link ${active ? "is-active" : ""}`}>
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="navbar-actions">
            <ThemeToggle />

            <Link href="/contact?subject=Request%20a%20Quote" className="navbar-cta hidden md:inline-flex">
              Enquire Now <ArrowRight size={14} aria-hidden="true" />
            </Link>

            <button
              type="button"
              className="navbar-menu-button flex items-center justify-center lg:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
            >
              <Menu size={20} aria-hidden="true" />
            </button>
          </div>
        </div>

        {!reduceMotion && (
          <motion.div
            aria-hidden="true"
            className="navbar-scroll-progress"
            style={{ scaleX: progressX }}
          />
        )}
      </header>

      <MobileSheet
        open={mobileOpen}
        onOpenChange={setMobileOpen}
        title="AINMEX Navigation"
        description="Jump to sourcing pages, product categories, or contact our Dubai desk."
        footer={
          <div className="mobile-nav-sheet-footer">
            <div className="mobile-nav-contact-row">
              <a href="tel:+971509232916" className="mobile-nav-contact-pill">
                <Phone size={15} aria-hidden="true" /> Call Desk
              </a>
              <a href="mailto:info@ainmex.com" className="mobile-nav-contact-pill">
                <Mail size={15} aria-hidden="true" /> Email
              </a>
            </div>
            <Link
              href="/contact?subject=Request%20a%20Quote"
              onClick={() => setMobileOpen(false)}
              className="btn-blue mobile-drawer-cta"
            >
              Request a Quote <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        }
      >
        <form onSubmit={handleDrawerSearch} className="mobile-nav-search-form" role="search">
          <Search size={16} className="mobile-nav-search-icon" aria-hidden="true" />
          <input
            type="search"
            value={drawerQuery}
            onChange={(e) => setDrawerQuery(e.target.value)}
            placeholder="Search equipment, brands, parts…"
            aria-label="Search AINMEX catalog"
            className="mobile-nav-search-input"
          />
          {drawerQuery.trim().length > 0 && (
            <button type="submit" className="mobile-nav-search-go">
              Go
            </button>
          )}
        </form>

        <nav aria-label="Mobile links" className="mobile-nav-grid">
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`mobile-nav-tile ${active ? "is-active" : ""}`}
              >
                <span>{item.label}</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            );
          })}
        </nav>

        <div className="mobile-nav-categories-block">
          <p className="mobile-nav-section-label">Catalog Categories</p>
          <div className="mobile-nav-category-chips">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/products#${cat.slug}`}
                onClick={() => setMobileOpen(false)}
                className="mobile-nav-category-chip"
              >
                {shortCategoryNames[cat.slug] ?? cat.name}
              </Link>
            ))}
          </div>
        </div>
      </MobileSheet>

      <div style={{ height: NAV_H }} aria-hidden="true" />

      <a
        href="https://wa.me/971509232916?text=Hello%20AINMEX%2C%20I%20have%20an%20enquiry."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="whatsapp-fab hidden md:flex"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>
    </>
  );
}
