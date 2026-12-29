"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { TEACHING_CATEGORIES } from "@/data/homeData";

gsap.registerPlugin(ScrollTrigger);

const TEACH_IMAGES = [
  "/sai-brahma-2/teach1.png",
  "/sai-brahma-2/teach2.png",
  "/sai-brahma-2/teach3.png",
  "/sai-brahma-2/teach4.png",
  "/sai-brahma-2/teach5.png",
  "/sai-brahma-2/teach6.jpg",
];

export default function ExploreTeachingsSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".teaching-card",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.06,
          ease: "power2.out",
          clearProps: "opacity,transform",
          scrollTrigger: {
            trigger: ".teachings-grid",
            start: "top 88%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="teachings"
      ref={sectionRef}
      className="relative py-14 sm:py-16 bg-white text-[#3a1019] overflow-hidden"
    >

      <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-8">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="flex items-center justify-center gap-3 mb-2.5">
            <span className="h-[1px] w-10 bg-[#E7B22F]" />
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#DC175C]">
              Timeless Wisdom
            </span>
            <span className="h-[1px] w-10 bg-[#E7B22F]" />
          </div>
          <h2 className="font-[family-name:var(--font-cinzel)] text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight text-[#6e0418]">
            Spiritual Insights
          </h2>

          <p className="mt-3 text-base sm:text-[17px] font-normal text-[#3a1019] leading-relaxed">
            Spiritual understanding grows through learning, personal
            experiences, reflection and the wisdom shared by those who have
            explored the deeper meaning of life. Spiritual Insights brings
            together thoughts, perspectives and practical reflections on
            Sanatana Dharma, self-discovery, meditation and other aspects of
            spiritual life. Explore these subjects at your own pace and discover
            ideas that may inspire greater awareness, understanding and inner
            growth.
          </p>
        </div>

        {/* Blog-Style Teaching Cards (uniform medium size) */}
        <div className="teachings-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TEACHING_CATEGORIES.slice(0, 6).map((cat, idx) => (
            <article
              key={cat.id}
              id={cat.id}
              className="teaching-card group bg-white shadow-[0_6px_24px_rgba(142,6,29,0.08)] hover:-translate-y-1.5 hover:shadow-[0_14px_34px_rgba(142,6,29,0.14)] transition-all duration-300 flex flex-col overflow-hidden h-full"
            >
              {/* Uniform Medium Image Frame (fills full width, equal size) */}
              <div className="relative w-full aspect-square overflow-hidden bg-[#f5efe6]">
                <Image
                  src={TEACH_IMAGES[idx]}
                  alt={cat.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col">
                <span className="inline-block self-start px-2.5 py-1 bg-[#AA032F] text-white text-[10px] font-bold uppercase tracking-[0.14em] mb-3.5">
                  Insight
                </span>
                <h3 className="font-[family-name:var(--font-cinzel)] text-xl font-semibold text-[#1a0308] mb-2.5 leading-snug">
                  {cat.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-600 flex-1 mb-5">
                  {cat.description}
                </p>

                <div className="mt-auto">
                  <Link
                    href={`#${cat.id}`}
                    className="inline-block text-xs font-semibold text-[#1a0308] border-b border-[#1a0308] pb-0.5 hover:text-[#AA032F] hover:border-[#AA032F] transition-colors"
                  >
                    Read More
                  </Link>
                  <div className="mt-2 h-[4px] w-full bg-[#CF6A0B]" />
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Section Button */}
        <div className="mt-10 text-center">
          <Link
            href="#articles"
            className="group inline-flex items-center justify-center gap-1.5 h-12 min-w-[235px] px-6 rounded-full text-xs font-semibold uppercase tracking-[0.14em] text-[#1a0308] bg-[#E7B22F] shadow-[0_8px_24px_rgba(231,178,47,0.35)] hover:bg-[#CF6A0B] hover:text-[#FFF8EE] hover:scale-[1.03] transition-all duration-300 whitespace-nowrap"
          >
            <span>Explore Spiritual Insights</span>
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
