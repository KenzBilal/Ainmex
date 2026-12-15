import Image from "next/image";
import { Suspense } from "react";
import { Mail, MessageCircle, Phone, MapPin } from "lucide-react";
import { email, maps, whatsapp } from "@/lib/links";
import ContactForm from "./ContactForm";
export const metadata = {
  title: "Contact & quotes",
  alternates: { canonical: "/contact" },
  description:
    "Prepare an industrial sourcing enquiry or contact AINMEX in Dubai by email, phone or WhatsApp.",
};
export default function ContactPage() {
  return (
    <section className="wrap pad contact">
      <div>
        <div className="tag">Contact AINMEX</div>
        <h1>
          Talk to our Dubai team<em>.</em>
        </h1>
        <p>
          Request a quote, check a part or discuss your project with the
          sourcing team.
        </p>
        <div className="contacts">
          <a href={"mailto:" + email}>
            <Mail />
            {email}
          </a>
          <a href="tel:+971509232916">
            <Phone />
            +971 50 923 2916
          </a>
          <a href={whatsapp}>
            <MessageCircle />
            Chat on WhatsApp
          </a>
          <a href={maps}>
            <MapPin />
            FZ LLC, Union Co-op, 1st Floor
            <br />
            Al Twar 1, Dubai, UAE
          </a>
          <div className="deskPhoto">
            <Image
              src="/hero-port.jpg"
              alt="Shipping terminal at sunset"
              fill
              sizes="40vw"
            />
          </div>
        </div>
      </div>
      <div id="enquiry" className="formBox">
        <h2>Prepare an enquiry</h2>
        <p>
          Review your draft here, then send it from your email app or WhatsApp.
          Nothing is sent automatically.
        </p>
        <Suspense fallback={<p>Loading draft…</p>}>
          <ContactForm />
        </Suspense>
      </div>
    </section>
  );
}
