import type { Metadata } from "next";
import { BuildRows } from "@/components/home/BuildRows";
import { ContactSection } from "@/components/home/ContactSection";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { Hero } from "@/components/home/Hero";
import { Quotes } from "@/components/home/Quotes";
import { SprintStage } from "@/components/home/SprintStage";
import { UnderTheHood } from "@/components/home/UnderTheHood";

export const metadata: Metadata = {
  title: "Digital Product Studio | Fluxurious",
  description:
    "Launch-ready websites, mobile apps, and backend systems delivered in focused 4-week sprints.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <SprintStage />
      <BuildRows />
      <FeaturedWork />
      <UnderTheHood />
      <Quotes />
      <ContactSection />
    </>
  );
}
