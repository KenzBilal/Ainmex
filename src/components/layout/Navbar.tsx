"use client";

import Link from "next/link";
import Image from "next/image";
import { useTheme } from "next-themes";
import { useEffect, useState, useSyncExternalStore } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Search, ChevronDown, Menu, X } from "lucide-react";
import { AnimatedThemeToggler as ThemeToggle } from "@/registry/magicui/animated-theme-toggler";
import { categories } from "@/data/categories";

const NAV_H = 68;

const navItems = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about", hasDropdown: true },
  { label: "Products", href: "/products", hasDropdown: true },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const { resolvedTheme } = useTheme();
  const pathname = usePathname();
  const router = useRouter();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <>
      {/* ── Navbar ─────────────────────────── */}
      <header
        style={{
          position: "fixed",
          top: 0, left: 0, right: 0,
          zIndex: 100,
          height: NAV_H,
          backgroundColor: "var(--nav-bg)",
          borderBottom: `1px solid var(--nav-border)`,
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.08)" : "none",
          transition: "box-shadow 0.25s ease",
        }}
      >
        <div className="site-container navbar-container" style={{ height: "100%", display: "flex", alignItems: "center", gap: 20 }}>

          {/* Logo — single transparent PNG for both themes */}
          <Link href="/" style={{ flexShrink: 0, display: "flex", alignItems: "center" }}>
            <Image
              src="/logo-light.png"
              alt="AINMEX"
              width={148}
              height={40}
              style={{
                height: 36,
                width: "auto",
                objectFit: "contain",
                filter: mounted && isDark ? "brightness(0) invert(1)" : "none",
                transition: "filter 0.2s",
              }}
              priority
            />
          </Link>

          {/* Desktop nav */}
          <nav style={{ alignItems: "center", gap: 2, marginLeft: 8, flex: 1 }} className="hidden lg:flex">
            {navItems.map((item) => (
              <div
                key={item.href}
                style={{ position: "relative" }}
                onMouseEnter={() => item.hasDropdown && setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  href={item.href}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 4,
                    padding: "6px 14px",
                    borderRadius: 6,
                    fontSize: "0.875rem",
                    fontWeight: pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href)) ? 700 : 500,
                    color: pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href)) ? "var(--brand)" : "var(--text-2)",
                    background: pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href)) ? "var(--brand-lighter)" : "transparent",
                    textDecoration: "none",
                    transition: "color 0.15s, background 0.15s",
                    whiteSpace: "nowrap",
                  }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "var(--brand)"; }}
                  onMouseLeave={e => {
                    const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
                    (e.currentTarget as HTMLElement).style.color = isActive ? "var(--brand)" : "var(--text-2)";
                  }}
                >
                  {item.label}
                  {item.hasDropdown && <ChevronDown size={13} style={{ opacity: 0.6 }} />}
                </Link>

                {/* Products dropdown */}
                {item.label === "Products" && openDropdown === "Products" && (
                  <div
                    style={{
                      position: "absolute",
                      top: "calc(100% + 8px)",
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: 680,
                      backgroundColor: "var(--bg-card)",
                      border: "1px solid var(--border)",
                      borderRadius: 14,
                      boxShadow: "0 16px 48px rgba(0,0,0,0.14)",
                      padding: "20px 20px 16px",
                      display: "grid",
                      gridTemplateColumns: "repeat(3, 1fr)",
                      gap: 4,
                    }}
                  >
                    {categories.map((cat) => (
                      <Link
                        key={cat.slug}
                        href={`/products?category=${cat.slug}`}
                        style={{
                          padding: "10px 12px",
                          borderRadius: 8,
                          fontSize: "0.8125rem",
                          fontWeight: 500,
                          color: "var(--text-2)",
                          textDecoration: "none",
                          transition: "background 0.15s, color 0.15s",
                        }}
                        onClick={() => setOpenDropdown(null)}
                        onMouseEnter={e => {
                          (e.currentTarget as HTMLElement).style.background = "var(--brand-lighter)";
                          (e.currentTarget as HTMLElement).style.color = "var(--brand)";
                        }}
                        onMouseLeave={e => {
                          (e.currentTarget as HTMLElement).style.background = "";
                          (e.currentTarget as HTMLElement).style.color = "var(--text-2)";
                        }}
                      >
                        {cat.name}
                      </Link>
                    ))}
                    <Link
                      href="/products"
                      onClick={() => setOpenDropdown(null)}
                      style={{
                        gridColumn: "1 / -1",
                        marginTop: 8,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        padding: "10px",
                        borderRadius: 8,
                        background: "var(--brand)",
                        color: "white",
                        fontWeight: 700,
                        fontSize: "0.8125rem",
                        textDecoration: "none",
                      }}
                    >
                      View Full Product Catalogue →
                    </Link>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Right side — Search + Toggle + CTA */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginLeft: "auto" }}>

            {/* Search bar */}
            <div
              className="hidden md:flex"
              style={{
                alignItems: "center",
                gap: 8,
                background: "var(--bg-2)",
                border: "1px solid var(--border)",
                borderRadius: 8,
                padding: "7px 12px",
                width: 190,
              }}
            >
              <Search size={14} style={{ color: "var(--text-3)", flexShrink: 0 }} />
              <input
                type="search"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                style={{
                  background: "none",
                  border: "none",
                  outline: "none",
                  fontSize: "0.8125rem",
                  color: "var(--text-1)",
                  width: "100%",
                }}
                onKeyDown={e => {
                  if (e.key === "Enter" && searchQuery.trim()) {
                    router.push(`/products?q=${encodeURIComponent(searchQuery.trim())}`);
                  }
                }}
              />
            </div>

            {/* Animated theme toggle */}
            <ThemeToggle />

            {/* Enquire Now */}
            <Link
              href="/contact"
              className="hidden md:inline-flex"
              style={{
                alignItems: "center",
                gap: 6,
                padding: "9px 20px",
                background: "var(--brand)",
                color: "white",
                fontFamily: "Manrope, system-ui, sans-serif",
                fontWeight: 700,
                fontSize: "0.875rem",
                borderRadius: 8,
                textDecoration: "none",
                whiteSpace: "nowrap",
                transition: "background 0.18s, transform 0.15s",
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "var(--brand-mid)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "var(--brand)"; }}
            >
              Enquire Now →
            </Link>

            {/* Mobile burger */}
            <button
              className="flex lg:hidden"
              onClick={() => setMobileOpen(true)}
              style={{
                padding: 8,
                borderRadius: 8,
                border: "1.5px solid var(--border)",
                background: "var(--bg-2)",
                color: "var(--text-1)",
                cursor: "pointer",
                alignItems: "center",
              }}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* ── Mobile Drawer ───────────────────── */}
      {mobileOpen && (
        <div
          style={{ position: "fixed", inset: 0, zIndex: 200 }}
          onClick={() => setMobileOpen(false)}
        >
          <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.55)" }} />
          <div
            style={{
              position: "absolute",
              top: 0, right: 0, bottom: 0,
              width: 300,
              background: "var(--bg-card)",
              borderLeft: "1px solid var(--border)",
              display: "flex",
              flexDirection: "column",
              boxShadow: "-8px 0 40px rgba(0,0,0,0.2)",
            }}
            onClick={e => e.stopPropagation()}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 20px", borderBottom: "1px solid var(--border)" }}>
              {mounted && (
                <Image
                  src="/logo-light.png"
                  alt="AINMEX" width={120} height={34}
                  style={{
                    height: 30,
                    width: "auto",
                    filter: isDark ? "brightness(0) invert(1)" : "none",
                    transition: "filter 0.2s",
                  }}
                />
              )}
              <button onClick={() => setMobileOpen(false)} style={{ padding: 6, borderRadius: 6, border: "1px solid var(--border)", background: "var(--bg-2)", cursor: "pointer" }}>
                <X size={18} style={{ color: "var(--text-2)" }} />
              </button>
            </div>
            <nav style={{ flex: 1, overflowY: "auto", padding: "16px 12px" }}>
              {navItems.map(item => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  style={{ display: "block", padding: "12px 16px", borderRadius: 8, fontSize: "0.9375rem", fontWeight: 500, color: "var(--text-2)", textDecoration: "none", marginBottom: 2 }}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div style={{ padding: "16px 20px", borderTop: "1px solid var(--border)" }}>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "12px", background: "var(--brand)", color: "white", borderRadius: 8, fontWeight: 700, fontSize: "0.9375rem", textDecoration: "none" }}
              >
                Enquire Now →
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Spacer */}
      <div style={{ height: NAV_H }} />

      {/* ── WhatsApp Floating Button ─────────── */}
      <a
        href="https://wa.me/971509232916?text=Hello%20AINMEX%2C%20I%20have%20an%20enquiry."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        style={{
          position: "fixed",
          bottom: 28,
          right: 28,
          zIndex: 90,
          width: 52,
          height: 52,
          borderRadius: "50%",
          background: "#25D366",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 4px 20px rgba(37,211,102,0.45)",
          color: "white",
          textDecoration: "none",
          transition: "transform 0.2s, box-shadow 0.2s",
        }}
        onMouseEnter={e => {
          (e.currentTarget as HTMLElement).style.transform = "scale(1.1)";
          (e.currentTarget as HTMLElement).style.boxShadow = "0 6px 28px rgba(37,211,102,0.6)";
        }}
        onMouseLeave={e => {
          (e.currentTarget as HTMLElement).style.transform = "scale(1)";
          (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 20px rgba(37,211,102,0.45)";
        }}
      >
        {/* WhatsApp SVG */}
        <svg width="26" height="26" viewBox="0 0 24 24" fill="white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>
    </>
  );
}
