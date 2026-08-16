import React from "react";
// import { BackgroundRippleEffect } from "@/components/ui/background-ripple-effect";
const HeroSection = () => {
  return (
    // <BackgroundRippleEffect>
    <section className="flex h-screen w-full items-center justify-center px-4">
      <div className="max-w-3xl space-y-4 text-center">
        <h1 className="font-ego text-[20vw] tablet:text-[13vw] desktop:[text-24vw] font-bold text-EgostixBlue leading-none tracking-tight">
          Egostix
          {/* Engineering */}
        </h1>
        <p className="text-5xl text-gray-700 tablet:text-2xl laptop:text-3xl desktop:text-5xl font-inter font-medium ">
          The Technology Network for Human Life
        </p>
      </div>
    </section>
    // </BackgroundRippleEffect>
  );
};

export default HeroSection;
