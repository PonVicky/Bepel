"use client";

import Link from "next/link";
import { motion } from "motion/react";
import Navbar from "@/components/NavBar";
import Footer from "@/components/landing/Footer";
import SplitText from "@/components/motion/SplitText";
import RetroWindow from "@/components/chaos/RetroWindow";
import ChaosMarquee from "@/components/chaos/ChaosMarquee";
import ChaosShaderCanvas from "@/components/chaos/ChaosShaderCanvas";
import { CHAOS_EASE } from "@/lib/motion";

const PROCESS = [
  { n: "01", label: "Discover", desc: "Understand your business goals, users, and growth bottlenecks.", bg: "bg-[#00FF00]" },
  { n: "02", label: "Architect", desc: "Plan clean UX, scalable Next.js architecture, and SEO structure.", bg: "bg-[#FF00FF]" },
  { n: "03", label: "Build", desc: "Develop fast, responsive web apps and e-commerce storefronts.", bg: "bg-[#FFFF00]" },
  { n: "04", label: "Launch", desc: "Deploy with Core Web Vitals tuning, analytics, and indexing.", bg: "bg-[#00FFFF]" },
  { n: "05", label: "Grow", desc: "Continuously optimize conversion, speed, and organic search.", bg: "bg-[#FF5733]" },
];

const CATEGORIES = [
  { n: "01", label: "Web & App Development", desc: "Custom websites and applications engineered with Next.js and React." },
  { n: "02", label: "E-commerce Storefronts", desc: "High-converting online stores built for fast browsing and smooth checkout." },
  { n: "03", label: "Technical SEO", desc: "Search architecture, structured data, and Core Web Vitals optimization." },
  { n: "04", label: "Performance & Speed", desc: "Lean frontend engineering that loads fast and keeps bounce rates low." },
  { n: "05", label: "Ongoing Support", desc: "Continuous iteration, feature upgrades, and growth tuning post-launch." },
];

const CASE_STUDIES = [
  { name: "Stroky", status: "CASE STUDY", category: "Web App · Next.js", href: "/work/stroky" },
];

const PRINCIPLES = [
  "Understand the goal.",
  "Build it right.",
  "Optimize for growth.",
  "Deliver results.",
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FFFDF5] text-black flex flex-col selection:bg-[#FF00FF] selection:text-[#FFFF00]">
      <Navbar />

      <main className="flex-grow pt-24 md:pt-28">
        {/* 1 — HERO */}
        <section className="relative border-b-[4px] border-black overflow-x-clip">
          <ChaosShaderCanvas variant="hero" className="absolute inset-0 z-0 opacity-75" />
          <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 pt-10 pb-16 md:py-20">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: CHAOS_EASE }}
              className="mb-6"
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-[#00FF00] border-[3px] border-black shadow-[4px_4px_0_#000] font-mono text-xs font-black uppercase tracking-widest -rotate-2">
                ★ ABOUT BEPEL
              </span>
            </motion.div>

            <div className="bg-white border-[4px] border-black shadow-[10px_10px_0_#FF00FF] p-5 sm:p-8 md:p-10 max-w-5xl">
              <SplitText
                text="BUILDING DIGITAL EXPERIENCES, BUILT FOR YOUR BUSINESS."
                mode="words"
                as="h1"
                immediate
                chaosRotate
                className="text-[36px] sm:text-[54px] md:text-[72px] lg:text-[84px] font-display font-black leading-[0.9] tracking-tighter text-black uppercase"
              />
              <p className="mt-6 text-[16px] md:text-[19px] font-bold text-black/85 leading-relaxed max-w-2xl">
                Bepel is a collaborative digital team focused on custom web &amp; app
                development (Next.js / React), e-commerce storefronts, and technical SEO.
              </p>
            </div>
          </div>
          <ChaosMarquee />
        </section>

        {/* 2 — WHY BEPEL EXISTS */}
        <section className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 py-16 md:py-24">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: CHAOS_EASE }}
              className="md:col-span-5 bg-[#FFFF00] border-[4px] border-black shadow-[8px_8px_0_#000] p-6 md:p-8 -rotate-1"
            >
              <p className="font-mono text-xs font-black uppercase bg-black text-[#00FF00] px-2.5 py-1 w-fit mb-4">
                WHY IT EXISTS
              </p>
              <h2 className="text-[28px] md:text-[36px] font-display font-black leading-[1.0] tracking-tight text-black uppercase">
                Great digital work doesn&rsquo;t need bloated agency layers.
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: CHAOS_EASE }}
              className="md:col-span-7"
            >
              <RetroWindow
                title="MANIFESTO.TXT"
                barColor="bg-[#FF00FF]"
                bodyBg="bg-white"
                bodyClassName="p-6 md:p-8 flex flex-col gap-4"
              >
                <p className="text-[18px] md:text-[20px] font-black leading-snug text-black">
                  The best client outcomes come from direct collaboration, clean engineering,
                  and a clear focus on measurable growth.
                </p>
                <p className="text-[15px] md:text-[16px] font-medium text-black/80 leading-relaxed">
                  Whether you need a custom Next.js web application, a fast e-commerce
                  storefront, or stronger organic rankings through technical SEO, you work
                  directly with the builder executing your project.
                </p>
                <p className="text-[15px] md:text-[16px] font-medium text-black/80 leading-relaxed">
                  That belief is what drives Bepel. Build fast, maintainable web experiences.
                  Keep them simple. Optimize them for real business results.
                </p>
              </RetroWindow>
            </motion.div>
          </div>
        </section>

        {/* 3 — HOW WE BUILD */}
        <section className="border-y-[4px] border-black bg-[#00FF00] bg-chaos-dots py-16 md:py-24 px-4 sm:px-6 md:px-10">
          <div className="max-w-[1440px] mx-auto">
            <div className="mb-10">
              <span className="px-3 py-1 bg-black text-[#FFFF00] font-mono text-xs font-black uppercase">
                HOW WE WORK
              </span>
              <SplitText
                text="5-STEP BUILD PIPELINE"
                mode="words"
                as="h2"
                className="mt-4 text-[34px] sm:text-[48px] md:text-[60px] font-display font-black uppercase tracking-tighter text-black"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
              {PROCESS.map((step, i) => (
                <motion.div
                  key={step.n}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, ease: CHAOS_EASE, delay: i * 0.08 }}
                  className={`${step.bg} border-[3px] border-black shadow-[6px_6px_0_#000] p-5 flex flex-col gap-3`}
                  style={{ transform: i % 2 === 0 ? "rotate(-1.5deg)" : "rotate(1.5deg)" }}
                >
                  <span className="px-2 py-0.5 bg-black text-white font-mono text-xs font-black w-fit">
                    {step.n}
                  </span>
                  <h3 className="text-2xl font-display font-black uppercase text-black">
                    {step.label}
                  </h3>
                  <p className="text-sm font-bold text-black/85 leading-snug bg-white/85 border-2 border-black p-2.5">
                    {step.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 4 — WHAT WE BUILD (Sticky Sidebar) */}
        <section className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 py-16 md:py-24">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-start">
            <div className="md:col-span-4 md:sticky md:top-28 bg-[#00FFFF] border-[4px] border-black shadow-[8px_8px_0_#000] p-6">
              <p className="font-mono text-xs font-black uppercase bg-black text-white px-2.5 py-1 w-fit mb-4">
                WHAT WE OFFER
              </p>
              <h2 className="text-[28px] md:text-[36px] font-display font-black leading-[1.0] uppercase text-black mb-4">
                Three core pillars. One high bar.
              </h2>
              <p className="text-sm md:text-base font-bold text-black/85 leading-relaxed">
                Bepel focuses on web &amp; app development, e-commerce, and SEO — engineered
                together so your site looks sharp, converts well, and gets found.
              </p>
            </div>

            <div className="md:col-span-8 flex flex-col gap-4">
              {CATEGORIES.map((item, i) => (
                <motion.div
                  key={item.n}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.65, ease: CHAOS_EASE, delay: i * 0.06 }}
                  className="chaos-card bg-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4 justify-between"
                >
                  <div className="flex items-center gap-4">
                    <span className="px-3 py-1 bg-[#FF00FF] border-2 border-black font-mono text-xs font-black">
                      {item.n}
                    </span>
                    <h3 className="text-xl md:text-2xl font-display font-black uppercase text-black">
                      {item.label}
                    </h3>
                  </div>
                  <p className="text-sm md:text-base font-medium text-black/80 max-w-md">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 5 — SELECTED WORK */}
        <section className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 pb-16 md:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <span className="px-3 py-1 bg-[#FFFF00] border-2 border-black font-mono text-xs font-black uppercase">
                SELECTED WORK
              </span>
              <SplitText
                text="CRAFT SHOWN IN PRACTICE."
                mode="words"
                as="h2"
                className="mt-4 text-[38px] sm:text-[48px] font-display font-black leading-[0.9] uppercase text-black"
              />
              <p className="mt-4 text-base font-bold text-black/80">
                Every build we deliver is held to the same standard of speed,
                clarity, and technical polish — exemplified by our case studies.
              </p>
              <Link
                href="/services"
                className="chaos-btn bg-[#00FF00] text-black px-5 py-3 text-xs mt-6 inline-block hover:bg-[#FFFF00]"
              >
                Explore Services →
              </Link>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-4">
              {CASE_STUDIES.map((study) => (
                <RetroWindow
                  key={study.name}
                  title="FEATURED_CASE_STUDY"
                  barColor="bg-[#0000FF]"
                  barTextColor="text-[#FFFF00]"
                  badge={study.status}
                  badgeColor="bg-[#00FF00]"
                  bodyBg="bg-white"
                  bodyClassName="p-6 flex flex-wrap items-center justify-between gap-4"
                >
                  <div>
                    <Link
                      href={study.href}
                      className="text-3xl font-display font-black uppercase text-black hover:bg-[#FFFF00] px-1 transition-colors"
                    >
                      {study.name} →
                    </Link>
                    <p className="font-mono text-xs font-bold uppercase text-black/70 mt-1">
                      {study.category}
                    </p>
                  </div>
                  <Link
                    href={study.href}
                    className="chaos-btn bg-[#FF00FF] text-black px-4 py-2 text-xs"
                  >
                    Open Case Study
                  </Link>
                </RetroWindow>
              ))}
            </div>
          </div>
        </section>

        {/* 6 — LOOKING AHEAD */}
        <section className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 pb-20">
          <div className="relative bg-black border-[4px] border-black shadow-[10px_10px_0_#00FF00] p-8 md:p-14 overflow-hidden">
            <ChaosShaderCanvas variant="dark" className="absolute inset-0 z-0" />
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              <div className="flex flex-col gap-4 bg-black/80 border-[3px] border-[#00FF00] p-6">
                <p className="font-mono text-xs font-black uppercase text-[#00FF00]">
                  LOOKING AHEAD
                </p>
                <p className="text-base md:text-lg font-bold text-white leading-relaxed">
                  The goal is simple. Build fast, reliable web applications and
                  e-commerce stores that help clients win online.
                </p>
                <p className="text-sm md:text-base font-medium text-white/80 leading-relaxed">
                  Every launch pairs clean Next.js engineering with technical SEO so
                  your digital presence compounds over time.
                </p>
              </div>
              <div className="flex flex-col gap-3">
                {PRINCIPLES.map((item, i) => (
                  <motion.p
                    key={item}
                    initial={{ opacity: 0, x: 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.65, ease: CHAOS_EASE, delay: i * 0.08 }}
                    className="text-[24px] sm:text-[32px] font-display font-black uppercase bg-[#FFFF00] text-black border-[3px] border-black shadow-[4px_4px_0_#FF00FF] px-4 py-2 w-fit"
                  >
                    {item}
                  </motion.p>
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
