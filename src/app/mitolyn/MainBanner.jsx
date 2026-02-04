"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { Highlight } from "../component/ui/hero-highlight.jsx";

export default function MainBanner() {
  return (
    <section className="w-full min-h-[90vh] flex items-center bg-white dark:bg-black">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        
        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center md:text-left"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: [20, -5, 0] }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-neutral-800 dark:text-white leading-snug"
          >
           Mitolyn supports metabolism, fat oxidation, and energy  -
           {" "}
            <Highlight className="text-white dark:text-white">
             Clinically Inspired Weight Loss Formula
            </Highlight>
          </motion.h1>

          <p className="mt-6 text-neutral-600 dark:text-neutral-300 text-base md:text-lg max-w-xl mx-auto md:mx-0">
            Discover a powerful solution designed to improve focus, sleep, and
            overall mental clarity. Trusted by thousands worldwide.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button className="px-8 py-3 cursor-pointer rounded-full bg-black text-white dark:bg-white dark:text-black font-medium hover:scale-105 transition">
              Buy Now
            </button>
            <button className="px-8 py-3 cursor-pointer rounded-full border border-black dark:border-white text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition">
              Learn More
            </button>
          </div>
        </motion.div>

        {/* RIGHT PRODUCT IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center"
        >
          <Image
            src="/images/product.png"   // 👈 apni product image yaha rakho
            alt="Product Image"
            width={420}
            height={420}
            className="object-contain drop-shadow-2xl cursor-pointer"
            priority
          />
        </motion.div>

      </div>
    </section>
  );
}
