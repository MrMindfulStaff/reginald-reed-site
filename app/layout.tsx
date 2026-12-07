import type { Metadata, Viewport } from "next";
import { Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/components/site/Nav";
import Footer from "@/components/site/Footer";
import SmoothScroll from "@/components/site/SmoothScroll";
import CommandPalette from "@/components/site/CommandPalette";
import { Analytics } from "@vercel/analytics/next";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono-jb", display: "swap" });

const description =
  "Founder & CEO of The Mindful Companies: training, staffing, childcare, real estate and the software that runs them, built as one closed loop from Milwaukee's 53206. 543+ people trained. $65M+ in wages generated.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.housereed.com"),
  title: {
    default: "Reginald Reed Jr. | Building a closed-loop economy for working people",
    template: "%s | Reginald Reed Jr.",
  },
  description,
  keywords: [
    "Reginald Reed Jr",
    "The Mindful Companies",
    "Mindful Measures",
    "REIGN",
    "workforce development",
    "custom software",
    "AI systems",
    "Milwaukee",
    "53206",
  ],
  openGraph: {
    title: "Reginald Reed Jr.",
    description,
    type: "website",
    url: "https://www.housereed.com",
  },
  twitter: { card: "summary_large_image", title: "Reginald Reed Jr.", description },
};

export const viewport: Viewport = { themeColor: "#0b0a0e" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${instrument.variable} ${mono.variable}`}>
      <body className="grain antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <Nav />
        <CommandPalette />
        <main id="main">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
