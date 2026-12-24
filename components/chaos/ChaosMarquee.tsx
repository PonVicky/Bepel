"use client";

import React from "react";

interface ChaosMarqueeProps {
  items?: string[];
  className?: string;
  bgClass?: string;
  textClass?: string;
  reverse?: boolean;
  tilt?: string;
}

const DEFAULT_ITEMS = [
  "⚡ NEXT.JS + REACT",
  "🔥 E-COMMERCE STOREFRONTS",
  "📈 TECHNICAL SEO",
  "💥 ZERO CORPORATE BOREDOM",
  "🚀 SHIP FAST + SCALE",
  "👾 CUSTOM WEB APPS",
  "🌈 GEN-Z DIGITAL STUDIO",
];

export default function ChaosMarquee({
  items = DEFAULT_ITEMS,
  className = "",
  bgClass = "bg-black",
  textClass = "text-[#00FF00]",
  reverse = false,
  tilt = "",
}: ChaosMarqueeProps) {
  const doubled = [...items, ...items];

  return (
    <div
      className={`marquee py-3 md:py-4 select-none ${bgClass} ${textClass} ${tilt} ${className}`}
    >
      <div className={`marquee__track ${reverse ? "marquee__track--reverse" : ""}`}>
        {doubled.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-4 px-5 md:px-8 text-[18px] md:text-[26px] font-display font-black uppercase tracking-tight"
          >
            <span>{item}</span>
            <span className="text-[#FF00FF]" aria-hidden="true">
              ★
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
