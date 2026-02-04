"use client";

import Image from "next/image";

export default function IngredientsSection() {
  return (
    <section className="py-16 bg-white dark:bg-black">
      <div className="max-w-7xl mx-auto px-4">

        {/* HEADING */}
        <div className="text-center mb-12">
  <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-white leading-tight">
  Inside every Mitolyn capsule{" "}
  <span className="relative inline-block px-4 py-1 mx-1 
    bg-gradient-to-r from-sky-500 to-emerald-500 
    text-white font-semibold shadow-lg
    before:absolute before:inset-0 before:rounded-full 
    before:bg-gradient-to-r before:from-sky-400 before:to-emerald-400
    before:blur-md before:opacity-40 before:-z-10">
    you&apos;ll find
  </span>
  :
</h2>
          <p className="mt-4 text-neutral-700 dark:text-neutral-300 max-w-3xl mx-auto">
            A unique proprietary blend of 6 rare ingredients that promote{" "}
            <span className="font-semibold text-black dark:text-white">
              calorie-burning mitochondria!
            </span>
          </p>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {/* CARD 1 */}
          <IngredientCard
            img="/ingredients/maquie_barry.jfif"
            title="Maqui Berry"
            desc="Exotic purple fruit packed full of special antioxidant anthocyanin"
            points={[
              "Promotes mitochondria",
              "Supports a healthy heart",
              "Supports healthy cholesterol",
            ]}
          />

          {/* CARD 2 */}
          <IngredientCard
            img="/ingredients/rhodiola.jfif"
            title="Rhodiola"
            desc="Adaptogen bursting with over 140 polyphenols like rosavin and salidroside"
            points={[
              "Promotes mitochondria",
              "Reduces stress & improves mood",
              "Supports brain health",
            ]}
          />

          {/* CARD 3 */}
          <IngredientCard
            img="/ingredients/Haematococcus.jfif"
            title="Haematococcus"
            desc="Unique red algae crammed full of the mighty red antioxidant astaxanthin"
            points={[
              "Promotes mitochondria",
              "Supports healthy joints",
              "Supports immune response",
            ]}
          />

          {/* CARD 4 */}
          <IngredientCard
            img="/ingredients/amla.jfif"
            title="Amla"
            desc="Special fruit rich in flavonoids, antioxidants and essential nutrients"
            points={[
              "Promotes mitochondria",
              "Supports healthy digestion",
              "Supports vision",
            ]}
          />

          {/* CARD 5 */}
          <IngredientCard
            img="/ingredients/coaccao.jfif"
            title="Theobroma Cacao"
            desc="Tropical superfood overflowing with epicatechin - a natural flavonoid"
            points={[
              "Promotes mitochondria",
              "Supports healthy blood pressure",
              "Natural aphrodisiac",
            ]}
          />

          {/* CARD 6 */}
          <IngredientCard
            img="/ingredients/Schisandra.jfif"
            title="Schisandra"
            desc="Powerful calorie-burning red berries brimming with antioxidant compounds"
            points={[
              "Promotes mitochondria",
              "Supports liver health",
              "Maintains skin elasticity",
            ]}
          />

        </div>
      </div>
    </section>
  );
}

/* CARD COMPONENT */
function IngredientCard({ img, title, desc, points }) {
  return (
    <div className="group relative rounded-xl p-[1.5px] 
      bg-gradient-to-r from-sky-500 via-emerald-500 to-sky-500
      bg-[length:200%_200%]
      transition-all duration-500
      hover:animate-gradientMove">

      {/* INNER CARD */}
      <div
        className="relative bg-white dark:bg-neutral-900 
        rounded-xl p-5 text-center
        border border-neutral-200 dark:border-neutral-800
        transition-all duration-500
        group-hover:-translate-y-2
        group-hover:shadow-[0_20px_40px_rgba(14,165,233,0.25)]"
      >

        {/* IMAGE */}
        <div className="relative w-full h-40 mb-4 rounded-lg overflow-hidden">
          <Image
            src={img}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        {/* TITLE */}
        <h3 className="text-xl font-semibold text-neutral-800 dark:text-white">
          {title}
        </h3>

        {/* DESC */}
        <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
          {desc}
        </p>

        {/* POINTS */}
        <ul className="mt-4 space-y-2 text-sm text-left">
          {points.map((point, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="text-emerald-600 font-bold">✔</span>
              <span className="text-neutral-700 dark:text-neutral-300">
                {point}
              </span>
            </li>
          ))}
        </ul>

        {/* GRADIENT GLOW */}
        <div className="absolute inset-0 rounded-xl 
          bg-gradient-to-r from-sky-400 to-emerald-00 
          opacity-0 blur-2xl -z-10
          transition-opacity duration-500
          group-hover:opacity-30" />
      </div>
    </div>
  );
}

