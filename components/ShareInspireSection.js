"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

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
      className="relative bg-[#fff6e6] text-[#3a1019] overflow-hidden border-y border-[#E7B22F]/50 pt-10 sm:pt-12"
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

      <div className="relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
          {/* Left Side: Heading + Subheading directly above Swami's Image */}
          <div className="lg:col-span-5 flex flex-col justify-end">
            <div className="px-6 sm:px-10 lg:pl-14 lg:pr-6 mb-3 text-center lg:text-left">
              <div className="share-reveal flex items-center justify-center lg:justify-start gap-3 mb-2.5">
                <span className="h-[1px] w-10 bg-[#E7B22F]" />
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#DC175C]">
                  Community Voices
                </span>
                <span className="h-[1px] w-10 bg-[#E7B22F]" />
              </div>
              <h2 className="share-reveal font-[family-name:var(--font-cinzel)] text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight text-[#6e0418]">
                Share & Inspire
              </h2>
              <p className="share-reveal mt-1.5 font-[family-name:var(--font-cormorant)] italic text-xl sm:text-2xl font-normal text-[#DC175C]">
                Share Your Experiences. Help Others Discover.
              </p>
            </div>
            <img
              src="/sai-brahma-2/sai.png"
              alt="Share & Inspire"
              className="share-reveal block w-full h-auto max-h-[380px] object-contain object-left-bottom drop-shadow-[0_14px_30px_rgba(90,10,24,0.2)]"
            />
          </div>

          {/* Right Side: Description & CTA */}
          <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left px-6 sm:px-10 lg:pl-24 lg:pr-12 py-8 lg:py-6">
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
              <Link
                href="#contact"
                className="group inline-flex items-center justify-center gap-1.5 h-12 min-w-[235px] px-6 rounded-full text-xs font-semibold uppercase tracking-[0.14em] text-[#FFF8EE] bg-[#8E061D] shadow-[0_8px_24px_rgba(142,6,29,0.28)] hover:bg-[#AA032F] hover:scale-[1.03] transition-all duration-300 whitespace-nowrap"
              >
                <span>Share Your Contribution</span>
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
