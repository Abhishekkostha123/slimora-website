"use client";
import Link from "next/link";
import { HeartPulse, Activity, Leaf } from "lucide-react";

export default function FirstPageSec() {
  return (
    <section className="relative overflow-hidden bg-[#f6fdf9] py-28 px-4">
      {/* Decorative background blobs */}
      <div className="pointer-events-none absolute -top-32 right-0 h-[26rem] w-[26rem] rounded-full bg-emerald-300/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 left-0 h-[26rem] w-[26rem] rounded-full bg-green-300/30 blur-3xl" />

      {/* Content */}
      <div className="relative mx-auto max-w-6xl text-center">
        {/* Icons */}
        <div className="mb-8 flex justify-center gap-6 text-emerald-600">
          <HeartPulse size={36} />
          <Activity size={36} />
          <Leaf size={36} />
        </div>

        {/* Badge */}
        <span className="mb-6 inline-flex items-center gap-2 rounded-full bg-emerald-100 px-6 py-2 text-sm font-semibold tracking-wide text-emerald-700 shadow-sm">
          🌿 Health • Fitness • Wellness
        </span>

        {/* Heading */}
        <h1 className="mt-6 text-4xl font-extrabold leading-tight text-gray-900 md:text-6xl lg:text-7xl">
          Transform Your Health
          <span className="mt-3 block bg-gradient-to-r from-emerald-600 via-green-500 to-emerald-700 bg-clip-text text-transparent">
            The Real Way
          </span>
        </h1>

        {/* Description */}
        <p className="mx-auto mt-8 max-w-3xl text-lg leading-relaxed text-gray-600 md:text-xl">
          At <span className="font-semibold text-gray-800">Slimora</span>, we focus on{" "}
          <span className="font-medium text-gray-800">real health results</span>, not fake promises.
          <br className="hidden md:block" />
          From fat loss to energy, gut health to mental clarity — we review wellness
          solutions backed by{" "}
          <span className="font-medium text-gray-800">real people & real experiences</span>.
        </p>

        {/* CTA Button */}
        <div className="mt-14 flex flex-col items-center justify-center gap-5 sm:flex-row">
          <Link
            href="/blog"
            className="inline-block text-center
              rounded-2xl
              bg-gradient-to-r from-emerald-600 to-green-500
              px-10 py-4
              text-lg font-semibold text-white
              shadow-md shadow-emerald-500/30
              transition-all duration-300
              hover:-translate-y-1 hover:shadow-lg hover:shadow-emerald-500/40
              focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300
            "
          >
            Explore Wellness Blogs
          </Link>
        </div>
      </div>
    </section>
  );
}
