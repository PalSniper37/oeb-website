import Link from "next/link";

export default function SuccessPage() {
  return (
    <main className="status-page success-page">
      <div className="status-card">
        <p className="eyebrow">Payment complete</p>
        <h1>Thank you for supporting One Earth Beyond.</h1>
        <p>
          Your order has been received. Stripe will send the payment receipt to the email
          used at checkout.
        </p>
        <Link className="button primary-button" href="/">
          Continue shopping
        </Link>
      </div>
    </main>
  );
}
