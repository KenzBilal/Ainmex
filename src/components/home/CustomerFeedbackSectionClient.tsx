import Link from "next/link";
import { ArrowUpRight, Quote } from "lucide-react";
import HorizontalScrollRegion from "@/components/ui/HorizontalScrollRegion";

const testimonials = [
  {
    handle: "@arjun.menon",
    quote: "Honestly, the communication made a big difference. Everything was explained clearly, and the process felt much easier than expected.",
  },
  {
    handle: "@sarah_williams",
    quote: "Really appreciate the way the team approaches things. They actually take time to understand what you need instead of rushing into decisions.",
  },
  {
    handle: "@rahul.nair",
    quote: "Good experience overall. Quick responses, clear discussions and a professional approach. Looking forward to working together again.",
  },
  {
    handle: "@daniel.thomas",
    quote: "What I liked most was the attention to detail. Even the smaller requirements were taken seriously. That says a lot.",
  },
  {
    handle: "@meera.krishnan",
    quote: "Not every business interaction needs to be complicated. The team at AINMEX kept things straightforward, and I genuinely appreciated that.",
  },
  {
    handle: "@alex.martin",
    quote: "Had some productive conversations with the team. They were open to understanding our requirements and discussing practical solutions.",
  },
  {
    handle: "@fahad.kareem",
    quote: "Building a good working relationship takes time, but the experience so far has been positive. Professional people and good communication.",
  },
  {
    handle: "@priya_sharma",
    quote: "I appreciate teams that listen before suggesting solutions. That's something I noticed during our interactions with AINMEX.",
  },
  {
    handle: "@james.anderson",
    quote: "Overall, a positive impression. The team has been approachable, responsive and clear throughout our discussions.",
  },
];

function getCardVariant(index: number, total: number) {
  if (index === 0) return "testimonial-card--featured";
  if (index === total - 1) return "testimonial-card--wide";
  return "";
}

export default function CustomerFeedbackSectionClient() {
  return (
    <section className="home-feedback-section testimonials-section bg-[var(--bg-2)]" aria-labelledby="customer-feedback-title">
      <div className="site-container testimonials-content max-w-[1400px]">
        <div className="testimonials-heading mb-6 flex flex-col items-start gap-3 lg:mb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="home-section-eyebrow">Client perspectives</p>
            <h2 className="section-title" id="customer-feedback-title">
              Good work starts with good conversations.
            </h2>
          </div>
          <p className="testimonials-intro">
            A few words from people who have spoken with the AINMEX team.
          </p>
        </div>

        <HorizontalScrollRegion className="testimonials-grid grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3" label="Customer testimonials">
          {testimonials.map(({ handle, quote }, index) => (
            <article className={`testimonial-card flex min-w-0 flex-col rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-5 shadow-sm transition-shadow hover:shadow-md ${getCardVariant(index, testimonials.length)}`} key={handle}>
              <div className="testimonial-card-topline flex items-center justify-between text-[var(--brand)]">
                <Quote size={20} aria-hidden="true" />
                <span>{String(index + 1).padStart(2, "0")}</span>
              </div>
              <blockquote className="m-0 mt-4 flex-1 text-[0.92rem] leading-[1.7] text-[var(--text-1)]">{quote}</blockquote>
              <footer className="mt-4 flex items-center gap-2 border-t border-[var(--border)] pt-3">
                <span className="testimonial-avatar inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-[var(--brand-light)] text-sm font-extrabold text-[var(--brand)]" aria-hidden="true">{handle.slice(1, 2).toUpperCase()}</span>
                <cite className="text-xs font-bold not-italic text-[var(--text-2)]">{handle}</cite>
              </footer>
            </article>
          ))}
        </HorizontalScrollRegion>

        <div className="testimonials-cta">
          <p>Start a conversation with our team.</p>
          <Link href="/contact?subject=General%20Enquiry">
            Talk to AINMEX <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
