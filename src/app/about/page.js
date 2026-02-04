export const metadata = {
  title: "About Slimora | Trusted Health, Wellness & Weight Loss Resource in the USA",
  description:
    "Slimora.living is a trusted USA-based health and wellness platform providing honest weight loss reviews, nutrition guidance, fitness tips, and science-backed supplement insights.",
};

export default function AboutSlimora() {
  return (
    <section className="py-16 bg-white dark:bg-black">
      <div className="max-w-5xl mx-auto px-4">

        {/* PAGE HEADING */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-neutral-800 dark:text-white">
            About Slimora
          </h1>
          <p className="mt-4 text-neutral-600 dark:text-neutral-300">
            A trusted health, wellness, and weight loss information platform for USA readers.
          </p>
        </div>

        {/* CONTENT */}
        <div className="space-y-6 text-neutral-700 dark:text-neutral-300 text-base leading-relaxed">
          
          <p>
            <strong>Slimora.living</strong> is a health and wellness information website
            created to help people across the United States make smarter, safer, and
            more informed decisions about their health, weight management, and lifestyle.
          </p>

          <p>
            We publish easy-to-understand content focused on{" "}
            <strong>weight loss, nutrition, fitness, metabolism, gut health, and overall wellness</strong>.
            Our goal is to simplify complex health topics and present them in a way that
            is practical, transparent, and helpful for everyday life.
          </p>

          <p>
            At Slimora, we strongly believe that sustainable weight loss and long-term
            wellness come from balance — not extreme dieting, quick fixes, or misleading
            claims. That’s why our articles are built around{" "}
            <strong>science-backed information, real-world research, and user-focused insights</strong>.
          </p>

          <p>
            Our website may include reviews of dietary supplements, wellness products,
            and health programs available in the USA market. Some links may be affiliate
            links, meaning we may earn a small commission at no extra cost to you.
            However, this never influences our editorial integrity or the accuracy of our content.
          </p>

          <p>
            Slimora does not provide medical advice. All content published on this site
            is for educational and informational purposes only. We always encourage
            readers to consult licensed healthcare professionals before starting any
            diet, supplement, or fitness program.
          </p>

          <p>
            Transparency, trust, and reader well-being are at the core of Slimora.
            We continuously update our content to align with current health research,
            industry standards, and Google’s quality guidelines.
          </p>

          <p>
            Thank you for trusting <strong>Slimora.living</strong> as your reliable source
            for health and wellness information in the United States.
          </p>

        </div>

      </div>
    </section>
  );
}
