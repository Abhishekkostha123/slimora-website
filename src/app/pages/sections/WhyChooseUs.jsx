import {
  Leaf,
  BadgeCheck,
  Stethoscope,
  Users,
} from "lucide-react";

function WhyChooseUs() {
  const features = [
    {
      title: "Natural Formula",
      icon: Leaf,
    },
    {
      title: "Non-GMO",
      icon: BadgeCheck,
    },
    {
      title: "Expert Backed",
      icon: Stethoscope,
    },
    {
      title: "Trusted by Thousands",
      icon: Users,
    },
  ];

  return (
    <section className="bg-white py-20 px-4">
      <div className="max-w-6xl mx-auto text-center">

        {/* Heading */}
        <h3 className="text-3xl font-bold text-emerald-700">
          Why Choose Us?
        </h3>

        {/* Cards */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          {features.map(({ title, icon: Icon }) => (
            <div
              key={title}
              className="
                group
                p-6 rounded-2xl
                border border-emerald-100
                bg-white
                shadow-sm
                transition-all duration-300
                hover:shadow-lg hover:-translate-y-2
              "
            >
              {/* Icon */}
              <div
                className="
                  w-14 h-14 mx-auto
                  rounded-full
                  bg-emerald-100
                  flex items-center justify-center
                  transition
                  group-hover:bg-emerald-600
                "
              >
                <Icon
                  size={28}
                  className="
                    text-emerald-600
                    group-hover:text-white
                    transition
                  "
                />
              </div>

              {/* Text */}
              <p className="mt-5 font-semibold text-gray-800">
                {title}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;
