import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | One Earth Living",
  description: "One Earth Living — sustainable NFC board materials for responsible building."
};

export default function AboutPage() {
  return (
    <main className="materials-site about-site">
      <nav className="materials-nav is-scrolled">
        <a className="materials-brand" href="/" aria-label="One Earth Living home">
          <img
            alt="One Earth Living logo"
            className="materials-brand-logo"
            src="/brand/one-earth-living-logo.png"
          />
          <span>ONE EARTH LIVING</span>
        </a>
        <div>
          <a href="/#performance">Performance</a>
          <a href="/products">Products</a>
          <a href="/thermoforming">Thermoforming</a>
          <a href="/#applications">Applications</a>
          <a href="/#planner">Planner</a>
          <a href="/#contact">Contact</a>
          <a href="/about">About us</a>
          <a className="materials-nav-cta" href="/brochure">Get brochure</a>
        </div>
      </nav>

      <section className="about-hero">
        <p className="materials-eyebrow">About us</p>
        <h1>One Earth Living</h1>
        <p>
          One Earth Living exists to help architects, designers, builders, and homeowners
          discover durable <strong>NFC board</strong> solutions for responsible interiors and
          exteriors.
        </p>
      </section>

      <section className="oeb-callout" aria-label="One Earth Beyond">
        <blockquote className="oeb-callout-quote">
          Making sustainability more accessible through better material choices.
        </blockquote>
        <a
          className="oeb-callout-link"
          href="https://www.oneearthbeyond.com"
          rel="noopener noreferrer"
          target="_blank"
        >
          <img
            alt="One Earth Beyond — Making Sustainability Accessible"
            src="/brand/one-earth-beyond.png"
          />
          <span className="oeb-callout-overlay">Visit the corporate website</span>
        </a>
      </section>
    </main>
  );
}
