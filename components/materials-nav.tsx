import Link from "next/link";

const navLinks = [
  { label: "Performance", href: "/#performance" },
  { label: "Products", href: "/products" },
  { label: "Thermoforming", href: "/thermoforming" },
  { label: "Applications", href: "/#applications" },
  { label: "Planner", href: "/#planner" },
  { label: "Contact", href: "/#contact" },
  { label: "About us", href: "/about" }
];

export function MaterialsNav({ scrolled = true }: { scrolled?: boolean }) {
  return (
    <nav className={`materials-nav${scrolled ? " is-scrolled" : ""}`}>
      <Link className="materials-brand" href="/" aria-label="One Earth Living home">
        <img
          alt="One Earth Living logo"
          className="materials-brand-logo"
          src="/brand/one-earth-living-logo.png"
        />
        <span>ONE EARTH LIVING</span>
      </Link>
      <div>
        {navLinks.map((link) => (
          <Link href={link.href} key={link.href}>
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
