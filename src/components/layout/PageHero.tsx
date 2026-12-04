import { BlurFade } from "@/components/magicui/blur-fade";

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
    <section className="page-hero">
      <div className="page-hero-grid" aria-hidden="true" />
      <div className="page-hero-glow" aria-hidden="true" />
      <div className="site-container page-hero-inner">
        <BlurFade inView delay={0} duration={0.4} direction="up">
          {eyebrow && <p className="page-hero-eyebrow">{eyebrow}</p>}
          <h1 className="page-hero-title">{title}</h1>
          {description && <p className="page-hero-description">{description}</p>}
        </BlurFade>
      </div>
    </section>
  );
}
