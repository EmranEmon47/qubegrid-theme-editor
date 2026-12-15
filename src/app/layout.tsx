import type { Metadata } from "next";
import { DM_Sans, Fraunces, Lora, Work_Sans } from "next/font/google";
import { STORE_FONTS, type StoreFont } from "@/constants/fonts";
import "./globals.css";

const workSans = Work_Sans({ subsets: ["latin"], variable: "--font-work-sans", display: "swap" });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", display: "swap" });
const lora = Lora({ subsets: ["latin"], variable: "--font-lora", display: "swap" });
const fontVariables: Record<StoreFont, string> = {
  "Work Sans": workSans.variable,
  Fraunces: fraunces.variable,
  "DM Sans": dmSans.variable,
  Lora: lora.variable,
};
const loadedFonts = STORE_FONTS.map((font) => fontVariables[font]).join(" ");

export const metadata: Metadata = {
  title: "QubeGrid Theme Editor",
  description: "Customize and preview the Ember & Oak Coffee storefront.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={loadedFonts}>
      <body>{children}</body>
    </html>
  );
}
