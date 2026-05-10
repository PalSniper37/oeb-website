import Stripe from "stripe";

let stripe: Stripe | null = null;
type StripeConfig = NonNullable<ConstructorParameters<typeof Stripe>[1]>;

export function getStripe() {
  if (!process.env.STRIPE_SECRET_KEY) {
    throw new Error("Missing STRIPE_SECRET_KEY environment variable.");
  }

  if (!stripe) {
    stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
      // The SDK type union can lag behind the newest API version string.
      apiVersion: "2026-01-28.clover" as unknown as StripeConfig["apiVersion"],
      appInfo: {
        name: "One Earth Beyond"
      }
    });
  }

  return stripe;
}
