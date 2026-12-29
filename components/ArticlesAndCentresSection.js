"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const TEMPLES = [
  {
    id: 1,
    name: "Prashanthi Nilayam",
    location: "Puttaparthi, Andhra Pradesh",
    description:
      "The sacred abode of Sri Sathya Sai Baba, radiating serenity, selfless service, and spiritual wisdom to seekers from across the world.",
    image: "/sai-brahma-2/Prashanthi-Nilayam.png",
  },
  {
    id: 2,
    name: "Shirdi Samadhi",
    location: "Shirdi, Maharashtra",
    description:
      "The revered resting place of Shirdi Sai Baba, where millions gather in faith and patience to experience His timeless grace and blessings.",
    image: "/sai-brahma-2/Ornate-Temple-Facade-with-Saffron-Flags.png",
  },
  {
    id: 3,
    name: "Ramana Ashram",
    location: "Tiruvannamalai, Tamil Nadu",
    description:
      "Nestled at the foothills of sacred Arunachala, this tranquil ashram preserves the silent, liberating teachings of Bhagavan Sri Ramana Maharshi.",
    image: "/sai-brahma-2/Ramana-Ashram.png",
  },
  {
    id: 4,
    name: "Kanchi Samadhi",
    location: "Kanchipuram, Tamil Nadu",
    description:
      "A revered spiritual seat of Sanatana Dharma associated with the timeless wisdom, humility, and grace of the Kanchi Acharyas.",
    image: "/sai-brahma-2/Golden-Spires-of-the-Stone-Temple.png",
  },
  {
    id: 5,
    name: "Mantralayam",
    location: "Kurnool, Andhra Pradesh",
    description:
      "The holy Brindavan of Sri Raghavendra Swamy on the banks of the Tungabhadra, celebrated for devotion, peace, and miraculous grace.",
    image: "/sai-brahma-2/Golden-Sunset-at-Sri-Mangeshwari-Temple.png",
  },
  {
    id: 6,
    name: "Devi Meenakshi",
    location: "Madurai, Tamil Nadu",
    description:
      "An iconic masterpiece of Dravidian temple architecture dedicated to Goddess Meenakshi and Lord Sundareswarar, vibrant with living tradition.",
    image: "/sai-brahma-2/Sunset-Glow-at-a-South-Indian.png",
  },
];

export default function ArticlesAndCentresSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".temple-card",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "opacity,transform",
          scrollTrigger: {
            trigger: ".temples-grid",
            start: "top 86%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="centres"
      ref={sectionRef}
      className="relative py-14 sm:py-16 bg-[#fdf3e1] text-[#3a1019] overflow-hidden border-t border-[#E7B22F]/50"
    >
      {/* Background Image (book-bg.jpg) */}
      <Image
        src="/sai-brahma-2/spi-bg.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-center opacity-100 pointer-events-none"
      />
      <div className="pointer-events-none absolute inset-0 bg-[#fdf3e1]/35" />

      {/* Decorative Temple Framing Lines */}
      <div className="pointer-events-none absolute left-5 sm:left-10 top-12 bottom-12 w-[1.5px] bg-gradient-to-b from-transparent via-[#CF6A0B]/55 to-transparent hidden lg:block" />
      <div className="pointer-events-none absolute right-5 sm:right-10 top-12 bottom-12 w-[1.5px] bg-gradient-to-b from-transparent via-[#CF6A0B]/55 to-transparent hidden lg:block" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="flex items-center justify-center gap-3 mb-3">
            <Image
              src="/sai-brahma-2/mala.png"
              alt=""
              width={26}
              height={26}
              className="w-6 h-6 object-contain"
            />
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FDE89A] drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)]">
              Sacred Temple Showcase
            </span>
            <Image
              src="/sai-brahma-2/mala.png"
              alt=""
              width={26}
              height={26}
              className="w-6 h-6 object-contain"
            />
          </div>
          <h2 className="font-[family-name:var(--font-cinzel)] text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight text-white drop-shadow-[0_3px_12px_rgba(0,0,0,0.65)]">
            Spiritual Energy Centres
          </h2>
          <p className="mt-4 text-base sm:text-[17px] font-normal leading-relaxed text-[#FFF8EE] drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]">
            Sacred places hold unique histories, traditions and spiritual
            significance. Explore these six revered centres, learn about their
            importance and discover the divine experiences associated with each
            destination.
          </p>
        </div>

        {/* 6-Temple Divine Arch Showcase Grid */}
        <div className="temples-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {TEMPLES.map((temple) => (
            <article
              key={temple.id}
              className="temple-card group rounded-t-[84px] rounded-b-2xl overflow-hidden bg-white border-2 border-[#E7B22F]/70 shadow-[0_14px_34px_rgba(142,6,29,0.14)] hover:-translate-y-1.5 hover:border-[#AA032F] hover:shadow-[0_20px_44px_rgba(142,6,29,0.22)] transition-all duration-300 flex flex-col"
            >
              {/* Temple Arch Image Frame */}
              <div className="relative h-56 w-full overflow-hidden bg-[#5a0a18]">
                <Image
                  src={temple.image}
                  alt={temple.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Temple Details */}
              <div className="p-6 flex-1 flex flex-col text-center">
                <span className="inline-flex items-center justify-center gap-1.5 self-center px-3.5 py-1.5 mb-3 rounded-full bg-[#fdf3e1] border border-[#E7B22F] text-[#6e0418] text-[11px] font-semibold tracking-wide">
                  <MapPin className="w-4 h-4 text-[#AA032F] stroke-[2.2] shrink-0" />
                  {temple.location}
                </span>
                <h3 className="font-[family-name:var(--font-cinzel)] text-xl sm:text-2xl font-normal text-[#6e0418] mb-2.5 leading-snug">
                  {temple.name}
                </h3>
                <p className="text-sm font-normal leading-relaxed text-gray-700 flex-1">
                  {temple.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Section Button */}
        <div className="mt-12 text-center">
          <Link
            href="#let-us-know"
            className="group inline-flex items-center justify-center gap-1.5 h-12 min-w-[235px] px-6 rounded-full text-xs font-semibold uppercase tracking-[0.14em] text-[#FFF8EE] bg-[#8E061D] shadow-[0_8px_24px_rgba(142,6,29,0.28)] hover:bg-[#AA032F] hover:scale-[1.03] transition-all duration-300 whitespace-nowrap"
          >
            <span>Explore All Centres</span>
            <Image
              src="/sai-brahma-2/diya.png"
              alt=""
              width={26}
              height={26}
              className="w-6 h-6 -my-1 -mr-1 object-contain transition-transform duration-300 group-hover:scale-110"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
