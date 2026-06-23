import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Products | One Earth Living",
  description: "Explore NFC board product categories from One Earth Living."
};

const productCategories = [
  {
    name: "NFC board",
    image: "/material-products/nfc-board.png",
    description:
      "Agricultural-waste composite panels designed as a high-performing alternative to conventional wood boards.",
    specs: "Neo, Create, and Build ranges for interior and exterior use."
  },
  {
    name: "nfc door",
    image: "/material-products/nfc-door.png",
    description:
      "Eco-conscious doors that can be painted, polished, varnished, veneered, or laminated.",
    specs: "Common sizes include 7 ft x 3 ft and 8 ft x 3 ft, with 28 mm and 30 mm thicknesses."
  },
  {
    name: "nfc frame",
    image: "/material-products/nfc-frame.png",
    description:
      "Door frames with open-grain character, made for staining, painting, varnishing, and finishing.",
    specs: "Standard lengths include 7 ft, 8 ft, and 10 ft across multiple frame profiles."
  },
  {
    name: "NFC decorative panels",
    image: "/material-products/nfc-decorative-panels.png",
    description:
      "CNC-routed decorative screens for interiors, facades, partitions, and patterned architectural details.",
    specs: "Customizable routed designs for privacy, ventilation, and visual identity."
  },
  {
    name: "nfc decking",
    image: "/material-products/nfc-decking.png",
    description:
      "Solid composite decking for outdoor living areas, pool decks, terraces, resorts, and walkways.",
    specs: "Common plank size: 8 ft x 6 inch, with 25 mm and 30 mm thicknesses."
  },
  {
    name: "nfc flute",
    image: "/material-products/nfc-flute.png",
    description:
      "Fluted and louver-style panels that bring rhythm, depth, and natural warmth to walls and ceilings.",
    specs: "Common size: 8 ft x 1 ft, with 18 mm and 25 mm thicknesses."
  },
  {
    name: "nfc textured panel",
    image: "/material-products/nfc-textured-panel.png",
    description:
      "Textured surfaces with wood-grain detail for feature walls, furniture skins, and decorative panels.",
    specs: "Available in open grain, deep groove, and deep texture options."
  },
  {
    name: "nfc trims",
    image: "/material-products/nfc-trims.png",
    description:
      "Cut-to-size trims for finishing edges, adding detail, and completing board-based installations.",
    specs: "Standard width options include 100 mm, 150 mm, 200 mm, and 250 mm."
  },
  {
    name: "nfc fence",
    image: "/material-products/nfc-fence.png",
    description:
      "Weather-resistant fencing components for boundary design, outdoor spaces, and landscape projects.",
    specs: "Available in standard, single twist, double twist, and triple twist styles."
  },
  {
    name: "nfc glu",
    image: "/material-products/nfc-glu.png",
    description:
      "Water-resistant bonding adhesive for rough, smooth, porous, and non-porous surfaces.",
    specs: "Designed for boards, laminates, glass, solid surfaces, PVC, WPC, and wood."
  }
];

export default function ProductsPage() {
  return (
    <main className="materials-site products-site">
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

      <section className="products-hero">
        <p className="materials-eyebrow">Product families</p>
        <h1>Product Range</h1>
        <p>
          From boards and doors to jaali, decking, flutes, textured panels, trims, fence
          systems, and adhesive, each category supports lower-waste construction with a
          practical design language.
        </p>
      </section>

      <section className="product-category-grid" aria-label="NFC product categories">
        {productCategories.map((product) => (
          <article className="material-product-card" key={product.name}>
            <div className="material-product-image">
              <img alt={product.name} src={product.image} />
            </div>
            <div className="material-product-copy">
              <h2>{product.name}</h2>
              <p>{product.description}</p>
              <span>{product.specs}</span>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
