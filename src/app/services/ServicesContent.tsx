"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  FileSearch,
  PackageSearch,
  Globe,
  Headphones,
  ClipboardList,
  ScanLine,
  FileText,
  Truck,
} from "lucide-react";
import PageHero, { SectionTitle } from "@/components/layout/PageHero";
import { quote, number } from "@/lib/links";
const services = [
  {
    icon: PackageSearch,
    name: "Industrial sourcing",
    body: "Identify a replacement from a model code, nameplate or drawing, including older parts that are hard to find.",
  },
  {
    icon: FileSearch,
    name: "Technical consultation",
    body: "Compare revisions, ratings and installation constraints before considering an alternative component.",
  },
  {
    icon: Globe,
    name: "Global supply",
    body: "Coordinate single spares or multi-category project orders around your destination and delivery schedule.",
  },
  {
    icon: Headphones,
    name: "Order support",
    body: "Discuss availability, lead times and dispatch details with the Dubai team by phone, email or WhatsApp.",
  },
];
const stages = [
  {
    icon: ClipboardList,
    title: "Share your requirement",
    action: "Specification",
    body: "Start with a part number, nameplate photo or equipment list. Include the application if the exact model is unknown.",
    buyer: "Manufacturer, model, quantity and delivery city or port.",
    team: "Review the request and identify any missing specifications.",
  },
  {
    icon: ScanLine,
    title: "Check the match",
    action: "Part review",
    body: "A suffix on a model number can change the voltage or mounting. Establish which details must match before comparing availability.",
    buyer: "Revision, machine details and whether alternatives are acceptable.",
    team: "Check references and highlight differences for your approval.",
  },
  {
    icon: FileText,
    title: "Compare the quotation",
    action: "Quotation",
    body: "Review the price and delivery terms against your project schedule. Flag priority items if you need a split delivery.",
    buyer: "Target date, shipping terms and any documentation requirements.",
    team: "Outline pricing, availability, estimated lead time and delivery terms.",
  },
  {
    icon: Truck,
    title: "Coordinate delivery",
    action: "Dispatch",
    body: "Once an order is agreed, confirm where the shipment should go and who will receive it.",
    buyer: "Purchase confirmation, site instructions and receiving contact.",
    team: "Coordinate dispatch and follow up on delivery questions.",
  },
];
export function Process({ compact = false }: { compact?: boolean }) {
  const [active, set] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLDivElement | null)[]>([]);
  const stage = stages[active];
  useEffect(() => {
    const list = track.current;
    if (!list) return;
    const mq = window.matchMedia(
      "(min-width: 901px) and (prefers-reduced-motion: no-preference)",
    );
    let frame = 0;
    function sync() {
      frame = 0;
      if (!mq.matches) return;
      const y = window.innerHeight * 0.52;
      let nearest = 0;
      items.current.forEach((node, i) => {
        if (node && node.getBoundingClientRect().top <= y) nearest = i;
      });
      set(nearest);
    }
    function scroll() {
      if (!frame) frame = requestAnimationFrame(sync);
    }
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", scroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  function select(i: number) {
    set(i);
    if (window.innerWidth > 900) {
      items.current[i]?.scrollIntoView({ block: "center" });
    }
  }
  return (
    <section className="tint" id="process">
      <div className="wrap pad">
        <SectionTitle
          label="Sourcing process"
          title="From enquiry to delivery"
          href={compact ? "/services" : quote}
          action={compact ? "Our services" : "Request a quote"}
        />
        <div className="journey">
          <div className="stage ink" id="stage">
            <div className="steps">
              {stages.map((s, i) => (
                <button
                  aria-label={s.action}
                  aria-pressed={active === i}
                  key={s.action}
                  onClick={() => select(i)}
                >
                  <s.icon />
                  <small>{s.action}</small>
                </button>
              ))}
            </div>
            <div className="routeLine">
              <i style={{ transform: "scaleX(" + active / 3 + ")" }} />
            </div>
            <div key={active} className="enter">
              <span className="stageNumber">
                Step {number(active + 1)} / 04
              </span>
              <h3>{stage.title}</h3>
              <p>{stage.body}</p>
            </div>
            <button
              className="nextStage"
              onClick={() => select((active + 1) % stages.length)}
            >
              {active === 3 ? "Back to step one" : "Next step"}
              <ArrowRight size={18} />
            </button>
          </div>
          <div className="timeline" ref={track}>
            {stages.map((s, i) => (
              <div
                key={s.action}
                ref={(el) => {
                  items.current[i] = el;
                }}
                className={active === i ? "selected" : ""}
              >
                <button onClick={() => select(i)} aria-pressed={active === i}>
                  <span>{number(i + 1)}</span>
                  {s.title}
                </button>
                <dl>
                  <dt>You provide</dt>
                  <dd>{s.buyer}</dd>
                  <dt>AINMEX will</dt>
                  <dd>{s.team}</dd>
                </dl>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
export function Readiness() {
  return (
    <section className="tint">
      <div className="wrap pad split ready">
        <div>
          <div className="tag">Enquiry checklist</div>
          <h2>Ready for a quote?</h2>
          <Link className="lineLink" href={quote}>
            Prepare an enquiry <ArrowUpRight />
          </Link>
        </div>
        <ul>
          <li>Manufacturer and exact part reference</li>
          <li>Quantities and units for each item</li>
          <li>Delivery city, port and target date</li>
          <li>Site standards and documentation needs</li>
        </ul>
      </div>
    </section>
  );
}
export default function ServicesContent() {
  return (
    <>
      <PageHero
        label="Services"
        title="Industrial sourcing"
        description="Get help identifying the right part, checking alternatives and organising supply from Dubai to your site."
        photo="/hero-port.jpg"
      />
      <section className="wrap pad">
        <SectionTitle
          label="Our capabilities"
          title="How we can help"
          href="#process"
          action="See the process"
        />
        <div className="capabilities">
          {services.map((s) => (
            <article key={s.name}>
              <s.icon size={31} />
              <h3>{s.name}</h3>
              <p>{s.body}</p>
            </article>
          ))}
        </div>
      </section>
      <Process />
      <Readiness />
    </>
  );
}
