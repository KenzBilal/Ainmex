"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatedThemeToggler } from "@/registry/magicui/animated-theme-toggler";
import { useRef, useState, useEffect } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { PartsButton } from "@/components/QuoteList";
import { ProductArt } from "@/components/home/CategoryGrid";
import { categories } from "@/data/categories";
import { pages, quote, enquiry } from "@/lib/links";

export default function Navbar() {
  const path = usePathname();
  const category = categories.find((c) => path === "/products/" + c.slug);
  const target = category ? enquiry({ category: category.name }) : quote;

  const [expanded, setExpanded] = useState(false);
  const chooser = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const drawer = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (!expanded) return;
    function close(e: Event) {
      if (!chooser.current?.contains(e.target as Node)) setExpanded(false);
    }
    document.addEventListener("pointerdown", close);
    document.addEventListener("focusin", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("focusin", close);
    };
  }, [expanded]);
  const nav = pages.map(([name, href]) => (
    <Link
      key={href}
      href={href}
      aria-current={path === href ? "page" : undefined}
      className={
        href === "/products" && path.startsWith("/products/")
          ? "current"
          : undefined
      }
      onClick={() => {
        drawer.current?.close();
        setExpanded(false);
      }}
    >
      {name}
    </Link>
  ));
  return (
    <>
      <a href="#main-content" className="skip">
        Skip to content
      </a>
      <header>
        <div className="wrap bar">
          <Link href="/" aria-label="AINMEX home" className="logo">
            <Image
              src="/brand/header-lockup.png"
              alt=""
              width={165}
              height={29}
              unoptimized
            />
            <Image
              src="/brand/header-lockup-dark.png"
              alt=""
              width={165}
              height={29}
              unoptimized
            />
          </Link>
          <nav className="desktop" aria-label="Primary">
            {nav.map((link, i) =>
              i !== 2 ? (
                link
              ) : (
                <div
                  className="picker"
                  key="picker"
                  ref={chooser}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") {
                      setExpanded(false);
                      trigger.current?.focus();
                    }
                  }}
                >
                  {link}
                  <button
                    ref={trigger}
                    aria-label="Product categories"
                    aria-expanded={expanded}
                    aria-controls="product-menu"
                    onClick={() => setExpanded(!expanded)}
                  >
                    <ChevronDown size={15} />
                  </button>
                  <div className="drop" hidden={!expanded} id="product-menu">
                    {categories.map((c) => (
                      <Link
                        key={c.slug}
                        href={"/products/" + c.slug}
                        onClick={() => setExpanded(false)}
                      >
                        <ProductArt slug={c.slug} />
                        <span>
                          {c.name}
                          <small>{c.items.slice(0, 2).join(" · ")}</small>
                        </span>
                      </Link>
                    ))}
                    <Link
                      href="/products#brands-directory"
                      onClick={() => setExpanded(false)}
                    >
                      Manufacturers
                    </Link>
                  </div>
                </div>
              ),
            )}
          </nav>
          <div className="row navTools">
            <PartsButton />
            <AnimatedThemeToggler />
            {path === "/contact" ? (
              <a className="btn small" href="#enquiry">
                Your enquiry
              </a>
            ) : (
              <Link href={target} className="btn small">
                Request a quote
              </Link>
            )}
            <button
              className="hamburger"
              aria-label="Open menu"
              aria-haspopup="dialog"
              onClick={() => drawer.current?.showModal()}
            >
              <Menu />
            </button>
          </div>
        </div>
      </header>
      <dialog
        ref={drawer}
        aria-label="Site navigation"
        onClick={(e) => {
          if (e.target === drawer.current) drawer.current.close();
        }}
      >
        <div>
          <div className="row spread">
            <span className="tag">Menu</span>
            <button
              aria-label="Close menu"
              onClick={() => drawer.current?.close()}
            >
              <X />
            </button>
          </div>
          <nav>{nav}</nav>
          {path !== "/contact" && (
            <Link
              className="btn"
              href={target}
              onClick={() => drawer.current?.close()}
            >
              Request a quote
            </Link>
          )}
        </div>
      </dialog>
    </>
  );
}
