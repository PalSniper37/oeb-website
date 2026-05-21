const navigateLinks = [
  { label: "Our Story", href: "https://oneearthbeyond.com/our-story.html" },
  { label: "ESG", href: "https://oneearthbeyond.com/esg.html" },
  { label: "Contact Us", href: "https://oneearthbeyond.com/contact.html" }
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-top">
        <div className="site-footer-brand">
          <p className="site-footer-name">One Earth Beyond</p>
          <p className="site-footer-tagline">
            Building ventures that prove sustainability and success are not just compatible,
            they are inseparable.
          </p>
        </div>

        <nav aria-label="One Earth Beyond" className="site-footer-nav">
          <p className="site-footer-nav-title">Navigate</p>
          <ul>
            {navigateLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} rel="noopener noreferrer" target="_blank">
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="https://oneearthbeyond.com/careers.html"
                rel="noopener noreferrer"
                target="_blank"
              >
                Careers
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <div className="site-footer-legal">
        <p className="site-footer-copyright">© 2025 One Earth Beyond. All rights reserved.</p>
        <p className="site-footer-motto">Making Sustainability Accessible.</p>
      </div>
    </footer>
  );
}
