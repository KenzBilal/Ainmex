import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import PageHero, { Location, SectionTitle } from "@/components/layout/PageHero";
import { brands } from "@/data/brands";
import { categories } from "@/data/categories";
import { industries } from "@/data/industries";
import { number } from "@/lib/links";
export const metadata = {
  title: "About AINMEX",
  description:
    "Meet the independent industrial equipment sourcing company in Al Twar, Dubai.",
  alternates: { canonical: "/about" },
};
const figures = [
  { n: categories.length, label: "Product categories", href: "/products" },
  { n: industries.length, label: "Industry sectors", href: "/industries" },
  {
    n: brands.length,
    label: "Listed manufacturers",
    href: "/products#brands-directory",
  },
];
export default function About() {
  return (
    <>
      <PageHero
        label="Al Twar · Dubai, UAE"
        title="About AINMEX"
        description="An independent industrial supply company in Dubai, helping maintenance teams, contractors and procurement departments source equipment and spare parts."
        photo="/home/ainmex-building.jpg"
      />
      <section className="wrap pad">
        <div className="split profile">
          <div>
            <Image
              src="/hero-control-room.jpg"
              fill
              sizes="(max-width:760px) 100vw,45vw"
              alt="Industrial automation equipment in a control room"
            />
          </div>
          <div>
            <div className="tag">Our purpose</div>
            <h2>
              Connecting industries without limits<em>.</em>
            </h2>
            <p>
              When a production line stops, a replacement needs to fit the
              equipment already on site. On a new project, several suppliers’
              lead times may need to align with one installation date.
            </p>
            <p>
              AINMEX brings those requirements to one point of contact in Al
              Twar. We work from part references, drawings and project lists to
              help you compare options and organise supply.
            </p>
            <Link className="lineLink" href="/services">
              How sourcing works <ArrowUpRight />
            </Link>
          </div>
        </div>
        <div className="figures">
          {figures.map((f) => (
            <Link key={f.label} href={f.href}>
              <strong>{number(f.n)}</strong>
              {f.label}
              <ArrowUpRight />
            </Link>
          ))}
        </div>
      </section>
      <section className="ink">
        <div className="wrap pad">
          <SectionTitle label="Working together" title="Our commitments" />
          <div className="commitments">
            <div>
              <span>01</span>
              <h3>Accuracy</h3>
              <p>
                Start with the exact model and revision. Make any differences
                clear before proposing a substitute.
              </p>
            </div>
            <div>
              <span>02</span>
              <h3>Transparency</h3>
              <p>
                Separate estimates from confirmed terms so your team can plan
                around availability and cost.
              </p>
            </div>
            <div>
              <span>03</span>
              <h3>Partnership</h3>
              <p>
                Understand the equipment and deadlines behind each request, from
                one spare to an ongoing supply programme.
              </p>
            </div>
          </div>
        </div>
      </section>
      <Location />
    </>
  );
}
