import { NextResponse } from "next/server";
import { getProductById } from "@/lib/products";
import { getStripe } from "@/lib/stripe";

type CheckoutItem = {
  id: string;
  quantity: number;
};

const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 10;
const recentRequests = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = recentRequests.get(ip) ?? [];
  const recent = timestamps.filter((t) => now - t < RATE_WINDOW_MS);

  if (recent.length >= RATE_MAX_REQUESTS) {
    recentRequests.set(ip, recent);
    return true;
  }

  recent.push(now);
  recentRequests.set(ip, recent);
  return false;
}

function isValidItem(value: unknown): value is CheckoutItem {
  if (typeof value !== "object" || value === null) return false;
  const obj = value as Record<string, unknown>;
  return typeof obj.id === "string" && typeof obj.quantity === "number" && Number.isFinite(obj.quantity);
}

export async function POST(request: Request) {
  try {
    const forwarded = request.headers.get("x-forwarded-for");
    const ip = forwarded?.split(",")[0]?.trim() ?? "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
    }

    const body: unknown = await request.json();

    if (typeof body !== "object" || body === null || !Array.isArray((body as Record<string, unknown>).items)) {
      return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
    }

    const items = (body as Record<string, unknown>).items as unknown[];

    if (items.length === 0) {
      return NextResponse.json({ error: "Cart is empty." }, { status: 400 });
    }

    if (items.length > 50) {
      return NextResponse.json({ error: "Too many items in cart." }, { status: 400 });
    }

    if (!items.every(isValidItem)) {
      return NextResponse.json({ error: "Each item must have a string id and numeric quantity." }, { status: 400 });
    }

    const lineItems = items.map((item) => {
      const product = getProductById(item.id);

      if (!product) {
        throw new Error(`Unknown product: ${item.id}`);
      }

      return {
        quantity: Math.max(1, Math.min(Math.floor(item.quantity), 20)),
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
