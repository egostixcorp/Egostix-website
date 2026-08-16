import React from "react";
import { Metadata } from "next";
import VisionHero from "@/components/Section/VisionHero";
import VisionPillars from "@/components/Section/VisionPillars";
import VisionDetailed from "@/components/Section/VisionDetailed";

export const metadata: Metadata = {
  title: "Our Vision — Egostix Engineering",
  description:
    "We are committed to building the technology network for human life. Learn how Egostix aligns individual ambition with collective societal progress across healthcare and core infrastructure.",
  keywords: [
    "Egostix Vision",
    "Egostix Engineering",
    "Technology Network for Human Life",
    "Healthcare Infrastructure",
    "Socio-Technical Innovation",
  ],
};

const VisionPage = () => {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-start bg-slate-50/30 px-4 py-8 dark:bg-black font-inter tablet:px-8 desktop:px-16">
      <div className="container flex flex-col items-center justify-start max-w-5xl">
        <VisionHero />
        <VisionPillars />
        <VisionDetailed />
      </div>
    </main>
  );
};

export default VisionPage;
