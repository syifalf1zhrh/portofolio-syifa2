import type { Metadata } from "next";
import { Bodoni_Moda, Cormorant_Garamond, Monsieur_La_Doulaise, Outfit } from "next/font/google";
import "./globals.css";
import { profile } from "@/data/profile";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-bodoni",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-outfit",
  display: "swap",
});

const monsieur = Monsieur_La_Doulaise({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-monsieur",
  display: "swap",
});

const description =
  "Editorial portfolio of Syifa Alfi Zahrah, a Bachelor of Applied Science (D4) student in Internet Technology Engineering at Universitas Gadjah Mada, preparing for a first internship in IT support and IT infrastructure.";

export const metadata: Metadata = {
  title: {
    default: "Syifa Alfi Zahrah — Editorial Portfolio",
    template: "%s — Syifa Alfi Zahrah",
  },
  description,
  keywords: [
    "Syifa Alfi Zahrah",
    "IT Support internship",
    "IT Infrastructure",
    "Internet Technology Engineering",
    "Universitas Gadjah Mada",
    "Yogyakarta",
    "portfolio",
  ],
  authors: [{ name: profile.name }],
  openGraph: {
    title: "Syifa Alfi Zahrah — Editorial Portfolio",
    description,
    type: "website",
    locale: "en_US",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${bodoni.variable} ${cormorant.variable} ${outfit.variable} ${monsieur.variable}`}
    >
      <body className="min-h-screen overflow-x-hidden">
        <a className="skip-link" href="#content">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
