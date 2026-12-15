"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { categories } from "@/data/categories";
import { pages, email, maps, whatsapp, quote, enquiry } from "@/lib/links";
export default function Footer() {
  const path = usePathname();
  const category = categories.find((c) => path === "/products/" + c.slug);
  return (
    <footer className="ink">
      <div className="wrap">
        {path !== "/contact" && (
          <div className="endLead spread row">
            <h2>What do you need to source?</h2>
            <Link
              className="btn"
              href={category ? enquiry({ category: category.name }) : quote}
            >
              Request a quote <ArrowUpRight />
            </Link>
          </div>
        )}
        <div className="footerGrid">
          <div>
            <Link href="/">
              <Image
                src="/brand/wordmark-white.png"
                width={154}
                height={22}
                alt="AINMEX"
                unoptimized
              />
            </Link>
            <p>Industrial equipment and spare parts sourced from Dubai, UAE.</p>
            <a className="row" href={whatsapp}>
              <MessageCircle size={18} />
              WhatsApp
              <ArrowUpRight size={15} />
            </a>
          </div>
          <div>
            <h3>Company</h3>
            {pages.slice(1).map(([label, path]) => (
              <Link key={path} href={path}>
                {label}
              </Link>
            ))}
          </div>
          <div>
            <h3>Catalogue</h3>
            {categories.map((c) => (
              <Link key={c.slug} href={"/products/" + c.slug}>
                {c.name}
              </Link>
            ))}
            <Link href="/products#brands-directory">Manufacturers</Link>
          </div>
          <div>
            <h3>Dubai office</h3>
            <a href={"mailto:" + email}>{email}</a>
            <a href="tel:+971509232916">+971 50 923 2916</a>
            <a href={maps}>
              FZ LLC, Union Co-op, 1st Floor
              <br />
              Al Twar 1, Dubai, UAE <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
        <div className="legal row spread">
          <span>© AINMEX FZ LLC</span>
          <span>Connecting industries without limits</span>
        </div>
      </div>
    </footer>
  );
}
