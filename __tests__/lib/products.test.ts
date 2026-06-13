import { products, categories, formatPrice, getProductById, type Product } from "@/lib/products";

describe("products data", () => {
  it("exports a non-empty array of products", () => {
    expect(products.length).toBeGreaterThan(0);
  });

  it("every product has the required fields", () => {
    for (const product of products) {
      expect(product.id).toBeTruthy();
      expect(product.name).toBeTruthy();
      expect(product.category).toBeTruthy();
      expect(product.priceCents).toBeGreaterThan(0);
      expect(product.description).toBeTruthy();
      expect(product.impact).toBeTruthy();
      expect(product.materials).toBeTruthy();
      expect(product.imagePath).toBeTruthy();
    }
  });

  it("every product id is unique", () => {
    const ids = products.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("every product category is one of the known categories", () => {
    const validCategories = categories.filter((c) => c !== "All");
    for (const product of products) {
      expect(validCategories).toContain(product.category);
    }
  });
});

describe("categories", () => {
  it("starts with 'All'", () => {
    expect(categories[0]).toBe("All");
  });

  it("contains Home, Lifestyle, Wellness, and Travel", () => {
    expect(categories).toContain("Home");
    expect(categories).toContain("Lifestyle");
    expect(categories).toContain("Wellness");
    expect(categories).toContain("Travel");
  });
});

describe("formatPrice", () => {
  it("formats zero", () => {
    expect(formatPrice(0)).toBe("£0.00");
  });

  it("formats whole pound amounts", () => {
    expect(formatPrice(100)).toBe("£1.00");
    expect(formatPrice(5000)).toBe("£50.00");
  });

  it("formats pence amounts", () => {
    expect(formatPrice(99)).toBe("£0.99");
    expect(formatPrice(1250)).toBe("£12.50");
  });

  it("formats large values with comma grouping", () => {
    expect(formatPrice(100000)).toBe("£1,000.00");
  });
});

describe("getProductById", () => {
  it("returns the product for a valid id", () => {
    const product = getProductById("embroidered-table-linen-set");
    expect(product).toBeDefined();
    expect(product!.name).toBe("Embroidered Table Linen Set");
  });

  it("returns undefined for an unknown id", () => {
    expect(getProductById("does-not-exist")).toBeUndefined();
  });

  it("returns the correct product for every known id", () => {
    for (const product of products) {
      expect(getProductById(product.id)).toBe(product);
    }
  });
});
