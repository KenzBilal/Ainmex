"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ArrowDown,
  Plus,
} from "lucide-react";
import { number } from "@/lib/links";
import PartFinder from "./PartFinder";

const scenes = [
  {
    photo: "/industrial-supply.webp",
    label: "Oil & Gas",
    alt: "Illustration of a pipeline valve against the Dubai skyline",
    slug: "oil-gas",
    spot: "Valves",
    category: "mechanical-components",
    x: 50,
    y: 50,
  },
  {
    photo: "/hero-control-room.jpg",
    label: "Manufacturing",
    alt: "Industrial control cabinets",
    slug: "manufacturing",
    spot: "PLCs",
    category: "automation-control",
    x: 64,
    y: 42,
  },
  {
    photo: "/hero-port.jpg",
    label: "Marine",
    alt: "Container terminal at sunset",
    slug: "marine",
    spot: "Switchgear",
    category: "electrical-solutions",
    x: 54,
    y: 53,
  },
];
export default function Hero() {
  const [index, select] = useState(0);
  const start = useRef({ x: 0, y: 0 });
  const scene = scenes[index];
  function move(delta: number) {
    select((i) => (i + delta + scenes.length) % scenes.length);
  }
  return (
    <section className="panorama" aria-label="AINMEX industrial supply">
      <div className="wrap">
        <div className="pitch">
          <div className="tag">Industrial equipment &amp; spare parts</div>
          <h1>
            Industrial sourcing
            <br />
            <span>from Dubai.</span>
          </h1>
          <p>
            AINMEX sources industrial components for maintenance teams and
            contractors worldwide, from a single spare to a full project list.
          </p>
          <PartFinder />
          <div className="pitchLinks">
            <Link href="/products">
              Browse catalogue <ArrowRight />
            </Link>
            <a href="#process">
              How it works <ArrowDown />
            </a>
          </div>
        </div>
      </div>
      <div
        className="scenes"
        role="region"
        aria-label="Industries"
        aria-roledescription="carousel"
        onTouchStart={(e) => {
          start.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        }}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - start.current.x;
          const dy = e.changedTouches[0].clientY - start.current.y;
          if (Math.abs(dx) > Math.max(60, Math.abs(dy))) move(dx < 0 ? 1 : -1);
        }}
      >
        <div className="frame">
          <div className="parallax">
            {scenes.map((s, i) => (
              <Image
                key={s.slug}
                alt={s.alt}
                aria-hidden={i !== index}
                src={s.photo}
                fill
                preload={i === 0}
                sizes="(max-width: 800px) 100vw, 57vw"
                className={i === index ? "active" : ""}
              />
            ))}
          </div>
          <Link
            className="callout"
            key={index}
            href={"/products/" + scene.category}
            style={{ left: scene.x + "%", top: scene.y + "%" }}
          >
            <span>
              <Plus size={17} />
            </span>
            <b>
              {scene.spot}
              <ArrowUpRight size={15} />
            </b>
          </Link>
          <div className="sceneNav">
            <Link aria-live="polite" href={"/industries#" + scene.slug}>
              <small>{number(index + 1)} / 03</small>
              {scene.label}
              <ArrowUpRight size={18} />
            </Link>
            <div>
              <button aria-label="Previous slide" onClick={() => move(-1)}>
                <ArrowLeft />
              </button>
              <button aria-label="Next slide" onClick={() => move(1)}>
                <ArrowRight />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
