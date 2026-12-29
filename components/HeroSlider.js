"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ChevronLeft, ChevronRight } from "lucide-react";

const SLIDES = [
  {
    id: 1,
    label: "The Journey Within",
    sanskrit: "शान्ति • आत्मज्ञान",
    heading: "Begin Your Journey Towards Inner Peace",
    description:
      "Explore the timeless wisdom of Sanatana Dharma and Sai Baba's teachings, guiding you toward self-awareness, spiritual understanding, and lasting inner peace.",
    buttonText: "Explore Teachings",
    buttonHref: "#teachings",
    bgGradient:
      "radial-gradient(circle at 75% 45%, rgba(220,23,92,0.45) 0%, rgba(170,3,47,0.7) 35%, rgba(142,6,29,0.92) 70%, #1a0308 100%)",
    auraColor: "rgba(231,178,47,0.35)",
    accentColor: "#E7B22F",
    centerSymbol: "ॐ",
    centerCaption: "Inner Peace",
    image: "/sai-brahma-2/h1.jpg",
    bgImage: "/sai-brahma-2/bg2.png",
  },
  {
    id: 2,
    label: "Sanatana Dharma",
    sanskrit: "सनातन धर्मः",
    heading: "Wisdom of Sanatana Dharma",
    description:
      "Understand the eternal values and principles that guide a meaningful life, illuminating your everyday thoughts, actions, and spiritual growth with clarity.",
    buttonText: "Explore Dharma",
    buttonHref: "#sanatana-dharma",
    bgGradient:
      "radial-gradient(circle at 72% 48%, rgba(207,106,11,0.42) 0%, rgba(170,3,47,0.72) 38%, rgba(142,6,29,0.94) 72%, #1a0308 100%)",
    auraColor: "rgba(207,106,11,0.4)",
    accentColor: "#CF6A0B",
    centerSymbol: "धर्म",
    centerCaption: "Eternal Truth",
    image: "/sai-brahma-2/t2.png",
    bgImage: "/sai-brahma-2/bg2.png",
  },
  {
    id: 3,
    label: "Spiritual Growth",
    sanskrit: "आत्मानं विद्धि",
    heading: "Discover Your Inner Potential",
    description:
      "True growth begins with self-discovery as you reflect on your thoughts and beliefs through meditation, awareness, and Sai Baba's timeless wisdom.",
    buttonText: "Begin Exploring",
    buttonHref: "#spiritual-growth",
    bgGradient:
      "radial-gradient(circle at 78% 42%, rgba(220,23,92,0.5) 0%, rgba(142,6,29,0.8) 40%, rgba(100,4,22,0.94) 72%, #1a0308 100%)",
    auraColor: "rgba(220,23,92,0.42)",
    accentColor: "#E7B22F",
    centerSymbol: "सोऽहम्",
    centerCaption: "Self-Discovery",
    image: "/sai-brahma-2/h2-d.png",
    bgImage: "/sai-brahma-2/bg2.png",
  },
];

const PARTICLES = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  left: `${(i * 4.7 + 3) % 96}%`,
  top: `${(i * 11.3 + 8) % 88}%`,
  size: i % 3 === 0 ? 5 : i % 2 === 0 ? 3.5 : 2.5,
}));

export default function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const containerRef = useRef(null);
  const progressRef = useRef(null);
  const timerRef = useRef(null);
  const starCanvasRef = useRef(null);

  const slide = SLIDES[activeIndex];

  const goToSlide = useCallback((nextIdx) => {
    setActiveIndex((nextIdx + SLIDES.length) % SLIDES.length);
  }, []);

  const nextSlide = useCallback(() => {
    goToSlide(activeIndex + 1);
  }, [activeIndex, goToSlide]);

  const prevSlide = useCallback(() => {
    goToSlide(activeIndex - 1);
  }, [activeIndex, goToSlide]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".divine-particle").forEach((el, idx) => {
        gsap.to(el, {
          y: "random(-45, 45)",
          x: "random(-25, 25)",
          opacity: "random(0.2, 0.9)",
          scale: "random(0.7, 1.35)",
          duration: 3.5 + (idx % 4) * 1.1,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: (idx % 6) * 0.25,
        });
      });

      gsap.to(".lotus-float", {
        y: -14,
        duration: 3.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".hero-bg-motion", {
        scale: 1.04,
        x: 10,
        y: -4,
        duration: 14,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Universe moving starfield canvas background
  useEffect(() => {
    const canvas = starCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const STAR_COUNT = 65;
    const stars = Array.from({ length: STAR_COUNT }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2.4 + 0.8,
      speed: Math.random() * 0.45 + 0.12,
      alpha: Math.random() * 0.55 + 0.45,
      twinkle: Math.random() * 0.025 + 0.008,
      dir: Math.random() > 0.5 ? 1 : -1,
      isGold: Math.random() > 0.45,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const s of stars) {
        s.x -= s.speed;
        s.y += s.speed * 0.25;
        s.alpha += s.twinkle * s.dir;
        if (s.alpha >= 1 || s.alpha <= 0.35) s.dir *= -1;

        if (s.x < 0) s.x = canvas.width;
        if (s.y > canvas.height) s.y = 0;

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.isGold
          ? `rgba(253, 232, 154, ${s.alpha})`
          : `rgba(255, 255, 255, ${s.alpha})`;
        ctx.shadowBlur = s.r * 7;
        ctx.shadowColor = s.isGold ? "#E7B22F" : "#f472a0";
        ctx.fill();
      }

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const handleMouseMove = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(".hero-bg-parallax", {
      x: -x * 26,
      y: -y * 20,
      duration: 0.9,
      ease: "power2.out",
      overwrite: "auto",
    });

    gsap.to(".hero-disc-parallax", {
      x: x * 22,
      y: y * 18,
      rotateY: x * 10,
      rotateX: -y * 10,
      duration: 0.8,
      ease: "power2.out",
      overwrite: "auto",
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsPaused(false);
    gsap.to(".hero-bg-parallax, .hero-disc-parallax", {
      x: 0,
      y: 0,
      rotateX: 0,
      rotateY: 0,
      duration: 1,
      ease: "power3.out",
      overwrite: "auto",
    });
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        ".hero-eyebrow",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 }
      )
        .fromTo(
          ".hero-heading",
          { y: 36, opacity: 0, clipPath: "inset(0 0 100% 0)" },
          { y: 0, opacity: 1, clipPath: "inset(0 0 0% 0)", duration: 0.85 },
          "-=0.4"
        )
        .fromTo(
          ".hero-divider",
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.6, transformOrigin: "left center" },
          "-=0.5"
        )
        .fromTo(
          ".hero-desc",
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7 },
          "-=0.45"
        )
        .fromTo(
          ".hero-cta-wrap",
          { y: 18, opacity: 0, scale: 0.96 },
          { y: 0, opacity: 1, scale: 1, duration: 0.6 },
          "-=0.45"
        )
        .fromTo(
          ".hero-emblem-core",
          { scale: 0.82, opacity: 0, rotation: -12 },
          { scale: 1, opacity: 1, rotation: 0, duration: 0.95, ease: "back.out(1.4)" },
          "-=0.9"
        );
    }, containerRef);

    return () => ctx.revert();
  }, [activeIndex]);

  useEffect(() => {
    if (!progressRef.current) return;
    timerRef.current?.kill();

    if (isPaused) return;

    gsap.set(progressRef.current, { scaleX: 0, transformOrigin: "left center" });
    timerRef.current = gsap.to(progressRef.current, {
      scaleX: 1,
      duration: 6.5,
      ease: "none",
      onComplete: () => {
        setActiveIndex((prev) => (prev + 1) % SLIDES.length);
      },
    });

    return () => {
      timerRef.current?.kill();
    };
  }, [activeIndex, isPaused]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [nextSlide, prevSlide]);

  return (
    <section
      id="home"
      ref={containerRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen lg:h-screen lg:max-h-[1080px] w-full overflow-hidden flex flex-col justify-between pt-[152px] pb-5 lg:pt-[188px] lg:pb-6 [perspective:1200px]"
    >
      {/* Dynamic 3D Parallax Background Image (bg2.png positioned below header so full lotus shows) */}
      <div className="hero-bg-parallax hero-bg-motion absolute top-[150px] lg:top-[170px] inset-x-0 bottom-0 overflow-hidden will-change-transform bg-[#2b050f]">
        {SLIDES.map((s, idx) => (
          <Image
            key={s.id}
            src={s.bgImage}
            alt={s.heading}
            fill
            priority={idx === 0}
            sizes="100vw"
            className={`object-contain object-center transition-all duration-1000 ease-out ${idx === activeIndex
                ? "opacity-100 scale-100"
                : "opacity-0 scale-100 pointer-events-none"
              }`}
          />
        ))}
      </div>

      {/* Bright Divine Center & Shaded Sides Overlay (keeps text razor-sharp) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 66% 52%, rgba(231,178,47,0.16) 0%, rgba(220,23,92,0.08) 28%, rgba(90,10,24,0.58) 62%, rgba(26,3,8,0.82) 100%)",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none transition-all duration-1000 ease-in-out"
        style={{ background: slide.bgGradient, opacity: 0.22 }}
      />

      {/* Subtle Sacred Texture Overlay */}
      <div
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(#E7B22F 0.8px, transparent 0.8px), radial-gradient(#CF6A0B 0.8px, #1a0308 0.8px)",
          backgroundSize: "36px 36px",
          backgroundPosition: "0 0, 18px 18px",
        }}
      />

      {/* Decorative Corner Borders */}
      <div className="pointer-events-none absolute top-[122px] left-5 w-16 h-16 border-t-2 border-l-2 border-[#E7B22F]/30 rounded-tl-xl hidden md:block" />
      <div className="pointer-events-none absolute top-[122px] right-5 w-16 h-16 border-t-2 border-r-2 border-[#E7B22F]/30 rounded-tr-xl hidden md:block" />
      <div className="pointer-events-none absolute bottom-6 left-5 w-16 h-16 border-b-2 border-l-2 border-[#E7B22F]/25 rounded-bl-xl hidden md:block" />
      <div className="pointer-events-none absolute bottom-6 right-5 w-16 h-16 border-b-2 border-r-2 border-[#E7B22F]/25 rounded-br-xl hidden md:block" />

      {/* Universe Moving Stars Layer */}
      <canvas
        ref={starCanvasRef}
        className="pointer-events-none absolute inset-0 w-full h-full z-[5] opacity-100"
      />

      {/* Floating Golden Diya Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {PARTICLES.map((p) => (
          <span
            key={p.id}
            className="divine-particle absolute rounded-full bg-gradient-to-br from-[#FDE89A] via-[#E7B22F] to-[#CF6A0B] shadow-[0_0_12px_rgba(231,178,47,0.85)]"
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              opacity: 0.45,
            }}
          />
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 sm:px-8 lg:px-10 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left: Slide Text Content */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="hero-eyebrow inline-flex items-center justify-center lg:justify-start gap-2.5 mb-4">
              <Image
                src="/sai-brahma-2/lotus.png"
                alt=""
                width={22}
                height={22}
                className="w-5 h-5 object-contain"
              />
              <span className="text-[11px] sm:text-xs font-medium tracking-[0.12em] uppercase text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
                {slide.label}
              </span>
              <span className="text-[#FDE89A] drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)]">•</span>
              <span className="text-xs font-medium text-[#FDE89A] drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
                {slide.sanskrit}
              </span>
              <Image
                src="/sai-brahma-2/lotus.png"
                alt=""
                width={22}
                height={22}
                className="w-5 h-5 object-contain"
              />
            </div>

            <h1 className="hero-heading font-[family-name:var(--font-cinzel)] text-3xl sm:text-4xl lg:text-[2.95rem] xl:text-[3.6rem] font-bold leading-[1.1] tracking-tight text-[#FFF8EE] drop-shadow-[0_4px_24px_rgba(0,0,0,0.5)] line-clamp-2">
              {slide.heading}
            </h1>

            <div className="hero-divider flex items-center justify-center lg:justify-start gap-3 my-4">
              <span className="h-[2px] w-16 sm:w-24 bg-gradient-to-r from-[#DC175C] via-[#E7B22F] to-transparent rounded-full" />
              <span className="text-[#f472a0] text-lg leading-none drop-shadow-[0_0_8px_rgba(220,23,92,0.7)]">✦</span>
              <span className="h-[1px] w-10 bg-gradient-to-r from-[#E7B22F]/60 to-transparent rounded-full" />
            </div>

            <p className="hero-desc max-w-2xl mx-auto lg:mx-0 font-[family-name:var(--font-cormorant)] text-lg sm:text-xl lg:text-[1.35rem] leading-relaxed text-[#FFF8EE]/90 font-normal">
              {slide.description}
            </p>

            <div className="hero-cta-wrap mt-6 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
              <Link
                href={slide.buttonHref}
                className="group inline-flex items-center justify-center gap-1.5 h-12 min-w-[235px] px-6 rounded-full text-xs font-semibold uppercase tracking-[0.14em] text-[#1a0308] bg-[#E7B22F] shadow-[0_10px_35px_rgba(231,178,47,0.42)] hover:bg-[#CF6A0B] hover:text-[#FFF8EE] hover:scale-[1.03] transition-all duration-300 whitespace-nowrap"
              >
                <span>{slide.buttonText}</span>
                <Image
                  src="/sai-brahma-2/diya.png"
                  alt=""
                  width={26}
                  height={26}
                  className="w-6 h-6 -my-1 -mr-1 object-contain transition-transform duration-300 group-hover:scale-110"
                />
              </Link>

              <Link
                href="#about"
                className="group inline-flex items-center justify-center gap-1.5 h-12 min-w-[235px] px-6 rounded-full text-xs font-semibold uppercase tracking-[0.14em] text-[#FFF8EE] border border-[#E7B22F]/45 bg-[#8E061D]/40 hover:bg-[#AA032F]/70 hover:border-[#E7B22F] transition-all duration-300 whitespace-nowrap"
              >
                <span>Discover Sai Brahma</span>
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

          {/* Right: Divine Mandala & Sacred Halo Centerpiece */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div className="hero-disc-parallax lotus-float relative w-[270px] h-[270px] sm:w-[320px] sm:h-[320px] lg:w-[340px] lg:h-[340px] xl:w-[400px] xl:h-[400px] flex items-center justify-center will-change-transform">
              <div
                className="absolute inset-0 rounded-full blur-3xl transition-colors duration-1000"
                style={{ backgroundColor: slide.auraColor }}
              />
              <div className="absolute -inset-4 rounded-full blur-[64px] bg-[#DC175C]/28 pointer-events-none" />

              {/* Rotating Outer Sacred Ring */}
              <svg
                viewBox="0 0 400 400"
                className="absolute inset-0 w-full h-full animate-spin-slow opacity-70"
                fill="none"
              >
                <circle
                  cx="200"
                  cy="200"
                  r="190"
                  stroke="url(#outerGold)"
                  strokeWidth="1.2"
                  strokeDasharray="6 6"
                />
                <circle
                  cx="200"
                  cy="200"
                  r="172"
                  stroke="url(#outerGold)"
                  strokeWidth="0.9"
                  opacity="0.6"
                />
                {Array.from({ length: 16 }).map((_, i) => (
                  <g key={i} transform={`rotate(${i * 22.5} 200 200)`}>
                    <path
                      d="M200 18 L208 42 L200 50 L192 42 Z"
                      fill="url(#outerGold)"
                      opacity="0.65"
                    />
                  </g>
                ))}
                <defs>
                  <linearGradient id="outerGold" x1="0" y1="0" x2="400" y2="400">
                    <stop stopColor="#FDE89A" />
                    <stop offset="0.5" stopColor="#E7B22F" />
                    <stop offset="1" stopColor="#CF6A0B" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Reverse Rotating Inner Lotus Mandala */}
              <svg
                viewBox="0 0 320 320"
                className="absolute w-[78%] h-[78%] animate-spin-reverse-slow opacity-85"
                fill="none"
              >
                {Array.from({ length: 12 }).map((_, i) => (
                  <g key={i} transform={`rotate(${i * 30} 160 160)`}>
                    <path
                      d="M160 18 C178 52, 178 88, 160 112 C142 88, 142 52, 160 18 Z"
                      stroke="#E7B22F"
                      strokeWidth="1.2"
                      fill="rgba(220,23,92,0.16)"
                    />
                  </g>
                ))}
                <circle
                  cx="160"
                  cy="160"
                  r="98"
                  stroke="#CF6A0B"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
              </svg>

              {/* Orbiting Sacred Products (om, diya, lotus, mala) */}
              <div
                className="pointer-events-none absolute -inset-4 sm:-inset-5 rounded-full animate-spin-slow z-20"
                style={{ animationDuration: "36s" }}
              >
                {[
                  { src: "/sai-brahma-2/om.png", alt: "Om", pos: "top-0 left-1/2 -translate-x-1/2 -translate-y-1/2" },
                  { src: "/sai-brahma-2/diya.png", alt: "Diya", pos: "right-0 top-1/2 translate-x-1/2 -translate-y-1/2" },
                  { src: "/sai-brahma-2/lotus.png", alt: "Lotus", pos: "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2" },
                  { src: "/sai-brahma-2/mala.png", alt: "Mala", pos: "left-0 top-1/2 -translate-x-1/2 -translate-y-1/2" },
                ].map((item) => (
                  <div
                    key={item.alt}
                    className={`absolute ${item.pos} w-11 h-11 sm:w-14 sm:h-14`}
                  >
                    <div
                      className="w-full h-full flex items-center justify-center animate-spin-reverse-slow"
                      style={{ animationDuration: "36s" }}
                    >
                      <Image
                        src={item.src}
                        alt={item.alt}
                        width={56}
                        height={56}
                        className="w-full h-full object-contain drop-shadow-[0_4px_12px_rgba(231,178,47,0.55)]"
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Focal Sacred Disc */}
              <div className="hero-emblem-core relative w-[58%] h-[58%] rounded-full overflow-hidden flex items-center justify-center bg-[#5a0a18] border-[3px] border-[#E7B22F] shadow-[0_0_60px_rgba(231,178,47,0.5),inset_0_0_30px_rgba(231,178,47,0.3)]">
                <Image
                  src={slide.image}
                  alt={slide.centerCaption}
                  fill
                  sizes="(max-width: 640px) 220px, 280px"
                  className="object-contain object-center"
                />
                <div className="absolute inset-0 rounded-full ring-2 ring-inset ring-[#FDE89A]/50 pointer-events-none" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1a0308]/90 via-[#8E061D]/65 to-transparent pt-6 pb-3 flex justify-center pointer-events-none">
                  <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#FDE89A] font-semibold drop-shadow">
                    {slide.centerCaption}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Side Prev / Next Floating Controls (Always Visible) */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous slide"
        className="absolute left-3 sm:left-5 top-[62%] -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center border border-[#E7B22F]/60 bg-[#1a0308]/75 backdrop-blur-md text-[#E7B22F] shadow-[0_6px_24px_rgba(0,0,0,0.45)] hover:bg-[#E7B22F] hover:text-[#1a0308] hover:scale-105 transition-all duration-300 cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>
      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next slide"
        className="absolute right-3 sm:right-5 top-[62%] -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center border border-[#E7B22F]/60 bg-[#1a0308]/75 backdrop-blur-md text-[#E7B22F] shadow-[0_6px_24px_rgba(0,0,0,0.45)] hover:bg-[#E7B22F] hover:text-[#1a0308] hover:scale-105 transition-all duration-300 cursor-pointer"
      >
        <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>

      {/* Hidden auto-advance progress trigger */}
      <div ref={progressRef} className="hidden" aria-hidden="true" />
    </section>
  );
}
