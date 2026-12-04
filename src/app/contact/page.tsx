import type { Metadata } from "next";
import { Suspense } from "react";
import ContactForm, { ContactFormShell } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact AINMEX for industrial supply enquiries, catalog requests, or technical sourcing support.",
};

export default function ContactPage() {
  return (
    <Suspense fallback={<ContactFormShell />}>
      <ContactForm />
    </Suspense>
  );
}
