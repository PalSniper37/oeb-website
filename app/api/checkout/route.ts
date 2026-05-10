import { NextResponse } from "next/server";
import { getProductById } from "@/lib/products";
import { getStripe } from "@/lib/stripe";

type CheckoutItem = {
  id: string;
  quantity: number;
};

export async function POST(request: Request) {
  try {
    const { items } = (await request.json()) as { items?: CheckoutItem[] };

    if (!items?.length) {
      return NextResponse.json({ error: "Cart is empty." }, { status: 400 });
    }

    const lineItems = items.map((item) => {
      const product = getProductById(item.id);

      if (!product) {
        throw new Error(`Unknown product: ${item.id}`);
      }

      return {
        quantity: Math.max(1, Math.min(item.quantity, 20)),
        price_data: {
          currency: "gbp",
          unit_amount: product.priceCents,
          product_data: {
            name: product.name,
            description: product.description,
            metadata: {
              productId: product.id,
              impact: product.impact
            }
          }
        }
      };
    });

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
    const stripe = getStripe();

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: lineItems,
      billing_address_collection: "auto",
      shipping_address_collection: {
        allowed_countries: ["GB", "US", "CA", "IE", "FR", "DE", "NL", "ES", "IT"]
      },
      success_url: `${siteUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/cancel`
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to create checkout session.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
