import { Roboto_Condensed, Inter } from "next/font/google";
import "./globals.css";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";

const robotoCondensed = Roboto_Condensed({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-roboto-condensed",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
});

export const metadata = {
  title: "Slimora -Home",
  description: "Real health. Real results.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`
          min-h-screen flex flex-col
          ${robotoCondensed.variable} ${inter.variable}
          antialiased bg-white
        `}
      >
        <Header />

        {/* MAIN CONTENT */}
        <main className="relative flex-1 w-full">
          
          {/* Background pattern (NON-INTERACTIVE) */}
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,#8080800a_1px,transparent_100px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]" />

          {/* Page content */}
          <div className="mx-auto w-full max-w-7xl px-4 py-8">
            {children}
          </div>
        </main>

        <Footer />
      </body>
    </html>
  );
}
