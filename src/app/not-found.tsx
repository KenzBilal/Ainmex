import Link from "next/link";
export default function NotFound() {
  return (
    <section className="wrap pad">
      <span className="tag">Error 404</span>
      <h1>Page not found.</h1>
      <p>Try a product category or search by manufacturer.</p>
      <Link className="btn" href="/products">
        Explore the catalogue
      </Link>
    </section>
  );
}
