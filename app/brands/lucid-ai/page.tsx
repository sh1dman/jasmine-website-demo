import type { Metadata } from "next";
import AIShowcasePage from "@/components/brands/AIShowcasePage";

export const metadata: Metadata = {
  title: "Lucid AI | Jasmine Agency",
  description:
    "Lucid AI — Turn your lectures and study notes into modular study books, smart summaries, and spaced-repetition flashcards.",
};

export default function LucidAiPage() {
  return <AIShowcasePage brand="lucidAi" />;
}
