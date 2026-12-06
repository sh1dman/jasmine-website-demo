import type { Metadata } from "next";
import AIShowcasePage from "@/components/brands/AIShowcasePage";

export const metadata: Metadata = {
  title: "Easy AI | Jasmine Agency",
  description:
    "Easy AI — Fast, effortless multilingual AI for Kurdish, Arabic, and English writing, translation, and everyday productivity.",
};

export default function EasyAiPage() {
  return <AIShowcasePage brand="easyAi" />;
}
