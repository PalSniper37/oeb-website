import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "One Earth Living",
  description: "Sustainable NFC board materials for responsible interiors and exteriors.",
  icons: {
    icon: "/brand/one-earth-living-logo.png",
    apple: "/brand/one-earth-living-logo.png"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
