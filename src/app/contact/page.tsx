import type { Metadata } from "next";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact AINMEX for industrial supply enquiries, catalog requests, or technical sourcing support.",
};

export default function ContactPage() {
  return <ContactForm />;
}
