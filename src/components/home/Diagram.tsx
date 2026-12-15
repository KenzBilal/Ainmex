// Front elevations for the catalogue. All dimensions are illustrative.
function repeat(n: number, step: number, path: string) {
  return Array.from({ length: n }, (_, i) => (
    <path key={i} d={path} transform={"translate(" + i * step + " 0)"} />
  ));
}
const drawings: Record<string, React.ReactNode> = {
  "electrical-solutions": (
    <>
      {repeat(
        3,
        34,
        "M69 23h34v114H69z M69 42h34v77H69z M72 26h28v13H72z M72 122h28v12H72z M77 31h18m-18 97h18 M69 57h34 M69 105h34 M76 64h20v35H76z M80 68h12v22H80z M74 50h10",
      )}
      <path className="detail" d="M73 74h94v14H73z M77 78h86 M77 82h86" />
    </>
  ),
  "mechanical-components": (
    <>
      <path d="M45 83h32l22-13h42l22 13h32v38h-32l-22 14H99l-22-14H45z M43 71h12v62H43z M185 71h12v62h-12z M59 79h8v46h-8z M173 79h8v46h-8z M84 78v47 M156 78v47 M91 63h58v9H91z M94 63l12-25h28l12 25z M115 38V25h10v13 M100 39h40v-6h-40z" />
      <circle cx="120" cy="102" r="28" />
      <circle cx="120" cy="102" r="21" />
      <path d="M120 75v54m-26-27h52 M105 58h30l-6-15h-18z" />
      <path className="detail" d="M76 17h88v8H76z M80 20h80" />
    </>
  ),
  "automation-control": (
    <>
      <path d="M28 36h184v88H28z M32 40h56v80H32z M32 93h56 M38 48h44v35H38z M41 100h19v13H41z M66 100h14v13H66z M17 73h11v14H17z M212 73h11v14h-11z" />
      {repeat(
        6,
        20,
        "M92 36v88 M95 42h14v17H95z M96 68h12v49H96z M99 74h6m-6 6h6m-6 6h6m-6 6h6m-6 6h6m-6 6h6m-6 6h6",
      )}
      <path className="detail" d="M44 54h32v15H44z M44 76h9m4 0h8" />
      {repeat(6, 20, "M99 48h6m-6 5h6")}
    </>
  ),
  construction: (
    <>
      <path d="M36 96l6-9 13-9 14-35 30-19h45l28 22 15 36 18 10v12H36z M42 88l138-3 M68 80l10-30 20-16 M108 24l4 55h17l5-55 M149 36l14 15 12 29 M48 108l20 17h94l23-17 M66 107l13 10h74l11-10 M59 104v10M181 104v8" />
      <path
        className="detail"
        d="M80 62h20v5H80z M140 62h19v5h-19z M42 96h157"
      />
    </>
  ),
  "oil-gas": (
    <>
      <path d="M76 35q0-18 44-18t44 18v90q0 18-44 18t-44-18z M76 35c0 22 88 22 88 0 M76 43c0 22 88 22 88 0 M76 118c0 22 88 22 88 0 M76 110c0 22 88 22 88 0" />
      <ellipse cx="120" cy="33" rx="25" ry="9" />
      <ellipse className="detail" cx="120" cy="33" rx="13" ry="5" />
      {repeat(13, 6, "M84 57v56")}
    </>
  ),
  "fire-safety": (
    <>
      <path d="M97 123V67q0-14 17-18V34h15v15q17 4 17 18v56l-4 14h-41z M97 70h49v48H97z M101 126h41 M109 40h25v8h-25z M112 33l-9-12 54-5v5l-29 8 33 3v5h-33 M108 30Q79 22 80 64v19h6V62q0-32 22-26 M77 83h12l4 36H73z" />
      <circle cx="121" cy="32" r="9" />
      <path d="M121 32l4-4" />
      <path className="detail" d="M103 76h37v24h-37z M108 106h27m-27 5h18" />
    </>
  ),
};
export default function Diagram({ slug }: { slug: string }) {
  return (
    <svg
      className="diagram"
      viewBox="0 0 240 160"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    >
      <g strokeWidth=".6" opacity=".5">
        <path
          d="M12 10v140m216 0V10M6 17h228M6 143h228"
          strokeDasharray="4 3"
        />
        <path d="M8 21l8-8m208 8 8-8 M8 147l8-8m208 8 8-8" />
      </g>
      {drawings[slug]}
    </svg>
  );
}
