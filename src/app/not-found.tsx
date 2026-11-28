import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div
      style={{
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "0 24px",
        background: "var(--bg)",
      }}
    >
      <p
        style={{
          fontFamily: "Manrope, system-ui, sans-serif",
          fontSize: "7rem",
          fontWeight: 800,
          color: "var(--border-2)",
          lineHeight: 1,
          marginBottom: 8,
          letterSpacing: "-0.04em",
        }}
      >
        404
      </p>
      <h1
        style={{
          fontFamily: "Manrope, system-ui, sans-serif",
          fontSize: "1.5rem",
          fontWeight: 800,
          color: "var(--text-1)",
          marginBottom: 10,
        }}
      >
        Page not found
      </h1>
      <p style={{ fontSize: "0.9375rem", color: "var(--text-3)", maxWidth: 360, lineHeight: 1.6, marginBottom: 32 }}>
        The page you are looking for does not exist or has been moved.
      </p>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
        <Link href="/" className="btn-blue">
          <ArrowLeft size={15} /> Back to Home
        </Link>
        <Link href="/products" className="btn-outline-white">
          Browse Products
        </Link>
      </div>
    </div>
  );
}
