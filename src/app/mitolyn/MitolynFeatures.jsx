"use client";

import { ThumbsUp } from "lucide-react";

export function MitolynFeatures() {
  const features = [
    "Natural Formula",
    "Plant Ingredients",
    "Non-GMO",
    "Easy To Swallow",
    "No Stimulants",
    "Non-Habit Forming",
  ];

  return (
    <section className="bg-neutral-100 dark:bg-neutral-900 py-8 md:py-10">
      <div className="max-w-6xl mx-auto px-4
        grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3
        gap-4 md:gap-6"
      >
        {features.map((item, index) => (
          <div
            key={index}
            className="
              flex items-center gap-3 md:gap-4
              bg-white dark:bg-black
              p-3 md:p-4
              rounded-lg
              shadow-sm
            "
          >
            <div
              className="
                w-10 h-10 md:w-12 md:h-12
                flex items-center justify-center
                rounded-full
                border-2 border-sky-600
                text-sky-600
              "
            >
              <ThumbsUp size={18} className="md:w-[22px] md:h-[22px]" />
            </div>

            <p className="
              text-xs sm:text-sm md:text-base
              font-semibold
              text-neutral-800 dark:text-white
              leading-snug
            ">
              {item}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
