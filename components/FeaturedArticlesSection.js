"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { FEATURED_ARTICLES } from "@/data/homeData";

gsap.registerPlugin(ScrollTrigger);

export default function FeaturedArticlesSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".article-card", {
        y: 30,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".articles-grid",
          start: "top 82%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="articles"
      ref={sectionRef}
      className="relative py-20 sm:py-24 bg-[#FFF8EE] text-[#3a1019] overflow-hidden"
    >
      {/* Decorative Side Framing Lines */}
      <div className="pointer-events-none absolute left-5 sm:left-10 top-12 bottom-12 w-[1px] bg-gradient-to-b from-transparent via-[#E7B22F]/70 to-transparent hidden lg:block" />
      <div className="pointer-events-none absolute right-5 sm:right-10 top-12 bottom-12 w-[1px] bg-gradient-to-b from-transparent via-[#E7B22F]/70 to-transparent hidden lg:block" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="flex items-center justify-center gap-3 mb-3">
            <Image
              src="/sai-brahma-2/lotus.png"
              alt=""
              width={24}
              height={24}
              className="w-6 h-6 object-contain"
            />
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#DC175C]">
              Reflections & Series
            </span>
            <Image
              src="/sai-brahma-2/lotus.png"
              alt=""
              width={24}
              height={24}
              className="w-6 h-6 object-contain"
            />
          </div>
          <h2 className="font-[family-name:var(--font-cinzel)] text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight text-[#8E061D]">
            Featured Spiritual Articles
          </h2>
          <p className="mt-4 text-base sm:text-[17px] font-normal text-gray-700 leading-relaxed">
            Explore a collection of spiritual articles, thought-provoking
            reflections and learning series that encourage you to look beyond
            the ordinary and discover deeper meanings in life.
          </p>
        </div>

        <div className="articles-grid grid grid-cols-1 md:grid-cols-2 gap-6">
          {FEATURED_ARTICLES.map((art) => (
            <div
              key={art.id}
              className="article-card group relative rounded-3xl overflow-hidden p-8 bg-white border border-[#E7B22F]/45 shadow-[0_12px_32px_rgba(142,6,29,0.08)] hover:border-[#DC175C]/55 hover:-translate-y-1 transition-all duration-300"
            >
              <div
                className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${art.accent}`}
              />
              <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DC175C] mb-3">
                {art.tag}
              </span>
              <h3 className="font-[family-name:var(--font-cinzel)] text-2xl sm:text-3xl text-[#8E061D] mb-3">
                {art.title}
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-gray-700 mb-6">
                {art.description}
              </p>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#8E061D] group-hover:text-[#DC175C] group-hover:gap-3 transition-all">
                Read Reflection <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="#contact"
            className="group inline-flex items-center justify-center gap-1.5 h-12 min-w-[235px] px-6 rounded-full text-xs font-semibold uppercase tracking-[0.14em] text-[#FFF8EE] bg-[#8E061D] shadow-[0_8px_24px_rgba(142,6,29,0.28)] hover:bg-[#AA032F] hover:scale-[1.03] transition-all duration-300 whitespace-nowrap"
          >
            <span>Explore All Articles</span>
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
