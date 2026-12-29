"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PILLARS = [
  {
    id: 1,
    image: "/sai-brahma-2/w1.png",
    alt: "Spiritual teachings",
    text: "Spiritual teachings rooted in eternal principles",
  },
  {
    id: 2,
    image: "/sai-brahma-2/w2.png",
    alt: "Guidance for spiritual growth",
    text: "Guidance for spiritual growth & self-discovery",
  },
  {
    id: 3,
    image: "/sai-brahma-2/w3.png",
    alt: "Meditation and breathing practices",
    text: "Meditation and breathing practices",
  },
  {
    id: 4,
    image: "/sai-brahma-2/w4.png",
    alt: "Personal experiences and reflections",
    text: "Personal experiences and reflections",
  },
  {
    id: 5,
    image: "/sai-brahma-2/w5.png",
    alt: "Knowledge about sacred spiritual centres",
    text: "Knowledge about sacred spiritual centres",
  },
  {
    id: 6,
    image: "/sai-brahma-2/w6.png",
    alt: "A platform for sharing meaningful spiritual experiences",
    text: "A platform for sharing meaningful spiritual experiences",
  },
];

export default function WhySaiBrahmaSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".why-pillar", {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".why-row",
          start: "top 85%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="why-sai-brahma-2"
      ref={sectionRef}
      className="relative py-14 sm:py-16 bg-gradient-to-r from-[#f7e2c4] via-[#fff6e5] to-[#f7e2c4] text-[#3a1019] overflow-hidden border-y border-[#E7B22F]/35"
    >
      {/* Subtle misty sunrise glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.75)_0%,rgba(231,178,47,0.12)_55%,rgba(170,3,47,0.06)_100%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <div className="flex items-center justify-center gap-3 mb-2.5">
            <span className="h-[1px] w-10 bg-[#E7B22F]" />
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#DC175C]">
              Our Purpose
            </span>
            <span className="h-[1px] w-10 bg-[#E7B22F]" />
          </div>
          <h2 className="font-[family-name:var(--font-cinzel)] text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight text-[#6e0418] text-center">
            Why Sai Brahma?
          </h2>
          <p className="mt-4 text-base sm:text-[17px] font-normal leading-relaxed text-[#4f2029]">
            A space to learn, reflect and explore the deeper dimensions of life
            through spiritual wisdom and meaningful experiences.
          </p>
        </div>

        {/* 6-Column Horizontal Row with Subtle Vertical Dividers */}
        <div className="why-row grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-y-8">
          {PILLARS.map((item, idx) => (
            <div
              key={item.id}
              className={`why-pillar flex flex-col items-center text-center px-4 sm:px-5 ${idx !== PILLARS.length - 1
                  ? "lg:border-r lg:border-[#CF6A0B]/30"
                  : ""
                }`}
            >
              <div className="mb-4 w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center transition-transform duration-300 hover:scale-110">
                <Image
                  src={item.image}
                  alt={item.alt}
                  width={112}
                  height={112}
                  className="w-24 h-24 sm:w-28 sm:h-28 object-contain drop-shadow-[0_4px_10px_rgba(142,6,29,0.18)]"
                />
              </div>
              <p className="text-sm sm:text-[15.5px] font-medium leading-snug text-[#2b0a10]">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
