import type { Metadata } from "next";
import { portfolioData } from "@/lib/data";
import { GalleryPage } from "@/components/sections/Gallery/GalleryPage";

export const metadata: Metadata = {
  title: "Gallery",
  description: `A collection of photographs and moments captured by ${portfolioData.hero.name}.`,
  openGraph: {
    title: `Gallery — ${portfolioData.hero.name}`,
    description: `A collection of photographs and moments captured by ${portfolioData.hero.name}.`,
    type: "website",
  },
};

export default function Gallery() {
  return <GalleryPage />;
}
