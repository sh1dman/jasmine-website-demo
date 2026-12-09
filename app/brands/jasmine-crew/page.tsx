import type { Metadata } from "next";
import BrandShowcasePage from "@/components/brands/BrandShowcasePage";

export const metadata: Metadata = {
  title: "Jasmine Crew | Jasmine Agency",
  description:
    "Jasmine Crew — Professionalism you can trust for wedding, engagement, and portrait photography & cinematography.",
};

export default function JasmineCrewPage() {
  return <BrandShowcasePage brand="jasmineCrew" />;
}
