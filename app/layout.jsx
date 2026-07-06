import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata = {
  title: "Aurum Lift | Premium Asansörlü Taşımacılık",
  description:
    "İzmir merkezli premium asansörlü taşımacılık, değerli eşya taşıma, depolama ve Ege Bölgesi lojistik çözümleri.",
  keywords: [
    "asansörlü taşıma",
    "İzmir asansörlü taşımacılık",
    "Ege Bölgesi nakliye",
    "piyano taşıma",
    "kasa taşıma",
    "premium lojistik",
  ],
  openGraph: {
    title: "Aurum Lift",
    description: "Ege Bölgesi için modern, güvenli ve premium asansörlü taşımacılık.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr" className={`${inter.variable} ${playfair.variable}`}>
      <body>{children}</body>
    </html>
  );
}
