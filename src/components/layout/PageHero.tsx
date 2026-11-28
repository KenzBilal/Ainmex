export default function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <section
      className="page-hero"
      style={{
        padding: "72px 0 60px",
        background: "var(--brand-dark)",
      }}
    >
      <div className="site-container page-hero-inner">
        {eyebrow && (
          <p
            style={{
              fontSize: "0.75rem",
              fontWeight: 700,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.45)",
              marginBottom: 12,
            }}
          >
            {eyebrow}
          </p>
        )}
        <h1
          style={{
            fontFamily: "Manrope, system-ui, sans-serif",
            fontSize: "clamp(1.875rem, 4vw, 3rem)",
            fontWeight: 800,
            color: "white",
            letterSpacing: "-0.025em",
            lineHeight: 1.1,
            maxWidth: 620,
            marginBottom: description ? 16 : 0,
          }}
        >
          {title}
        </h1>
        {description && (
          <p
            style={{
              fontSize: "0.9375rem",
              color: "rgba(255,255,255,0.6)",
              maxWidth: 580,
              lineHeight: 1.65,
            }}
          >
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
