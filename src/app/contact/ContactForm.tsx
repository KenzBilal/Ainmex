"use client";

import { useState } from "react";
import { Send, CheckCircle2, Mail, Phone, MapPin, Clock } from "lucide-react";
import PageHero from "@/components/layout/PageHero";

type FormState = {
  name: string; company: string; email: string;
  phone: string; subject: string; message: string;
};
type FormErrors = Partial<Record<keyof FormState, string>>;

function validate(form: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!form.name.trim()) errors.name = "Name is required.";
  if (!form.email.trim()) errors.email = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = "Enter a valid email.";
  if (!form.message.trim()) errors.message = "Message is required.";
  return errors;
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "11px 14px",
  borderRadius: 8,
  border: "1.5px solid var(--border)",
  background: "var(--bg-2)",
  color: "var(--text-1)",
  fontSize: "0.9rem",
  outline: "none",
  transition: "border-color 0.15s",
  fontFamily: "inherit",
};

type ContactFormProps = {
  productName?: string;
  productPartNumber?: string;
};

export default function ContactForm({ productName, productPartNumber }: ContactFormProps) {
  const [form, setForm] = useState<FormState>({
    name: "",
    company: "",
    email: "",
    phone: "",
    subject: productName ? "Product Enquiry" : "",
    message: productName
      ? `I’m interested in ${productName}${productPartNumber ? ` (${productPartNumber})` : ""}. Please share pricing, availability, and technical details.`
      : "",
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
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    setSubmitting(true);
    setSubmissionError("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          website: new FormData(e.currentTarget).get("website"),
        }),
      });
      if (!response.ok) throw new Error("The enquiry could not be sent. Please try again or email info@ainmex.com.");
      setSubmitted(true);
    } catch (error) {
      setSubmissionError(error instanceof Error ? error.message : "The enquiry could not be sent. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontSize: "0.8125rem",
    fontWeight: 600,
    color: "var(--text-2)",
    marginBottom: 6,
  };

  return (
    <div>
      <PageHero
        eyebrow="Get in touch"
        title="Contact AINMEX"
        description="Send us an enquiry — product availability, pricing, or technical details. We respond within 1 business day."
      />

      <section style={{ padding: "60px 0 72px", background: "var(--bg)" }}>
        <div
          className="site-container contact-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 300px",
            gap: 36,
            alignItems: "start",
          }}
        >
          {/* Form */}
          <div
            className="contact-form-card"
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              borderRadius: 14,
              padding: "36px 36px",
            }}
          >
            {submitted ? (
              <div role="status" aria-live="polite" style={{ textAlign: "center", padding: "48px 0" }}>
                <CheckCircle2 size={48} style={{ color: "var(--brand)", margin: "0 auto 20px" }} />
                <h2 style={{ fontFamily: "Manrope, system-ui, sans-serif", fontSize: "1.375rem", fontWeight: 800, color: "var(--text-1)", marginBottom: 10 }}>
                  Enquiry Received
                </h2>
                <p style={{ fontSize: "0.9375rem", color: "var(--text-3)", maxWidth: 380, margin: "0 auto" }}>
                  Thank you, <strong style={{ color: "var(--text-1)" }}>{form.name}</strong>. We&apos;ll review your enquiry and get back to you within 1 business day.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }} noValidate>
                <div aria-hidden="true" style={{ position: "absolute", width: 1, height: 1, padding: 0, margin: -1, overflow: "hidden", clip: "rect(0, 0, 0, 0)", whiteSpace: "nowrap", border: 0 }}>
                  <label htmlFor="website">Leave this field empty</label>
                  <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
                </div>
                <div className="contact-fields" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                  <div>
                    <label htmlFor="name" style={labelStyle}>Full Name <span style={{ color: "#e05252" }}>*</span></label>
                    <input id="name" name="name" type="text" value={form.name} onChange={handleChange} maxLength={120} required placeholder="Your full name"
                      style={{ ...inputStyle, borderColor: errors.name ? "#e05252" : "var(--border)" }}
                      onFocus={e => { e.currentTarget.style.borderColor = "var(--brand)"; }}
                      onBlur={e => { e.currentTarget.style.borderColor = errors.name ? "#e05252" : "var(--border)"; }}
                    />
                    {errors.name && <p style={{ fontSize: "0.75rem", color: "#e05252", marginTop: 5 }}>{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="company" style={labelStyle}>Company</label>
                    <input id="company" name="company" type="text" value={form.company} onChange={handleChange} maxLength={160} placeholder="Your company name"
                      style={inputStyle}
                      onFocus={e => { e.currentTarget.style.borderColor = "var(--brand)"; }}
                      onBlur={e => { e.currentTarget.style.borderColor = "var(--border)"; }}
                    />
                  </div>
                </div>

                <div className="contact-fields" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                  <div>
                    <label htmlFor="email" style={labelStyle}>Email Address <span style={{ color: "#e05252" }}>*</span></label>
                    <input id="email" name="email" type="email" value={form.email} onChange={handleChange} maxLength={254} required placeholder="you@company.com"
                      style={{ ...inputStyle, borderColor: errors.email ? "#e05252" : "var(--border)" }}
                      onFocus={e => { e.currentTarget.style.borderColor = "var(--brand)"; }}
                      onBlur={e => { e.currentTarget.style.borderColor = errors.email ? "#e05252" : "var(--border)"; }}
                    />
                    {errors.email && <p style={{ fontSize: "0.75rem", color: "#e05252", marginTop: 5 }}>{errors.email}</p>}
                  </div>
                  <div>
                    <label htmlFor="phone" style={labelStyle}>Phone / WhatsApp</label>
                    <input id="phone" name="phone" type="tel" value={form.phone} onChange={handleChange} maxLength={40} placeholder="+1 234 567 8900"
                      style={inputStyle}
                      onFocus={e => { e.currentTarget.style.borderColor = "var(--brand)"; }}
                      onBlur={e => { e.currentTarget.style.borderColor = "var(--border)"; }}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" style={labelStyle}>Subject</label>
                  <select id="subject" name="subject" value={form.subject} onChange={handleChange}
                    style={inputStyle}
                    onFocus={e => { e.currentTarget.style.borderColor = "var(--brand)"; }}
                    onBlur={e => { e.currentTarget.style.borderColor = "var(--border)"; }}
                  >
                    <option value="">Select a subject…</option>
                    <option value="Product Enquiry">Product Enquiry</option>
                    <option value="Request a Quote">Request a Quote</option>
                    <option value="Availability Check">Availability Check</option>
                    <option value="Technical Information">Technical Information</option>
                    <option value="General Enquiry">General Enquiry</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" style={labelStyle}>Message <span style={{ color: "#e05252" }}>*</span></label>
                  <textarea id="message" name="message" rows={5} value={form.message} onChange={handleChange} maxLength={5000} required
                    placeholder="Describe your requirement, include product names or part numbers where possible…"
                    style={{ ...inputStyle, resize: "vertical", borderColor: errors.message ? "#e05252" : "var(--border)" }}
                    onFocus={e => { e.currentTarget.style.borderColor = "var(--brand)"; }}
                    onBlur={e => { e.currentTarget.style.borderColor = errors.message ? "#e05252" : "var(--border)"; }}
                  />
                  {errors.message && <p style={{ fontSize: "0.75rem", color: "#e05252", marginTop: 5 }}>{errors.message}</p>}
                </div>

                {submissionError && <p role="alert" style={{ color: "#e05252", fontSize: "0.875rem" }}>{submissionError}</p>}
                <button
                  type="submit"
                  id="submit-enquiry"
                  className="btn-blue"
                  disabled={submitting}
                  style={{ alignSelf: "flex-start", padding: "12px 28px", opacity: submitting ? 0.7 : 1, cursor: submitting ? "wait" : "pointer" }}
                >
                  <Send size={15} /> {submitting ? "Sending…" : "Submit Enquiry"}
                </button>
              </form>
            )}
          </div>

          {/* Sidebar */}
          <div className="contact-sidebar" style={{ display: "flex", flexDirection: "column", gap: 16, position: "sticky", top: 84 }}>
            <div className="card" style={{ padding: "24px" }}>
              <h3 style={{ fontFamily: "Manrope, system-ui, sans-serif", fontSize: "0.9375rem", fontWeight: 800, color: "var(--text-1)", marginBottom: 20 }}>
                Contact Information
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>

                <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 8, background: "var(--brand-light)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Phone size={15} style={{ color: "var(--brand)" }} />
                  </div>
                  <div>
                    <p style={{ fontSize: "0.75rem", fontWeight: 600, color: "var(--text-3)", marginBottom: 3 }}>Phone / WhatsApp</p>
                    <a href="tel:+971509232916" style={{ fontSize: "0.875rem", color: "var(--text-1)", textDecoration: "none", fontWeight: 600 }}>+971 50 923 2916</a>
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 8, background: "var(--brand-light)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Mail size={15} style={{ color: "var(--brand)" }} />
                  </div>
                  <div>
                    <p style={{ fontSize: "0.75rem", fontWeight: 600, color: "var(--text-3)", marginBottom: 3 }}>Email</p>
                    <a href="mailto:info@ainmex.com" style={{ fontSize: "0.875rem", color: "var(--text-1)", textDecoration: "none", fontWeight: 600 }}>info@ainmex.com</a>
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 8, background: "var(--brand-light)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <MapPin size={15} style={{ color: "var(--brand)" }} />
                  </div>
                  <div>
                    <p style={{ fontSize: "0.75rem", fontWeight: 600, color: "var(--text-3)", marginBottom: 3 }}>Address</p>
                    <p style={{ fontSize: "0.875rem", color: "var(--text-2)", lineHeight: 1.6 }}>
                      FZ LLC, Union Co-op — 1st Floor<br />
                      Al Twar 1, Dubai, UAE
                    </p>
                  </div>
                </div>

              </div>
            </div>

            <div style={{ borderRadius: 12, padding: "20px", background: "var(--brand-light)", border: "1px solid var(--border)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                <Clock size={15} style={{ color: "var(--brand)" }} />
                <h4 style={{ fontFamily: "Manrope, system-ui, sans-serif", fontSize: "0.875rem", fontWeight: 800, color: "var(--brand)" }}>
                  Response Time
                </h4>
              </div>
              <p style={{ fontSize: "0.8125rem", color: "var(--brand)", lineHeight: 1.65 }}>
                Enquiries are reviewed within <strong>1 business day</strong>. For urgent requirements, note it in your message.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
