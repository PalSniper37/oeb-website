import { render, screen } from "@testing-library/react";
import { SiteFooter } from "@/components/site-footer";

describe("SiteFooter", () => {
  it("renders the brand name", () => {
    render(<SiteFooter />);
    expect(screen.getByText("One Earth Beyond")).toBeInTheDocument();
  });

  it("renders the tagline", () => {
    render(<SiteFooter />);
    expect(
      screen.getByText(/sustainability and success are not just compatible/i)
    ).toBeInTheDocument();
  });

  it("renders navigation links", () => {
    render(<SiteFooter />);
    const links = screen.getAllByRole("link");
    const hrefs = links.map((link) => link.getAttribute("href"));

    expect(hrefs).toContain("https://oneearthbeyond.com/our-story.html");
    expect(hrefs).toContain("https://oneearthbeyond.com/esg.html");
    expect(hrefs).toContain("https://oneearthbeyond.com/contact.html");
    expect(hrefs).toContain("https://oneearthbeyond.com/careers.html");
  });

  it("opens external links in a new tab", () => {
    render(<SiteFooter />);
    const links = screen.getAllByRole("link");
    for (const link of links) {
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", expect.stringContaining("noopener"));
    }
  });

  it("renders the copyright text", () => {
    render(<SiteFooter />);
    expect(screen.getByText(/2025 One Earth Beyond/)).toBeInTheDocument();
  });

  it("renders the motto", () => {
    render(<SiteFooter />);
    expect(screen.getByText("Making Sustainability Accessible.")).toBeInTheDocument();
  });
});
