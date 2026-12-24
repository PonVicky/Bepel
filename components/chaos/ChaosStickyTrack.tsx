"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  AnimatePresence,
} from "motion/react";
import { mapRangeClamped } from "@/lib/math";
import { CHAOS_EASE } from "@/lib/motion";
import RetroWindow from "@/components/chaos/RetroWindow";

const STAGES = [
  {
    n: "01",
    tag: "WEB & APP ENGINEERING",
    title: "CUSTOM NEXT.JS & REACT BUILDS",
    desc: "Blazing-fast web applications and interactive sites engineered from scratch — zero bloated templates, maximum chaos energy.",
    image: "/images/WhatWeDo/buildProducts.png",
    bg: "bg-[#00FF00]",
    accent: "bg-[#FF00FF]",
    textAccent: "text-black",
    sticker: "/images/animate_images/adesivos.png",
    chips: ["Next.js 16", "React 19", "TypeScript", "Motion"],
  },
  {
    n: "02",
    tag: "E-COMMERCE STOREFRONTS",
    title: "STORES BUILT TO CONVERT",
    desc: "High-converting digital storefronts engineered for instant product discovery, frictionless checkout, and mobile-first speed.",
    image: "/images/WhatWeDo/webApplications.png",
    bg: "bg-[#FF00FF]",
    accent: "bg-[#FFFF00]",
    textAccent: "text-black",
    sticker: "/images/animate_images/camera.png",
    chips: ["Storefronts", "Checkout UX", "Fast Cart", "Scale"],
  },
  {
    n: "03",
    tag: "TECHNICAL SEO & VITALS",
    title: "RANK HIGHER. GROW FASTER.",
    desc: "Clean semantic architecture, structured schema, metadata engineering, and Core Web Vitals optimization built to own search.",
    image: "/images/WhatWeDo/shipFast.png",
    bg: "bg-[#FFFF00]",
    accent: "bg-[#0000FF]",
    textAccent: "text-white",
    sticker: "/images/animate_images/fire.png",
    chips: ["Technical SEO", "Core Web Vitals", "Schema.org", "Organic"],
  },
  {
    n: "04",
    tag: "END-TO-END EXECUTION",
    title: "ONE PARTNER. FULL STACK.",
    desc: "From wild creative direction and interface design to production deploy and post-launch growth — we ship the entire stack.",
    image: "/images/WhatWeDo/growingBepel.png",
    bg: "bg-[#00FFFF]",
    accent: "bg-[#FF5733]",
    textAccent: "text-black",
    sticker: "/images/animate_images/6.png",
    chips: ["Strategy", "Design", "Engineering", "Support"],
  },
];

/**
 * Topic 4 (Sticky position): .track (300vh) + .pinned (sticky top: 0, height: 100vh)
 * Topic 2 (Scroll tracking): useScroll + useTransform tied to the 300vh track
 * Topic 7 (mapRange): maps scroll progress to card rotation & progress meter
 */
export default function ChaosStickyTrack() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progressPct, setProgressPct] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.min(STAGES.length - 1, Math.max(0, Math.floor(latest * STAGES.length)));
    setActiveIndex(idx);
    setProgressPct(Math.round(mapRangeClamped(latest, 0, 1, 0, 100)));
  });

  const stickerY = useTransform(scrollYProgress, [0, 1], [50, -70]);
  const stickerRotate = useTransform(scrollYProgress, [0, 1], [-14, 18]);
  const barScaleX = useTransform(scrollYProgress, [0, 1], [0.05, 1]);

  const stage = STAGES[activeIndex];

  return (
    <section
      ref={trackRef}
      aria-label="Bepel Interactive Process Showcase"
      className="track w-full border-b-[4px] border-black bg-[#FFFDF5]"
    >
      {/* .pinned: sticky top-0 height: 100vh — no overflow:hidden on ancestors */}
      <div
        className={`pinned w-full flex flex-col justify-between transition-colors duration-300 ${stage.bg} bg-chaos-dots px-4 sm:px-6 md:px-10 py-20 md:py-24 overflow-hidden`}
      >
        {/* Top Track HUD */}
        <div className="max-w-[1440px] mx-auto w-full flex flex-wrap items-center justify-between gap-4 relative z-20">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1.5 bg-black text-[#00FF00] border-[3px] border-black shadow-[4px_4px_0_#FFF] font-mono text-xs font-black uppercase">
              STICKY_MODE // SCROLL TO SCRUB
            </span>
            <span className="hidden sm:inline-block px-3 py-1.5 bg-white border-[3px] border-black shadow-[4px_4px_0_#000] font-mono text-xs font-black uppercase">
              STAGE {stage.n} / 04
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-36 sm:w-52 h-5 bg-white border-[3px] border-black p-0.5 shadow-[3px_3px_0_#000]">
              <motion.div
                style={{ scaleX: barScaleX, transformOrigin: "0% 50%" }}
                className="w-full h-full bg-black"
              />
            </div>
            <span className="px-2.5 py-1 bg-black text-[#FFFF00] font-mono text-xs font-black tabular-nums border-2 border-black">
              {String(progressPct).padStart(2, "0")}%
            </span>
          </div>
        </div>

        {/* Floating Parallax Sticker */}
        <motion.img
          src={stage.sticker}
          alt=""
          aria-hidden="true"
          style={{ y: stickerY, rotate: stickerRotate }}
          className="sticker hidden lg:block absolute right-12 top-28 w-28 xl:w-36 z-30 pointer-events-none"
        />

        {/* Center Pinned Stage */}
        <div className="max-w-[1440px] mx-auto w-full my-auto relative z-20">
          <AnimatePresence mode="wait">
            <motion.div
              key={stage.n}
              initial={{ opacity: 0, y: 24, rotate: -1 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              exit={{ opacity: 0, y: -20, rotate: 1 }}
              transition={{ duration: 0.42, ease: CHAOS_EASE }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center"
            >
              {/* Left Text Collage */}
              <div className="lg:col-span-6 flex flex-col items-start gap-4">
                <div className="flex items-center gap-3">
                  <span className="text-[48px] sm:text-[64px] md:text-[84px] font-display font-black leading-none bg-black text-[#FFFF00] px-4 py-1 border-[3px] border-black shadow-[6px_6px_0_#FFF] -rotate-3">
                    {stage.n}
                  </span>
                  <span
                    className={`px-3 py-1.5 ${stage.accent} ${stage.textAccent} border-[3px] border-black shadow-[4px_4px_0_#000] font-mono text-xs font-black uppercase tracking-wider rotate-2`}
                  >
                    {stage.tag}
                  </span>
                </div>

                <h2 className="text-[32px] sm:text-[46px] md:text-[58px] font-display font-black leading-[0.94] tracking-tighter uppercase text-black bg-white border-[4px] border-black shadow-[8px_8px_0_#000] p-4 sm:p-6">
                  {stage.title}
                </h2>

                <p className="text-[15px] md:text-[18px] font-bold leading-snug text-black bg-[#FFFDF5] border-[3px] border-black shadow-[5px_5px_0_#000] p-4 max-w-xl">
                  {stage.desc}
                </p>

                <div className="flex flex-wrap gap-2">
                  {stage.chips.map((chip, idx) => (
                    <span
                      key={chip}
                      className="px-3 py-1 bg-white border-[2.5px] border-black shadow-[3px_3px_0_#000] font-mono text-xs font-black uppercase"
                      style={{
                        transform: idx % 2 === 0 ? "rotate(-2deg)" : "rotate(2deg)",
                      }}
                    >
                      #{chip}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Retro Window Showcase */}
              <div className="lg:col-span-6">
                <RetroWindow
                  title={`BEPEL_${stage.n}.PNG`}
                  barColor="bg-black"
                  barTextColor="text-[#00FF00]"
                  badge="SCROLL SYNC"
                  badgeColor="bg-[#FFFF00]"
                  bodyBg="bg-white"
                  className="rotate-1"
                  bodyClassName="p-3 sm:p-4"
                >
                  <div className="relative aspect-[16/10] w-full border-[3px] border-black bg-[#FFFDF5] overflow-hidden">
                    <Image
                      src={stage.image}
                      alt={stage.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover"
                    />
                  </div>
                </RetroWindow>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Pillar Pills */}
        <div className="max-w-[1440px] mx-auto w-full flex flex-wrap items-center justify-between gap-3 relative z-20">
          <div className="flex flex-wrap gap-2">
            {STAGES.map((s, i) => (
              <div
                key={s.n}
                className={`px-3 py-1 border-[2.5px] border-black font-mono text-[11px] font-black uppercase transition-transform ${
                  i === activeIndex
                    ? "bg-black text-[#00FF00] -translate-y-1 shadow-[4px_4px_0_#FFF]"
                    : "bg-white/90 text-black"
                }`}
              >
                {s.n} {s.tag.split(" ")[0]}
              </div>
            ))}
          </div>

          <Link
            href="/contact"
            className="chaos-btn bg-black text-[#FFFF00] px-4 py-2 text-xs hover:bg-[#FF00FF] hover:text-black"
          >
            Ship With Us →
          </Link>
        </div>
      </div>
    </section>
  );
}
