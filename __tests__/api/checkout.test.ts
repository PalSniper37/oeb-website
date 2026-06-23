import { products } from "@/lib/products";

const mockSessionCreate = jest.fn();

jest.mock("@/lib/stripe", () => ({
  getStripe: () => ({
    checkout: {
      sessions: { create: mockSessionCreate }
    }
  })
}));

const mockJson = jest.fn();

jest.mock("next/server", () => ({
  NextResponse: {
    json: (body: unknown, init?: { status?: number }) => {
      mockJson(body, init);
      return {
        status: init?.status ?? 200,
        json: async () => body
      };
    }
  }
}));

beforeEach(() => {
  mockSessionCreate.mockReset();
  mockJson.mockReset();
});

function makeRequest(body: unknown): Request {
  return {
    json: async () => body
  } as unknown as Request;
}

async function importPOST() {
  const mod = await import("@/app/api/checkout/route");
  return mod.POST;
}

describe("POST /api/checkout", () => {
  let POST: (request: Request) => Promise<{ status: number; json: () => Promise<Record<string, unknown>> }>;

  beforeAll(async () => {
    POST = (await importPOST()) as typeof POST;
  });

  it("returns 400 when items array is empty", async () => {
    const res = await POST(makeRequest({ items: [] }));
    expect(res.status).toBe(400);
    const data = await res.json();
    expect(data.error).toBe("Cart is empty.");
  });

  it("returns 400 when items is missing", async () => {
    const res = await POST(makeRequest({}));
    expect(res.status).toBe(400);
    const data = await res.json();
    expect(data.error).toBe("Cart is empty.");
  });

  it("returns 500 for an unknown product id", async () => {
    const res = await POST(makeRequest({ items: [{ id: "fake-id", quantity: 1 }] }));
    expect(res.status).toBe(500);
    const data = await res.json();
    expect(data.error).toContain("Unknown product");
  });

  it("creates a Stripe checkout session for valid items", async () => {
    const sessionUrl = "https://checkout.stripe.com/test-session";
    mockSessionCreate.mockResolvedValue({ url: sessionUrl });

    const item = products[0];
    const res = await POST(makeRequest({ items: [{ id: item.id, quantity: 2 }] }));

    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.url).toBe(sessionUrl);

    expect(mockSessionCreate).toHaveBeenCalledWith(
      expect.objectContaining({
        mode: "payment",
        line_items: [
          expect.objectContaining({
            quantity: 2,
            price_data: expect.objectContaining({
              currency: "gbp",
              unit_amount: item.priceCents,
              product_data: expect.objectContaining({
                name: item.name
              })
            })
          })
        ]
      })
    );
  });

  it("clamps quantity between 1 and 20", async () => {
    mockSessionCreate.mockResolvedValue({ url: "https://checkout.stripe.com/s" });

    const item = products[0];
    await POST(makeRequest({ items: [{ id: item.id, quantity: 50 }] }));

    expect(mockSessionCreate).toHaveBeenCalledWith(
      expect.objectContaining({
        line_items: [expect.objectContaining({ quantity: 20 })]
      })
    );

    mockSessionCreate.mockClear();
    await POST(makeRequest({ items: [{ id: item.id, quantity: -5 }] }));

    expect(mockSessionCreate).toHaveBeenCalledWith(
      expect.objectContaining({
        line_items: [expect.objectContaining({ quantity: 1 })]
      })
    );
  });

  it("handles multiple items in a single checkout", async () => {
    mockSessionCreate.mockResolvedValue({ url: "https://checkout.stripe.com/s" });

    const items = products.slice(0, 3).map((p) => ({ id: p.id, quantity: 1 }));
    const res = await POST(makeRequest({ items }));

    expect(res.status).toBe(200);
    const call = mockSessionCreate.mock.calls[0][0];
    expect(call.line_items).toHaveLength(3);
  });

  it("includes shipping and billing config", async () => {
    mockSessionCreate.mockResolvedValue({ url: "https://checkout.stripe.com/s" });

    await POST(makeRequest({ items: [{ id: products[0].id, quantity: 1 }] }));

    expect(mockSessionCreate).toHaveBeenCalledWith(
      expect.objectContaining({
        billing_address_collection: "auto",
        shipping_address_collection: expect.objectContaining({
          allowed_countries: expect.arrayContaining(["GB", "US"])
        })
      })
    );
  });
});
