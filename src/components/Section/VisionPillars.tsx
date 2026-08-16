import React from "react";
import Link from "next/link";
import { ExelthUrl } from "@/constant/cnst";

const pillars = [
  {
    title: "1. The Health Network",
    accent: "text-green-600 dark:text-green-400",
    border: "border-green-600/20 hover:border-green-600/50 hover:shadow-green-500/5",
    desc: "Reimagining healthcare accessibility and infrastructure. We build connected platforms like",
    linkText: "Exelth",
    linkUrl: ExelthUrl,
    postText: "to make care collaborative, real-time, and human again.",
  },
  {
    title: "2. The Societal Network",
    accent: "text-EgostixBlue dark:text-blue-400",
    border: "border-blue-600/20 hover:border-blue-600/50 hover:shadow-blue-500/5",
    desc: "Developing intelligence systems and interoperable data pipelines to power essential industries and make public infrastructure resilient and cooperative.",
    linkText: null,
    linkUrl: null,
    postText: null,
  },
  {
    title: "3. The Self Network",
    accent: "text-gray-800 dark:text-gray-200",
    border: "border-gray-600/20 hover:border-gray-600/50 hover:shadow-gray-500/5",
    desc: "Amplifying human capability. We believe individual vision, identity, and willpower are the key forces required to design next-generation technology.",
    linkText: null,
    linkUrl: null,
    postText: null,
  },
];

const VisionPillars = () => {
  return (
    <section className="w-full max-w-5xl py-12">
      <div className="text-center mb-12">
        <h2 className="font-inter text-2xl font-bold text-gray-800 dark:text-gray-200 tablet:text-3xl">
          Three Dimensions of Impact
        </h2>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 font-inter">
          Our vision is divided into three critical areas of human life.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 tablet:grid-cols-3">
        {pillars.map((pillar, index) => (
          <div
            key={index}
            className={`flex flex-col justify-between border bg-white/50 dark:bg-black/20 p-8 rounded-lg backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-lg ${pillar.border}`}
          >
            <div>
              <h3 className={`font-inter text-xl font-bold mb-4 ${pillar.accent}`}>
                {pillar.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 font-inter leading-relaxed">
                {pillar.desc}{" "}
                {pillar.linkText && pillar.linkUrl && (
                  <Link
                    href={pillar.linkUrl}
                    target="_blank"
                    className="font-semibold text-green-600 hover:underline inline-block mr-1"
                  >
                    {pillar.linkText}
                  </Link>
                )}
                {pillar.postText}
              </p>
            </div>
            <div className="mt-6 h-1 w-12 rounded bg-gray-300 dark:bg-gray-700" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default VisionPillars;
