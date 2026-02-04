import Image from "next/image";
import Link from "next/link";

function LifestyleCTA() {
  return (
    <section className="bg-emerald-600 py-20 px-4 text-white">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Image */}
        <div className="relative h-80 md:h-[380px] rounded-2xl overflow-hidden shadow-xl">
          <Image
            src="/images/healthywomen.jfif"
            alt="Healthy lifestyle and wellness journey"
            fill
            priority
            className="object-cover"
          />
        </div>

        {/* Text */}
        <div>
          <h3 className="text-3xl md:text-4xl font-extrabold leading-tight">
            Real Health. Honest Guidance.
            <span className="block text-emerald-100">
              No Shortcuts. No Fake Promises.
            </span>
          </h3>

          <p className="mt-5 text-emerald-100 text-lg leading-relaxed">
            At <span className="font-semibold text-white">Slimora</span>, we believe
            in sustainable wellness. Explore in-depth health blogs, practical
            lifestyle tips, and honest reviews that help you make smarter choices
            for your body, mind, and long-term health.
          </p>

          {/* CTA */}
          <Link
            href="/blog"
            className="
              inline-block mt-8
              px-10 py-4 rounded-xl
              bg-white text-emerald-700 font-semibold text-lg
              shadow-lg shadow-emerald-900/20
              transition-all duration-300
              hover:-translate-y-1 hover:bg-emerald-50
              focus:outline-none focus-visible:ring-4 focus-visible:ring-white/40
            "
          >
            Explore Health & Wellness Blogs
          </Link>
        </div>

      </div>
    </section>
  );
}

export default LifestyleCTA;
