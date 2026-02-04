import { Leaf, HeartPulse, Activity, Brain } from "lucide-react";
import Image from "next/image";

function BenefitsSection() {
  return (
    <section className="bg-white py-20 px-4">
      <div className="max-w-6xl mx-auto text-center">

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-emerald-700">
          Benefits of Natural Wellness Formula
        </h2>

        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          Scientifically researched ingredients designed to support
          long-term health, energy, and balance.
        </p>

        {/* Center Graphic */}
        <div className="relative mt-16 flex justify-center items-center">

          {/* Center circle */}
<div className="
  relative
  w-56 h-56
  rounded-full
  bg-emerald-100
  flex items-center justify-center
  shadow-xl
">
  <Image
    src="/images/health.jfif"
    alt="Natural wellness supplement"
    width={150}
    height={200}
    className="object-contain w-full h-full drop-shadow-lg"
    priority
  />
</div>


          {/* Left benefits */}
          <div className="absolute left-0 space-y-8 text-right">
            <BenefitItem icon={<HeartPulse />} title="Heart Support" />
            <BenefitItem icon={<Brain />} title="Mental Clarity" />
          </div>

          {/* Right benefits */}
          <div className="absolute right-0 space-y-8 text-left">
            <BenefitItem icon={<Activity />} title="Daily Energy" />
            <BenefitItem icon={<Leaf />} title="Gut Balance" />
          </div>

        </div>
      </div>
    </section>
  );
}

function BenefitItem({ icon, title }) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center">
        {icon}
      </div>
      <span className="font-semibold text-gray-800">{title}</span>
    </div>
  );
}

export default BenefitsSection;
