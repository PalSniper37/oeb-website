import Link from "next/link";

export default function CancelPage() {
  return (
    <main className="status-page cancel-page">
      <div className="status-card">
        <p className="eyebrow">Checkout paused</p>
        <h1>Your cart is still waiting.</h1>
        <p>No payment was taken. You can return to the store and adjust your order.</p>
        <Link className="button primary-button" href="/">
          Return to cart
        </Link>
      </div>
    </main>
  );
}
