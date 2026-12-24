"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import SplitText from "@/components/motion/SplitText";
import RetroWindow from "@/components/chaos/RetroWindow";
import { CHAOS_EASE } from "@/lib/motion";

const PRINCIPLES = [
  { text: "Understand the goal.", bg: "bg-[#00FF00]", rot: "-rotate-1" },
  { text: "Build it right.", bg: "bg-[#FF00FF]", rot: "rotate-1" },
  { text: "Optimize for growth.", bg: "bg-[#FFFF00]", rot: "-rotate-1" },
  { text: "Deliver results.", bg: "bg-[#00FFFF]", rot: "rotate-1" },
];

export default function AboutBepel() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Topic 2: Scroll-linked vertical offset
  const leftCardY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section
      ref={ref}
      id="about-section"
      className="px-4 sm:px-6 md:px-10 py-20 md:py-28 w-full border-y-[4px] border-black bg-[#0000FF] bg-chaos-grid relative z-10"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: CHAOS_EASE }}
          className="mb-10"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-[#FFFF00] border-[3px] border-black shadow-[5px_5px_0_#000] font-mono text-xs font-black uppercase tracking-widest -rotate-2">
            ★ ABOUT BEPEL // MADURAI → GLOBAL
          </span>
        </motion.div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-start">
          {/* Left: Loud Heading Block */}
          <motion.div
            style={{ y: leftCardY }}
            className="lg:col-span-5"
          >
            <div className="bg-[#FF00FF] border-[4px] border-black shadow-[10px_10px_0_#00FF00] p-6 sm:p-8 -rotate-1">
              <SplitText
                text="DEDICATED DIGITAL TEAM."
                mode="words"
                as="h2"
                chaosRotate
                className="text-[40px] sm:text-[54px] md:text-[64px] font-display font-black leading-[0.9] tracking-tighter text-black uppercase"
              />
              <p className="mt-5 font-mono text-xs font-black uppercase bg-black text-[#FFFF00] px-3 py-1.5 inline-block">
                BASED IN MADURAI. BUILDING GLOBALLY.
              </p>
            </div>
          </motion.div>

          {/* Right: Retro Window Copy + Chaotic Principles */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: CHAOS_EASE, delay: 0.1 }}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            <RetroWindow
              title="WHO_WE_ARE.MD"
              barColor="bg-[#00FF00]"
              badge="STUDIO"
              badgeColor="bg-[#FFFF00]"
              bodyBg="bg-white"
              bodyClassName="p-6 md:p-8 flex flex-col gap-4"
            >
              <p className="text-[18px] md:text-[21px] font-black leading-snug text-black">
                Bepel is a collaborative digital team focused on building
                high-performing web experiences.
              </p>
              <p className="text-[15px] md:text-[16px] font-medium text-black/85 leading-relaxed">
                We partner with businesses and founders to deliver custom web
                &amp; app development (Next.js &amp; React), conversion-focused
                e-commerce stores, and technical SEO.
              </p>
              <p className="text-[15px] md:text-[16px] font-medium text-black/85 leading-relaxed">
                Every engagement starts with clear goals, ships fast with clean
                engineering, and scales with measurable search and conversion
                growth.
              </p>
            </RetroWindow>

            {/* Principles Stickers */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PRINCIPLES.map((item, i) => (
                <motion.div
                  key={item.text}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.03, rotate: 0 }}
                  transition={{ duration: 0.6, ease: CHAOS_EASE, delay: i * 0.08 }}
                  className={`${item.bg} ${item.rot} border-[3px] border-black shadow-[5px_5px_0_#000] p-4 flex items-center gap-3 cursor-default`}
                >
                  <span className="bg-black text-white font-mono text-xs font-black px-2 py-1">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display font-black text-base md:text-lg text-black uppercase tracking-tight">
                    {item.text}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
