import React from "react";
import Link from "next/link";

const VisionDetailed = () => {
  return (
    <section className="w-full max-w-4xl py-16 border-t border-gray-100 dark:border-gray-900 mt-12">
      <div className="grid grid-cols-1 gap-12 tablet:grid-cols-12 items-start">
        {/* Left Column - Quote / Sticky Statement */}
        <div className="tablet:col-span-5 space-y-4">
          <h3 className="font-inter text-2xl font-extrabold text-EgostixBlue leading-tight tablet:text-3xl">
            We build for longevity, not trends.
          </h3>
          <p className="text-sm font-semibold text-gray-400 font-inter uppercase tracking-wider">
            Our Engineering Philosophy
          </p>
        </div>

        {/* Right Column - Deep Narrative */}
        <div className="tablet:col-span-7 space-y-6 font-inter text-base text-gray-700 dark:text-gray-300 leading-relaxed">
          <p>
            Innovation often prioritizes short-term metrics. At Egostix, we challenge this. We believe that technology should be a steady, invisible force that makes life better, safer, and more connected. 
          </p>
          <p>
            Our core mission is to act as the <strong>digital nervous system</strong> for critical industries. By developing real-time collaboration protocols, resilient database architectures, and highly secure API networks, we enable vital services to run seamlessly.
          </p>
          <p>
            Whether it is syncing critical health data across hospitals or powering industrial-level automation networks, our products are engineered from the ground up to be modular, robust, and completely secure.
          </p>
          <p>
            This is what we mean by <em>"The Technology Network for Human Life."</em> It is a commitment to design software that adapts to human needs, respects individual privacy, and empowers developers and operators to create a positive collective impact.
          </p>
          <div className="pt-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-md bg-EgostixBlue px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              Partner & Build with Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisionDetailed;
