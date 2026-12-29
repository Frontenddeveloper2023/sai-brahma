"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ChevronDown, Menu, X } from "lucide-react";

const aboutLinks = [
  { label: "About Me", href: "#about" },
  { label: "Well-wishers", href: "#well-wishers" },
  { label: "Why Sai Brahma", href: "#why-sai-brahma-2" },
];

const teachingLinks = [
  { label: "Sanatana Dharma", href: "#sanatana-dharma" },
  { label: "Spiritual Growth & Self-Discovery", href: "#spiritual-growth" },
  { label: "Meditation", href: "#meditation" },
  { label: "Breathing Exercises", href: "#breathing-exercises" },
  { label: "Spiritual Symbols", href: "#spiritual-symbols" },
  { label: "Gems from Swami", href: "#gems-from-swami" },
];

const navLinkTextClass = "text-[14px] font-medium tracking-wide";

const navLinks = [
  { label: "Home", href: "#home", active: true },
  { label: "About", href: "#about", dropdown: aboutLinks },
  { label: "Spiritual Insights", href: "#teachings", dropdown: teachingLinks },
  { label: "Spiritual Energy Centres", href: "#centres" },
  { label: "Suggested Reading", href: "#reading" },
  { label: "Gallery", href: "#gallery" },
  { label: "Share & Inspire", href: "#let-us-know" },
  { label: "Contact Us", href: "#contact" },
];

const medallions = [
  { src: "/sai-brahma-2/t1.png", alt: "Shirdi Sai Baba" },
  { src: "/sai-brahma-2/t2.png", alt: "Sri Sathya Sai Baba" },
];

const languages = [
  { code: "EN", label: "English" },
  { code: "TA", label: "தமிழ்" },
  { code: "TE", label: "తెలుగు" },
  { code: "KN", label: "ಕನ್ನಡ" },
  { code: "HI", label: "हिन्दी" },
  { code: "ML", label: "മലയാളം" },
];

const topBarQuotes = [
  '"Have faith and patience. Everything happens at the right time."',
  "நம்பிக்கையுடனும் பொறுமையுடனும் இருங்கள். அனைத்தும் சரியான நேரத்தில் நடக்கும்.",
  "విశ్వాసంతో, సహనంతో ఉండండి. ప్రతిదీ సరైన సమయంలో జరుగుతుంది.",
  "ನಂಬಿಕೆ ಮತ್ತು ತಾಳ್ಮೆಯಿಂದಿರಿ. ಎಲ್ಲವೂ ಸರಿಯಾದ ಸಮಯದಲ್ಲಿ ನಡೆಯುತ್ತದೆ.",
  "विश्वास और धैर्य रखें। हर चीज़ सही समय पर होती है।",
  "വിശ്വാസത്തോടെയും ക്ഷമയോടെയും ഇരിക്കുക. എല്ലാം ശരിയായ സമയത്ത് സംഭവിക്കും.",
];

export default function Header() {
  const headerRef = useRef(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [activeLang, setActiveLang] = useState("EN");

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".medallion-anim", {
        scale: 0.85,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "back.out(1.4)",
        clearProps: "opacity,transform",
      });
    }, headerRef);

    return () => ctx.revert();
  }, []);

  return (
    <header
      ref={headerRef}
      className="absolute top-0 left-0 right-0 z-50 w-full shadow-[0_6px_28px_rgba(0,0,0,0.28)]"
    >
      {/* Tier 1: Top Golden Auto-Looping Quotes Bar */}
      <div className="w-full h-8 sm:h-9 bg-[#C9A050] overflow-hidden flex items-center">
        <div className="animate-marquee-loop items-center">
          {[...Array(2)].map((_, setIdx) => (
            <div
              key={setIdx}
              className="flex items-center shrink-0"
              aria-hidden={setIdx === 1 ? "true" : undefined}
            >
              {topBarQuotes.map((quote, qIdx) => (
                <React.Fragment key={`${setIdx}-${qIdx}`}>
                  <span className="px-5 sm:px-7 text-[12px] sm:text-[13px] font-semibold text-[#5a0a18] whitespace-nowrap">
                    {quote}
                  </span>
                  <span className="h-4 w-px bg-[#5a0a18]/60 shrink-0" />
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Tier 2: Pure White Brand Banner */}
      <div className="relative z-20 bg-white border-b border-[#E7B22F]/40 overflow-visible">
        {/* Peacock pinned to the far left edge, draping onto the bottom bar */}
        <Image
          src="/sai-brahma-2/header-becock.png"
          alt="Peacock"
          width={150}
          height={150}
          priority
          className="hidden sm:block absolute left-0 top-6 sm:top-7 z-30 h-28 sm:h-[140px] lg:h-[156px] w-auto object-contain pointer-events-none drop-shadow-[0_6px_14px_rgba(0,0,0,0.22)]"
        />
        <div className="relative z-10 max-w-7xl mx-auto pl-4 sm:pl-20 md:pl-24 lg:pl-28 xl:pl-8 pr-4 sm:pr-6 lg:pr-8 py-2.5 sm:py-3 flex items-center justify-between gap-3 sm:gap-4">
          {/* Left: Logo + Brand Name & Tagline */}
          <Link
            href="#home"
            className="flex items-center gap-2.5 sm:gap-3.5 shrink-0 min-w-0"
            aria-label="Sai Brahma Home"
          >
            <Image
              src="/sai-brahma-2/only-logo.png"
              alt="Sai Brahma Logo"
              width={90}
              height={90}
              priority
              className="h-14 w-14 sm:h-[74px] sm:w-[74px] object-contain shrink-0"
            />
            <div className="flex flex-col leading-tight min-w-0">
              <span className="font-serif text-[26px] sm:text-[36px] font-bold tracking-tight text-[#6E0713] leading-none">
                Sai Brahma
              </span>
              <span className="mt-1 text-[10px] sm:text-[13px] font-semibold text-[#1a1a1a] tracking-[0.01em] truncate">
                A Journey of Spiritual Wisdom, Self-Discovery &amp; Self Growth
              </span>
            </div>
          </Link>

          {/* Center: 2 Circular Medallions */}
          <div className="hidden md:flex items-center justify-center gap-3 lg:gap-4 shrink-0">
            {medallions.map((m) => (
              <div
                key={m.alt}
                className="medallion-anim relative w-14 h-14 lg:w-[72px] lg:h-[72px] rounded-full border-2 border-[#6E0713]/45 overflow-hidden shadow-[0_3px_10px_rgba(110,7,19,0.12)] shrink-0"
              >
                <Image
                  src={m.src}
                  alt={m.alt}
                  fill
                  sizes="72px"
                  className="object-cover object-top"
                />
              </div>
            ))}
          </div>

          {/* Right: Language Switcher */}
          <div className="hidden lg:flex items-center gap-1.5 text-[13px] font-bold text-[#6E0713] shrink-0">
            {languages.map((lang, idx) => (
              <React.Fragment key={lang.code}>
                <button
                  type="button"
                  title={lang.label}
                  onClick={() => setActiveLang(lang.code)}
                  className={`transition-colors cursor-pointer px-0.5 ${activeLang === lang.code
                      ? "text-[#4B0812] underline underline-offset-4 decoration-[#FFCC00] decoration-2"
                      : "hover:text-[#AA032F]"
                    }`}
                >
                  {lang.code}
                </button>
                {idx < languages.length - 1 && (
                  <span className="text-[#6E0713]/70 font-normal">|</span>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setMobileOpen((v) => !v)}
            className="xl:hidden p-2 rounded-lg border border-[#5a0a18]/30 text-[#5a0a18] hover:bg-[#5a0a18]/10 transition-colors shrink-0"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Tier 3: Bottom Maroon Navigation Bar */}
      <nav className="hidden xl:block bg-[#5a0a18] border-b border-[#E7B22F]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-11">
          {navLinks.map((item) =>
            item.dropdown ? (
              <div
                key={item.label}
                className="relative h-full flex items-center"
                onMouseEnter={() => setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenDropdown((v) => (v === item.label ? null : item.label))
                  }
                  className={`flex items-center gap-1 px-3 h-full whitespace-nowrap ${navLinkTextClass} text-[#FFF8EE] hover:text-[#E7B22F] transition-colors cursor-pointer`}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-300 ${openDropdown === item.label ? "rotate-180 text-[#E7B22F]" : ""
                      }`}
                  />
                </button>

                <div
                  className={`absolute left-0 top-full pt-1 w-64 transition-all duration-300 z-50 ${openDropdown === item.label
                      ? "opacity-100 translate-y-0 pointer-events-auto"
                      : "opacity-0 -translate-y-2 pointer-events-none"
                    }`}
                >
                  <div className="rounded-xl bg-[#3d0610] border border-[#E7B22F]/45 shadow-[0_18px_40px_rgba(0,0,0,0.5)] p-2">
                    {item.dropdown.map((sub) => (
                      <Link
                        key={sub.label}
                        href={sub.href}
                        className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] text-[#FFF8EE]/90 hover:text-[#E7B22F] hover:bg-[#5a0a18] transition-colors"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#E7B22F]" />
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className={`flex items-center px-5 h-full whitespace-nowrap ${navLinkTextClass} transition-colors ${item.active
                    ? "bg-[#E7B22F] text-[#1a0308] font-semibold"
                    : "text-[#FFF8EE] hover:text-[#E7B22F]"
                  }`}
              >
                {item.label}
              </Link>
            )
          )}
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div
        className={`xl:hidden overflow-hidden transition-all duration-400 bg-[#3d0610] border-t border-[#E7B22F]/30 ${mobileOpen ? "max-h-[540px] opacity-100" : "max-h-0 opacity-0"
          }`}
      >
        <div className="px-5 py-4 space-y-1">
          {navLinks.map((item) => (
            <div key={item.label}>
              <Link
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block py-2.5 text-sm font-medium text-[#FFF8EE]/95 hover:text-[#E7B22F] border-b border-[#E7B22F]/15"
              >
                {item.label}
              </Link>
              {item.dropdown && (
                <div className="pl-4 py-1 space-y-1">
                  {item.dropdown.map((sub) => (
                    <Link
                      key={sub.label}
                      href={sub.href}
                      onClick={() => setMobileOpen(false)}
                      className="block py-1.5 text-xs text-[#FFF8EE]/75 hover:text-[#E7B22F]"
                    >
                      • {sub.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}
