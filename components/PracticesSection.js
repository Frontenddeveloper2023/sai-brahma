"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  Wind,
  Sun,
  BookOpen,
  Play,
  Pause,
  Volume2,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function PracticesSection() {
  const sectionRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".practice-block", {
        y: 34,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-24 sm:py-28 bg-gradient-to-b from-[#1a0308] via-[#4a0516] to-[#1a0308] text-[#FFF8EE] overflow-hidden"
    >
      <div className="pointer-events-none absolute top-1/3 right-0 w-[420px] h-[420px] rounded-full bg-[#DC175C]/18 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-1/4 left-0 w-[380px] h-[380px] rounded-full bg-[#CF6A0B]/16 blur-[120px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 space-y-12">
        {/* 10. Meditation & 11. What is Bliss? */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="practice-block rounded-3xl p-8 sm:p-10 bg-[#8E061D]/45 border border-[#E7B22F]/35 backdrop-blur-md">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#E7B22F] to-[#CF6A0B] text-[#1a0308] flex items-center justify-center mb-6">
              <Wind className="w-6 h-6" />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FDE89A] mb-2">
              Find Stillness Within
            </p>
            <h2 className="font-[family-name:var(--font-cinzel)] text-3xl sm:text-4xl text-[#FFF8EE] mb-4">
              Meditation & Breathing Exercises
            </h2>
            <p className="text-base leading-relaxed text-[#FFF8EE]/85 mb-3">
              Meditation begins with taking a moment to pause and turn our
              attention inward. Simple practices such as mindful breathing,
              sitting quietly, listening to devotional hymns and observing our
              thoughts can help us develop awareness and calmness.
            </p>
            <p className="text-base leading-relaxed text-[#FFF8EE]/85 mb-8">
              Take time to slow down, quieten the mind and discover the value of
              inner stillness.
            </p>
            <Link
              href="#meditation"
              className="group inline-flex items-center gap-2.5 px-7 py-3 rounded-full text-xs font-semibold uppercase tracking-[0.14em] text-[#1a0308] bg-gradient-to-r from-[#E7B22F] to-[#CF6A0B] hover:scale-[1.03] transition-all"
            >
              <span>Explore Meditation</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="practice-block rounded-3xl p-8 sm:p-10 bg-[#AA032F]/40 border border-[#f472a0]/35 backdrop-blur-md">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#DC175C] to-[#8E061D] text-[#FFF8EE] flex items-center justify-center mb-6 border border-[#E7B22F]/40">
              <Sun className="w-6 h-6" />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#f472a0] mb-2">
              Explore the Deeper Meaning of Inner Fulfilment
            </p>
            <h2 className="font-[family-name:var(--font-cinzel)] text-3xl sm:text-4xl text-[#FFF8EE] mb-4">
              What is Bliss?
            </h2>
            <p className="text-base leading-relaxed text-[#FFF8EE]/85 mb-8">
              Is happiness the same as bliss? While happiness may arise from
              external experiences, bliss invites us to explore a deeper
              dimension of inner fulfilment. Discover the meaning of bliss,
              reflect on its significance and explore its place in spiritual
              understanding.
            </p>
            <Link
              href="#what-is-bliss"
              className="group inline-flex items-center gap-2.5 px-7 py-3 rounded-full text-xs font-semibold uppercase tracking-[0.14em] text-[#FFF8EE] border border-[#E7B22F]/55 hover:bg-[#E7B22F] hover:text-[#1a0308] transition-all"
            >
              <span>Discover More</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* 12. Suggested Reading & 13. Mantra Prayer Hymn */}
        <div id="reading" className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="practice-block rounded-3xl p-8 sm:p-10 bg-[#1a0308]/75 border border-[#E7B22F]/35 backdrop-blur-md">
            <div className="w-12 h-12 rounded-2xl bg-[#FFF8EE]/10 border border-[#E7B22F]/40 text-[#E7B22F] flex items-center justify-center mb-6">
              <BookOpen className="w-6 h-6" />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E7B22F] mb-2">
              Books That Inspire Thought and Understanding
            </p>
            <h2 className="font-[family-name:var(--font-cinzel)] text-3xl sm:text-4xl text-[#FFF8EE] mb-4">
              Suggested Reading
            </h2>
            <p className="text-base leading-relaxed text-[#FFF8EE]/85 mb-8">
              Reading can open new perspectives and deepen our understanding of
              spiritual teachings and life&apos;s essential questions. Explore a
              curated collection of suggested books that offer valuable insights
              into spirituality, self-discovery, wisdom and personal growth.
            </p>
            <Link
              href="#contact"
              className="group inline-flex items-center gap-2.5 px-7 py-3 rounded-full text-xs font-semibold uppercase tracking-[0.14em] text-[#1a0308] bg-gradient-to-r from-[#E7B22F] to-[#CF6A0B] hover:scale-[1.03] transition-all"
            >
              <span>View Suggested Books</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="practice-block rounded-3xl p-8 sm:p-10 bg-gradient-to-br from-[#8E061D]/70 via-[#AA032F]/60 to-[#DC175C]/40 border border-[#E7B22F]/45 backdrop-blur-md flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#E7B22F]/20 border border-[#E7B22F]/50 text-[#FDE89A] flex items-center justify-center mb-6">
                <Volume2 className="w-6 h-6" />
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FDE89A] mb-2">
                A Moment of Prayer, Peace and Reflection
              </p>
              <h2 className="font-[family-name:var(--font-cinzel)] text-3xl sm:text-4xl text-[#FFF8EE] mb-4">
                Mantra Prayer Hymn
              </h2>
              <p className="text-base leading-relaxed text-[#FFF8EE]/90 mb-8">
                Take a moment to pause, listen and connect with the peaceful
                atmosphere of prayer. Let the Mantra Prayer Hymn create a space
                for reflection, devotion and inner calm.
              </p>
            </div>

            {/* Interactive Mantra Player UI */}
            <div className="rounded-2xl p-4 sm:p-5 bg-[#1a0308]/65 border border-[#E7B22F]/40 flex items-center gap-4">
              <button
                type="button"
                onClick={() => setIsPlaying((v) => !v)}
                aria-label={isPlaying ? "Pause Mantra" : "Play Mantra"}
                className="w-12 h-12 shrink-0 rounded-full bg-gradient-to-r from-[#E7B22F] to-[#CF6A0B] text-[#1a0308] flex items-center justify-center shadow-[0_6px_20px_rgba(231,178,47,0.4)] hover:scale-105 transition-transform cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="w-5 h-5" />
                ) : (
                  <Play className="w-5 h-5 ml-0.5" />
                )}
              </button>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-[#FFF8EE] truncate">
                  Listen to Mantra Prayer Hymn
                </p>
                <div className="mt-2 h-1.5 w-full rounded-full bg-[#FFF8EE]/15 overflow-hidden">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r from-[#E7B22F] to-[#DC175C] transition-all duration-700 ${
                      isPlaying ? "w-2/3 animate-pulse" : "w-1/4"
                    }`}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
