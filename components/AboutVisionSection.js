"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Button from "@/components/ui/button";

gsap.registerPlugin(ScrollTrigger);

export default function AboutVisionSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-fade",
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "opacity,transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 84%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-[#FFF8EE] text-[#3a1019] py-14 sm:py-16 overflow-hidden border-y border-[#E7B22F]/35"
    >
      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Side: Content */}
          <div className="lg:col-span-6 text-center lg:text-left">
            <div className="about-fade flex items-center justify-center lg:justify-start gap-3 mb-2.5">
              <span className="h-[1px] w-10 bg-[#E7B22F]" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#DC175C]">
                Our Vision
              </span>
              <span className="h-[1px] w-10 bg-[#E7B22F]" />
            </div>

            <h2 className="about-fade font-[family-name:var(--font-cinzel)] text-3xl sm:text-4xl lg:text-5xl font-normal text-[#6e0418] leading-tight">
              Welcome to <br/> Sai Brahma
            </h2>

            <div className="about-fade flex items-center justify-center lg:justify-start gap-3 my-5">
              <span className="h-[1.5px] w-16 bg-gradient-to-r from-[#8E061D] to-[#E7B22F]" />
              <span className="text-[#8E061D] text-base leading-none">❀</span>
              <span className="h-[1px] w-10 bg-gradient-to-r from-[#E7B22F] to-transparent" />
            </div>

            <p className="about-fade text-base sm:text-[17px] font-normal leading-relaxed text-[#2b0a10]">
              Sai Brahma is a spiritual knowledge platform dedicated to
              exploring the teachings of Sai Baba, the eternal wisdom of
              Sanatana Dharma and the journey of self-discovery. It brings
              together spiritual insights, meditation practices, inspiring
              experiences and reflections to encourage a deeper understanding of
              life. Through learning, contemplation and meaningful action, Sai
              Brahma invites everyone to explore the path towards inner peace
              and spiritual growth.
            </p>

            <div className="about-fade mt-7">
              <Button href="#why-sai-brahma-2">Explore Now</Button>
            </div>
          </div>

          {/* Right Side: Image (aligned top & bottom with content, no border) */}
          <div className="lg:col-span-6 flex">
            <div className="about-fade relative w-full h-full min-h-[260px] rounded-xl overflow-hidden shadow-[0_14px_34px_rgba(142,6,29,0.14)]">
              <img
                src="/sai-brahma-2/divine-lotus.png"
                alt="Welcome to Sai Brahma"
                className="block w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
