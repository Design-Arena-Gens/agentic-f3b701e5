import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero__grid">
        <div className="hero__content fade-up">
          <span className="hero__eyebrow">Affiliate Marketing, Refined</span>
          <h1>
            Scale predictable revenue with{" "}
            <span className="hero__highlight">elite affiliate partners</span>
          </h1>
          <p className="hero__description">
            We combine data-backed strategy, conversion-ready creative, and
            top-tier partner relationships to launch affiliate programs that
            outperform industry benchmarks.
          </p>
          <div className="hero__actions">
            <Link href="#contact" className="button hero__primary-cta">
              Schedule a Consultation
            </Link>
            <Link href="#case-studies" className="hero__secondary-cta">
              View case studies
            </Link>
          </div>
          <div className="hero__metrics">
            <div className="hero__metric-card fade-up fade-delay-1">
              <strong>3.4x</strong>
              <span>Average return on ad spend</span>
            </div>
            <div className="hero__metric-card fade-up fade-delay-2">
              <strong>72%</strong>
              <span>Increase in qualified leads</span>
            </div>
            <div className="hero__metric-card fade-up fade-delay-3">
              <strong>150+</strong>
              <span>Trusted publisher partners</span>
            </div>
          </div>
        </div>
        <div className="hero__visual fade-up fade-delay-1">
          <div className="hero__image-wrapper">
            <Image
              src="https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1200&q=80"
              alt="Team collaborating in modern office"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 45vw"
            />
          </div>
          <div className="hero__badge fade-up fade-delay-2">
            <span className="hero__badge-label">Featured partner</span>
            <span className="hero__badge-value">Vercel Marketplace Awards</span>
          </div>
        </div>
      </div>
    </section>
  );
}
