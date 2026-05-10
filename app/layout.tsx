import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "One Earth Materials",
  description: "Sustainable NFC board materials for responsible interiors and exteriors.",
  icons: {
    icon: "/brand/one-earth-beyond-logo.png",
    apple: "/brand/one-earth-beyond-logo.png"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
