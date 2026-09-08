"use client";

const thermoProcessRows = [
  { label: "Heating temperature", value: "140 – 170 degrees Celsius" },
  {
    label: "Heating time",
    value:
      "1–2 minutes/mm of board thickness (for example 18–36 minutes for an 18 mm board)"
  },
  { label: "Locking (desired shape) time", value: "5 minutes" },
  { label: "Cooling time", value: "1–2 minutes/mm of board thickness" }
] as const;

export function ThermoformingPage() {
  return (
    <main className="materials-site thermoforming-site">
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
          <a href="/thermoforming">Thermoforming</a>
          <a href="/#applications">Applications</a>
          <a href="/#planner">Planner</a>
          <a href="/#contact">Contact</a>
          <a href="/about">About us</a>
          <a className="materials-nav-cta" href="/brochure">Get brochure</a>
        </div>
      </nav>

      <section className="thermo-intro-full" aria-labelledby="thermoforming-heading">
        <div className="thermo-intro-inner">
          <p className="materials-eyebrow">Thermoforming</p>
          <h1 id="thermoforming-heading">Endless possibilities with thermoforming</h1>
          <p>
            Effortless thermoforming without any compromises on strength is a unique feature of{" "}
            <strong>NFC board</strong> by One Earth Living. The high content of natural fibres
            makes sure that the density and dimensional stability is uncompromised post
            thermoforming.
          </p>
        </div>
      </section>

      <section className="materials-section thermoforming-section">
        <img
          alt="Thermoformed NFC board furniture and lighting applications"
          className="thermo-hero-image"
          src="/materials/thermoforming-feature.png"
        />

        <div className="thermo-table-wrap">
          <table className="thermo-table">
            <tbody>
              {thermoProcessRows.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  <td>{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <aside className="thermo-note">
          <p className="thermo-note-label">Note</p>
          <ol>
            <li>The panel may shrink while heating and giving a shape.</li>
            <li>Suggested time may vary depending on the design.</li>
          </ol>
        </aside>
      </section>
    </main>
  );
}
