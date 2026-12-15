import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { brands } from "@/data/brands";
import { enquiry } from "@/lib/links";
export default function BrandsStrip() {
  return (
    <section className="strip" aria-label="Featured manufacturers">
      <div className="wrap">
        <Link href="/products#brands-directory" className="directory">
          All {brands.length} manufacturers <ArrowUpRight size={17} />
        </Link>
        <div className="marks">
          {[
            "Siemens",
            "ABB",
            "Schneider Electric",
            "Omron",
            "Danfoss",
            "Festo",
          ].map((name) => (
            <Link key={name} href={enquiry({ brand: name })} data-brand={name}>
              {name === "Schneider Electric" ? (
                <>
                  Schneider <small>Electric</small>
                </>
              ) : (
                name
              )}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
