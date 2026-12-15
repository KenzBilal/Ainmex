"use client";
import { useState, useEffect } from "react";
import { MapPin, Map as MapIcon } from "lucide-react";
import { mapQuery } from "@/lib/links";
const format = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Dubai",
  hour: "2-digit",
  minute: "2-digit",
});
export default function OfficeMap() {
  const [show, set] = useState(false);
  const [time, update] = useState("");
  useEffect(() => {
    const tick = () => update(format.format(new Date()));
    const start = requestAnimationFrame(tick);
    const timer = setInterval(tick, 15000);
    return () => {
      cancelAnimationFrame(start);
      clearInterval(timer);
    };
  }, []);
  if (show)
    return (
      <iframe
        src={"https://www.google.com/maps?q=" + mapQuery + "&output=embed"}
        title="Union Co-op in Al Twar 1, Dubai"
        referrerPolicy="no-referrer-when-downgrade"
      />
    );
  return (
    <div className="dubai ink">
      <svg
        viewBox="0 0 560 260"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      >
        <path d="M0 241H26v-61h15v61h8v-78h4v-14h11v14h5v78h13v-46h10V141l29-17v117h8v-52h24v52h10v-81h8v-26h5v-12h4v12h5v26h8v81h16v-69h20v69h21V133h8V97h7V68h6V39h5V5m0 34h6v39h5v34h6v41h6v88h18v-93h29v93h10v-69h27v69h8v-88l23-44 15 25v107h13v-65h22v65h15v-40h12v40h12v-79h18v79h40M0 249h560" />
        <path d="M267 240V110m7 130V67m7 173V108m7 132V130M99 151v90m8-91v91m7-95v95m212-78v78m10-78v78m66-10v-75l11-23v98m7-94v94M11 255h109m23 0h176m73 0h130" />
      </svg>
      <div>
        <div className="row">
          <MapPin size={18} />
          Al Twar 1 · Dubai
        </div>
        <strong>
          {time || "Dubai"} <small>GST</small>
        </strong>
        <button className="btn small" onClick={() => set(true)}>
          <MapIcon />
          Load Google map
        </button>
      </div>
    </div>
  );
}
