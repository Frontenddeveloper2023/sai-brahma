"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { X, ChevronLeft, ChevronRight, Expand } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const GALLERY_ITEMS = [
  {
    id: 1,
    src: "/sai-brahma-2/Prashanthi-Nilayam.png",
    title: "Prashanthi Nilayam",
    subtitle: "Abode of Highest Peace",
    span: "md:col-span-1 md:row-span-2",
  },
  {
    id: 2,
    src: "/sai-brahma-2/Sunset-Glow-at-a-South-Indian.png",
    title: "Devi Meenakshi",
    subtitle: "Radiant Grace",
    span: "md:col-span-2 md:row-span-1",
  },
  {
    id: 3,
    src: "/sai-brahma-2/Ramana-Ashram.png",
    title: "Ramana Ashram",
    subtitle: "Silence at Arunachala",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    id: 4,
    src: "/sai-brahma-2/Golden-Spires-of-the-Stone-Temple.png",
    title: "Golden Temple Spires",
    subtitle: "Timeless Heritage",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    id: 5,
    src: "/sai-brahma-2/Golden-Sunset-at-Sri-Mangeshwari-Temple.png",
    title: "Golden Sunset Darshan",
    subtitle: "Evening Serenity",
    span: "md:col-span-2 md:row-span-1",
  },
  {
    id: 6,
    src: "/sai-brahma-2/Ornate-Temple-Facade-with-Saffron-Flags.png",
    title: "Sacred Temple Façade",
    subtitle: "Saffron Flags of Devotion",
    span: "md:col-span-1 md:row-span-1",
  },
];

export default function GallerySection() {
  const sectionRef = useRef(null);
  const [selectedIdx, setSelectedIdx] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".gallery-tile",
        { y: 28, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "opacity,transform",
          scrollTrigger: {
            trigger: ".gallery-bento",
            start: "top 86%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (selectedIdx === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setSelectedIdx(null);
      if (e.key === "ArrowRight")
        setSelectedIdx((i) => (i + 1) % GALLERY_ITEMS.length);
      if (e.key === "ArrowLeft")
        setSelectedIdx((i) => (i - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedIdx]);

  const activeItem = selectedIdx !== null ? GALLERY_ITEMS[selectedIdx] : null;

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative py-14 sm:py-16 bg-[#fdf2f4] text-[#3a1019] overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="flex items-center justify-center gap-3 mb-3">
            <Image
              src="/sai-brahma-2/om.png"
              alt=""
              width={26}
              height={26}
              className="w-6 h-6 object-contain"
            />
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#DC175C]">
              Sacred Moments
            </span>
            <Image
              src="/sai-brahma-2/om.png"
              alt=""
              width={26}
              height={26}
              className="w-6 h-6 object-contain"
            />
          </div>
          <h2 className="font-[family-name:var(--font-cinzel)] text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight text-[#6e0418]">
            Divine Gallery
          </h2>
          <p className="mt-4 text-base sm:text-[17px] font-normal leading-relaxed text-gray-700">
            Glimpses of sacred temples, serene ashrams, and moments of timeless
            devotion captured in light and grace. Click any photograph to view
            it in full.
          </p>
        </div>

        {/* Editorial 3-Column Gallery Grid (vertical 2-row + landscape 2-col + 2 rect + landscape + rect) */}
        <div className="gallery-bento grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 auto-rows-[230px] md:grid-rows-[300px_220px_230px] gap-5">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`gallery-tile group relative rounded-lg overflow-hidden bg-[#2b050f] text-left cursor-pointer shadow-[0_6px_20px_rgba(142,6,29,0.08)] hover:shadow-[0_14px_34px_rgba(142,6,29,0.2)] transition-all duration-300 ${item.span}`}
            >
              <Image
                src={item.src}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a0308]/85 via-[#1a0308]/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

              <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#1a0308]/65 border border-[#E7B22F]/60 flex items-center justify-center text-[#FDE89A] opacity-0 group-hover:opacity-100 transition-opacity">
                <Expand className="w-3.5 h-3.5" />
              </div>

              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="font-[family-name:var(--font-cinzel)] text-base sm:text-lg text-[#FFF8EE] leading-snug">
                  {item.title}
                </p>
                <p className="text-xs text-[#FDE89A]/90 mt-0.5">
                  {item.subtitle}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Lightbox Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-[100] bg-[#1a0308]/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setSelectedIdx(null)}
        >
          <button
            type="button"
            aria-label="Close gallery"
            onClick={() => setSelectedIdx(null)}
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-[#5a0a18] border border-[#E7B22F]/60 text-[#FDE89A] flex items-center justify-center hover:bg-[#E7B22F] hover:text-[#1a0308] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIdx(
                (i) => (i - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
              );
            }}
            className="absolute left-4 sm:left-6 w-11 h-11 rounded-full bg-[#5a0a18] border border-[#E7B22F]/60 text-[#FDE89A] flex items-center justify-center hover:bg-[#E7B22F] hover:text-[#1a0308] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div
            className="relative flex flex-col items-center max-w-[92vw]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Tight Golden-Framed Photo (no empty dark side bars) */}
            <div className="relative p-1.5 rounded-2xl bg-[#2b050f] border border-[#E7B22F]/75 shadow-[0_20px_60px_rgba(0,0,0,0.65)]">
              <img
                src={activeItem.src}
                alt={activeItem.title}
                className="block max-h-[74vh] max-w-[88vw] w-auto h-auto rounded-xl object-contain"
              />
            </div>

            <div className="mt-4 flex flex-col items-center text-center">
              <span className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#E7B22F]/80 mb-1">
                {String(selectedIdx + 1).padStart(2, "0")} /{" "}
                {String(GALLERY_ITEMS.length).padStart(2, "0")}
              </span>
              <p className="font-[family-name:var(--font-cinzel)] text-xl sm:text-2xl text-[#FDE89A]">
                {activeItem.title}
              </p>
              <p className="text-sm text-[#FFF8EE]/80 mt-0.5">
                {activeItem.subtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIdx((i) => (i + 1) % GALLERY_ITEMS.length);
            }}
            className="absolute right-4 sm:right-6 w-11 h-11 rounded-full bg-[#5a0a18] border border-[#E7B22F]/60 text-[#FDE89A] flex items-center justify-center hover:bg-[#E7B22F] hover:text-[#1a0308] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </section>
  );
}
