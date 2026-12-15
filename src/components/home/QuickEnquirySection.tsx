"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2, Mail, MessageCircle, Phone, RotateCcw, Send } from "lucide-react";

const SUBJECT_OPTIONS = [
  "Request a Quote",
  "Catalog Enquiry",
  "Availability Check",
  "Technical Information",
] as const;

type FormState = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  website: string;
};

type FormErrors = Partial<Record<"name" | "email" | "message", string>>;

function validate(form: FormState): FormErrors {
  const errors: FormErrors = {};
  if (form.name.trim().length < 2) errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = "Enter a valid email address.";
  if (form.message.trim().length < 10) errors.message = "Add part number, quantity, or requirement details.";
  return errors;
}

export default function QuickEnquirySection() {
  const reduceMotion = useReducedMotion();
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    subject: "Request a Quote",
    message: "",
    website: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submissionError, setSubmissionError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (name === "name" || name === "email" || name === "message") {
      if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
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
      if (!response.ok) {
        throw new Error(result.error || "Unable to send right now. Please email info@ainmex.com.");
      }
      setSubmitted(true);
    } catch (err) {
      setSubmissionError(err instanceof Error ? err.message : "Unable to send right now. Please email info@ainmex.com.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setForm({
      name: "",
      email: "",
      phone: "",
      subject: "Request a Quote",
      message: "",
      website: "",
    });
    setErrors({});
    setSubmissionError("");
    setSubmitted(false);
  };

  return (
    <section className="home-enquiry-section" aria-labelledby="home-enquiry-title">
      <div className="site-container home-enquiry-grid">
        <motion.div
          className="home-enquiry-intro"
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-accent" />
          <p className="home-section-eyebrow">Direct sourcing desk</p>
          <h2 id="home-enquiry-title" className="home-enquiry-title">
            Let&apos;s discuss your <span>requirement.</span>
          </h2>
          <p className="home-enquiry-copy">
            Send a part code, specification, or multi-line requirement directly from here. Our Dubai procurement team
            typically replies within one business day.
          </p>

          <div className="home-enquiry-channels">
            <a href="tel:+971509232916" className="home-enquiry-channel">
              <span className="icon-badge-sm" aria-hidden="true">
                <Phone size={15} />
              </span>
              <div>
                <span>Phone</span>
                <strong>+971 50 923 2916</strong>
              </div>
            </a>

            <a href="mailto:info@ainmex.com" className="home-enquiry-channel">
              <span className="icon-badge-sm" aria-hidden="true">
                <Mail size={15} />
              </span>
              <div>
                <span>Email</span>
                <strong>info@ainmex.com</strong>
              </div>
            </a>

            <a
              href="https://wa.me/971509232916?text=Hello%20AINMEX%2C%20I%20have%20an%20enquiry."
              target="_blank"
              rel="noopener noreferrer"
              className="home-enquiry-channel"
            >
              <span className="icon-badge-sm" aria-hidden="true">
                <MessageCircle size={15} />
              </span>
              <div>
                <span>WhatsApp</span>
                <strong>Chat with sourcing desk</strong>
              </div>
            </a>
          </div>

          <Link href="/contact" className="home-enquiry-full-link">
            Open full contact page <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </motion.div>

        <div className="home-enquiry-card">
          {submitted ? (
            <div className="contact-success" role="status" aria-live="polite">
              <div className="contact-success-icon">
                <CheckCircle2 size={30} />
              </div>
              <h3>Enquiry Received</h3>
              <p>
                Thank you, <strong>{form.name}</strong>. Our Dubai sourcing desk will respond to{" "}
                <strong>{form.email}</strong> within one business day.
              </p>
              <button type="button" className="btn-outline-white" onClick={handleReset}>
                <RotateCcw size={14} aria-hidden="true" /> Send another request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="home-enquiry-form" noValidate>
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

              <div className="home-enquiry-row">
                <div>
                  <label htmlFor="home-eq-name" className="form-label">
                    Name <span className="form-required">*</span>
                  </label>
                  <input
                    id="home-eq-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                    maxLength={100}
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                    className={`form-input ${errors.name ? "is-error" : ""}`}
                  />
                  {errors.name && <p className="form-error">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="home-eq-email" className="form-label">
                    Work Email <span className="form-required">*</span>
                  </label>
                  <input
                    id="home-eq-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    required
                    maxLength={254}
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    className={`form-input ${errors.email ? "is-error" : ""}`}
                  />
                  {errors.email && <p className="form-error">{errors.email}</p>}
                </div>
              </div>

              <div className="home-enquiry-row">
                <div>
                  <label htmlFor="home-eq-phone" className="form-label">
                    Phone / WhatsApp
                  </label>
                  <input
                    id="home-eq-phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+971 50 000 0000"
                    maxLength={40}
                    className="form-input"
                  />
                </div>

                <div>
                  <label htmlFor="home-eq-subject" className="form-label">
                    Enquiry Type
                  </label>
                  <select
                    id="home-eq-subject"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    className="form-input"
                  >
                    {SUBJECT_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="home-eq-message" className="form-label">
                  Part Number or Requirement <span className="form-required">*</span>
                </label>
                <textarea
                  id="home-eq-message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Share manufacturer, model/part number, quantity, and delivery city…"
                  required
                  minLength={10}
                  maxLength={5000}
                  aria-invalid={Boolean(errors.message)}
                  className={`form-input form-textarea ${errors.message ? "is-error" : ""}`}
                />
                {errors.message && <p className="form-error">{errors.message}</p>}
              </div>

              <button type="submit" className="btn-blue home-enquiry-submit" disabled={submitting}>
                <Send size={15} aria-hidden="true" />
                {submitting ? "Sending enquiry…" : "Send Sourcing Request"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
