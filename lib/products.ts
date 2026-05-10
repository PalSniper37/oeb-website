export type Product = {
  id: string;
  name: string;
  category: "Home" | "Lifestyle" | "Wellness" | "Travel";
  priceCents: number;
  description: string;
  impact: string;
  materials: string;
  imagePath: string;
};

export const products: Product[] = [
  {
    id: "embroidered-table-linen-set",
    name: "Embroidered Table Linen Set",
    category: "Home",
    priceCents: 6800,
    description: "Hand-embroidered floral placemats styled for warm, low-waste dinners.",
    impact: "Reusable table linens reduce disposable napkins and make everyday meals feel special.",
    materials: "Cotton linen blend, embroidery thread",
    imagePath: "/products/embroidered-table-linen-set.png"
  },
  {
    id: "guardian-candle-gift-box",
    name: "Guardian Candle Gift Box",
    category: "Wellness",
    priceCents: 4200,
    description: "A cozy gift moment with One Earth Living packaging and handmade candle holders.",
    impact: "Gift-ready packaging encourages reusable keepsakes over throwaway wrapping.",
    materials: "Ceramic candle holders, soy wax candles, keepsake box",
    imagePath: "/products/guardian-candle-gift-box.png"
  },
  {
    id: "curated-art-home-collection",
    name: "Curated Art Home Collection",
    category: "Lifestyle",
    priceCents: 12500,
    description: "A gallery-style bundle of painted art, vases, decor pieces, and table textiles.",
    impact: "Small-batch handmade pieces support slower, more intentional decorating.",
    materials: "Canvas, wood, ceramic, cotton linen",
    imagePath: "/products/curated-art-home-collection.png"
  },
  {
    id: "floral-dinner-setting",
    name: "Floral Dinner Setting",
    category: "Home",
    priceCents: 7400,
    description: "An intimate dinner setting featuring embroidered linens and candlelit styling.",
    impact: "Designed to be reused across celebrations instead of single-use party decor.",
    materials: "Cotton linen blend, ceramic, glass",
    imagePath: "/products/floral-dinner-setting.png"
  },
  {
    id: "evil-eye-candle-set",
    name: "Evil Eye Candle Set",
    category: "Wellness",
    priceCents: 3800,
    description: "Two blue guardian candle holders paired with hand-painted evil eye decor.",
    impact: "Durable handmade candleware creates atmosphere without disposable accessories.",
    materials: "Painted ceramic, cotton wick, soy wax",
    imagePath: "/products/evil-eye-candle-set.png"
  },
  {
    id: "botanical-gift-set",
    name: "Botanical Gift Set",
    category: "Lifestyle",
    priceCents: 8600,
    description: "A bright botanical bundle with painted canvas, hanging art, vase, and gift box.",
    impact: "Combines useful decor and reusable presentation for thoughtful gifting.",
    materials: "Canvas, wood slice, ceramic, recycled gift box",
    imagePath: "/products/botanical-gift-set.png"
  },
  {
    id: "blue-guardian-home-set",
    name: "Blue Guardian Home Set",
    category: "Wellness",
    priceCents: 6400,
    description: "A calming blue candle and evil eye display set for shelves, desks, or entryways.",
    impact: "Hand-painted pieces add lasting meaning without fast decor waste.",
    materials: "Painted ceramic, canvas, wood slice",
    imagePath: "/products/blue-guardian-home-set.png"
  },
  {
    id: "signature-gift-packaging",
    name: "Signature Gift Packaging",
    category: "Lifestyle",
    priceCents: 2400,
    description: "One Earth Living branded gift packaging with a handwritten note experience.",
    impact: "Premium reusable boxes turn packaging into part of the gift.",
    materials: "Recyclable rigid box, paper band, kraft note card",
    imagePath: "/products/signature-gift-packaging.png"
  }
];

export const categories = ["All", "Home", "Lifestyle", "Wellness", "Travel"] as const;

export function formatPrice(cents: number) {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP"
  }).format(cents / 100);
}

export function getProductById(id: string) {
  return products.find((product) => product.id === id);
}
