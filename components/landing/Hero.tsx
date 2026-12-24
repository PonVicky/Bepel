"use client";

import React, { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { ImageTrail } from "../ui/image-trail";
import { ANIME_IMAGES } from "@/lib/anime-images";
import SplitText from "@/components/motion/SplitText";
import ChaosShaderCanvas from "@/components/chaos/ChaosShaderCanvas";
import RetroWindow from "@/components/chaos/RetroWindow";
import ChaosMarquee from "@/components/chaos/ChaosMarquee";
import { CHAOS_EASE } from "@/lib/motion";

const fireSticker = "/images/animate_images/fire.png";
const sticker1 = "/images/animate_images/adesivos.png";
const sticker2 = "/images/animate_images/camera.png";
const sticker3 = "/images/animate_images/6.png";

const TICKER_TAGS = [
  { emoji: "💻", text: "Web Apps", bg: "bg-[#00FF00]" },
  { emoji: "⚡", text: "Next.js", bg: "bg-[#FFFF00]" },
  { emoji: "⚛️", text: "React", bg: "bg-[#00FFFF]" },
  { emoji: "🛒", text: "E-commerce", bg: "bg-[#FF00FF]" },
  { emoji: "🔍", text: "Technical SEO", bg: "bg-[#FF5733]" },
  { emoji: "📈", text: "Growth", bg: "bg-[#CCFF00]" },
  { emoji: "🚀", text: "Launch Fast", bg: "bg-white" },
  { emoji: "🎯", text: "Conversion", bg: "bg-[#FFFF00]" },
];

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const [isDesktop, setIsDesktop] = useState(false);

  // Topic 2: Scroll tracking & parallax transforms tied to Hero scroll progress
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const headlineY = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const stickerLeftY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const stickerRightY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const stickerRotate = useTransform(scrollYProgress, [0, 1], [-8, 22]);
  const windowY = useTransform(scrollYProgress, [0, 1], [0, -85]);

  useEffect(() => {
    const checkDesktop = () => setIsDesktop(window.innerWidth >= 768);
    checkDesktop();
    window.addEventListener("resize", checkDesktop);
    return () => window.removeEventListener("resize", checkDesktop);
  }, []);

  const doubledTags = [...TICKER_TAGS, ...TICKER_TAGS];

  return (
    <section
      ref={heroRef}
      className="relative min-h-[100svh] flex flex-col justify-between pt-24 md:pt-28 overflow-x-clip bg-[#FFFDF5] border-b-[4px] border-black"
    >
      {/* Topic 9: Live GLSL WebGL Shader Backdrop */}
      <ChaosShaderCanvas
        variant="hero"
        className="absolute inset-0 z-0 opacity-85"
      />

      {/* Subtle Chaos Grid Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-chaos-grid opacity-70 pointer-events-none"
      />

      {/* Topic 8 (lerp): Interactive Sticker ImageTrail on desktop */}
      {isDesktop && (
        <div className="absolute inset-0 pointer-events-none z-[2] hidden md:block">
          <ImageTrail
            images={ANIME_IMAGES}
            imageWidth={185}
            imageHeight={225}
            threshold={55}
            duration={1.15}
          />
        </div>
      )}

      {/* Floating Parallax Chaos Stickers (Topic 2: scroll tracking) */}
      <motion.img
        src={sticker1}
        alt=""
        aria-hidden="true"
        style={{ y: stickerLeftY, rotate: stickerRotate }}
        className="sticker hidden lg:block absolute left-6 top-[22%] w-24 xl:w-32 z-[3] pointer-events-none"
      />
      <motion.img
        src={sticker2}
        alt=""
        aria-hidden="true"
        style={{ y: stickerRightY }}
        className="sticker hidden lg:block absolute right-10 bottom-24 w-24 xl:w-28 z-[3] pointer-events-none rotate-12"
      />
      <motion.img
        src={sticker3}
        alt=""
        aria-hidden="true"
        style={{ y: stickerLeftY }}
        className="sticker hidden md:block absolute left-[44%] top-20 w-16 xl:w-20 z-[3] pointer-events-none -rotate-12"
      />

      {/* Main Content Container */}
      <div className="relative z-10 max-w-[1440px] mx-auto w-full px-4 sm:px-6 md:px-10 pt-4 pb-10 flex-1 flex flex-col justify-between">
        {/* Top Collage Row */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-8 md:mb-10">
          {/* Slanted Status Sticker */}
          <motion.div
            initial={{ opacity: 0, x: -30, rotate: -6 }}
            animate={{ opacity: 1, x: 0, rotate: -2 }}
            transition={{ duration: 0.8, ease: CHAOS_EASE }}
            className="inline-flex flex-wrap items-center gap-2 self-start"
          >
            <span className="px-3.5 py-1.5 bg-[#FFFF00] border-[3px] border-black shadow-[4px_4px_0_#000] font-mono text-[11px] md:text-xs font-black uppercase tracking-widest">
              ★ WEB · E-COMMERCE · SEO STUDIO
            </span>
            <span className="px-3 py-1.5 bg-[#0000FF] text-[#00FF00] border-[3px] border-black shadow-[4px_4px_0_#000] font-mono text-[11px] font-black uppercase rotate-2">
              NO BORING TEMPLATES
            </span>
          </motion.div>

          {/* Retro OS Info Window (Right) */}
          <motion.div
            style={{ y: isDesktop ? windowY : 0 }}
            initial={{ opacity: 0, y: 30, rotate: 2 }}
            animate={{ opacity: 1, y: 0, rotate: 1.5 }}
            transition={{ duration: 0.8, ease: CHAOS_EASE, delay: 0.12 }}
            className="max-w-[390px] w-full md:ml-auto"
          >
            <RetroWindow
              title="STUDIO_BRIEF.TXT"
              barColor="bg-[#00FF00]"
              badge="ONLINE"
              badgeColor="bg-[#FF00FF]"
              bodyBg="bg-white"
              bodyClassName="p-4"
            >
              <p className="text-[14px] md:text-[15px] font-bold leading-snug text-black">
                We build custom{" "}
                <span className="bg-[#FFFF00] px-1 border border-black">
                  Next.js &amp; React
                </span>{" "}
                web apps, high-converting{" "}
                <span className="bg-[#00FFFF] px-1 border border-black">
                  e-commerce stores
                </span>
                , and technical SEO strategies that grow your business.
              </p>
            </RetroWindow>
          </motion.div>
        </div>

        {/* Center Chaos Headline + Vertical Tag Ticker */}
        <div className="relative my-4 md:my-6 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <motion.div style={{ y: isDesktop ? headlineY : 0 }} className="relative z-10">
            <h1 className="flex flex-col select-none">
              {/* Line 1: BUILD */}
              <div className="flex flex-wrap items-center gap-3 md:gap-6">
                <span className="inline-block bg-[#00FF00] border-[4px] border-black shadow-[8px_8px_0_#000] px-4 md:px-7 py-1 md:py-2 -rotate-2">
                  <SplitText
                    text="BUILD"
                    mode="chars"
                    as="span"
                    immediate
                    chaosRotate
                    stagger={0.04}
                    className="text-[54px] sm:text-[84px] md:text-[116px] lg:text-[138px] xl:text-[164px] font-display font-black leading-[0.86] tracking-tighter text-black uppercase"
                  />
                </span>

                <motion.span
                  initial={{ scale: 0, rotate: -18 }}
                  animate={{ scale: 1, rotate: 8 }}
                  transition={{ duration: 0.7, ease: CHAOS_EASE, delay: 0.25 }}
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#FF00FF] text-white border-[3px] border-black shadow-[5px_5px_0_#000] font-mono text-xs md:text-sm font-black uppercase"
                >
                  <Sparkles size={15} />
                  <span>FAST AF</span>
                </motion.span>
              </div>

              {/* Line 2: & [FIRE] LAUNCH */}
              <div className="flex flex-wrap items-center gap-2 sm:gap-4 md:gap-6 mt-2 md:mt-3">
                <motion.span
                  initial={{ opacity: 0, scale: 0.6, rotate: 12 }}
                  animate={{ opacity: 1, scale: 1, rotate: -4 }}
                  transition={{ duration: 0.7, ease: CHAOS_EASE, delay: 0.15 }}
                  className="text-[56px] sm:text-[84px] md:text-[116px] lg:text-[140px] font-display font-black leading-[0.85] text-[#0000FF] drop-shadow-[4px_4px_0_#000]"
                >
                  &amp;
                </motion.span>

                <motion.img
                  src={fireSticker}
                  alt="fire sticker"
                  initial={{ scale: 0.4, rotate: -20, opacity: 0 }}
                  animate={{ scale: 1, rotate: 6, opacity: 1 }}
                  transition={{ duration: 0.8, ease: CHAOS_EASE, delay: 0.2 }}
                  className="sticker w-14 h-14 sm:w-20 sm:h-20 md:w-28 md:h-28 lg:w-32 lg:h-32 object-contain animate-chaos-float"
                />

                <span className="inline-block bg-[#FFFF00] border-[4px] border-black shadow-[8px_8px_0_#FF00FF] px-4 md:px-7 py-1 md:py-2 rotate-1">
                  <SplitText
                    text="LAUNCH"
                    mode="chars"
                    as="span"
                    immediate
                    chaosRotate
                    delay={0.18}
                    stagger={0.04}
                    className="text-[54px] sm:text-[84px] md:text-[116px] lg:text-[138px] xl:text-[164px] font-display font-black leading-[0.86] tracking-tighter text-black uppercase"
                  />
                </span>
              </div>
            </h1>
          </motion.div>

          {/* Desktop Chaos Stack Ticker */}
          <div className="hidden lg:block h-[260px] w-[210px] overflow-hidden border-[3px] border-black bg-black shadow-[6px_6px_0_#00FF00] rotate-2 shrink-0">
            <div className="bg-[#FF00FF] border-b-[3px] border-black px-2.5 py-1 font-mono text-[10px] font-black uppercase text-black flex justify-between">
              <span>STACK_FEED</span>
              <span>● LIVE</span>
            </div>
            <div className="h-[224px] overflow-hidden px-3">
              <div className="flex flex-col gap-2.5 py-3 animate-infinite-scroll-y">
                {doubledTags.map((tag, idx) => (
                  <div
                    key={idx}
                    className={`px-3 py-1.5 border-2 border-black shadow-[3px_3px_0_#000] ${tag.bg} text-black font-mono text-xs font-black uppercase flex items-center justify-between`}
                  >
                    <span>{tag.text}</span>
                    <span>{tag.emoji}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA & 3-Pillar Chaos Bar */}
        <div className="mt-6 pt-6 border-t-[3px] border-black flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="chaos-btn bg-[#00FF00] text-black px-6 py-3.5 text-xs md:text-sm inline-flex items-center gap-2 hover:bg-[#FFFF00]"
            >
              <span>Start a Project</span>
              <ArrowUpRight size={17} strokeWidth={3} />
            </Link>
            <Link
              href="/services"
              className="chaos-btn bg-white text-black px-6 py-3.5 text-xs md:text-sm inline-flex items-center gap-2 hover:bg-[#FF00FF]"
            >
              <span>Explore Services</span>
            </Link>
            <Link
              href="/work/stroky"
              className="chaos-btn bg-[#0000FF] text-[#FFFF00] px-5 py-3.5 text-xs md:text-sm inline-flex items-center gap-2 hover:bg-[#FF5733] hover:text-black"
            >
              <span>Stroky Case Study ★</span>
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-2 sm:gap-3 w-full lg:w-auto">
            {[
              { n: "01", title: "WEB & APPS", sub: "NEXT.JS · REACT", bg: "bg-[#FF00FF]" },
              { n: "02", title: "E-COMMERCE", sub: "STOREFRONTS", bg: "bg-[#FFFF00]" },
              { n: "03", title: "SEO GROWTH", sub: "VITALS · RANK", bg: "bg-[#00FFFF]" },
            ].map((item, i) => (
              <motion.div
                key={item.n}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: CHAOS_EASE, delay: 0.35 + i * 0.08 }}
                className={`${item.bg} border-[2.5px] border-black shadow-[4px_4px_0_#000] px-3 py-2.5`}
              >
                <p className="font-mono text-[10px] font-black uppercase text-black">
                  {item.n} // {item.title}
                </p>
                <p className="font-mono text-[10px] font-bold text-black/80 mt-0.5">
                  {item.sub}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Loud Scrolling Chaos Marquee */}
      <ChaosMarquee />
    </section>
  );
}
