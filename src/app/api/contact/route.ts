import { NextResponse } from "next/server";

const allowedSubjects = new Set([
  "Product Enquiry",
  "Request a Quote",
  "Availability Check",
  "Technical Information",
  "General Enquiry",
]);

function readString(value: unknown, maxLength: number): string | null {
  if (typeof value !== "string") return null;
  const normalized = value.trim();
  return normalized.length <= maxLength ? normalized : null;
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  let isSameOrigin = false;
  try {
    isSameOrigin = Boolean(origin && new URL(origin).origin === new URL(request.url).origin);
  } catch {
    isSameOrigin = false;
  }
  if (!isSameOrigin) {
    return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 12_000) {
    return NextResponse.json({ error: "Request is too large." }, { status: 413 });
  }

  let body: unknown;
  try {
    const rawBody = await request.text();
    if (new TextEncoder().encode(rawBody).byteLength > 12_000) {
      return NextResponse.json({ error: "Request is too large." }, { status: 413 });
    }
    body = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const data = body as Record<string, unknown>;
  const name = readString(data.name, 120);
  const company = readString(data.company ?? "", 160);
  const email = readString(data.email, 254);
  const phone = readString(data.phone ?? "", 40);
  const subjectValue = readString(data.subject ?? "", 60);
  const subject = subjectValue || "General Enquiry";
  const message = readString(data.message, 5000);
  const website = readString(data.website ?? "", 500);

  if (website) return NextResponse.json({ ok: true });

  if (
    !name ||
    !email ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !message ||
    !subject ||
    !allowedSubjects.has(subject) ||
    company === null ||
    phone === null
  ) {
    return NextResponse.json({ error: "Please check the required enquiry fields." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const emailDomain = process.env.RESEND_EMAIL_DOMAIN?.trim().toLowerCase();
  if (!apiKey || !emailDomain || !/^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,}$/i.test(emailDomain)) {
    console.error("Contact email delivery is not configured.");
    return NextResponse.json({ error: "Enquiry delivery is temporarily unavailable. Please email info@ainmex.com." }, { status: 503 });
  }

  const text = [
    "New enquiry from the AINMEX website",
    "",
    `Name: ${name}`,
    `Company: ${company || "Not provided"}`,
    `Email: ${email}`,
    `Phone / WhatsApp: ${phone || "Not provided"}`,
    `Subject: ${subject}`,
    "",
    "Message:",
    message,
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: `AINMEX Website <website@${emailDomain}>`,
        to: ["info@ainmex.com"],
        reply_to: email,
        subject: `AINMEX website enquiry: ${subject}`,
        text,
      }),
    });

    if (!response.ok) {
      console.error("Resend rejected contact enquiry with status:", response.status);
      return NextResponse.json({ error: "Enquiry delivery is temporarily unavailable. Please email info@ainmex.com." }, { status: 502 });
    }
  } catch {
    console.error("Contact enquiry delivery request failed.");
    return NextResponse.json({ error: "Enquiry delivery is temporarily unavailable. Please email info@ainmex.com." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
