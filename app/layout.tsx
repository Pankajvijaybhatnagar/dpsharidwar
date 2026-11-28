import type { Metadata } from "next";
import { Bricolage_Grotesque, DM_Sans, Instrument_Serif, Tiro_Devanagari_Sanskrit } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import "./globals.css";

const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"] });
const instrument = Instrument_Serif({ variable: "--font-instrument", subsets: ["latin"], weight: "400", style: ["normal", "italic"] });
const dmsans = DM_Sans({ variable: "--font-dmsans", subsets: ["latin"] });
const devanagari = Tiro_Devanagari_Sanskrit({ variable: "--font-devanagari", subsets: ["devanagari"], weight: "400" });

export const metadata: Metadata = {
  metadataBase: new URL("https://dpspherupur.com"),
  title: {
    default: "Haridwar DPS, Pherupur | CBSE School in Haridwar",
    template: "%s | Haridwar DPS",
  },
  description:
    "Haridwar DPS, Pherupur is a CBSE-affiliated school (Aff. No. 3530678) on Laksar Road, Haridwar, preparing secondary and senior secondary students for CBSE board examinations and beyond, with value-based, holistic education. Service Before Self.",
  keywords: ["Haridwar DPS", "DPS Pherupur", "CBSE school Haridwar", "Delhi Public School Pherupur", "school admission Haridwar"],
  openGraph: {
    title: "Haridwar DPS, Pherupur",
    description: "Value-based, holistic CBSE education in the sacred land of Haridwar.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const fonts = [bricolage, instrument, dmsans, devanagari].map((f) => f.variable).join(" ");
  return (
    <html lang="en" className={`${fonts} antialiased`}>
      <body className="flex min-h-screen flex-col">
        <ScrollProgress />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
