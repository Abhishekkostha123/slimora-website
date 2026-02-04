import Image from "next/image";
import Link from "next/link";

async function getBlogs() {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/blog/get-all`,
    { cache: "no-store" }
  );

  const data = await res.json();
  return data.slice(0, 5);
}

export default async function SomeBlogSection() {
  const blogs = await getBlogs();

  return (
    <section className="bg-gradient-to-b from-emerald-50 to-white py-20 px-4">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-extrabold text-emerald-700">
            Latest From Our Blog
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-gray-600">
            Expert-backed insights on natural health, weight loss & wellness
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 auto-rows-fr">
          {blogs.map((blog, index) => {
            const isFeatured = index === 0;

            return (
              <Link
                key={blog._id}
                href={`/blog/${blog.slug}`}
                className={`group relative rounded-2xl overflow-hidden bg-white shadow-md 
                hover:shadow-2xl transition-all duration-300 hover:-translate-y-1
                ${isFeatured ? "sm:col-span-2 lg:col-span-2" : ""}`}
              >
                {/* Image */}
                <div className={`relative w-full ${isFeatured ? "h-72" : "h-56"}`}>
                  <Image
                    src={blog.featuredImage?.url || "/placeholder.jpg"}
                    alt={blog.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    priority={isFeatured}
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-xs uppercase tracking-wide text-emerald-600 font-semibold">
                    {new Date(blog.createdAt).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>

                  <h3 className="mt-2 text-lg md:text-xl font-bold text-gray-900 group-hover:text-emerald-700 transition">
                    {blog.title}
                  </h3>

                  <p className="mt-3 text-sm text-gray-600 line-clamp-3">
                    {blog.excerpt || "Read this article to learn more..."}
                  </p>

                  <span className="inline-block mt-4 text-sm font-semibold text-emerald-700 group-hover:underline">
                    Read More →
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-14">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl 
            bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition"
          >
            View All Blogs
          </Link>
        </div>

      </div>
    </section>
  );
}
