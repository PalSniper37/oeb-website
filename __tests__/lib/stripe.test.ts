const MockStripe = jest.fn().mockImplementation(() => ({
  checkout: { sessions: { create: jest.fn() } }
}));

jest.mock("stripe", () => ({
  __esModule: true,
  default: MockStripe
}));

const originalEnv = process.env;

beforeEach(() => {
  jest.resetModules();
  MockStripe.mockClear();
  process.env = { ...originalEnv };
});

afterAll(() => {
  process.env = originalEnv;
});

describe("getStripe", () => {
  it("throws when STRIPE_SECRET_KEY is not set", async () => {
    delete process.env.STRIPE_SECRET_KEY;
    const { getStripe } = await import("@/lib/stripe");
    expect(() => getStripe()).toThrow("Missing STRIPE_SECRET_KEY");
  });

  it("returns a Stripe instance when the key is set", async () => {
    process.env.STRIPE_SECRET_KEY = "sk_test_abc123";
    const { getStripe } = await import("@/lib/stripe");
    const client = getStripe();
    expect(client).toBeDefined();
    expect(MockStripe).toHaveBeenCalledWith(
      "sk_test_abc123",
      expect.objectContaining({
        appInfo: { name: "One Earth Living" }
      })
    );
  });

  it("returns the same instance on repeated calls (singleton)", async () => {
    process.env.STRIPE_SECRET_KEY = "sk_test_abc123";
    const { getStripe } = await import("@/lib/stripe");
    const first = getStripe();
    const second = getStripe();
    expect(first).toBe(second);
  });
});
