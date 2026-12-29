import { Marcellus, Cormorant_Garamond, Jost } from "next/font/google";
import LotusScrollIndicator from "@/components/LotusScrollIndicator";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import "./globals.css";

const marcellus = Marcellus({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const jost = Jost({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata = {
  title: "Sai Brahma | A Journey of Spiritual Wisdom & Inner Peace",
  description:
    "Explore the timeless wisdom of Sanatana Dharma, the teachings of Sai Baba, self-discovery, meditation practices, and sacred spiritual energy centres.",
  icons: {
    icon: "/sai-brahma-2/bg-removed-logo.png",
    shortcut: "/sai-brahma-2/bg-removed-logo.png",
    apple: "/sai-brahma-2/bg-removed-logo.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${marcellus.variable} ${cormorant.variable} ${jost.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#1a0308] text-[#fff8ee] font-sans overflow-x-hidden selection:bg-[#E7B22F] selection:text-[#8E061D]">
        <LotusScrollIndicator />
        <ScrollToTopButton />
        {children}
      </body>
    </html>
  );
}
