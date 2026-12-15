import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { maps, mapQuery } from "@/lib/links";
export default function PageHero({
  label,
  title,
  description,
  photo,
}: {
  label: string;
  title: string;
  description: string;
  photo: string;
}) {
  return (
    <section className="ink intro">
      <Image
        fill
        src={photo}
        alt=""
        sizes="(max-width: 760px) 100vw,60vw"
        preload
      />
      <div className="wrap">
        <div className="enter">
          <div className="tag">{label}</div>
          <h1>
            {title}
            <em>.</em>
          </h1>
          <p>{description}</p>
        </div>
      </div>
    </section>
  );
}
export function Location() {
  return (
    <section className="tint">
      <div className="wrap location split pad">
        <div>
          <div className="tag">Dubai office</div>
          <h2>Visit AINMEX</h2>
          <p>
            FZ LLC, Union Co-op, 1st Floor
            <br />
            Al Twar 1, Dubai, United Arab Emirates
          </p>
          <a
            href={maps}
            className="lineLink"
            target="_blank"
            rel="noopener noreferrer"
          >
            Get directions <ArrowUpRight />
          </a>
        </div>
        <iframe
          src={"https://www.google.com/maps?q=" + mapQuery + "&output=embed"}
          title="Union Co-op in Al Twar 1, Dubai"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}
export function SectionTitle({
  label,
  title,
  href,
  action,
}: {
  label: string;
  title: string;
  href?: string;
  action?: string;
}) {
  return (
    <div className="row spread sectionHead">
      <div>
        <div className="tag">{label}</div>
        <h2>{title}</h2>
      </div>
      {href && (
        <Link href={href} className="lineLink">
          {action}
          <ArrowUpRight />
        </Link>
      )}
    </div>
  );
}
