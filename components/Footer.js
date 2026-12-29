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
      className="relative bg-[#062916] text-[#FFF8EE] pt-14 pb-8 overflow-hidden"
    >
      {/* Background Image (temple anchored on the right) */}
      <Image
        src="/sai-brahma-2/footer-bg.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-right pointer-events-none"
      />
      {/* Light overlay only on the left for text readability; right temple stays clear */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#062916]/65 via-[#062916]/15 to-transparent" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr] gap-10 lg:gap-16 pb-10 border-b border-[#E7B22F]/35">
          {/* Short Introduction */}
          <div>
            <Link
              href="#home"
              className="inline-flex items-center gap-3.5 mb-4 min-w-0"
              aria-label="Sai Brahma Home"
            >
              <Image
                src="/sai-brahma-2/only-logo.png"
                alt="Sai Brahma Logo"
                width={100}
                height={100}
                className="h-16 w-16 sm:h-20 sm:w-20 object-contain shrink-0"
              />
              <div className="flex flex-col leading-tight min-w-0">
                <span className="font-serif text-[30px] sm:text-[38px] font-bold tracking-tight text-white leading-none">
                  Sai Brahma
                </span>
                <span className="mt-1.5 text-[11px] sm:text-[13px] font-medium text-[#E7B22F] tracking-[0.01em] whitespace-nowrap">
                  A Journey of Spiritual Wisdom, Self-Discovery &amp; Self Growth
                </span>
              </div>
            </Link>
            <p className="text-sm sm:text-[15px] font-normal leading-relaxed text-[#FFF8EE]/85 max-w-md">
              Sai Brahma is a platform dedicated to exploring the teachings of
              Sai Baba, the wisdom of Sanatana Dharma and the journey towards
              self-discovery and inner peace.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-[family-name:var(--font-cinzel)] text-lg font-normal text-[#E7B22F] mb-4 whitespace-nowrap">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm text-[#FFF8EE]/85">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="hover:text-[#E7B22F] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Spiritual Insights */}
          <div>
            <h3 className="font-[family-name:var(--font-cinzel)] text-lg font-normal text-[#E7B22F] mb-4 whitespace-nowrap">
              Spiritual Insights
            </h3>
            <ul className="space-y-2 text-sm text-[#FFF8EE]/85">
              {INSIGHT_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="hover:text-[#E7B22F] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Additional Links */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FFF8EE]/75">
          <p>
            © {year} Sai Brahma. All Rights Reserved. | Developed by{" "}
            <a
              href="https://jayamwebsolutions.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#FDE89A] hover:text-white underline underline-offset-2 transition-colors"
            >
              Jayam Web Solutions
            </a>
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="#privacy"
              className="hover:text-[#E7B22F] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="#sitemap"
              className="hover:text-[#E7B22F] transition-colors"
            >
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
