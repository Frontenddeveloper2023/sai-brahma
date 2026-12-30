"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Button from "@/components/ui/button";

gsap.registerPlugin(ScrollTrigger);

export default function ShareInspireSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".share-reveal",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "opacity,transform",
          scrollTrigger: {
            trigger: sectionRef.current,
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
      id="let-us-know"
      ref={sectionRef}
      className="relative bg-[#fff6e6] text-[#3a1019] overflow-hidden border-y border-[#E7B22F]/50 py-14 sm:py-16"
    >
      {/* Background Image (share-inspire-bg.jpg) */}
      <Image
        src="/sai-brahma-2/share-inspire-bg.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-center opacity-100 pointer-events-none"
      />
      <div className="pointer-events-none absolute inset-0 bg-[#fff6e6]/55" />

      {/* Ornate Corner Accents */}
      <div className="pointer-events-none absolute top-5 left-5 w-10 h-10 border-t-2 border-l-2 border-[#CF6A0B]/55 hidden sm:block" />
      <div className="pointer-events-none absolute top-5 right-5 w-10 h-10 border-t-2 border-r-2 border-[#CF6A0B]/55 hidden sm:block" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Side: Heading directly above Swami's Image */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center">
            <div className="mb-2 text-center">
              <div className="share-reveal flex items-center justify-center gap-3 mb-2">
                <span className="h-[1px] w-10 bg-[#E7B22F]" />
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#DC175C]">
                  Community Voices
                </span>
                <span className="h-[1px] w-10 bg-[#E7B22F]" />
              </div>
              <h2 className="share-reveal font-[family-name:var(--font-cinzel)] text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight text-[#6e0418] text-center">
                Share & Inspire
              </h2>
              {/* Tapered Golden Curved Swoosh Underline */}
              <svg
                viewBox="0 0 300 20"
                fill="none"
                aria-hidden="true"
                className="share-reveal w-56 sm:w-72 h-4 mx-auto mt-1.5"
              >
                <defs>
                  <linearGradient id="shareSwooshGold" x1="0" y1="0" x2="300" y2="0" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#E7B22F" stopOpacity="0.25" />
                    <stop offset="30%" stopColor="#E7B22F" />
                    <stop offset="50%" stopColor="#CF6A0B" />
                    <stop offset="70%" stopColor="#E7B22F" />
                    <stop offset="100%" stopColor="#E7B22F" stopOpacity="0.25" />
                  </linearGradient>
                </defs>
                <path
                  d="M8 14C92 2 208 2 292 14C208 7 92 7 8 14Z"
                  fill="url(#shareSwooshGold)"
                />
              </svg>
            </div>

            <div className="share-reveal relative w-full max-w-[520px] lg:max-w-[560px] flex flex-col items-center">
              {/* Soft animated golden aura behind Baba's halo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[6%] left-[41%] -translate-x-1/2 w-64 h-64 sm:w-72 sm:h-72 rounded-full bg-[radial-gradient(circle,rgba(255,244,185,0.75)_0%,rgba(247,199,76,0.38)_42%,transparent_72%)] blur-2xl animate-pulse z-0"
              />
              {/* Soft warm golden ground shadow fading into background */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2 left-1/2 -translate-x-1/2 w-[92%] h-16 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(196,132,38,0.36)_0%,rgba(231,178,47,0.18)_48%,transparent_76%)] blur-md z-0"
              />
              <img
                src="/sai-brahma-2/bhabahallo.png"
                alt="Share & Inspire"
                className="relative z-10 block w-full h-auto object-contain [mask-image:radial-gradient(ellipse_92%_92%_at_50%_55%,black_72%,transparent_100%)]"
              />
            </div>
          </div>

          {/* Right Side: Description & CTA */}
          <div className="lg:col-span-6 flex flex-col justify-center text-center lg:text-left">
            <p className="share-reveal text-base sm:text-[17px] font-normal leading-relaxed text-[#3a1019]">
              Every spiritual journey brings its own experiences, discoveries
              and moments of understanding. Have you visited a spiritually
              significant place, learned about a sacred centre or experienced
              something meaningful on your journey?
            </p>

            <p className="share-reveal mt-3 text-base sm:text-[17px] font-normal leading-relaxed text-[#4f2029]">
              We invite you to share your experiences, knowledge and information
              about spiritual centres, their activities and other meaningful
              discoveries. Your contribution may help others learn, explore and
              find inspiration on their own spiritual journeys.
            </p>

            <div className="share-reveal mt-7">
              <Button href="#contact">Share Your Contribution</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
