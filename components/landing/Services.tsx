"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const slideLeft = {
  hidden: { opacity: 0, x: -35 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] as const },
  },
};

const slideRight = {
  hidden: { opacity: 0, x: 35 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] as const },
  },
};

const slideUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] as const },
  },
};

const SERVICES = [
  {
    number: "01",
    name: "Custom Web & App Development",
    description:
      "Fast, scalable web applications and marketing websites engineered with Next.js, React, and TypeScript.",
    category: "Next.js · React",
  },
  {
    number: "02",
    name: "E-commerce Development",
    description:
      "Conversion-focused online storefronts with seamless product discovery, cart flows, and checkout integration.",
    category: "Storefronts · Checkout",
  },
  {
    number: "03",
    name: "SEO & Search Growth",
    description:
      "Technical SEO, structured data, metadata architecture, and Core Web Vitals optimization built to rank.",
    category: "Technical SEO · Vitals",
  },
];

export default function Services() {
  return (
    <section
      id="services-section"
      className="px-6 py-24 md:py-32 w-full max-w-[1440px] mx-auto bg-canvas-white relative z-10"
    >
      {/* Header */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={slideUp}
        className="mb-16 md:mb-24 flex flex-col items-start"
      >
        <div className="text-[12px] font-mono font-medium tracking-[0.25em] uppercase text-deep-graphite/60 mb-3">
          WHAT WE OFFER
        </div>
        <h2 className="text-[56px] sm:text-[80px] md:text-[90px] lg:text-[110px] font-aftenscreen font-black leading-[0.8] tracking-tighter text-deep-graphite uppercase">
          <Link href="/services" className="hover:opacity-80 transition-opacity">
            SERVICES
          </Link>
        </h2>
        <p className="text-[16px] md:text-[18px] text-deep-graphite/70 font-medium leading-relaxed max-w-[540px] mt-6">
          Focused engineering and growth services designed to launch fast,
          convert visitors, and rank sustainably.
        </p>
      </motion.div>

      {/* Core Services List */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={slideUp}
        className="flex flex-col gap-0 mb-20 md:mb-28"
      >
        {SERVICES.map((service, i) => (
          <div
            key={service.name}
            className={`flex flex-col md:flex-row md:items-center justify-between gap-4 py-8 border-t border-deep-graphite/10 ${
              i === SERVICES.length - 1 ? "border-b" : ""
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-baseline gap-3 sm:gap-8">
              <span className="text-[12px] font-mono font-bold tracking-widest text-deep-graphite/40 shrink-0">
                {service.number}
              </span>
              <div>
                <Link href="/services" className="group inline-block">
                  <h3 className="text-[22px] md:text-[28px] font-semibold text-deep-graphite tracking-tight font-aftenscreen group-hover:opacity-70 transition-opacity">
                    {service.name}
                  </h3>
                </Link>
                <p className="text-[14px] md:text-[16px] text-deep-graphite/60 mt-2 max-w-2xl leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-6 shrink-0">
              <span className="text-[11px] font-mono tracking-widest uppercase text-deep-graphite/40">
                {service.category}
              </span>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 pb-0.5 border-b border-deep-graphite/30 text-[12px] font-mono tracking-wider uppercase font-bold text-deep-graphite hover:border-deep-graphite transition-colors"
              >
                Inquire <span>→</span>
              </Link>
            </div>
          </div>
        ))}
      </motion.div>

      {/* Selected Work / Case Studies */}
      <div className="flex flex-col gap-12 md:gap-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={slideUp}
          className="flex flex-col items-start"
        >
          <div className="text-[12px] font-mono font-medium tracking-[0.25em] uppercase text-deep-graphite/50 mb-2">
            SELECTED WORK
          </div>
          <h3 className="text-[32px] md:text-[42px] font-aftenscreen font-bold tracking-tight text-deep-graphite">
            Case Studies
          </h3>
        </motion.div>

        {/* ── CASE STUDY 1 — STROKY ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Image — Left */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={slideLeft}
            className="lg:col-span-7"
          >
            <div className="relative aspect-[16/11] w-full rounded-[24px] overflow-hidden border border-deep-graphite/10 bg-white/50 backdrop-blur-sm shadow-sm">
              <Image
                src="/images/products/stroky/strokyDp.png"
                alt="Stroky Web App Case Study Mockup"
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                priority
                className="object-cover"
              />
            </div>
          </motion.div>

          {/* Info — Right */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={slideRight}
            className="lg:col-span-5 flex flex-col items-start gap-4 lg:gap-6"
          >
            <div className="flex items-center gap-3">
              <span className="bg-deep-graphite text-white px-2 py-0.5 text-[11px] font-mono font-bold tracking-widest leading-none">
                CASE STUDY
              </span>
              <span className="text-[12px] font-mono font-semibold tracking-wider text-deep-graphite/60 uppercase">
                Web App · Next.js
              </span>
            </div>

            <h3 className="text-[40px] md:text-[52px] font-bold text-deep-graphite tracking-tight leading-none font-aftenscreen">
              Stroky
            </h3>

            <p className="text-[16px] md:text-[18px] text-deep-graphite/70 leading-relaxed font-medium max-w-lg">
              A minimal, high-speed typing web application engineered with Next.js
              and TypeScript — built to showcase crisp UI craft, real-time
              metrics, and zero-latency performance.
            </p>

            <div className="flex flex-wrap items-center gap-6 mt-2">
              <Link
                href="https://stroky.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 pb-1 border-b border-deep-graphite text-[14px] font-mono tracking-wider font-bold text-deep-graphite hover:text-deep-graphite/70 hover:border-deep-graphite/70 transition-all duration-200"
              >
                Visit Website <span className="text-[16px]">→</span>
              </Link>
              <Link
                href="/work/stroky"
                className="inline-flex items-center gap-2 pb-1 border-b border-deep-graphite text-[14px] font-mono tracking-wider font-bold text-deep-graphite hover:text-deep-graphite/70 hover:border-deep-graphite/70 transition-all duration-200"
              >
                View Case Study <span className="text-[16px]">→</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── START A PROJECT CTA ── */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={slideUp}
        className="mt-20 md:mt-28"
      >
        <div className="bg-deep-graphite rounded-xl px-8 md:px-18 py-10 md:py-20 flex flex-col md:flex-row items-start md:items-center mt-10 justify-between gap-8">
          <div className="flex flex-col items-start gap-2 md:max-w-md">
            <h3 className="text-[30px] md:text-[40px] font-aftenscreen font-bold text-canvas-white leading-tight tracking-tight">
              Start a Project
            </h3>
            <p className="text-[13px] md:text-[14px] text-canvas-white/55 font-medium leading-relaxed">
              Need a custom Next.js web app, an e-commerce storefront, or
              technical SEO? Tell us what you&rsquo;re building.
            </p>
          </div>

          <Link
            href="/contact"
            className="bg-canvas-white text-deep-graphite px-8 py-4 text-[12px] font-mono font-bold tracking-[0.2em] uppercase hover:bg-canvas-white/90 transition-colors duration-200 inline-flex items-center gap-3 shrink-0"
          >
            Get in Touch <span className="text-[16px] leading-none">→</span>
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
