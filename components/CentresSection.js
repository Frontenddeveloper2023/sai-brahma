"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, MapPin } from "lucide-react";
import { ENERGY_CENTRES } from "@/data/homeData";

gsap.registerPlugin(ScrollTrigger);

export default function CentresSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".centre-card", {
        y: 34,
        opacity: 0,
        duration: 0.8,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".centres-grid",
          start: "top 82%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="centres"
      ref={sectionRef}
      className="relative py-24 sm:py-28 bg-[#FFF8EE] text-[#3a1019] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        {/* 9. Spiritual Energy Centres */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.24em] text-[#DC175C] mb-3">
            Sacred Pilgrimages
          </span>
          <h2 className="font-[family-name:var(--font-cinzel)] text-3xl sm:text-5xl text-[#8E061D]">
            Spiritual Energy Centres
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#4f2029]/90 leading-relaxed">
            Sacred places hold unique histories, traditions and spiritual
            significance. Explore these centres, learn about their importance
            and discover the experiences associated with each destination.
          </p>
        </div>

        <div className="centres-grid grid grid-cols-1 md:grid-cols-3 gap-7">
          {ENERGY_CENTRES.map((centre) => (
            <div
              key={centre.id}
              className="centre-card group rounded-3xl overflow-hidden bg-white border border-[#E7B22F]/40 shadow-[0_14px_40px_rgba(142,6,29,0.08)] hover:-translate-y-1.5 hover:shadow-[0_20px_50px_rgba(170,3,47,0.14)] transition-all duration-300 flex flex-col"
            >
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={centre.image}
                  alt={centre.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a0308]/80 via-[#8E061D]/20 to-transparent" />
                <span className="absolute bottom-4 left-5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E7B22F]/90 text-[#1a0308] text-[10px] font-bold uppercase tracking-[0.18em]">
                  <MapPin className="w-3 h-3" /> {centre.group}
                </span>
              </div>
              <div className="p-7 flex-1 flex flex-col">
                <h3 className="font-[family-name:var(--font-cinzel)] text-2xl text-[#8E061D] mb-3">
                  {centre.title}
                </h3>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#4f2029]/90 flex-1">
                  {centre.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="#let-us-know"
            className="group inline-flex items-center gap-3 px-8 py-3.5 rounded-full text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#FFF8EE] bg-gradient-to-r from-[#8E061D] via-[#AA032F] to-[#DC175C] shadow-[0_8px_24px_rgba(170,3,47,0.3)] hover:scale-[1.03] transition-all duration-300"
          >
            <span>Explore All Centres</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
