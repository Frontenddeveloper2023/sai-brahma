"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const SUGGESTED_BOOKS = [
  {
    id: 1,
    title: "Shri Sai Satcharitra",
    author: "Hemadpant",
    theme: "Life & Leelas of Shirdi Sai",
    image: "/sai-brahma-2/b1.png",
  },
  {
    id: 2,
    title: "Sathyam Shivam Sundaram",
    author: "N. Kasturi",
    theme: "Biography of Swami",
    image: "/sai-brahma-2/b2.png",
  },
  {
    id: 3,
    title: "The Bhagavad Gita",
    author: "Sacred Scripture",
    theme: "Eternal Wisdom & Duty",
    image: "/sai-brahma-2/b3.png",
  },
  {
    id: 4,
    title: "Who Am I?",
    author: "Sri Ramana Maharshi",
    theme: "Path of Self-Inquiry",
    image: "/sai-brahma-2/b4.png",
  },
  {
    id: 5,
    title: "Autobiography of a Yogi",
    author: "Paramahansa Yogananda",
    theme: "Spiritual Awakening",
    image: "/sai-brahma-2/b5.png",
  },
  {
    id: 6,
    title: "Prema Vahini",
    author: "Sri Sathya Sai Baba",
    theme: "Stream of Divine Love",
    image: "/sai-brahma-2/b6.png",
  },
];

export default function SuggestedReadingBanner() {
  const sectionRef = useRef(null);
  const [page, setPage] = useState(0);
  const [paused, setPaused] = useState(false);
  const perPage = 3;
  const totalPages = Math.ceil(SUGGESTED_BOOKS.length / perPage);
  const visibleBooks = SUGGESTED_BOOKS.slice(
    page * perPage,
    page * perPage + perPage
  );

  // Auto-swipe every 4 seconds (pauses on hover)
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setPage((p) => (p + 1) % totalPages);
    }, 4000);
    return () => clearInterval(id);
  }, [paused, totalPages]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".reading-banner-reveal",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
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

      gsap.fromTo(
        ".book-card",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.06,
          ease: "power2.out",
          clearProps: "opacity,transform",
          scrollTrigger: {
            trigger: ".books-grid",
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
      id="reading"
      ref={sectionRef}
      className="relative py-14 sm:py-16 bg-white text-[#3a1019] overflow-hidden border-y border-[#E7B22F]/45"
    >
      {/* Ornate Corner Accents */}
      <div className="pointer-events-none absolute top-5 left-5 w-10 h-10 border-t-2 border-l-2 border-[#E7B22F]/70 hidden sm:block" />
      <div className="pointer-events-none absolute top-5 right-5 w-10 h-10 border-t-2 border-r-2 border-[#E7B22F]/70 hidden sm:block" />
      <div className="pointer-events-none absolute bottom-5 left-5 w-10 h-10 border-b-2 border-l-2 border-[#E7B22F]/70 hidden sm:block" />
      <div className="pointer-events-none absolute bottom-5 right-5 w-10 h-10 border-b-2 border-r-2 border-[#E7B22F]/70 hidden sm:block" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10">
        {/* Top Banner Header */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-10 mb-8">
          <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-6 max-w-3xl">
            <div className="reading-banner-reveal w-16 h-16 shrink-0 flex items-center justify-center">
              <Image
                src="/sai-brahma-2/w4.png"
                alt="Suggested Reading"
                width={64}
                height={64}
                className="w-16 h-16 object-contain drop-shadow-[0_6px_18px_rgba(231,178,47,0.45)]"
              />
            </div>

            <div>
              <h2 className="reading-banner-reveal font-[family-name:var(--font-cinzel)] text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight text-[#6e0418]">
                Suggested Reading
              </h2>
              <p className="reading-banner-reveal mt-2 font-[family-name:var(--font-cormorant)] italic text-xl sm:text-2xl font-normal text-[#DC175C]">
                Books That Inspire Thought and Understanding
              </p>
              <p className="reading-banner-reveal mt-3 text-base sm:text-[17px] font-normal leading-relaxed text-gray-700">
                Reading can open new perspectives and deepen our understanding
                of spiritual teachings and life&apos;s essential questions.
                Explore a curated collection of suggested books that offer
                valuable insights into spirituality, self-discovery, wisdom and
                personal growth.
              </p>
            </div>
          </div>

          <div className="reading-banner-reveal shrink-0">
            <Link
              href="#contact"
              className="group inline-flex items-center justify-center gap-1.5 h-12 min-w-[235px] px-6 rounded-full text-xs font-semibold uppercase tracking-[0.14em] text-[#FFF8EE] bg-[#8E061D] shadow-[0_8px_24px_rgba(142,6,29,0.28)] hover:bg-[#AA032F] hover:scale-[1.03] transition-all duration-300 whitespace-nowrap"
            >
              <span>View Suggested Books</span>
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

        {/* 6 Book Cover Slider (3 aligned medium books per view + auto-swipe) */}
        <div
          className="relative max-w-[860px] mx-auto"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <button
            type="button"
            aria-label="Previous books"
            onClick={() => setPage((p) => (p - 1 + totalPages) % totalPages)}
            className="absolute -left-2 sm:-left-12 top-[148px] -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white border border-[#E7B22F] text-[#8E061D] shadow-md flex items-center justify-center hover:bg-[#8E061D] hover:text-[#FFF8EE] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="books-grid grid grid-cols-1 sm:grid-cols-3 gap-5 items-start">
            {visibleBooks.map((book) => (
              <div
                key={book.id}
                className="book-card group flex flex-col items-center"
              >
                <div className="relative h-[300px] flex items-center justify-center group-hover:-translate-y-1.5 transition-all duration-300">
                  <img
                    src={book.image}
                    alt={book.title}
                    className="block h-full w-auto max-w-full rounded-lg shadow-[0_14px_26px_rgba(90,10,24,0.24)] group-hover:shadow-[0_20px_34px_rgba(90,10,24,0.34)] transition-shadow duration-300"
                  />
                </div>
                <h3 className="mt-3 text-center font-[family-name:var(--font-cinzel)] text-base font-medium text-[#6e0418] leading-snug max-w-[240px]">
                  {book.title}
                </h3>
              </div>
            ))}
          </div>

          <button
            type="button"
            aria-label="Next books"
            onClick={() => setPage((p) => (p + 1) % totalPages)}
            className="absolute -right-2 sm:-right-12 top-[148px] -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white border border-[#E7B22F] text-[#8E061D] shadow-md flex items-center justify-center hover:bg-[#8E061D] hover:text-[#FFF8EE] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Dot Indicators */}
          <div className="mt-6 flex items-center justify-center gap-2">
            {Array.from({ length: totalPages }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Books slide ${idx + 1}`}
                onClick={() => setPage(idx)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${page === idx
                    ? "w-7 bg-[#8E061D]"
                    : "w-2 bg-[#8E061D]/25 hover:bg-[#8E061D]/60"
                  }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
