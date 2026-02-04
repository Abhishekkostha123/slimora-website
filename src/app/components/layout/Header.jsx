"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-emerald-100 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 cursor-pointer">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white font-bold">
            S
          </div>
          <span className="text-xl font-extrabold tracking-tight text-gray-900">
            Slim<span className="text-emerald-600">ora</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-700">
          <Link href="/" className="hover:text-emerald-600 transition">
            Home
          </Link>
          <Link href="/about" className="hover:text-emerald-600 transition">
            About
          </Link>
          <Link href="/privacy&policy" className="hover:text-emerald-600 transition">
            Privacy&Policy
          </Link>
          <Link href="/mitolyn" className="hover:text-emerald-600 transition">
            Mitolyn
          </Link>
        </nav>

        {/* CTA */}
        <div className="hidden md:block">
          <Link
            href="/blog"
            className="
              cursor-pointer rounded-xl
              bg-emerald-600 px-6 py-2.5
              text-sm font-semibold text-white
              shadow-sm shadow-emerald-500/30
              transition-all
              hover:-translate-y-0.5 hover:bg-emerald-700
              focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300
            "
          >
            Blog →
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="
            md:hidden cursor-pointer
            rounded-lg p-2
            text-gray-700
            hover:bg-emerald-50
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300
          "
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden border-t border-emerald-100 bg-white">
          <nav className="flex flex-col gap-2 px-6 py-4 text-sm font-medium text-gray-700">
            <Link href="/" onClick={() => setOpen(false)} className="py-2 hover:text-emerald-600">
              Home
            </Link>
            <Link href="/about" onClick={() => setOpen(false)} className="py-2 hover:text-emerald-600">
              About
            </Link>
            <Link href="/reviews" onClick={() => setOpen(false)} className="py-2 hover:text-emerald-600">
              Privacy&Policy
            </Link>
            <Link href="/faq" onClick={() => setOpen(false)} className="py-2 hover:text-emerald-600">
              Mitolyn
            </Link>

            <Link
              href="/blog"
              onClick={() => setOpen(false)}
              className="
                mt-3 inline-flex items-center justify-center
                rounded-xl bg-emerald-600 px-6 py-3
                text-white font-semibold
                shadow-sm shadow-emerald-500/30
                hover:bg-emerald-700
              "
            >
              Visit Blog →
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
