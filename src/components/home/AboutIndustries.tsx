import Link from "next/link";
import Image from "next/image";
import { industries } from "@/data/industries";
import { ArrowUpRight, ArrowRight } from "lucide-react";
export default function AboutIndustries() {
  return (
    <section className="ink">
      <div className="wrap pad split sectors">
        <div>
          <div className="tag">Industries</div>
          <h2>Supply by sector</h2>
          <p>
            From pump stations to production lines, explore what to specify for
            your operating environment.
          </p>
          <Link href="/industries" className="lineLink">
            Explore all industries <ArrowRight />
          </Link>
          <div className="sectorPhoto">
            <Image
              src="/hero-control-room.jpg"
              fill
              sizes="(max-width:760px) 100vw, 42vw"
              alt="Rows of industrial control cabinets"
            />
          </div>
        </div>
        <div>
          {industries.map((i) => (
            <Link key={i.slug} href={"/industries#" + i.slug}>
              <small>{i.id.slice(-2)}</small>
              {i.name}
              <ArrowUpRight />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
