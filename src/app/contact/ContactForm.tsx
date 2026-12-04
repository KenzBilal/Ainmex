"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Send, CheckCircle2, Mail, Phone, MapPin, ClipboardList, MessageCircle, RotateCcw } from "lucide-react";
import PageHero from "@/components/layout/PageHero";

const ALLOWED_SUBJECTS = new Set([
  "Catalog Enquiry",
  "Request a Quote",
  "Availability Check",
  "Technical Information",
  "General Enquiry",
]);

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
}: {
  initialSubjectParam?: string;
  initialCategoryParam?: string;
  initialSectorParam?: string;
}) {
  const initialSubject = ALLOWED_SUBJECTS.has(initialSubjectParam)
    ? initialSubjectParam
    : initialCategoryParam
      ? "Catalog Enquiry"
      : initialSectorParam
        ? "Request a Quote"
        : "";
  const initialMessage = initialCategoryParam
    ? `Category: ${initialCategoryParam}\nPart / specification: `
    : initialSectorParam
      ? `Industry sector: ${initialSectorParam}\nPart / specification: `
      : "";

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
        eyebrow="Get in touch"
        title="Contact AINMEX"
        description="Tell us what your operation needs. Include a part number, specification, or delivery location and our team will review your enquiry."
      />

      <section className="section-band section-band-bg">
        <div className="site-container contact-grid">
          <div className="contact-form-card">
            {submitted ? (
              <div role="status" aria-live="polite" className="contact-success">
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
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form" noValidate>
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
                    <option value="Catalog Enquiry">Catalog Enquiry</option>
                    <option value="Request a Quote">Request a Quote</option>
                    <option value="Availability Check">Availability Check</option>
                    <option value="Technical Information">Technical Information</option>
                    <option value="General Enquiry">General Enquiry</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="form-label">
                    Message <span className="form-required">*</span>
                  </label>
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
              </form>
            )}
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
    />
  );
}
