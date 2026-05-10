# One Earth Beyond

A full-stack sustainable e-commerce storefront built with Next.js and Stripe Checkout.

## Features

- Responsive product catalog with category filtering.
- Persistent browser cart with quantity controls.
- Profile settings stored locally for a lightweight customer preference flow.
- Stripe Checkout Session API route for secure hosted payments.
- Success and cancellation pages after checkout.

## Getting Started

Install dependencies:

```bash
npm install
```

Create a local environment file:

```bash
cp .env.example .env.local
```

Add your Stripe test secret key to `.env.local`, then run:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Product Images

The catalog is ready for your own product images. Add files to `public/products` and update the
`imagePath` values in `lib/products.ts`. The current UI uses styled image placeholders until those
assets are added.
