"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  FileSearch,
  Globe,
  Headphones,
  PackageCheck,
  PackageSearch,
  ShieldCheck,
} from "lucide-react";
import PageHero from "@/components/layout/PageHero";
import { useIsMobileViewport } from "@/lib/useMediaQuery";

const heroMetrics = [
  { value: 4, padZero: true, label: "Core capabilities", detail: "End-to-end sourcing" },
  { value: 19, suffix: "+", label: "OEM manufacturers", detail: "Authorised supply lines" },
  { value: 6, padZero: true, label: "Catalog categories", detail: "Electrical to safety" },
  { value: 1, suffix: " Day", label: "Response SLA", detail: "Dedicated UAE desk" },
];

const services = [
  {
    number: "01",
    icon: PackageSearch,
    title: "Industrial Sourcing",
    body: "We source genuine industrial components from authorised distribution channels across 19+ global manufacturers. Submit a part number or description and our team will locate it.",
    highlights: ["Part number lookup", "Authorised OEM channels", "Hard-to-find spares"],
  },
  {
    number: "02",
    icon: Globe,
    title: "Global Supply",
    body: "AINMEX maintains access to inventory across global supply chains, enabling reliable fulfilment for standard, hard-to-find, and large-volume requirements worldwide.",
    highlights: ["Multi-region stock access", "Single & bulk orders", "Coordinated dispatch"],
  },
  {
    number: "03",
    icon: FileSearch,
    title: "Technical Consultation",
    body: "Our team provides category guidance, compatibility checks, and technical alternatives for your specific operational requirements.",
    highlights: ["Compatibility review", "Alternative cross-refs", "Application matching"],
  },
  {
    number: "04",
    icon: Headphones,
    title: "Responsive Support",
    body: "Share your part number, quantity, delivery location, and priority date so our team can review the requirement and follow up with relevant sourcing options.",
    highlights: ["1-day typical response", "Clear lead-time updates", "Direct WhatsApp & email"],
  },
];

const lifecycleStages = [
  {
    id: "intake",
    step: "01",
    title: "Spec Intake",
    icon: ClipboardCheck,
    summary: "Share your part number, datasheet reference, or operational requirement through our enquiry form or WhatsApp.",
    buyerProvides: ["Manufacturer & model / part number", "Required quantity & units", "Delivery city or port"],
    ainmexDelivers: "Structured review assigned directly to our Dubai sourcing desk within one business day.",
  },
  {
    id: "verification",
    step: "02",
    title: "OEM Verification",
    icon: ShieldCheck,
    summary: "We verify exact part revisions, compatibility constraints, and authorised stock availability across manufacturer channels.",
    buyerProvides: ["Existing panel or machine details (if replacing)", "Preferred or acceptable OEM alternatives"],
    ainmexDelivers: "Confirmed availability status plus validated cross-reference options if an item is discontinued.",
  },
  {
    id: "quoting",
    step: "03",
    title: "Quote & Lead Time",
    icon: FileSearch,
    summary: "Receive a clear breakdown covering unit pricing, realistic lead times, and delivery terms so procurement stays aligned.",
    buyerProvides: ["Priority date or shutdown schedule", "Required incoterms or site delivery notes"],
    ainmexDelivers: "Transparent quotation with confirmed lead times and clear next steps to proceed.",
  },
  {
    id: "dispatch",
    step: "04",
    title: "Fulfilment & Dispatch",
    icon: PackageCheck,
    summary: "Once confirmed, we coordinate genuine component dispatch and keep communication clear through delivery.",
    buyerProvides: ["Purchase confirmation & receiving contact", "Site delivery instructions"],
    ainmexDelivers: "Coordinated dispatch tracking and responsive post-order communication from Dubai.",
  },
];

const readinessItems = [
  { label: "Manufacturer & Part Number", detail: "Exact model code or nameplate reference speeds up stock verification." },
  { label: "Quantity & Schedule", detail: "Share required quantities and whether the order supports a planned shutdown." },
  { label: "Delivery Location", detail: "Specify UAE site delivery or international export destination." },
  { label: "Application Context", detail: "Mention voltage, enclosure rating, or process media if you need alternatives." },
];

export default function ServicesContent() {
  const [activeStageId, setActiveStageId] = useState(lifecycleStages[0].id);
  const sectionRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const isMobile = useIsMobileViewport();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 80%", "end 85%"],
  });
  const progressScaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });

  const activeStage = lifecycleStages.find((s) => s.id === activeStageId) ?? lifecycleStages[0];

  return (
    <div>
      <PageHero
        eyebrow="What We Offer"
        title="Our Services"
        description="AINMEX delivers a focused set of industrial sourcing and supply services — designed to give your operations a dependable, responsive supply partner."
        primaryAction={{ label: "Start an Enquiry", href: "/contact?subject=Request%20a%20Quote" }}
        secondaryAction={{ label: "Browse Catalog", href: "/products" }}
        metrics={heroMetrics}
      />

      <section ref={sectionRef} className="section-band section-band-bg">
        <div className="site-container">
          <div className="industries-progress-track services-progress-track" aria-hidden="true">
            <motion.div
              className="industries-progress-fill"
              style={reduceMotion || isMobile ? { scaleX: 1 } : { scaleX: progressScaleX }}
            />
          </div>

          <motion.div
            className="services-heading"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.38 }}
          >
            <span className="section-accent" />
            <h2 className="section-title">Core procurement capabilities</h2>
            <p className="section-subtitle">
              Practical sourcing support structured for maintenance, engineering, and project teams.
            </p>
          </motion.div>

          <div className="services-grid" role="region" aria-label="AINMEX services">
            {services.map((svc) => (
              <article key={svc.title} className="card service-card">
                <div className="service-card-topline">
                  <div className="icon-badge-lg" style={{ marginBottom: 0 }}>
                    <svc.icon size={22} />
                  </div>
                  <span className="service-card-number">{svc.number}</span>
                </div>
                <h3>{svc.title}</h3>
                <p>{svc.body}</p>
                <ul className="service-highlights" aria-label={`${svc.title} highlights`}>
                  {svc.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Procurement Lifecycle */}
      <section className="section-band section-band-subtle section-band-bordered-top" aria-labelledby="lifecycle-title">
        <div className="site-container">
          <div className="services-lifecycle-header">
            <span className="section-accent" />
            <h2 id="lifecycle-title" className="section-title">
              How every enquiry moves
            </h2>
            <p className="section-subtitle">
              Select a stage to inspect what information helps most and how AINMEX follows through.
            </p>
          </div>

          {/* Mobile Vertical Connected Stepper */}
          <div className="services-mobile-stepper md:hidden" role="region" aria-label="Procurement lifecycle stepper">
            {lifecycleStages.map((stage) => {
              const open = stage.id === activeStageId;
              return (
                <div key={stage.id} className={`services-step-item ${open ? "is-open" : ""}`}>
                  <button
                    type="button"
                    className="services-step-trigger"
                    aria-expanded={open}
                    onClick={() => setActiveStageId(stage.id)}
                  >
                    <span className="services-step-badge">{stage.step}</span>
                    <span className="services-step-title">{stage.title}</span>
                    <ChevronDown
                      size={18}
                      aria-hidden="true"
                      className={`catalog-mobile-chevron ${open ? "is-open" : ""}`}
                    />
                  </button>

                  {open && (
                    <div className="services-step-panel-inline">
                      <p className="services-stage-summary">{stage.summary}</p>
                      <div className="services-stage-outcome">
                        <strong>AINMEX Output</strong>
                        <p>{stage.ainmexDelivers}</p>
                      </div>
                      <p className="industry-related-label" style={{ marginTop: 14 }}>Helpful Buyer Inputs</p>
                      <ul className="services-stage-checklist">
                        {stage.buyerProvides.map((item) => (
                          <li key={item}>
                            <CheckCircle2 size={15} aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      <Link href="/contact?subject=Request%20a%20Quote" className="btn-blue mobile-drawer-cta" style={{ marginTop: 14 }}>
                        Submit Requirement <ArrowRight size={15} aria-hidden="true" />
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Desktop 4-Tab Horizontal Shell */}
          <div className="hidden md:block">
            <div className="services-stage-tabs" role="tablist" aria-label="Procurement lifecycle stages">
              {lifecycleStages.map((stage) => {
                const active = stage.id === activeStageId;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveStageId(stage.id)}
                    className={`services-stage-tab ${active ? "is-active" : ""}`}
                  >
                    {active && (
                      <motion.span
                        layoutId="services-stage-pill"
                        className="services-stage-tab-bg"
                        transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 360, damping: 32 }}
                      />
                    )}
                    <span className="services-stage-tab-content">
                      <span className="services-stage-num">{stage.step}</span>
                      <strong>{stage.title}</strong>
                    </span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeStage.id}
                className="services-stage-panel"
                role="tabpanel"
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="services-stage-panel-main">
                  <div className="services-stage-panel-title">
                    <div className="icon-badge-md" aria-hidden="true">
                      <activeStage.icon size={19} />
                    </div>
                    <div>
                      <p className="services-stage-eyebrow">Stage {activeStage.step}</p>
                      <h3>{activeStage.title}</h3>
                    </div>
                  </div>
                  <p className="services-stage-summary">{activeStage.summary}</p>
                  <div className="services-stage-outcome">
                    <strong>AINMEX Output</strong>
                    <p>{activeStage.ainmexDelivers}</p>
                  </div>
                </div>

                <div className="services-stage-panel-side">
                  <p className="industry-related-label">Helpful Buyer Inputs</p>
                  <ul className="services-stage-checklist">
                    {activeStage.buyerProvides.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={15} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href="/contact?subject=Request%20a%20Quote" className="btn-blue services-stage-cta">
                    Submit Requirement <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Enquiry Readiness & Clean Closing CTA */}
      <section className="section-band section-band-bg">
        <div className="site-container">
          <div className="services-readiness-box">
            <div className="services-readiness-intro">
              <span className="section-accent" />
              <h2 className="section-title">What to include for faster quoting</h2>
              <p className="section-subtitle">
                A few specific details upfront let our sourcing team return accurate availability and pricing without back-and-forth.
              </p>
            </div>
            <div className="services-readiness-grid">
              {readinessItems.map((item, idx) => (
                <motion.div
                  key={item.label}
                  className="services-readiness-item"
                  initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.32, delay: idx * 0.05 }}
                >
                  <span className="services-readiness-num">{String(idx + 1).padStart(2, "0")}</span>
                  <div>
                    <strong>{item.label}</strong>
                    <p>{item.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="industries-cta-banner services-cta">
            <div className="industries-cta-copy">
              <p className="industries-cta-eyebrow">Get Started</p>
              <h2>Ready to source?</h2>
              <p>Send us your requirement and our team will follow up using the contact details you provide.</p>
            </div>
            <div className="industries-cta-actions">
              <Link href="/contact?subject=Request%20a%20Quote" className="btn-blue">
                Send an Enquiry <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link href="/products" className="btn-ghost-light">
                Browse Catalog
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
