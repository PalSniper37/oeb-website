/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Ensure the gated brochure PDF (kept out of /public) ships with the
  // download function when deploying to serverless platforms like Vercel.
  outputFileTracingIncludes: {
    "/api/brochure/download": ["./assets/brochure/**"]
  }
};

export default nextConfig;
