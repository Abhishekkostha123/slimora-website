// pages/privacy-policy.js
"use-client"

export const metadata = {
  title: "Privacy Policy | Slimora.living – Health & Wellness Blog",
  description: "Learn how Slimora.living collects, uses, and protects your personal information. Our Privacy Policy explains data practices for our USA-based health, fitness, and wellness blog, fully compliant with Google and FTC guidelines.",
};


export default function PrivacyPolicy() {
  return (
    <>


      <main className="max-w-5xl mx-auto p-6 text-gray-800">
        <h1 className="text-4xl font-bold mb-6">Privacy Policy</h1>

        <p className="mb-4">
          Welcome to <strong>Slimora.living</strong>. Your privacy is important to us.
          This Privacy Policy explains how we collect, use, protect, and disclose
          information when you visit our website, which focuses on health,
          fitness, wellness, nutrition, and lifestyle-related content for readers
          in the <strong>United States</strong>.
        </p>

        <p className="mb-4">
          By accessing or using Slimora.living, you agree to the practices
          described in this Privacy Policy.
        </p>

        {/* Information We Collect */}
        <h2 className="text-2xl font-semibold mt-8 mb-4">
          Information We Collect
        </h2>
        <p className="mb-4">
          We may collect the following types of information when you interact
          with our website:
        </p>
        <ul className="list-disc list-inside mb-4 space-y-1">
          <li>
            <strong>Personal Information:</strong> Such as your name or email
            address if you voluntarily subscribe to our newsletter or contact us.
          </li>
          <li>
            <strong>Non-Personal Information:</strong> Including browser type,
            IP address, device information, pages visited, and referring URLs.
          </li>
          <li>
            <strong>Cookies & Tracking Data:</strong> Used to enhance user
            experience and analyze website performance.
          </li>
        </ul>

        {/* How We Use Information */}
        <h2 className="text-2xl font-semibold mt-8 mb-4">
          How We Use Your Information
        </h2>
        <p className="mb-4">
          The information we collect may be used to:
        </p>
        <ul className="list-disc list-inside mb-4 space-y-1">
          <li>Operate, maintain, and improve Slimora.living</li>
          <li>Deliver relevant health, fitness, and wellness content</li>
          <li>Send newsletters or updates if you opt in</li>
          <li>Analyze traffic trends and user behavior</li>
          <li>Comply with legal obligations under U.S. laws</li>
        </ul>

        {/* Cookies */}
        <h2 className="text-2xl font-semibold mt-8 mb-4">
          Cookies and Tracking Technologies
        </h2>
        <p className="mb-4">
          Slimora.living uses cookies, web beacons, and similar technologies to
          understand how visitors interact with our site. Cookies help us
          improve content quality and user experience.
        </p>
        <p className="mb-4">
          You can choose to disable cookies through your browser settings.
          However, disabling cookies may affect certain site features.
        </p>

        {/* Third Parties */}
        <h2 className="text-2xl font-semibold mt-8 mb-4">
          Third-Party Services
        </h2>
        <p className="mb-4">
          We may use third-party services such as Google Analytics, advertising
          partners, or affiliate platforms. These third parties may collect data
          in accordance with their own privacy policies.
        </p>
        <p className="mb-4">
          Slimora.living does not control and is not responsible for the privacy
          practices of external websites or services.
        </p>

        {/* Affiliate Disclosure */}
        <h2 className="text-2xl font-semibold mt-8 mb-4">
          Affiliate Links & Advertising Disclosure
        </h2>
        <p className="mb-4">
          Slimora.living may contain affiliate links to products or services.
          This means we may earn a commission at no additional cost to you if
          you choose to make a purchase through these links.
        </p>
        <p className="mb-4">
          All opinions expressed on this site are our own. Affiliate partnerships
          do not influence our editorial content, reviews, or recommendations.
          This disclosure complies with the <strong>FTC guidelines</strong> for
          the United States.
        </p>

        {/* Data Security */}
        <h2 className="text-2xl font-semibold mt-8 mb-4">
          Data Security
        </h2>
        <p className="mb-4">
          We take reasonable measures to protect your information from
          unauthorized access, misuse, or disclosure. However, no method of data
          transmission over the Internet is 100% secure.
        </p>

        {/* Children's Privacy */}
        <h2 className="text-2xl font-semibold mt-8 mb-4">
          Children’s Information
        </h2>
        <p className="mb-4">
          Slimora.living is intended for a general audience and is not directed
          toward children under the age of 13. We do not knowingly collect
          personal information from children, in compliance with the
          <strong> Children’s Online Privacy Protection Act (COPPA)</strong>.
        </p>

        {/* Consent */}
        <h2 className="text-2xl font-semibold mt-8 mb-4">
          Your Consent
        </h2>
        <p className="mb-4">
          By using Slimora.living, you hereby consent to our Privacy Policy and
          agree to its terms.
        </p>

        {/* Updates */}
        <h2 className="text-2xl font-semibold mt-8 mb-4">
          Updates to This Privacy Policy
        </h2>
        <p className="mb-4">
          We may update this Privacy Policy from time to time. Any changes will
          be posted on this page with an updated effective date.
        </p>

        {/* Contact */}
        <h2 className="text-2xl font-semibold mt-8 mb-4">
          Contact Information
        </h2>
        <p className="mb-4">
          If you have any questions regarding this Privacy Policy or our data
          practices, you may contact us at:
        </p>
        <p className="mb-4">
          <strong>Email:</strong> support@slimora.living
          <br />
          <strong>Website:</strong> https://slimora.living
        </p>

        <p className="mt-10 text-gray-500 text-sm">
          © {new Date().getFullYear()} Slimora.living. All rights reserved.
        </p>
      </main>
    </>
  );
}
