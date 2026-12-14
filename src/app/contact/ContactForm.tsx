"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Send,
  CheckCircle2,
  Mail,
  Phone,
  MapPin,
  ClipboardList,
  MessageCircle,
  RotateCcw,
  ArrowUpRight,
} from "lucide-react";
import PageHero from "@/components/layout/PageHero";

const SUBJECT_OPTIONS = [
  "Catalog Enquiry",
  "Request a Quote",
  "Availability Check",
  "Technical Information",
  "General Enquiry",
] as const;

const ALLOWED_SUBJECTS = new Set<string>(SUBJECT_OPTIONS);

type FormState = {
  name: string;
  company: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  website: string;
};
type FormErrors = Partial<Record<keyof FormState, string>>;

function validate(form: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!form.name.trim()) errors.name = "Name is required.";
  if (!form.email.trim()) errors.email = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = "Enter a valid email.";
  if (form.message.trim().length < 10) errors.message = "Please add a few details about your requirement.";
  return errors;
}

export function ContactFormShell({
  initialSubjectParam = "",
  initialCategoryParam = "",
  initialSectorParam = "",
  initialBrandParam = "",
}: {
  initialSubjectParam?: string;
  initialCategoryParam?: string;
  initialSectorParam?: string;
  initialBrandParam?: string;
}) {
  const reduceMotion = useReducedMotion();

  const initialSubject = ALLOWED_SUBJECTS.has(initialSubjectParam)
    ? initialSubjectParam
    : initialCategoryParam
      ? "Catalog Enquiry"
      : initialSectorParam || initialBrandParam
        ? "Request a Quote"
        : "";

  const initialLines: string[] = [];
  if (initialCategoryParam) initialLines.push(`Category: ${initialCategoryParam}`);
  if (initialSectorParam) initialLines.push(`Industry sector: ${initialSectorParam}`);
  if (initialBrandParam) initialLines.push(`Manufacturer / brand: ${initialBrandParam}`);
  const initialMessage = initialLines.length > 0 ? `${initialLines.join("\n")}\nPart / specification: ` : "";

  const [form, setForm] = useState<FormState>({
    name: "",
    company: "",
    email: "",
    phone: "",
    subject: initialSubject,
    message: initialMessage,
    website: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (errors[e.target.name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [e.target.name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      const firstInvalid = (["name", "email", "message"] as const).find((k) => errs[k]);
      if (firstInvalid) document.getElementById(firstInvalid)?.focus();
      return;
    }

    setSubmitting(true);
    setSubmissionError("");
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "We couldn’t send your enquiry. Please try again.");
      setSubmitted(true);
    } catch (error) {
      setSubmissionError(
        error instanceof Error ? error.message : "We couldn’t send your enquiry. Please email info@ainmex.com.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setForm({
      name: "",
      company: "",
      email: "",
      phone: "",
      subject: initialSubject,
      message: initialMessage,
      website: "",
    });
    setErrors({});
    setSubmissionError("");
    setSubmitted(false);
  };

  return (
    <div>
      <PageHero
        eyebrow="Get in touch · Dubai, UAE"
        title="Contact AINMEX"
        description="Tell us what your operation needs. Include a part number, specification, or delivery location and our team will review your enquiry within one business day."
      />

      <section className="section-band section-band-bg">
        <div className="site-container contact-grid">
          <div className="contact-mobile-quick-strip md:hidden" aria-label="Direct Dubai contact">
            <a href="tel:+971509232916" className="contact-mobile-quick-btn">
              <Phone size={15} aria-hidden="true" />
              <span>Call +971 50 923 2916</span>
            </a>
            <a
              href="https://wa.me/971509232916?text=Hello%20AINMEX%2C%20I%20have%20an%20enquiry."
              target="_blank"
              rel="noopener noreferrer"
              className="contact-mobile-quick-btn is-wa"
            >
              <MessageCircle size={15} aria-hidden="true" />
              <span>WhatsApp Desk</span>
            </a>
          </div>

          <div className="contact-form-card">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="submitted"
                  role="status"
                  aria-live="polite"
                  className="contact-success"
                  initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduceMotion ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="contact-success-icon">
                    <CheckCircle2 size={32} />
                  </div>
                  <h2>Enquiry Sent</h2>
                  <p>
                    Thank you, <strong>{form.name}</strong>. Your enquiry was sent to AINMEX. We&apos;ll follow up using
                    the contact details you provided.
                  </p>
                  <button type="button" className="btn-outline-white" onClick={handleReset}>
                    <RotateCcw size={15} aria-hidden="true" /> Send another enquiry
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="contact-form"
                  noValidate
                  initial={reduceMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={reduceMotion ? undefined : { opacity: 0 }}
                >
                  <input
                    name="website"
                    type="text"
                    value={form.website}
                    onChange={handleChange}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="contact-honeypot"
                  />
                  {submissionError && (
                    <p role="alert" className="contact-submit-error">
                      {submissionError}
                    </p>
                  )}

                  <div>
                    <p className="form-label">Quick Enquiry Type</p>
                    <div className="contact-subject-pills" role="group" aria-label="Select enquiry subject">
                      {SUBJECT_OPTIONS.map((opt) => {
                        const active = form.subject === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setForm((prev) => ({ ...prev, subject: opt }))}
                            className={`contact-subject-pill ${active ? "is-active" : ""}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="contact-fields">
                    <div>
                      <label htmlFor="name" className="form-label">
                        Full Name <span className="form-required">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        required
                        maxLength={100}
                        autoComplete="name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "name-error" : undefined}
                        className={`form-input ${errors.name ? "is-error" : ""}`}
                      />
                      {errors.name && (
                        <p id="name-error" role="alert" className="form-error">
                          {errors.name}
                        </p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="company" className="form-label">
                        Company
                      </label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        value={form.company}
                        onChange={handleChange}
                        placeholder="Your company name"
                        className="form-input"
                      />
                    </div>
                  </div>

                  <div className="contact-fields">
                    <div>
                      <label htmlFor="email" className="form-label">
                        Email Address <span className="form-required">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@company.com"
                        required
                        maxLength={254}
                        autoComplete="email"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "email-error" : undefined}
                        className={`form-input ${errors.email ? "is-error" : ""}`}
                      />
                      {errors.email && (
                        <p id="email-error" role="alert" className="form-error">
                          {errors.email}
                        </p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="phone" className="form-label">
                        Phone / WhatsApp
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+971 50 000 0000"
                        className="form-input"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="form-label">
                      Subject
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      className="form-input"
                    >
                      <option value="">Select a subject…</option>
                      {SUBJECT_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <div className="form-label-row">
                      <label htmlFor="message" className="form-label" style={{ marginBottom: 0 }}>
                        Requirement Details <span className="form-required">*</span>
                      </label>
                      <span className="form-char-count">{form.message.length} / 5000</span>
                    </div>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      required
                      minLength={10}
                      maxLength={5000}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "message-error" : undefined}
                      placeholder="Describe the catalog category, manufacturer, part number, quantity, and delivery location…"
                      className={`form-input form-textarea ${errors.message ? "is-error" : ""}`}
                    />
                    {errors.message && (
                      <p id="message-error" role="alert" className="form-error">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    id="submit-enquiry"
                    className="btn-blue contact-submit-btn"
                    disabled={submitting}
                    aria-live="polite"
                  >
                    <Send size={15} aria-hidden="true" /> {submitting ? "Sending…" : "Submit Enquiry"}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          <aside className="contact-sidebar">
            <div className="card contact-info-card">
              <h3>Contact Information</h3>
              <div className="contact-info-list">
                <div className="contact-info-item">
                  <div className="icon-badge-sm">
                    <Phone size={15} />
                  </div>
                  <div>
                    <p className="contact-info-label">Phone</p>
                    <a href="tel:+971509232916" className="contact-info-link">
                      +971 50 923 2916
                    </a>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="icon-badge-sm">
                    <MessageCircle size={15} />
                  </div>
                  <div>
                    <p className="contact-info-label">WhatsApp</p>
                    <a
                      href="https://wa.me/971509232916?text=Hello%20AINMEX%2C%20I%20have%20an%20enquiry."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-info-link"
                    >
                      Message on WhatsApp
                    </a>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="icon-badge-sm">
                    <Mail size={15} />
                  </div>
                  <div>
                    <p className="contact-info-label">Email</p>
                    <a href="mailto:info@ainmex.com" className="contact-info-link">
                      info@ainmex.com
                    </a>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="icon-badge-sm">
                    <MapPin size={15} />
                  </div>
                  <div>
                    <p className="contact-info-label">Address</p>
                    <p className="contact-info-address">
                      FZ LLC, Union Co-op — 1st Floor
                      <br />
                      Al Twar 1, Dubai, UAE
                    </p>
                    <a
                      href="https://www.google.com/maps/search/?api=1&query=Union%20Co-op%2C%20Al%20Twar%201%2C%20Dubai%2C%20UAE"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-map-link"
                    >
                      Open in Maps <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-tip-card">
              <div className="contact-tip-header">
                <ClipboardList size={15} aria-hidden="true" />
                <h4>Help us source the right item</h4>
              </div>
              <p>Include the manufacturer, part number, quantity, delivery location, and when you need it.</p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

export default function ContactForm() {
  const searchParams = useSearchParams();
  return (
    <ContactFormShell
      initialSubjectParam={searchParams.get("subject") ?? ""}
      initialCategoryParam={searchParams.get("category") ?? ""}
      initialSectorParam={searchParams.get("sector") ?? ""}
      initialBrandParam={searchParams.get("brand") ?? ""}
    />
  );
}
