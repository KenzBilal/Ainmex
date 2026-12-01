import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

export default function Hero() {
  return (
    <section className="buyer-hero" aria-labelledby="buyer-hero-title">
      <div className="site-container buyer-hero-inner">
        <div className="buyer-hero-copy">
          <p className="buyer-hero-eyebrow">Industrial supply · Dubai, UAE</p>
          <h1 id="buyer-hero-title">
            Source industrial equipment with <span>more clarity.</span>
          </h1>
          <p className="buyer-hero-description">
            Find electrical, mechanical, automation, construction, oil and gas, and safety supplies through one straightforward enquiry.
          </p>
          <div className="buyer-hero-actions">
            <Link href="/contact" className="btn-blue">
              Request a quote <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link href="/products" className="buyer-hero-secondary">
              Browse product categories
            </Link>
          </div>
          <ul className="buyer-hero-points" aria-label="Enquiry information">
            <li><Check size={15} aria-hidden="true" /> Share a part number or specification</li>
            <li><Check size={15} aria-hidden="true" /> Tell us quantity and delivery location</li>
          </ul>
        </div>
        <div className="buyer-hero-image">
          <Image
            src="/hero-refinery.jpg"
            alt="Industrial refinery at dusk"
            fill
            priority
            sizes="(max-width: 760px) 100vw, 52vw"
            style={{ objectFit: "cover", objectPosition: "center" }}
          />
          <div className="buyer-hero-image-label">
            <span>AINMEX</span>
            <span>Industrial sourcing · UAE</span>
          </div>
        </div>
      </div>
    </section>
  );
}
