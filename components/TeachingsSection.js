"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { TEACHING_CATEGORIES, FEATURED_ARTICLES } from "@/data/homeData";

gsap.registerPlugin(ScrollTrigger);

export default function TeachingsSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".teaching-card", {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".teachings-grid",
          start: "top 82%",
          once: true,
        },
      });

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
      id="teachings"
      ref={sectionRef}
      className="relative py-24 sm:py-28 bg-gradient-to-b from-[#2b050f] via-[#5e071a] to-[#2b050f] text-[#FFF8EE] overflow-hidden"
    >
      <div className="pointer-events-none absolute top-20 left-10 w-[380px] h-[380px] rounded-full bg-[#DC175C]/18 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-20 right-10 w-[400px] h-[400px] rounded-full bg-[#E7B22F]/14 blur-[120px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        {/* 7. Explore the Teachings */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.24em] text-[#E7B22F] mb-3">
            Timeless Wisdom
          </span>
          <h2 className="font-[family-name:var(--font-cinzel)] text-3xl sm:text-5xl text-[#FFF8EE]">
            Explore the Teachings
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#FFF8EE]/85 leading-relaxed">
            Every step towards understanding begins with a willingness to learn.
            Explore these subjects to discover spiritual wisdom, reflect on
            life&apos;s deeper questions and develop a meaningful approach to
            everyday living.
          </p>
        </div>

        <div className="teachings-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {TEACHING_CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              id={cat.id}
              className="teaching-card group rounded-2xl p-6 bg-[#1a0308]/55 backdrop-blur-md border border-[#E7B22F]/30 hover:border-[#E7B22F] hover:bg-[#8E061D]/55 transition-all duration-300 flex flex-col"
            >
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#E7B22F]/25 to-[#DC175C]/25 border border-[#E7B22F]/50 flex items-center justify-center text-[#FDE89A] font-serif text-lg mb-4">
                {cat.symbol}
              </div>
              <h3 className="font-[family-name:var(--font-cinzel)] text-lg text-[#FFF8EE] mb-2">
                {cat.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#FFF8EE]/80 flex-1">
                {cat.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="#articles"
            className="group inline-flex items-center gap-3 px-8 py-3.5 rounded-full text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#1a0308] bg-gradient-to-r from-[#E7B22F] via-[#f7d87c] to-[#CF6A0B] shadow-[0_8px_28px_rgba(231,178,47,0.35)] hover:scale-[1.03] transition-all duration-300"
          >
            <span>View All Teachings</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* 8. Featured Spiritual Articles */}
        <div id="articles" className="mt-28">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.24em] text-[#f472a0] mb-3">
              Reflections & Series
            </span>
            <h2 className="font-[family-name:var(--font-cinzel)] text-3xl sm:text-5xl text-[#FFF8EE]">
              Featured Spiritual Articles
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#FFF8EE]/85 leading-relaxed">
              Explore a collection of spiritual articles, thought-provoking
              reflections and learning series that encourage you to look beyond
              the ordinary and discover deeper meanings in life.
            </p>
          </div>

          <div className="articles-grid grid grid-cols-1 md:grid-cols-2 gap-6">
            {FEATURED_ARTICLES.map((art) => (
              <div
                key={art.id}
                className="article-card group relative rounded-3xl overflow-hidden p-8 bg-[#1a0308]/65 border border-[#E7B22F]/35 hover:border-[#E7B22F] transition-all duration-300"
              >
                <div
                  className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${art.accent}`}
                />
                <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FDE89A] mb-3">
                  {art.tag}
                </span>
                <h3 className="font-[family-name:var(--font-cinzel)] text-2xl sm:text-3xl text-[#FFF8EE] mb-3">
                  {art.title}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#FFF8EE]/80 mb-6">
                  {art.description}
                </p>
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#E7B22F] group-hover:gap-3 transition-all">
                  Read Reflection <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="#contact"
              className="group inline-flex items-center gap-3 px-8 py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.16em] text-[#FFF8EE] border border-[#E7B22F]/55 hover:bg-[#E7B22F] hover:text-[#1a0308] transition-all duration-300"
            >
              <span>Explore All Articles</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
