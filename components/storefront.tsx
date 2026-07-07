"use client";

import { useEffect, useMemo, useState } from "react";
import { categories, formatPrice, type Product } from "@/lib/products";

type CartItem = {
  product: Product;
  quantity: number;
};

type Profile = {
  name: string;
  email: string;
  values: string;
};

const defaultProfile: Profile = {
  name: "",
  email: "",
  values: "Plastic-free packaging, recycled materials, carbon-conscious shipping"
};

export function Storefront({ products }: { products: Product[] }) {
  const [selectedCategory, setSelectedCategory] = useState<(typeof categories)[number]>("All");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [profile, setProfile] = useState<Profile>(defaultProfile);
  const [checkoutError, setCheckoutError] = useState("");
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  useEffect(() => {
    try {
      const storedCart = window.localStorage.getItem("one-earth-cart");
      if (storedCart) {
        setCart(JSON.parse(storedCart) as CartItem[]);
      }
    } catch (error) {
      console.error("Failed to restore cart from localStorage:", error);
      window.localStorage.removeItem("one-earth-cart");
    }

    try {
      const storedProfile = window.localStorage.getItem("one-earth-profile");
      if (storedProfile) {
        setProfile(JSON.parse(storedProfile) as Profile);
      }
    } catch (error) {
      console.error("Failed to restore profile from localStorage:", error);
      window.localStorage.removeItem("one-earth-profile");
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem("one-earth-cart", JSON.stringify(cart));
    } catch (error) {
      console.error("Failed to persist cart to localStorage:", error);
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem("one-earth-profile", JSON.stringify(profile));
    } catch (error) {
      console.error("Failed to persist profile to localStorage:", error);
    }
  }, [profile]);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === "All") {
      return products;
    }

    return products.filter((product) => product.category === selectedCategory);
  }, [products, selectedCategory]);

  const subtotal = cart.reduce((sum, item) => sum + item.product.priceCents * item.quantity, 0);
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  function addToCart(product: Product) {
    setCart((currentCart) => {
      const existing = currentCart.find((item) => item.product.id === product.id);

      if (existing) {
        return currentCart.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }

      return [...currentCart, { product, quantity: 1 }];
    });
  }

  function updateQuantity(productId: string, quantity: number) {
    if (quantity < 1) {
      setCart((currentCart) => currentCart.filter((item) => item.product.id !== productId));
      return;
    }

    setCart((currentCart) =>
      currentCart.map((item) => (item.product.id === productId ? { ...item, quantity } : item))
    );
  }

  async function checkout() {
    setCheckoutError("");
    setIsCheckingOut(true);

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          items: cart.map((item) => ({
            id: item.product.id,
            quantity: item.quantity
          }))
        })
      });
      const data = (await response.json()) as { url?: string; error?: string };

      if (!response.ok || !data.url) {
        throw new Error(data.error ?? "Checkout could not be started.");
      }

      window.location.href = data.url;
    } catch (error) {
      setCheckoutError(error instanceof Error ? error.message : "Checkout failed.");
      setIsCheckingOut(false);
    }
  }

  return (
    <main>
      <header className="hero" id="top">
        <nav className="nav">
          <a className="brand" href="#top" aria-label="One Earth Living home">
            <img
              alt="One Earth Living logo"
              className="brand-logo"
              src="/brand/one-earth-living-logo.png"
            />
            <span>One Earth Living</span>
          </a>
          <div className="nav-links">
            <a href="#products">Catalog</a>
            <a href="#cart">Cart ({itemCount})</a>
            <a href="#profile">Profile</a>
          </div>
        </nav>

        <section className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Sustainable commerce for modern living</p>
            <h1>Buy beautifully made essentials with a lighter footprint.</h1>
            <p>
              One Earth Living curates durable, low-waste products for homes, travel,
              wellness, and everyday rituals.
            </p>
            <div className="hero-actions">
              <a className="button primary-button" href="#products">
                Shop products
              </a>
              <a className="button secondary-button" href="#impact">
                Our impact
              </a>
            </div>
          </div>

          <aside className="hero-card" aria-label="Store highlights">
            <div>
              <span className="metric">6</span>
              <p>Starter products ready for your own images</p>
            </div>
            <div>
              <span className="metric">Stripe</span>
              <p>Hosted checkout keeps card details off your server</p>
            </div>
            <div>
              <span className="metric">Local</span>
              <p>Cart and profile settings save in the browser</p>
            </div>
          </aside>
        </section>
      </header>

      <section className="section impact-section" id="impact">
        <div>
          <p className="eyebrow">Planet-first promise</p>
          <h2>Every product includes a visible material story and impact note.</h2>
        </div>
        <div className="impact-grid">
          <article>
            <h3>Low-waste packaging</h3>
            <p>Designed around recyclable, compostable, or reusable packaging choices.</p>
          </article>
          <article>
            <h3>Durable materials</h3>
            <p>Products focus on long use cycles instead of disposable convenience.</p>
          </article>
          <article>
            <h3>Transparent checkout</h3>
            <p>Stripe Checkout handles secure payments and gives customers a clear receipt.</p>
          </article>
        </div>
      </section>

      <section className="section" id="products">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Product catalog</p>
            <h2>Shop sustainable essentials</h2>
          </div>
          <div className="category-filter" aria-label="Filter products by category">
            {categories.map((category) => (
              <button
                className={category === selectedCategory ? "active chip" : "chip"}
                key={category}
                onClick={() => setSelectedCategory(category)}
                type="button"
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="product-grid">
          {filteredProducts.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-image">
                <img alt={product.name} src={product.imagePath} />
              </div>
              <div className="product-body">
                <div className="product-title-row">
                  <div>
                    <p className="category">{product.category}</p>
                    <h3>{product.name}</h3>
                  </div>
                  <strong>{formatPrice(product.priceCents)}</strong>
                </div>
                <p>{product.description}</p>
                <p className="impact-note">{product.impact}</p>
                <p className="materials">Materials: {product.materials}</p>
                <button className="button card-button" onClick={() => addToCart(product)} type="button">
                  Add to cart
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section commerce-grid">
        <aside className="cart-panel" id="cart">
          <div className="section-heading compact">
            <div>
              <p className="eyebrow">Shopping cart</p>
              <h2>Your order</h2>
            </div>
            <button className="text-button" onClick={() => setCart([])} type="button">
              Clear
            </button>
          </div>

          {cart.length === 0 ? (
            <p className="empty-state">Your cart is empty. Add a few sustainable favorites.</p>
          ) : (
            <div className="cart-list">
              {cart.map((item) => (
                <div className="cart-item" key={item.product.id}>
                  <div>
                    <h3>{item.product.name}</h3>
                    <p>{formatPrice(item.product.priceCents)} each</p>
                  </div>
                  <div className="quantity-controls">
                    <button
                      aria-label={`Decrease ${item.product.name} quantity`}
                      onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                      type="button"
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      aria-label={`Increase ${item.product.name} quantity`}
                      onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                      type="button"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="cart-total">
            <span>Subtotal</span>
            <strong>{formatPrice(subtotal)}</strong>
          </div>
          <button
            className="button primary-button checkout-button"
            disabled={cart.length === 0 || isCheckingOut}
            onClick={checkout}
            type="button"
          >
            {isCheckingOut ? "Starting checkout..." : "Checkout with Stripe"}
          </button>
          {checkoutError ? <p className="error-message">{checkoutError}</p> : null}
        </aside>

        <section className="profile-panel" id="profile">
          <p className="eyebrow">Profile settings</p>
          <h2>Personalize your shopping profile</h2>
          <label>
            Full name
            <input
              onChange={(event) => setProfile({ ...profile, name: event.target.value })}
              placeholder="Avery Green"
              value={profile.name}
            />
          </label>
          <label>
            Email for order updates
            <input
              onChange={(event) => setProfile({ ...profile, email: event.target.value })}
              placeholder="avery@example.com"
              type="email"
              value={profile.email}
            />
          </label>
          <label>
            Sustainability preferences
            <textarea
              onChange={(event) => setProfile({ ...profile, values: event.target.value })}
              rows={4}
              value={profile.values}
            />
          </label>
          <div className="profile-summary">
            <strong>Saved locally</strong>
            <p>
              These settings stay in your browser for now. Add a database and auth provider when
              you are ready for real customer accounts.
            </p>
          </div>
        </section>
      </section>
    </main>
  );
}
