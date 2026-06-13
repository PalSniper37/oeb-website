import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MaterialsSite } from "@/components/materials-site";

describe("MaterialsSite", () => {
  it("renders the hero heading", () => {
    render(<MaterialsSite />);
    expect(screen.getByText("Natural Fibre Composite Board")).toBeInTheDocument();
  });

  it("renders performance feature images", () => {
    render(<MaterialsSite />);
    expect(screen.getByAltText("Sustainable material")).toBeInTheDocument();
    expect(screen.getByAltText("Fire resistant")).toBeInTheDocument();
    expect(screen.getByAltText("Waterproof")).toBeInTheDocument();
    expect(screen.getByAltText("Thermoforming")).toBeInTheDocument();
  });

  it("renders feature cards", () => {
    render(<MaterialsSite />);
    expect(screen.getByText("No tree felling")).toBeInTheDocument();
    expect(screen.getByText("Weather confident")).toBeInTheDocument();
    expect(screen.getByText("Termite resistant")).toBeInTheDocument();
    expect(screen.getByText("Design flexible")).toBeInTheDocument();
  });

  it("defaults to the Create range", () => {
    render(<MaterialsSite />);
    expect(screen.getByText("Create range")).toBeInTheDocument();
    expect(screen.getByText("725+ Kg/CBM")).toBeInTheDocument();
  });

  it("switches range when a range button is clicked", async () => {
    const user = userEvent.setup();
    render(<MaterialsSite />);

    await user.click(screen.getByRole("button", { name: "Neo" }));
    expect(screen.getByText("Neo range")).toBeInTheDocument();
    expect(screen.getByText("625+ Kg/CBM")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Build" }));
    expect(screen.getByText("Build range")).toBeInTheDocument();
    expect(screen.getByText("825+ Kg/CBM")).toBeInTheDocument();
  });

  it("defaults to the Exteriors application tab", () => {
    render(<MaterialsSite />);
    expect(
      screen.getByText("Outdoor projects that handle water, sun, age, and everyday wear")
    ).toBeInTheDocument();
  });

  it("switches application tab", async () => {
    const user = userEvent.setup();
    render(<MaterialsSite />);

    await user.click(screen.getByRole("button", { name: "Interiors" }));
    expect(
      screen.getByText("Healthy interiors for kitchens, baths, wardrobes, and cabinets")
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Production" }));
    expect(
      screen.getByText(
        "Manufactured through controlled fibre, mineral, and polymer compounding"
      )
    ).toBeInTheDocument();
  });

  it("renders the project planner section", () => {
    render(<MaterialsSite />);
    expect(screen.getByText("Project planner")).toBeInTheDocument();
    expect(screen.getByText(/Estimate boards for a flooring project/)).toBeInTheDocument();
  });

  it("computes a board estimate from the default area", () => {
    render(<MaterialsSite />);
    // default area = 120 sq ft, board = 8x4 = 32 sq ft → ceil(120/32) = 4
    expect(screen.getByText("4")).toBeInTheDocument();
  });

  it("renders navigation links", () => {
    render(<MaterialsSite />);
    const links = screen.getAllByRole("link");
    const hrefs = links.map((l) => l.getAttribute("href"));
    expect(hrefs).toContain("/products");
    expect(hrefs).toContain("/thermoforming");
    expect(hrefs).toContain("/about");
  });
});
