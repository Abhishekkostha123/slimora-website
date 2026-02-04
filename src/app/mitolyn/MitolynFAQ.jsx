"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "What is Mitolyn and how does it work for weight loss?",
    a: "Mitolyn is a natural weight loss supplement that supports metabolism and fat burning by improving mitochondrial function. It helps the body convert stored fat into usable energy efficiently.",
  },
  {
    q: "Are Mitolyn reviews positive?",
    a: "Most Mitolyn reviews are positive. Users commonly report increased energy, reduced cravings, and steady weight loss without harsh stimulants or crashes.",
  },
  {
    q: "Is Mitolyn safe to use?",
    a: "Yes, Mitolyn is made from plant-based, non-GMO ingredients. It is non-habit forming and does not contain stimulants, making it suitable for long-term use when taken as directed.",
  },
  {
    q: "How long does it take to see results with Mitolyn?",
    a: "Some users notice improved energy within a few weeks. Visible weight loss results typically appear within 4–8 weeks of consistent daily use.",
  },
  {
    q: "Does Mitolyn cause any side effects?",
    a: "Mitolyn is generally well tolerated. Because it uses natural ingredients, side effects are rare. Always consult a healthcare professional if you have a medical condition.",
  },
  {
    q: "Can men and women both use Mitolyn?",
    a: "Yes, Mitolyn is designed for both men and women who want to support healthy weight loss and metabolism naturally.",
  },
  {
    q: "Do I need to follow a strict diet while using Mitolyn?",
    a: "Mitolyn works without extreme dieting, but combining it with a balanced diet and light exercise may help improve results faster.",
  },
];

export  function MitolynFAQ() {
  const [open, setOpen] = useState(null);

  return (
    <section className="py-16 bg-white dark:bg-black">
      <div className="max-w-4xl mx-auto px-4">

        {/* SEO Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-center text-neutral-800 dark:text-white">
          Mitolyn FAQs – Honest Answers Before You Buy
        </h2>

        <p className="mt-4 text-center text-neutral-600 dark:text-neutral-300">
          Common questions about Mitolyn reviews, ingredients, safety, and
          weight loss results.
        </p>

        {/* FAQ LIST */}
        <div className="mt-10 space-y-4">
          {faqs.map((item, index) => (
            <div
              key={index}
              className="border border-neutral-200 dark:border-neutral-800 rounded-lg"
            >
              <button
                onClick={() => setOpen(open === index ? null : index)}
                className="w-full flex justify-between items-center p-5 text-left"
              >
                <span className="font-semibold text-neutral-800 dark:text-white">
                  {item.q}
                </span>
                <ChevronDown
                  className={`transition-transform duration-300 ${
                    open === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              {open === index && (
                <div className="px-5 pb-5 text-neutral-600 dark:text-neutral-300 text-sm md:text-base">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
