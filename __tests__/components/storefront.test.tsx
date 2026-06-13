import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Storefront } from "@/components/storefront";
import { products, type Product } from "@/lib/products";

const testProducts: Product[] = [
  {
    id: "test-product-a",
    name: "Test Product A",
    category: "Home",
    priceCents: 1000,
    description: "Desc A",
    impact: "Impact A",
    materials: "Mat A",
    imagePath: "/a.png"
  },
  {
    id: "test-product-b",
    name: "Test Product B",
    category: "Wellness",
    priceCents: 2500,
    description: "Desc B",
    impact: "Impact B",
    materials: "Mat B",
    imagePath: "/b.png"
  },
  {
    id: "test-product-c",
    name: "Test Product C",
    category: "Lifestyle",
    priceCents: 5000,
    description: "Desc C",
    impact: "Impact C",
    materials: "Mat C",
    imagePath: "/c.png"
  }
];

beforeEach(() => {
  window.localStorage.clear();
});

describe("Storefront", () => {
  it("renders product cards for all products", () => {
    render(<Storefront products={testProducts} />);
    for (const product of testProducts) {
      expect(screen.getByText(product.name)).toBeInTheDocument();
    }
  });

  it("renders the hero section", () => {
    render(<Storefront products={testProducts} />);
    expect(screen.getByText("One Earth Living")).toBeInTheDocument();
    expect(screen.getByText(/Shop products/i)).toBeInTheDocument();
  });

  it("shows category filter buttons", () => {
    render(<Storefront products={testProducts} />);
    expect(screen.getByRole("button", { name: "All" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Home" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Wellness" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Lifestyle" })).toBeInTheDocument();
  });

  it("filters products by category", async () => {
    const user = userEvent.setup();
    render(<Storefront products={testProducts} />);

    await user.click(screen.getByRole("button", { name: "Home" }));

    expect(screen.getByText("Test Product A")).toBeInTheDocument();
    expect(screen.queryByText("Test Product B")).not.toBeInTheDocument();
    expect(screen.queryByText("Test Product C")).not.toBeInTheDocument();
  });

  it("shows all products when 'All' category is selected", async () => {
    const user = userEvent.setup();
    render(<Storefront products={testProducts} />);

    await user.click(screen.getByRole("button", { name: "Home" }));
    await user.click(screen.getByRole("button", { name: "All" }));

    for (const product of testProducts) {
      expect(screen.getByText(product.name)).toBeInTheDocument();
    }
  });

  it("adds a product to the cart", async () => {
    const user = userEvent.setup();
    render(<Storefront products={testProducts} />);

    const addButtons = screen.getAllByRole("button", { name: /add to cart/i });
    await user.click(addButtons[0]);

    // Product appears in both catalog and cart
    expect(screen.getAllByText("Test Product A")).toHaveLength(2);
    expect(screen.getByText(/£10\.00 each/)).toBeInTheDocument();
  });

  it("increments quantity on repeated add", async () => {
    const user = userEvent.setup();
    render(<Storefront products={testProducts} />);

    const addButtons = screen.getAllByRole("button", { name: /add to cart/i });
    await user.click(addButtons[0]);
    await user.click(addButtons[0]);

    const cartSection = screen.getByText(/Your order/i).closest("aside")!;
    expect(cartSection.textContent).toContain("2");
  });

  it("decreases quantity and removes item at zero", async () => {
    const user = userEvent.setup();
    render(<Storefront products={testProducts} />);

    const addButtons = screen.getAllByRole("button", { name: /add to cart/i });
    await user.click(addButtons[0]);

    const decreaseButton = screen.getByLabelText(/decrease test product a/i);
    await user.click(decreaseButton);

    expect(screen.getByText(/Your cart is empty/i)).toBeInTheDocument();
  });

  it("clears the cart", async () => {
    const user = userEvent.setup();
    render(<Storefront products={testProducts} />);

    const addButtons = screen.getAllByRole("button", { name: /add to cart/i });
    await user.click(addButtons[0]);
    await user.click(addButtons[1]);

    await user.click(screen.getByRole("button", { name: /clear/i }));

    expect(screen.getByText(/Your cart is empty/i)).toBeInTheDocument();
  });

  it("displays correct subtotal", async () => {
    const user = userEvent.setup();
    render(<Storefront products={testProducts} />);

    const addButtons = screen.getAllByRole("button", { name: /add to cart/i });
    await user.click(addButtons[0]); // £10.00
    await user.click(addButtons[1]); // £25.00

    expect(screen.getByText("£35.00")).toBeInTheDocument();
  });

  it("shows empty cart message when no items", () => {
    render(<Storefront products={testProducts} />);
    expect(screen.getByText(/Your cart is empty/i)).toBeInTheDocument();
  });

  it("disables checkout button when cart is empty", () => {
    render(<Storefront products={testProducts} />);
    const checkoutBtn = screen.getByRole("button", { name: /checkout/i });
    expect(checkoutBtn).toBeDisabled();
  });

  it("updates cart item count in nav", async () => {
    const user = userEvent.setup();
    render(<Storefront products={testProducts} />);

    expect(screen.getByText(/Cart \(0\)/)).toBeInTheDocument();

    const addButtons = screen.getAllByRole("button", { name: /add to cart/i });
    await user.click(addButtons[0]);

    expect(screen.getByText(/Cart \(1\)/)).toBeInTheDocument();
  });
});
