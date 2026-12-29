"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function OfferingSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".offering-reveal", {
        y: 32,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });

      gsap.to(".offering-float", {
        y: -12,
        duration: 3.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden py-14 sm:py-16 bg-white text-[#3a1019]"
    >
      {/* Decorative Left & Right Vertical Lines */}
      <div className="pointer-events-none absolute left-5 sm:left-10 top-10 bottom-10 w-[1.5px] bg-gradient-to-b from-transparent via-[#E7B22F] to-transparent hidden lg:block" />
      <div className="pointer-events-none absolute left-8 sm:left-14 top-16 bottom-16 w-[1px] bg-gradient-to-b from-transparent via-[#DC175C]/40 to-transparent hidden lg:block" />

      <div className="pointer-events-none absolute right-5 sm:right-10 top-10 bottom-10 w-[1.5px] bg-gradient-to-b from-transparent via-[#E7B22F] to-transparent hidden lg:block" />
      <div className="pointer-events-none absolute right-8 sm:right-14 top-16 bottom-16 w-[1px] bg-gradient-to-b from-transparent via-[#DC175C]/40 to-transparent hidden lg:block" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left: Offering PNG Image */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div className="offering-reveal offering-float relative flex items-center justify-center">
              <div className="pointer-events-none absolute inset-4 rounded-full bg-gradient-to-br from-[#E7B22F]/25 via-[#DC175C]/15 to-transparent blur-3xl" />
              <Image
                src="/sai-brahma-2/offering.png"
                alt="An Offering at the Lotus Feet of Swami"
                width={420}
                height={420}
                className="relative w-64 sm:w-80 lg:w-full max-w-[380px] h-auto object-contain drop-shadow-[0_18px_36px_rgba(142,6,29,0.22)]"
              />
            </div>
          </div>

          {/* Right: Content */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="offering-reveal flex items-center justify-center lg:justify-start gap-3 mb-2.5">
              <span className="h-[1px] w-10 bg-[#E7B22F]" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#DC175C]">
                Sacred Offering
              </span>
              <span className="h-[1px] w-10 bg-[#E7B22F]" />
            </div>

            <h2 className="offering-reveal font-[family-name:var(--font-cinzel)] text-3xl sm:text-4xl lg:text-5xl font-normal text-[#8E061D] leading-tight">
              An Offering at the Lotus Feet of Swami
            </h2>

        

            <div className="offering-reveal flex items-center justify-center lg:justify-start gap-3 my-6">
              <span className="h-[1.5px] w-16 bg-gradient-to-r from-[#DC175C] to-[#E7B22F]" />
              <span className="text-[#DC175C] text-xl leading-none">❀</span>
              <span className="h-[1px] w-12 bg-gradient-to-r from-[#E7B22F] to-transparent" />
            </div>

            <p className="offering-reveal text-base sm:text-[17px] font-normal leading-relaxed text-gray-700 max-w-2xl mx-auto lg:mx-0">
              With reverence and gratitude, this space is offered at the Lotus
              Feet of Swami. May His teachings inspire us to look within,
              understand the deeper purpose of life and move towards peace, love
              and spiritual awareness.
            </p>
            <p className="offering-reveal mt-4 text-base sm:text-[17px] font-normal leading-relaxed text-gray-700 max-w-2xl mx-auto lg:mx-0">
              In every step of our journey, His timeless wisdom gently reminds
              us that true happiness resides within the heart. Through faith,
              patience, selfless service, and quiet contemplation, may we
              nurture kindness, overcome inner turmoil, and live each day with
              humility, clarity, and devotion.
            </p>

            <div className="offering-reveal mt-9">
              <Link
                href="#meditation"
                className="group inline-flex items-center justify-center gap-1.5 h-12 min-w-[235px] px-6 rounded-full text-xs font-semibold uppercase tracking-[0.14em] text-[#1a0308] bg-[#E7B22F] shadow-[0_8px_22px_rgba(231,178,47,0.35)] hover:bg-[#CF6A0B] hover:text-[#FFF8EE] hover:scale-[1.03] transition-all duration-300 whitespace-nowrap"
              >
                <span>Discover Inner Peace</span>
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
        </div>
      </div>
    </section>
  );
}
