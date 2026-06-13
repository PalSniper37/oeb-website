import { StatusCard } from "@/components/status-card";

export default function SuccessPage() {
  return (
    <StatusCard
      variant="success"
      eyebrow="Payment complete"
      heading="Thank you for supporting One Earth Living."
      message="Your order has been received. Stripe will send the payment receipt to the email used at checkout."
      linkLabel="Continue shopping"
    />
  );
}
