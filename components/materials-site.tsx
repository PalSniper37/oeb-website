"use client";

import { useMemo, useState } from "react";

type RangeKey = "neo" | "create" | "build";
type ApplicationKey = "interiors" | "exteriors" | "surfaces" | "production";

const performance = [
  {
    label: "Sustainable material",
    detail:
      "With plywood sourcing often being unpredictable, NFC board presents a stable and superior option. It is a practical solution for those seeking dependable quality in their materials.",
    image: "/materials/nfc-rice-husk-cross-section-to-board.png"
  },
  {
    label: "Fire Resistant",
    hideLabel: true,
    detail: "",
    image: "/materials/nfc-fire-resistant-repositioned.png"
  },
  {
    label: "Waterproof",
    detail:
      "One of NFC board's standout features is its waterproof nature, making it especially suitable for moisture-prone environments and diverse outdoor projects.",
    image: "/materials/nfc-water-droplets-wood.png"
  }
];

const featureCards = [
  {
    title: "No tree felling",
    text: "NFC board is built from agricultural husk and natural fibres, turning a common waste stream into durable panels."
  },
  {
    title: "Weather confident",
    text: "Designed for wet rooms, exterior decks, facades, pool zones, and demanding outdoor joinery."
  },
  {
    title: "Termite resistant",
    text: "The composite structure does not invite termite attack, reducing the need for repeated toxic treatment."
  },
  {
    title: "Design flexible",
    text: "Cut, drill, screw, route, print, laminate, paint, veneer, varnish, and thermoform with familiar workshop tools."
  }
];

const ranges: Record<
  RangeKey,
  {
    name: string;
    density: string;
    use: string;
    support: string;
    thickness: string;
  }
> = {
  neo: {
    name: "Neo",
    density: "625+ Kg/CBM",
    use: "Lightweight interior partitions, ceilings, shutters, display systems, and dry furniture.",
    support: "Use closer framing for large panels. Typical 12 mm grid guidance starts near 250 mm.",
    thickness: "6, 8, 12, 15/16, 18, 20, and 25 mm"
  },
  create: {
    name: "Create",
    density: "725+ Kg/CBM",
    use: "Cabinetry, wardrobes, wall panels, kitchens, bathrooms, and design-led interior buildouts.",
    support: "Balanced span performance for panels and shutters. Typical 12 mm grid guidance starts near 300 mm.",
    thickness: "6, 8, 12, 15/16, 18, 20, and 25 mm"
  },
  build: {
    name: "Build",
    density: "825+ Kg/CBM",
    use: "Exterior furniture, decks, pergolas, doors, pool areas, cladding, fences, and high exposure zones.",
    support: "Use for stronger, all-weather applications. Typical 12 mm grid guidance starts near 450 mm.",
    thickness: "8, 12, 15/16, 18, 20, 25, 28, and 30 mm"
  }
};

const applications: Record<
  ApplicationKey,
  {
    label: string;
    title: string;
    image: string;
    points: string[];
  }
> = {
  interiors: {
    label: "Interiors",
    title: "Healthy interiors for kitchens, baths, wardrobes, and cabinets",
    image: "/materials/moisture-ready-interior.jpeg",
    points: ["Moisture-ready bathrooms", "Cabinets and wardrobes", "Panels, partitions, and ceilings"]
  },
  exteriors: {
    label: "Exteriors",
    title: "Outdoor projects that handle water, sun, age, and everyday wear",
    image: "/materials/exterior-pool-deck.jpeg",
    points: ["Pool decks and terraces", "Outdoor furniture", "Pergolas, fences, and cladding"]
  },
  surfaces: {
    label: "Surfaces",
    title: "Machined, routed, printed, textured, and thermoformed surfaces",
    image: "/materials/textured-fluted-panel.jpeg",
    points: ["CNC routed jaali", "Fluted and textured panels", "Printable decorative finishes"]
  },
  production: {
    label: "Production",
    title: "Manufactured through controlled fibre, mineral, and polymer compounding",
    image: "/materials/manufacturing-campus.jpeg",
    points: ["Agricultural-husk sourcing", "Continuous extrusion", "Surface processing and finishing"]
  }
};

const gallery = [
  {
    src: "/materials/agri-field.jpeg",
    label: "Agricultural fibre story"
  },
  {
    src: "/materials/nfc-board-detail.jpeg",
    label: "Board workability"
  },
  {
    src: "/materials/routed-jaali-panel.jpeg",
    label: "CNC routing"
  },
  {
    src: "/materials/exterior-pergola.jpeg",
    label: "Exterior buildouts"
  }
];

export function MaterialsSite() {
  const [range, setRange] = useState<RangeKey>("create");
  const [application, setApplication] = useState<ApplicationKey>("exteriors");
  const [area, setArea] = useState(120);
  const [thickness, setThickness] = useState(18);

  const boardEstimate = useMemo(() => {
    const boardArea = 8 * 4;
    return Math.ceil(area / boardArea);
  }, [area]);

  const selectedRange = ranges[range];
  const selectedApplication = applications[application];

  return (
    <main className="materials-site">
      <nav className="materials-nav">
        <a className="materials-brand" href="/" aria-label="One Earth Living home">
          <img
            alt="One Earth Living logo"
            className="materials-brand-logo"
            src="/brand/one-earth-living-logo.png"
          />
          <span>One Earth Living</span>
        </a>
        <div>
          <a href="/#performance">Performance</a>
          <a href="/products">Products</a>
          <a href="/#applications">Applications</a>
          <a href="/#planner">Planner</a>
          <a href="/#contact">Contact</a>
          <a href="/about">About us</a>
        </div>
      </nav>

      <section className="materials-hero" id="materials-top">
        <div className="materials-hero-copy">
          <p className="materials-eyebrow">Sustainable building material</p>
          <h1>
            <strong>NFC board</strong> for spaces that refuse to choose between beauty and
            responsibility.
          </h1>
          <p>
            A natural fibre composite board made from agricultural husk, minerals, and
            engineered binders. It works like wood, handles demanding conditions, and gives
            architects a lower-waste alternative for interior and exterior projects rooted in{" "}
            <strong>sustainability</strong>.
          </p>
          <div className="materials-actions">
            <a className="materials-button primary" href="#planner">
              Plan a project
            </a>
            <a className="materials-button ghost" href="/products">
              Explore products
            </a>
          </div>
        </div>
      </section>

      <section className="materials-strip" id="performance">
        {performance.map((item) => (
          <article
            className={item.image ? "image-performance-card" : undefined}
            key={item.label}
            style={item.image ? { backgroundImage: `url(${item.image})` } : undefined}
          >
            {item.hideLabel ? null : <h2>{item.label}</h2>}
            {item.detail ? <p>{item.detail}</p> : null}
          </article>
        ))}
      </section>

      <section className="materials-section split">
        <div>
          <p className="materials-eyebrow">Why NFC board</p>
          <h2>Built for healthier, longer-lasting spaces.</h2>
          <p>
            The <strong>NFC board</strong> is described in the brochure as waterproof, termite proof, flame
            retardant, smoke suppressant, anti-bacterial, non-toxic, recyclable, and easy to
            machine. It can be used for furniture, kitchens, bathrooms, doors, frames, decks,
            fences, flutes, textured panels, and routed screens.
          </p>
        </div>
        <div className="feature-grid">
          {featureCards.map((feature) => (
            <article key={feature.title}>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="materials-section range-lab">
        <div className="section-kicker">
          <p className="materials-eyebrow">Interactive range selector</p>
          <h2>Choose the board family for the job.</h2>
        </div>
        <div className="range-controls" aria-label="Choose an NFC board range">
          {(Object.keys(ranges) as RangeKey[]).map((key) => (
            <button
              className={range === key ? "active" : ""}
              key={key}
              onClick={() => setRange(key)}
              type="button"
            >
              {ranges[key].name}
            </button>
          ))}
        </div>
        <article className="range-card">
          <div>
            <span>{selectedRange.density}</span>
            <h3>{selectedRange.name} range</h3>
          </div>
          <p>{selectedRange.use}</p>
          <p>{selectedRange.support}</p>
          <p className="range-detail">Thickness options: {selectedRange.thickness}</p>
        </article>
      </section>

      <section className="materials-section applications" id="applications">
        <div className="section-kicker">
          <p className="materials-eyebrow">Applications</p>
          <h2>One material system, many design routes.</h2>
        </div>
        <div className="application-layout">
          <div className="application-tabs">
            {(Object.keys(applications) as ApplicationKey[]).map((key) => (
              <button
                className={application === key ? "active" : ""}
                key={key}
                onClick={() => setApplication(key)}
                type="button"
              >
                {applications[key].label}
              </button>
            ))}
          </div>
          <article className="application-card">
            <img alt={selectedApplication.title} src={selectedApplication.image} />
            <div>
              <h3>{selectedApplication.title}</h3>
              <ul>
                {selectedApplication.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </section>

      <section className="materials-section gallery-section">
        <div className="section-kicker">
          <p className="materials-eyebrow">Brochure visuals</p>
          <h2>Texture, process, and project inspiration.</h2>
        </div>
        <div className="materials-gallery">
          {gallery.map((item) => (
            <figure key={item.src}>
              <img alt={item.label} src={item.src} />
              <figcaption>{item.label}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="materials-section planner" id="planner">
        <div>
          <p className="materials-eyebrow">Project planner</p>
          <h2>Estimate boards for an early conversation.</h2>
          <p>
            Standard boards are commonly listed as 8 ft x 4 ft. Use this quick calculator
            to estimate rough board count before wastage, cutting plans, and structural
            detailing.
          </p>
        </div>
        <div className="planner-card">
          <label>
            Project area in sq ft
            <input
              max={5000}
              min={16}
              onChange={(event) => setArea(Number(event.target.value))}
              type="range"
              value={area}
            />
            <span className="planner-value">{area} sq ft</span>
          </label>
          <label>
            Preferred thickness
            <select
              onChange={(event) => setThickness(Number(event.target.value))}
              value={thickness}
            >
              {[6, 8, 12, 16, 18, 20, 25, 30].map((option) => (
                <option key={option} value={option}>
                  {option} mm
                </option>
              ))}
            </select>
          </label>
          <div className="estimate">
            <span>{boardEstimate}</span>
            <p>
              approximate 8 ft x 4 ft boards at {thickness} mm, before wastage and site
              detailing.
            </p>
          </div>
        </div>
      </section>

      <section className="materials-section contact-section" id="contact">
        <div>
          <p className="materials-eyebrow">Contact us</p>
          <h2>Start a conversation about your next material specification.</h2>
          <p>
            Share your details and the One Earth Living team will follow up about{" "}
            <strong>NFC board</strong> options, availability, and project fit.
          </p>
        </div>
        <form
          action="https://formsubmit.co/anjali.garad@oneearthbeyond.com"
          className="contact-form"
          method="POST"
        >
          <input name="_subject" type="hidden" value="One Earth Living website enquiry" />
          <input name="_template" type="hidden" value="table" />
          <input name="_captcha" type="hidden" value="false" />
          <input name="_honey" style={{ display: "none" }} tabIndex={-1} />

          <label>
            Name
            <input name="Name" placeholder="Your full name" required type="text" />
          </label>
          <label>
            Contact Number
            <input name="Contact Number" placeholder="+44 7000 000000" type="tel" />
          </label>
          <label>
            Email Address
            <input name="Email Address" placeholder="you@example.com" required type="email" />
          </label>
          <label>
            Description
            <textarea
              name="Description"
              placeholder="Tell us about your project, product interest, or specification needs."
              rows={5}
            />
          </label>
          <button className="materials-button primary" type="submit">
            Submit
          </button>
        </form>
      </section>

      <section className="materials-cta">
        <p className="materials-eyebrow">One Earth Living</p>
        <h2>
          Specify <strong>NFC board</strong> for low-waste, high-performance interiors and
          exteriors.
        </h2>
        <a className="materials-button primary" href="#materials-top">
          Back to top
        </a>
      </section>
    </main>
  );
}
