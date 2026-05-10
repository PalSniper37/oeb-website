import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | One Earth Materials",
  description: "Meet the founders behind One Earth Materials."
};

const team = [
  {
    name: "Anjali Garad",
    role: "Founder",
    image: "/team/anjali-garad.png",
    bio: "Anjali leads the vision for making sustainable materials easier to understand, specify, and adopt."
  },
  {
    name: "Gaurav Palkhade",
    role: "Co-founder, CTO",
    image: "/team/gaurav-palkhade.png",
    bio: "Gaurav leads the technology and digital experience for presenting NFC board solutions clearly."
  }
];

export default function AboutPage() {
  return (
    <main className="materials-site about-site">
      <nav className="materials-nav">
        <a className="materials-brand" href="/" aria-label="One Earth Materials home">
          <img
            alt="One Earth Materials logo"
            className="materials-brand-logo"
            src="/brand/one-earth-beyond-logo.png"
          />
          <span>One Earth Materials</span>
        </a>
        <div>
          <a href="/#performance">Performance</a>
          <a href="/products">Products</a>
          <a href="/#applications">Applications</a>
          <a href="/#planner">Planner</a>
          <a href="/about">About us</a>
        </div>
      </nav>

      <section className="about-hero">
        <p className="materials-eyebrow">About us</p>
        <h1>
          Making <strong>sustainability</strong> more accessible through better material
          choices.
        </h1>
        <p>
          One Earth Materials exists to help architects, designers, builders, and homeowners
          discover durable <strong>NFC board</strong> solutions for responsible interiors and
          exteriors.
        </p>
      </section>

      <section className="founder-grid" aria-label="Founders">
        {team.map((person) => (
          <article className="founder-card" key={person.name}>
            <img alt={person.name} src={person.image} />
            <div>
              <p className="materials-eyebrow">{person.role}</p>
              <h2>{person.name}</h2>
              <p>{person.bio}</p>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
