import type { Metadata } from "next";
import { BrochurePage } from "@/components/brochure-page";

export const metadata: Metadata = {
  title: "Get the brochure | One Earth Living",
  description:
    "Verify your email to download the One Earth Living NFC board brochure with ranges, specifications, and applications."
};

export default function Brochure() {
  return <BrochurePage />;
}
