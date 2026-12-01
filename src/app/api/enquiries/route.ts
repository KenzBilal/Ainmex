import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";

const allowedSubjects = new Set([
  "Catalog Enquiry",
  "Request a Quote",
  "Availability Check",
  "Technical Information",
  "General Enquiry",
]);

function textField(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().replace(/\s+/g, " ").slice(0, maxLength) : "";
}

function invalidRequest(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) {
    return invalidRequest("This enquiry could not be verified. Please refresh the page and try again.", 403);
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 12_000) return invalidRequest("Your enquiry is too large. Please shorten your message.", 413);
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return invalidRequest("Please submit the enquiry using the website form.", 415);
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return invalidRequest("Please check the enquiry details and try again.");
  }

  if (!payload || typeof payload !== "object") return invalidRequest("Please check the enquiry details and try again.");
  const fields = payload as Record<string, unknown>;
  if (typeof fields.website === "string" && fields.website.trim()) {
    return NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  }
  const name = textField(fields.name, 100);
  const company = textField(fields.company, 120);
  const email = textField(fields.email, 254).toLowerCase();
  const phone = textField(fields.phone, 40);
  const requestedSubject = textField(fields.subject, 60);
  const subject = allowedSubjects.has(requestedSubject) ? requestedSubject : "General Enquiry";
  const message = typeof fields.message === "string" ? fields.message.trim().slice(0, 5_000) : "";

  if (name.length < 2) return invalidRequest("Please enter your name.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return invalidRequest("Please enter a valid email address.");
  if (message.length < 10) return invalidRequest("Please add a few details about your requirement.");
  if (typeof fields.message === "string" && fields.message.length > 5_000) {
    return invalidRequest("Your message is too long. Please keep it under 5,000 characters.");
  }

  const apiKey = process.env.RESEND_API_KEY;
  const sendingDomain = process.env.RESEND_EMAIL_DOMAIN;
  if (!apiKey || !sendingDomain || !/^[a-zA-Z0-9.-]+$/.test(sendingDomain)) {
    return invalidRequest("Enquiry email is temporarily unavailable. Please email info@ainmex.com.", 503);
  }

  const emailBody = [
    "A new enquiry was submitted through ainmex.com.",
    "",
    `Name: ${name}`,
    `Company: ${company || "Not provided"}`,
    `Email: ${email}`,
    `Phone / WhatsApp: ${phone || "Not provided"}`,
    `Enquiry type: ${subject}`,
    "",
    "Requirement:",
    message,
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": randomUUID(),
      },
      body: JSON.stringify({
        from: `AINMEX Website <website@${sendingDomain}>`,
        to: ["info@ainmex.com"],
        reply_to: email,
        subject: `Website enquiry: ${subject}`,
        text: emailBody,
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      console.error("[enquiries] Email provider rejected the request", response.status);
      return invalidRequest("We couldn’t send your enquiry right now. Please try again or email info@ainmex.com.", 502);
    }

    return NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return invalidRequest("We couldn’t send your enquiry right now. Please try again or email info@ainmex.com.", 503);
  }
}
