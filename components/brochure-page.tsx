"use client";

import { useState } from "react";

type Step = "details" | "verify" | "ready";

const NAV_LINKS = [
  { href: "/#performance", label: "Performance" },
  { href: "/products", label: "Products" },
  { href: "/thermoforming", label: "Thermoforming" },
  { href: "/#applications", label: "Applications" },
  { href: "/#planner", label: "Planner" },
  { href: "/#contact", label: "Contact" },
  { href: "/about", label: "About us" }
];

export function BrochurePage() {
  const [step, setStep] = useState<Step>("details");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [devCode, setDevCode] = useState<string | null>(null);

  async function requestCode(event?: React.FormEvent) {
    event?.preventDefault();
    setError(null);
    setNotice(null);
    setLoading(true);
    try {
      const res = await fetch("/api/brochure/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, company })
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error ?? "Something went wrong.");
      }
      setStep("verify");
      setDevCode(data.devCode ?? null);
      setNotice(
        data.delivered
          ? `We sent a 6-digit code to ${email}.`
          : "Email sending isn't configured yet — use the code shown below to continue."
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  async function verifyCode(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/brochure/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code })
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error ?? "Verification failed.");
      }
      setStep("ready");
      setNotice(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Verification failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="materials-site brochure-site">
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
          {NAV_LINKS.map((link) => (
            <a href={link.href} key={link.label}>
              {link.label}
            </a>
          ))}
        </div>
      </nav>

      <section className="brochure-hero">
        <div className="brochure-intro">
          <p className="materials-eyebrow">Resource library</p>
          <h1>Get the NFC board brochure</h1>
          <p>
            The full <strong>One Earth Living</strong> NFC board brochure covers the Neo,
            Create, and Build ranges, technical specifications, finishes, and real-world
            applications. Verify your email and the PDF is yours to download.
          </p>
          <ul className="brochure-points">
            <li>Complete range and thickness guide</li>
            <li>Performance, fire, and moisture data</li>
            <li>Interior, exterior, and surface applications</li>
          </ul>
        </div>

        <div className="brochure-card">
          {step === "details" && (
            <form className="brochure-form" onSubmit={requestCode}>
              <div className="brochure-step-label">Step 1 of 2 · Your details</div>
              <label>
                Full name
                <input
                  autoComplete="name"
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  required
                  type="text"
                  value={name}
                />
              </label>
              <label>
                Work email
                <input
                  autoComplete="email"
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  required
                  type="email"
                  value={email}
                />
              </label>
              <label>
                Company name
                <input
                  autoComplete="organization"
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Your company"
                  required
                  type="text"
                  value={company}
                />
              </label>
              {error && <p className="brochure-error">{error}</p>}
              <button className="materials-button primary" disabled={loading} type="submit">
                {loading ? "Sending code…" : "Send verification code"}
              </button>
              <p className="brochure-fineprint">
                We use your details only to share the brochure and follow up about NFC board.
              </p>
            </form>
          )}

          {step === "verify" && (
            <form className="brochure-form" onSubmit={verifyCode}>
              <div className="brochure-step-label">Step 2 of 2 · Verify email</div>
              {notice && <p className="brochure-notice">{notice}</p>}
              {devCode && (
                <p className="brochure-devcode">
                  Dev code: <strong>{devCode}</strong>
                </p>
              )}
              <label>
                6-digit code
                <input
                  autoComplete="one-time-code"
                  inputMode="numeric"
                  maxLength={6}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
                  placeholder="000000"
                  required
                  value={code}
                />
              </label>
              {error && <p className="brochure-error">{error}</p>}
              <button className="materials-button primary" disabled={loading} type="submit">
                {loading ? "Verifying…" : "Verify and continue"}
              </button>
              <button
                className="brochure-link-button"
                disabled={loading}
                onClick={() => requestCode()}
                type="button"
              >
                Resend code
              </button>
            </form>
          )}

          {step === "ready" && (
            <div className="brochure-form brochure-ready">
              <div className="brochure-success-mark" aria-hidden="true">
                ✓
              </div>
              <h2>You&apos;re verified</h2>
              <p>Your brochure is ready to download.</p>
              <a className="materials-button primary" href="/api/brochure/download">
                Download brochure (PDF)
              </a>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
