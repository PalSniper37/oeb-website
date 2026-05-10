import type { Metadata } from "next";
import { MaterialsSite } from "@/components/materials-site";

export const metadata: Metadata = {
  title: "One Earth Living | NFC Board",
  description:
    "A dynamic guide to NFC board, a sustainable agricultural-husk composite building material."
};

export default function MaterialsPage() {
  return <MaterialsSite />;
}
