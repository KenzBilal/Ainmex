"use client";
import { useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import { ArrowRight, Copy, Mail, MessageCircle } from "lucide-react";
import { useParts, ListSummary } from "@/components/QuoteList";
import { email, whatsapp } from "@/lib/links";

const subjects = [
  "Request a Quote",
  "Catalog Enquiry",
  "Availability Check",
  "Technical Information",
  "General Enquiry",
];
export default function ContactForm() {
  const params = useSearchParams();
  const subject = params.get("subject") || "";
  const context = [
    ["category", "Category"],
    ["sector", "Industry sector"],
    ["brand", "Manufacturer / brand"],
    ["item", "Product"],
  ].flatMap(([key, label]) => {
    const value = params.get(key)?.trim().slice(0, 120);
    return value ? [label + ": " + value] : [];
  });
  return (
    <Draft
      key={params.toString()}
      context={context}
      subject={
        subjects.includes(subject)
          ? subject
          : params.has("category")
            ? "Catalog Enquiry"
            : context.length
              ? subjects[0]
              : "General Enquiry"
      }
    />
  );
}
function Draft({ subject, context }: { subject: string; context: string[] }) {
  const parts = useParts();
  const [draft, setDraft] = useState({ body: "", subject: "", parts: "" });
  const [feedback, setFeedback] = useState("");
  const preview = useRef<HTMLTextAreaElement>(null);
  const body = encodeURIComponent(draft.body);
  return (
    <>
      <form
        onChange={() => {
          setDraft({ body: "", subject: "", parts: "" });
          setFeedback("");
        }}
        onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          function get(field: string) {
            return String(data.get(field) || "").trim();
          }
          const message = [
            "Hello AINMEX,",
            get("subject"),
            "",
            ...context,
            ...(parts ? ["Parts list", parts, ""] : []),
            get("message"),
            "",
            get("name"),
            get("company"),
            get("email"),
            get("phone"),
          ]
            .join("\n")
            .trim();
          setDraft({ body: message, subject: get("subject"), parts });
          requestAnimationFrame(() => preview.current?.focus());
        }}
      >
        <div className="fields">
          <label>
            Full name
            <input
              name="name"
              autoComplete="name"
              required
              pattern={".*\\S.*"}
              maxLength={80}
            />
          </label>
          <label>
            Company (optional)
            <input name="company" autoComplete="organization" maxLength={100} />
          </label>
          <label>
            Email address
            <input
              type="email"
              name="email"
              autoComplete="email"
              maxLength={150}
              required
            />
          </label>
          <label>
            Phone (optional)
            <input name="phone" type="tel" autoComplete="tel" maxLength={35} />
          </label>
        </div>
        <label>
          Subject
          <select name="subject" defaultValue={subject}>
            {subjects.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        {!!context.length && (
          <div className="context">
            {context.map((line) => (
              <div key={line}>{line}</div>
            ))}
          </div>
        )}
        <ListSummary />
        <label>
          Requirement
          <textarea
            name="message"
            rows={5}
            required
            maxLength={1400}
            placeholder="Part number or specification, quantity, delivery city and target date"
            onInput={(e) =>
              e.currentTarget.setCustomValidity(
                e.currentTarget.value.trim()
                  ? ""
                  : "Describe your requirement.",
              )
            }
          />
        </label>
        <button className="btn" type="submit">
          Review draft <ArrowRight />
        </button>
      </form>
      {draft.body && draft.parts === parts && (
        <section className="preview">
          <label>
            Your draft · unsent
            <textarea ref={preview} rows={8} readOnly value={draft.body} />
          </label>
          <p>
            Add any photos or drawings in your chosen app before sending. If the
            draft is cut short, copy the full text below.
          </p>
          <div className="actions">
            <a
              className="btn small"
              href={
                "mailto:" +
                email +
                "?subject=" +
                encodeURIComponent(draft.subject) +
                "&body=" +
                body
              }
            >
              <Mail />
              Open email
            </a>
            <a
              className="btn small"
              href={whatsapp + "?text=" + body}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle />
              Open WhatsApp
            </a>
          </div>
          <button
            className="reset"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(draft.body);
                setFeedback("Draft copied.");
              } catch {
                preview.current?.select();
                setFeedback("Select and copy the draft above.");
              }
            }}
          >
            <Copy size={17} />
            Copy draft
          </button>
          <span role="status">{feedback}</span>
        </section>
      )}
    </>
  );
}
