"use client";
import { useState } from "react";
import Link from "next/link";
import { Plus, ArrowUpRight } from "lucide-react";
const questions = [
  [
    "What should I include in a quote request?",
    "Start with the part number, manufacturer, quantity and delivery city or port. Include the date you need it and any restrictions on alternatives.",
  ],
  [
    "What if I can’t read the part number?",
    "Send a photo of the nameplate, the machine model and any visible markings by email or WhatsApp. Include a description of what the component does.",
  ],
  [
    "Can you help with discontinued equipment?",
    "Share the original model and revision, mounting details and application. We can look for a replacement and flag differences for your technical team to review.",
  ],
  [
    "Can I request a single spare or a full project list?",
    "Yes. For a list, include one item per line with its quantity and mark the parts that need to arrive first. Attach the full list in your email app.",
  ],
  [
    "How do I check availability and delivery time?",
    "Choose Availability Check on the contact page. Include the part reference, quantity and destination so the sourcing team can check current options for that order.",
  ],
];
export default function BuyerFaqSection() {
  const [open, setOpen] = useState(-1);
  return (
    <section className="wrap split pad faq">
      <div>
        <div className="tag">Buyer FAQ</div>
        <h2>Before you enquire</h2>
        <Link href="/contact" className="lineLink">
          Ask another question <ArrowUpRight />
        </Link>
      </div>
      <div>
        {questions.map(([q, a], i) => (
          <div className="answer" key={q}>
            <h3>
              <button
                aria-expanded={open === i}
                aria-controls={"answer-" + i}
                onClick={() => setOpen(i === open ? -1 : i)}
              >
                {q}
                <Plus />
              </button>
            </h3>
            <div className="fold" id={"answer-" + i} aria-hidden={open !== i}>
              <div>
                <p>{a}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
