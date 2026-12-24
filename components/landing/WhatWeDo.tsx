"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import SplitText from "@/components/motion/SplitText";
import RetroWindow from "@/components/chaos/RetroWindow";
import { CHAOS_EASE } from "@/lib/motion";

const CARDS = [
  {
    label: "01 / WEB & APP DEVELOPMENT",
    title: "Custom Web & App Engineering",
    desc: "We design and engineer fast, scalable websites and custom web applications with Next.js and React tailored to your business goals.",
    tags: ["Next.js", "React", "Web Apps"],
    image: "/images/WhatWeDo/buildProducts.png",
    bg: "bg-[#00FF00]",
    bar: "bg-[#FF00FF]",
    tilt: "-rotate-1",
    span: "md:col-span-3",
  },
  {
    label: "02 / E-COMMERCE",
    title: "Stores Built To Convert",
    desc: "High-converting online storefronts designed for speed, smooth checkout, and mobile-first shopping.",
    tags: ["Storefronts", "Checkout", "Scale"],
    image: "/images/WhatWeDo/webApplications.png",
    bg: "bg-[#FFFF00]",
    bar: "bg-[#0000FF]",
    barText: "text-[#FFFF00]",
    tilt: "rotate-2",
    span: "md:col-span-2",
  },
  {
    label: "03 / SEO & GROWTH",
    title: "Rank Higher. Grow Faster.",
    desc: "Technical SEO, Core Web Vitals optimization, and structured data that bring qualified organic traffic.",
    tags: ["Technical SEO", "Speed", "Organic"],
    image: "/images/WhatWeDo/shipFast.png",
    bg: "bg-[#FF5733]",
    bar: "bg-[#00FF00]",
    tilt: "rotate-1",
    span: "md:col-span-2",
  },
  {
    label: "04 / END-TO-END DELIVERY",
    title: "One Partner. Full Execution.",
    desc: "From strategy and interface design to launch and ongoing SEO optimization — we handle the full stack for your brand.",
    tags: ["Strategy", "Delivery", "Support"],
    image: "/images/WhatWeDo/growingBepel.png",
    bg: "bg-[#00FFFF]",
    bar: "bg-[#FF00FF]",
    tilt: "-rotate-1",
    span: "md:col-span-3",
  },
];

export default function WhatWeDo() {
  const sectionRef = useRef<HTMLElement>(null);

  // Topic 2: Scroll-tracked parallax for floating decoration
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const badgeX = useTransform(scrollYProgress, [0, 1], [-30, 40]);

  return (
    <section
      ref={sectionRef}
      id="what-we-do-section"
      className="px-4 sm:px-6 md:px-10 py-20 md:py-28 w-full max-w-[1440px] mx-auto bg-[#FFFDF5] relative z-10"
    >
      {/* Header Collage */}
      <div className="mb-14 md:mb-20 flex flex-col items-start gap-6">
        <motion.div
          style={{ x: badgeX }}
          className="inline-flex items-center gap-3 px-4 py-2 bg-[#FF00FF] border-[3px] border-black shadow-[5px_5px_0_#000] -rotate-2"
        >
          <span className="w-3 h-3 bg-[#00FF00] border-2 border-black inline-block" />
          <span className="text-xs font-mono font-black tracking-widest uppercase text-black">
            OUR SERVICES // BENTO CHAOS
          </span>
        </motion.div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="bg-[#FFFF00] border-[4px] border-black shadow-[8px_8px_0_#000] px-5 py-3 rotate-1">
            <SplitText
              text="WHAT WE DO"
              mode="words"
              as="h2"
              chaosRotate
              className="text-[46px] sm:text-[72px] md:text-[104px] lg:text-[128px] font-display font-black leading-[0.85] tracking-tighter text-black uppercase"
            />
          </div>
          <img
            src="/images/animate_images/6.png"
            alt=""
            aria-hidden="true"
            className="sticker w-16 h-16 md:w-24 md:h-24 object-contain rotate-12"
          />
        </div>
      </div>

      {/* Bento Chaos Grid (Responsive across mobile + desktop) */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6 md:gap-8">
        {CARDS.map((card, i) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, ease: CHAOS_EASE, delay: i * 0.08 }}
            className={`${card.span} ${card.tilt}`}
          >
            <RetroWindow
              title={card.label}
              barColor={card.bar}
              barTextColor={card.barText ?? "text-black"}
              bodyBg={card.bg}
              badge={`#${i + 1}`}
              badgeColor="bg-white"
              className="h-full"
              bodyClassName="p-6 md:p-8 flex flex-col justify-between gap-6 h-[calc(100%-41px)]"
            >
              <div className="flex flex-col gap-3">
                <h3 className="text-[26px] md:text-[34px] font-display font-black leading-[0.98] tracking-tight text-black uppercase">
                  {card.title}
                </h3>
                <p className="text-[15px] md:text-[16px] font-semibold leading-snug text-black bg-white/90 border-2 border-black p-3 shadow-[3px_3px_0_#000]">
                  {card.desc}
                </p>
              </div>

              <div className="relative w-full aspect-[16/9] border-[3px] border-black bg-white overflow-hidden shadow-[4px_4px_0_#000]">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {card.tags.map((tag, idx) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-black text-[#00FF00] border-2 border-black font-mono text-xs font-black uppercase"
                    style={{
                      transform: idx % 2 === 0 ? "rotate(-2deg)" : "rotate(2deg)",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </RetroWindow>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
