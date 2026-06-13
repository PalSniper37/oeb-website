import { StatusCard } from "@/components/status-card";

export default function CancelPage() {
  return (
    <StatusCard
      variant="cancel"
      eyebrow="Checkout paused"
      heading="Your cart is still waiting."
      message="No payment was taken. You can return to the store and adjust your order."
      linkLabel="Return to cart"
    />
  );
}
