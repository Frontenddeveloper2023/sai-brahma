"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MessageSquareHeart, Mail } from "lucide-react";
import { FOOTER_QUICK_LINKS, FOOTER_TEACHINGS } from "@/data/homeData";

export default function ConnectFooter() {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <>
      {/* 14. Let Us Know & 15. Contact Us */}
      <section className="relative py-24 bg-[#FFF8EE] text-[#3a1019]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* 14. Let Us Know */}
            <div
              id="let-us-know"
              className="rounded-3xl p-8 sm:p-10 bg-white border border-[#E7B22F]/45 shadow-[0_14px_40px_rgba(142,6,29,0.08)]"
            >
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#DC175C] to-[#AA032F] text-[#FFF8EE] flex items-center justify-center mb-6">
                <MessageSquareHeart className="w-6 h-6" />
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#DC175C] mb-2">
                Share Your Spiritual Experiences and Discoveries
              </p>
              <h2 className="font-[family-name:var(--font-cinzel)] text-3xl text-[#8E061D] mb-4">
                Let Us Know
              </h2>
              <p className="text-base leading-relaxed text-[#4f2029]/90 mb-8">
                Have you visited a spiritual centre, discovered a place of
                significance or experienced something meaningful on your
                spiritual journey? We welcome you to share your experiences,
                knowledge and information about spiritual centres and their
                activities. Your contribution may help others discover and
                learn.
              </p>
              <Link
                href="#contact"
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.14em] text-[#FFF8EE] bg-gradient-to-r from-[#8E061D] via-[#AA032F] to-[#DC175C] shadow-md hover:scale-[1.03] transition-all"
              >
                <span>Share Your Experience</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            {/* 15. Contact Us */}
            <div
              id="contact"
              className="rounded-3xl p-8 sm:p-10 bg-gradient-to-br from-[#8E061D] via-[#AA032F] to-[#6e041b] text-[#FFF8EE] border border-[#E7B22F]/50 shadow-[0_14px_40px_rgba(142,6,29,0.25)]"
            >
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#E7B22F] to-[#CF6A0B] text-[#1a0308] flex items-center justify-center mb-6">
                <Mail className="w-6 h-6" />
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FDE89A] mb-2">
                Get In Touch
              </p>
              <h2 className="font-[family-name:var(--font-cinzel)] text-3xl text-[#FFF8EE] mb-4">
                Connect with Sai Brahma
              </h2>
              <p className="text-base leading-relaxed text-[#FFF8EE]/90 mb-8">
                We welcome your questions, thoughts and suggestions. Get in
                touch with us to share your feedback or learn more about the
                content and resources available on Sai Brahma.
              </p>
              <Link
                href="mailto:contact@saibrahma.org"
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.14em] text-[#1a0308] bg-gradient-to-r from-[#E7B22F] via-[#f7d87c] to-[#CF6A0B] shadow-md hover:scale-[1.03] transition-all"
              >
                <span>Contact Us</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 16. Footer */}
      <footer className="relative bg-[#1a0308] text-[#FFF8EE] border-t border-[#E7B22F]/35 pt-16 pb-10">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#E7B22F]/20">
            {/* Brand */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-5">
                <Image
                  src="/bg-removed-logo.png"
                  alt="Sai Brahma"
                  width={120}
                  height={52}
                  className="h-12 w-auto object-contain"
                />
              </div>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#FFF8EE]/80 max-w-md">
                Sai Brahma is a platform dedicated to exploring the teachings of
                Sai Baba, the wisdom of Sanatana Dharma and the journey towards
                self-discovery and inner peace.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-[family-name:var(--font-cinzel)] text-lg text-[#E7B22F] mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2.5 text-sm text-[#FFF8EE]/80">
                {FOOTER_QUICK_LINKS.map((link) => (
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

            {/* Teachings */}
            <div>
              <h3 className="font-[family-name:var(--font-cinzel)] text-lg text-[#E7B22F] mb-4">
                Teachings
              </h3>
              <ul className="space-y-2.5 text-sm text-[#FFF8EE]/80">
                {FOOTER_TEACHINGS.map((link) => (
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

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FFF8EE]/65">
            <p>© {year} Sai Brahma. All Rights Reserved.</p>
            <div className="flex items-center gap-6">
              <Link href="#privacy" className="hover:text-[#E7B22F] transition-colors">
                Privacy Policy
              </Link>
              <Link href="#terms" className="hover:text-[#E7B22F] transition-colors">
                Terms of Use
              </Link>
              <Link href="#sitemap" className="hover:text-[#E7B22F] transition-colors">
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
