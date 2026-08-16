import React from "react";

const VisionHero = () => {
  return (
    <section className="flex min-h-[50vh] w-full flex-col items-center justify-center px-4 pt-28 pb-16 text-center">
      <div className="max-w-4xl space-y-6">
        <h1 className="font-inter text-4xl font-extrabold tracking-tight text-EgostixBlue tablet:text-6xl desktop:text-7xl">
          The Technology Network <br className="hidden tablet:block" />
          for Human Life
        </h1>
        <p className="mx-auto max-w-2xl text-base text-gray-700 dark:text-gray-300 tablet:text-xl font-inter leading-relaxed">
          We build the platforms, tools, and digital nervous systems that connect human ambition with critical intelligence.
        </p>
        <div className="mx-auto h-1 w-24 rounded bg-EgostixBlue/20" />
      </div>
    </section>
  );
};

export default VisionHero;
