"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";

export default function BlogGridClient({ blogs }) {
  const [search, setSearch] = useState("");

  const filteredBlogs = useMemo(() => {
    return blogs.filter((b) =>
      b.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, blogs]);

  return (
    <>
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-emerald-700">Our Blog</h2>
        <p className="mt-3 text-gray-600">
          Expert-backed insights on natural health & wellness
        </p>
      </div>

      {/* Search */}
      <div className="mb-10 max-w-md mx-auto">
        <input
          type="text"
          placeholder="Search blog..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="
            w-full px-4 py-3 rounded-xl
            bg-white/70 backdrop-blur
            border border-white/40
            shadow focus:outline-none
            focus:ring-2 focus:ring-emerald-400
          "
        />
      </div>

      {/* Grid */}
      <div className="grid md:grid-cols-3 gap-8">
        {filteredBlogs.map((blog) => (
          <Link
            key={blog._id}
            href={`/blog/${blog.slug}`}
            className="
              group rounded-2xl overflow-hidden
              bg-white/60 backdrop-blur-lg
              border border-white/30
              shadow-md hover:shadow-2xl
              transition-all duration-500
            "
          >
            {/* Image */}
            <div className="relative h-56 overflow-hidden">
              <Image
                src={blog.featuredImage?.url}
                alt={blog.title}
                fill
                className="object-cover group-hover:scale-110 transition"
              />
            </div>

            {/* Content */}
            <div className="p-6">
              <h3 className="text-lg font-semibold group-hover:text-emerald-700">
                {blog.title}
              </h3>

              <p className="mt-3 text-sm text-gray-600 line-clamp-3">
                {blog.metaDescription}
              </p>

              <span className="inline-block mt-4 text-emerald-700 font-medium">
                Read Blog →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
