import Image from "next/image";

function DiscoverSection() {
  return (
    <section className="bg-emerald-50 py-20 px-4">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Text */}
        <div>
          <h3 className="text-3xl font-bold text-emerald-700">
            Discover the Natural Power
          </h3>
          <p className="mt-6 text-gray-700 leading-relaxed">
            Our formula combines plant-based ingredients that work with
            your body — not against it — to support sustainable wellness.
          </p>

          <ul className="mt-6 space-y-3 text-gray-700">
            <li>✔ Clinically studied ingredients</li>
            <li>✔ No harsh stimulants</li>
            <li>✔ Made in FDA-registered facility</li>
          </ul>
        </div>

        {/* Image */}
        <div className="
          relative
          h-80 md:h-[22rem]
          rounded-2xl
          overflow-hidden
          shadow-xl
        ">
          <Image
            src="/images/discover.jfif"
            alt="Natural wellness ingredients"
            fill
            className="object-cover"
            priority
          />
        </div>

      </div>
    </section>
  );
}

export default DiscoverSection;
