"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";

const SCROLL_ICONS = [
  { src: "/sai-brahma-2/om.png", alt: "Om" },
  { src: "/sai-brahma-2/diya.png", alt: "Diya" },
  { src: "/sai-brahma-2/lotus.png", alt: "Lotus" },
  { src: "/sai-brahma-2/mala.png", alt: "Mala" },
];

export default function LotusScrollIndicator() {
  const [progress, setProgress] = useState(0);

  const iconIndex = Math.min(
    SCROLL_ICONS.length - 1,
    Math.floor((progress / 100) * SCROLL_ICONS.length)
  );
  const currentIcon = SCROLL_ICONS[iconIndex];

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      setProgress(pct);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed right-2 sm:right-3 top-28 bottom-8 z-[60] hidden sm:flex flex-col items-center w-8"
    >
      {/* Delicate vertical golden track */}
      <div className="relative flex-1 w-[2px] rounded-full bg-gradient-to-b from-[#E7B22F]/25 via-[#DC175C]/30 to-[#E7B22F]/25">
        {/* Moving Lotus PNG */}
        <div
          className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 transition-[top] duration-100 ease-out"
          style={{ top: `${progress}%` }}
        >
          <Image
            src={currentIcon.src}
            alt={currentIcon.alt}
            width={34}
            height={34}
            className="w-8 h-8 object-contain drop-shadow-[0_2px_8px_rgba(220,23,92,0.5)] transition-all duration-300"
          />
        </div>
      </div>
    </div>
  );
}
