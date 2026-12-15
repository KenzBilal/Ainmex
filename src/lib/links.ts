export const quote = "/contact?subject=Request%20a%20Quote";
export const whatsapp = "https://wa.me/971509232916";
export const email = "info@ainmex.com";
export const mapQuery = encodeURIComponent(
  "Union Co-op, Al Twar 1, Dubai, UAE",
);
export const maps =
  "https://www.google.com/maps/search/?api=1&query=" + mapQuery;
export const pages = [
  ["Home", "/"],
  ["About us", "/about"],
  ["Products", "/products"],
  ["Services", "/services"],
  ["Industries", "/industries"],
  ["Contact", "/contact"],
];
export function enquiry(params: Record<string, string>) {
  return (
    "/contact?" + new URLSearchParams({ subject: "Request a Quote", ...params })
  );
}
export function number(n: number) {
  return String(n).padStart(2, "0");
}
