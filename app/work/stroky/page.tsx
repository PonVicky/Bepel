"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import Navbar from "@/components/NavBar";
import Footer from "@/components/landing/Footer";
import SplitText from "@/components/motion/SplitText";
import RetroWindow from "@/components/chaos/RetroWindow";
import ChaosMarquee from "@/components/chaos/ChaosMarquee";
import ChaosShaderCanvas from "@/components/chaos/ChaosShaderCanvas";
import { CHAOS_EASE } from "@/lib/motion";

const FEATURES = [
  {
    title: "Typing Tests",
    desc: "Precision-engineered challenges designed to push your boundaries.",
    bg: "bg-[#00FF00]",
  },
  {
    title: "Minimal Interface",
    desc: "A distraction-free canvas where only you and the text exist.",
    bg: "bg-[#FF00FF]",
  },
  {
    title: "Real-time Metrics",
    desc: "Instant feedback on WPM, accuracy, and rhythmic consistency.",
    bg: "bg-[#FFFF00]",
  },
  {
    title: "Progress Tracking",
    desc: "Historical data visualized through crisp analytics charts.",
    bg: "bg-[#00FFFF]",
  },
];

export default function StrokyCaseStudyPage() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const mockupY = useTransform(scrollYProgress, [0, 1], [0, 60]);

  return (
    <div className="min-h-screen bg-[#FFFDF5] text-black flex flex-col selection:bg-[#FF00FF] selection:text-[#FFFF00]">
      <Navbar />

      <main className="flex-grow pt-24 md:pt-28">
        {/* 1. HERO SECTION */}
        <section
          ref={heroRef}
          className="relative border-b-[4px] border-black overflow-x-clip"
        >
          <ChaosShaderCanvas variant="hero" className="absolute inset-0 z-0 opacity-70" />
          <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 py-12 md:py-18">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5 flex flex-col items-start gap-5">
                <span className="px-3.5 py-1.5 bg-[#00FF00] border-[3px] border-black shadow-[4px_4px_0_#000] font-mono text-xs font-black uppercase -rotate-2">
                  CASE STUDY · TYPING PLATFORM
                </span>
                <div className="bg-[#FFFF00] border-[4px] border-black shadow-[8px_8px_0_#000] px-5 py-2">
                  <SplitText
                    text="STROKY"
                    mode="chars"
                    as="h1"
                    immediate
                    chaosRotate
                    className="text-[52px] sm:text-[72px] md:text-[88px] font-display font-black leading-none text-black uppercase tracking-tighter"
                  />
                </div>
                <p className="text-[16px] md:text-[18px] font-bold leading-relaxed bg-white border-[3px] border-black shadow-[5px_5px_0_#000] p-4">
                  Improve speed, accuracy, and focus through an immersive typing
                  experience. Engineered for crisp responsiveness and aesthetic
                  purity.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link
                    href="https://stroky.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="chaos-btn bg-black text-[#00FF00] px-6 py-3.5 text-xs hover:bg-[#FF00FF] hover:text-black"
                  >
                    VISIT LIVE SITE ↗
                  </Link>
                  <Link
                    href="/contact"
                    className="chaos-btn bg-white text-black px-6 py-3.5 text-xs hover:bg-[#FFFF00]"
                  >
                    BUILD SIMILAR →
                  </Link>
                </div>
              </div>

              <motion.div style={{ y: mockupY }} className="lg:col-span-7">
                <RetroWindow
                  title="STROKY_PREVIEW.PNG"
                  barColor="bg-[#FF00FF]"
                  badge="NEXT.JS"
                  badgeColor="bg-[#00FF00]"
                  bodyBg="bg-white"
                  className="rotate-1"
                  bodyClassName="p-3 sm:p-4"
                >
                  <div className="relative aspect-[16/10] w-full border-[3px] border-black overflow-hidden">
                    <Image
                      src="/images/products/stroky/strokyDp.png"
                      alt="Stroky Typing Experience Mockup"
                      fill
                      sizes="(max-width: 1024px) 100vw, 55vw"
                      priority
                      className="object-cover"
                    />
                  </div>
                </RetroWindow>
              </motion.div>
            </div>
          </div>
          <ChaosMarquee
            items={["⌨️ STROKY", "⚡ REAL-TIME WPM", "📈 ACCURACY METRICS", "★ BUILT BY BEPEL"]}
            bgClass="bg-black"
            textClass="text-[#FFFF00]"
          />
        </section>

        {/* 2. FEATURES LIST */}
        <section className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4">
              <span className="inline-block text-[80px] md:text-[120px] font-display font-black leading-none bg-[#00FF00] border-[4px] border-black shadow-[8px_8px_0_#000] px-6 py-2 -rotate-3">
                01
              </span>
              <h2 className="mt-6 text-xs font-mono font-black uppercase bg-black text-[#FFFF00] px-3 py-1 w-fit">
                DIGITAL RHYTHM
              </h2>
              <p className="mt-4 text-lg font-bold leading-snug">
                Stroky focuses on speed, rhythm, and consistency while keeping
                distractions away.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {FEATURES.map((feat, i) => (
                <motion.div
                  key={feat.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, ease: CHAOS_EASE, delay: i * 0.08 }}
                  className={`${feat.bg} border-[3px] border-black shadow-[6px_6px_0_#000] p-6`}
                  style={{ transform: i % 2 === 0 ? "rotate(-1deg)" : "rotate(1deg)" }}
                >
                  <h3 className="font-display font-black text-xl uppercase text-black mb-2">
                    {feat.title}
                  </h3>
                  <p className="text-sm font-bold text-black/85 bg-white/90 border-2 border-black p-3">
                    {feat.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. FEATURE MOCKUPS */}
        <section className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 pb-16 md:pb-24 flex flex-col gap-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <RetroWindow
                title="TYPING_INTERFACE.PNG"
                barColor="bg-[#00FFFF]"
                bodyBg="bg-white"
                bodyClassName="p-3"
              >
                <div className="relative aspect-[16/10] w-full border-[3px] border-black overflow-hidden">
                  <Image
                    src="/images/products/stroky/strokyFeature1.png"
                    alt="Stroky Typing Interface Detail"
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover"
                  />
                </div>
              </RetroWindow>
            </div>
            <div className="lg:col-span-5 bg-[#FF00FF] border-[4px] border-black shadow-[8px_8px_0_#000] p-6 rotate-1">
              <h2 className="font-mono text-xs font-black uppercase bg-black text-white px-2.5 py-1 w-fit mb-3">
                Typing Interface
              </h2>
              <p className="text-lg font-bold text-black bg-white border-2 border-black p-4">
                Crafted with a focus on editorial typography, ensuring every
                keystroke feels intentional and every word has breathing room.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 order-last lg:order-first bg-[#FFFF00] border-[4px] border-black shadow-[8px_8px_0_#000] p-6 -rotate-1">
              <h2 className="font-mono text-xs font-black uppercase bg-black text-[#00FF00] px-2.5 py-1 w-fit mb-3">
                Statistics Dashboard
              </h2>
              <p className="text-lg font-bold text-black bg-white border-2 border-black p-4">
                Comprehensive post-session analytics that break down your
                performance into actionable insights.
              </p>
            </div>
            <div className="lg:col-span-7 order-first lg:order-last">
              <RetroWindow
                title="STATS_DASHBOARD.PNG"
                barColor="bg-[#00FF00]"
                bodyBg="bg-white"
                bodyClassName="p-3"
              >
                <div className="relative aspect-[16/10] w-full border-[3px] border-black overflow-hidden">
                  <Image
                    src="/images/products/stroky/strokyFeature2.png"
                    alt="Stroky Statistics Dashboard Detail"
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover"
                  />
                </div>
              </RetroWindow>
            </div>
          </div>

          {/* 4. TECH STACK BANNER */}
          <div className="relative bg-black border-[4px] border-black shadow-[10px_10px_0_#FF00FF] p-8 md:p-14 overflow-hidden">
            <ChaosShaderCanvas variant="dark" className="absolute inset-0 z-0" />
            <div className="relative z-10 flex flex-col gap-6">
              <span className="px-3 py-1 bg-[#00FF00] text-black font-mono text-xs font-black uppercase w-fit">
                BUILT WITH
              </span>
              <div className="flex flex-wrap gap-4">
                {["Next.js", "TypeScript", "TailwindCSS", "Vercel"].map((tech, i) => (
                  <span
                    key={tech}
                    className="px-5 py-3 bg-[#FFFF00] text-black border-[3px] border-black shadow-[4px_4px_0_#000] font-display font-black text-xl md:text-2xl uppercase"
                    style={{ transform: i % 2 === 0 ? "rotate(-2deg)" : "rotate(2deg)" }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
