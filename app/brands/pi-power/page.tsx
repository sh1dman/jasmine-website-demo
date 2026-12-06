import type { Metadata } from "next";
import BrandShowcasePage from "@/components/brands/BrandShowcasePage";

export const metadata: Metadata = {
  title: "Pi Power | Jasmine Agency",
  description:
    "Pi Power — Latest automotive news, special car reviews, and complex car engineering simplified.",
};

export default function PiPowerPage() {
  return <BrandShowcasePage brand="piPower" />;
}
