"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

const QUICK_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Spiritual Insights", href: "#teachings" },
  { label: "Spiritual Energy Centres", href: "#centres" },
  { label: "Suggested Reading", href: "#reading" },
  { label: "Gallery", href: "#gallery" },
  { label: "Share & Inspire", href: "#let-us-know" },
  { label: "Contact Us", href: "#contact" },
];

const INSIGHT_LINKS = [
  { label: "Sanatana Dharma", href: "#sanatana-dharma" },
  { label: "Spiritual Growth & Self-Discovery", href: "#spiritual-growth" },
  { label: "Meditation", href: "#meditation" },
  { label: "Breathing Exercises", href: "#breathing-exercises" },

  { label: "Spiritual Symbols", href: "#spiritual-symbols" },
  { label: "Gems from Swami", href: "#gems-from-swami" },
];

export default function Footer() {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer
      id="contact"
      className="relative bg-white text-[#3a1019] border-t-2 border-[#E7B22F] pt-14 pb-8"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-[#E7B22F]/35">
          {/* Short Introduction */}
          <div className="lg:col-span-2">
            <Link href="#home" className="inline-block mb-4">
              <Image
                src="/sai-brahma-2/bg-removed-logo.png"
                alt="Sai Brahma"
                width={180}
                height={70}
                className="h-14 w-auto object-contain"
              />
            </Link>
            <p className="text-sm sm:text-[15px] font-normal leading-relaxed text-gray-700 max-w-md">
              Sai Brahma is a platform dedicated to exploring the teachings of
              Sai Baba, the wisdom of Sanatana Dharma and the journey towards
              self-discovery and inner peace.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-[family-name:var(--font-cinzel)] text-lg font-normal text-[#6e0418] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm text-gray-700">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="hover:text-[#AA032F] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Spiritual Insights */}
          <div>
            <h3 className="font-[family-name:var(--font-cinzel)] text-lg font-normal text-[#6e0418] mb-4">
              Spiritual Insights
            </h3>
            <ul className="space-y-2 text-sm text-gray-700">
              {INSIGHT_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="hover:text-[#AA032F] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Additional Links */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-600">
          <p>
            © {year} Sai Brahma. All Rights Reserved. | Developed by{" "}
            <a
              href="https://jayamwebsolutions.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#8E061D] hover:text-[#AA032F] underline underline-offset-2 transition-colors"
            >
              Jayam Web Solutions
            </a>
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="#privacy"
              className="hover:text-[#AA032F] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="#sitemap"
              className="hover:text-[#AA032F] transition-colors"
            >
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
