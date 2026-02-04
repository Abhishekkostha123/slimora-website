"use client";

import React from "react";
import { InfiniteMovingCards } from "../component/ui/infinite-moving-cards";

export function InfiniteMovingCardsDemo() {
  return (
    <section className="py-20 bg-white dark:bg-black relative overflow-hidden">
      
      {/* SEO HEADING */}
      <div className="max-w-4xl mx-auto text-center mb-2 px-2">
        <h2 className="text-3xl md:text-4xl font-bold text-neutral-800 dark:text-white">
          Mitolyn Reviews – Real User Results & Honest Feedback
        </h2>
        <p className="mt-4 text-neutral-600 dark:text-neutral-300 text-base md:text-lg">
          Read genuine Mitolyn weight loss reviews from people who experienced
          improved metabolism, fat burning, and energy levels.
        </p>
      </div>

      {/* MOVING CARDS */}
      <div className="h-[24rem] rounded-md flex flex-col antialiased items-center justify-center relative overflow-hidden">
        <InfiniteMovingCards
          items={testimonials}
          direction="right"
          speed="slow"
        />
      </div>

    </section>
  );
}

const testimonials = [
  {
    quote:
      "After trying multiple weight loss supplements, Mitolyn actually worked for me. Within 4 weeks, my metabolism improved and I started losing stubborn belly fat without extreme dieting.",
    name: "Rohit Sharma",
    title: "Verified Mitolyn User",
  },
  {
    quote:
      "Mitolyn reviews looked promising, but I was still skeptical. Surprisingly, my energy levels increased and food cravings reduced significantly. The weight loss feels natural.",
    name: "Anjali Verma",
    title: "Fitness Enthusiast",
  },
  {
    quote:
      "What I love about Mitolyn is that it targets the root cause of weight gain. No jitters, no crash—just steady fat loss and better focus throughout the day.",
    name: "Michael T.",
    title: "Office Professional",
  },
  {
    quote:
      "I’ve lost nearly 8 kg in two months using Mitolyn. My digestion improved, and I feel more confident. This is one of the most honest Mitolyn weight loss reviews I can give.",
    name: "Priya Singh",
    title: "Happy Customer",
  },
  {
    quote:
      "Unlike other supplements, Mitolyn supports long-term weight management. My appetite is under control, and my workouts feel more effective.",
    name: "Daniel R.",
    title: "Gym Regular",
  },
];
