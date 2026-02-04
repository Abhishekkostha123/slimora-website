import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-emerald-600 text-white">
      <div className="max-w-7xl mx-auto px-6 py-10 sm:py-14 flex flex-col md:flex-row justify-between items-center gap-8">
        
        {/* Brand */}
        <div className="flex flex-col items-center md:items-start gap-3 text-center md:text-left">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-emerald-600 font-bold text-lg">
              S
            </div>
            <span className="font-semibold text-lg tracking-wide">
              Slimora<span className="text-white/80">.living</span>
            </span>
          </div>

          <p className="max-w-sm text-sm text-white/80 leading-relaxed">
            Slimora.living is an independent health & wellness blog focused on
            fitness, nutrition, lifestyle improvement, and honest wellness reviews
            to help you make informed, healthier choices.
          </p>
        </div>

        {/* Navigation */}
        <nav className="flex flex-wrap justify-center md:justify-end gap-5 text-sm font-medium">
          <Link href="/" className="hover:text-white/80 transition-colors">
            Home
          </Link>

          <Link href="/about" className="hover:text-white/80 transition-colors">
            About Slimora
          </Link>

          <Link href="/blog" className="hover:text-white/80 transition-colors">
            Health Blogs
          </Link>

          <Link href="/privacy&policy" className="hover:text-white/80 transition-colors">
            Privacy Policy
          </Link>

       
        </nav>
      </div>

      {/* Disclaimer */}
      <div className="max-w-7xl mx-auto px-6 py-6 border-t border-white/20">
        <p className="text-[11px] sm:text-xs text-center text-white/80 leading-relaxed">
          The information provided on Slimora.living is for educational and
          informational purposes only and should not be considered medical advice.
          Always consult a qualified healthcare professional before making any
          health or lifestyle changes.
        </p>

        <p className="text-[10px] sm:text-[11px] text-center text-white/60 mt-2">
          © {new Date().getFullYear()} Slimora.living — All rights reserved.
        </p>
      </div>
    </footer>
  );
}
