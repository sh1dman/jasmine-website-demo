import type { Metadata } from "next";
import AIShowcasePage from "@/components/brands/AIShowcasePage";

export const metadata: Metadata = {
  title: "Wilz AI | Jasmine Agency",
  description:
    "Wilz AI — Jasmine's automotive AI assistant for instant car comparisons, specs, and smart buying guidance.",
};

export default function WilzAiPage() {
  return <AIShowcasePage brand="wilzAi" />;
}
