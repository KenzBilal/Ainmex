"use client";
import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { number, quote } from "@/lib/links";
const slides = [
  {
    image: "refinery",
    first: "Industrial equipment",
    second: "& spare parts",
    body: "AINMEX sources electrical, mechanical and automation components from Dubai for industrial operations worldwide.",
    link: "/products",
    action: "Explore products",
    caption: "Oil & Gas",
    sector: "oil-gas",
  },
  {
    image: "control-room",
    first: "Automation",
    second: "& control systems",
    body: "Source PLCs, drives and operator interfaces for a new production line or a replacement inside an existing panel.",
    link: "/products/automation-control",
    action: "Explore automation",
    caption: "Manufacturing",
    sector: "manufacturing",
  },
  {
    image: "port",
    first: "Global sourcing",
    second: "from Dubai",
    body: "Bring your equipment list, quantities and delivery port to one team for sourcing, quotation and dispatch planning.",
    link: "/services",
    action: "Explore services",
    caption: "Marine",
    sector: "marine",
  },
];
export default function Hero() {
  const [index, setIndex] = useState(0);
  const start = useRef(0);
  const slide = slides[index];
  function move(n: number) {
    setIndex((i) => (i + n + slides.length) % slides.length);
  }
  return (
    <section
      className="hero ink"
      aria-label="Industrial supply"
      aria-roledescription="carousel"
      onTouchStart={(e) => {
        start.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - start.current;
        if (Math.abs(dx) > 70) move(dx < 0 ? 1 : -1);
      }}
    >
      <div className="photo">
        {slides.map((s, i) => (
          <Image
            key={s.image}
            src={"/hero-" + s.image + ".jpg"}
            alt=""
            fill
            preload={i === 0}
            sizes="100vw"
            className={index === i ? "shown" : ""}
          />
        ))}
      </div>
      <div className="wrap heroInner">
        <div className="heroText">
          <div className="tag">
            <MapPin size={16} />
            Dubai, United Arab Emirates
          </div>
          <div aria-live="polite" aria-atomic="true">
            <div key={index} className="enter">
              <h1>
                {slide.first}
                <br />
                {slide.second}
                <em>.</em>
              </h1>
              <p>{slide.body}</p>
            </div>
          </div>
          <div className="actions">
            <Link href={quote} className="btn">
              Request a quote <ArrowUpRight />
            </Link>
            <Link href={slide.link} className="btn outline">
              {slide.action}
              <ArrowRight />
            </Link>
          </div>
        </div>
        <div className="row spread heroEnd">
          <div className="row pager">
            <button aria-label="Previous slide" onClick={() => move(-1)}>
              <ArrowLeft />
            </button>
            <button aria-label="Next slide" onClick={() => move(1)}>
              <ArrowRight />
            </button>
            <span>{number(index + 1)}</span>
            <div className="rail">
              <i style={{ transform: "translateX(" + index * 100 + "%)" }} />
            </div>
            <span>{number(slides.length)}</span>
          </div>
          <Link href={"/industries#" + slide.sector} className="row caption">
            <i />
            {slide.caption}
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
