import type { Metadata } from "next";
import { Cinzel, Cormorant_Garamond, Mukta, Tiro_Devanagari_Sanskrit } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const cormorant = Cormorant_Garamond({ variable: "--font-cormorant", subsets: ["latin"], weight: ["500", "600", "700"], style: ["normal", "italic"] });
const cinzel = Cinzel({ variable: "--font-cinzel", subsets: ["latin"], weight: ["500", "600", "700"] });
const mukta = Mukta({ variable: "--font-mukta", subsets: ["latin", "devanagari"], weight: ["300", "400", "500", "600", "700"] });
const devanagari = Tiro_Devanagari_Sanskrit({ variable: "--font-devanagari", subsets: ["devanagari"], weight: "400", style: ["normal", "italic"] });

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
    description: "Value-based, holistic CBSE education on the banks of Maa Ganga, in the sacred land of Haridwar.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const fonts = [cormorant, cinzel, mukta, devanagari].map((f) => f.variable).join(" ");
  return (
    <html lang="en" className={`${fonts} antialiased`}>
      <body className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
