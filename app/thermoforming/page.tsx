import type { Metadata } from "next";
import { ThermoformingPage } from "@/components/thermoforming-page";

export const metadata: Metadata = {
  title: "Thermoforming | One Earth Living",
  description:
    "Learn how to thermoform NFC board with recommended heating, locking, and cooling times."
};

export default function Page() {
  return <ThermoformingPage />;
}
