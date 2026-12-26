"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { FEATURED_WEBSITES } from "@/lib/services-data";

const ease = [0.21, 0.47, 0.32, 0.98] as const;

const slideUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease },
  },
};

export default function FeaturedWebsites() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSite = FEATURED_WEBSITES[activeIndex];
  const total = FEATURED_WEBSITES.length;

  const handlePrev = () =>
    setActiveIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () =>
    setActiveIndex((prev) => (prev + 1) % total);

  return (
    <section
      id="websites-section"
      className="px-6 py-24 md:py-32 w-full max-w-[1440px] mx-auto bg-canvas-white relative z-10"
    >
      {/* Header */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={slideUp}
        className="mb-14 md:mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6"
      >
        <div className="flex flex-col items-start">
          <div className="text-[12px] font-mono font-medium tracking-[0.25em] uppercase text-deep-graphite/60 mb-3">
            CREATED UNDER BEPEL
          </div>
          <h2 className="text-[44px] sm:text-[64px] md:text-[78px] lg:text-[96px] font-aftenscreen font-black leading-[0.88] tracking-tighter text-deep-graphite uppercase">
            WEBSITES WE BUILT
          </h2>
        </div>

        <Link
          href="/services"
          className="inline-flex items-center gap-2 pb-0.5 border-b border-deep-graphite/30 text-[12px] font-mono font-bold tracking-[0.15em] uppercase text-deep-graphite hover:border-deep-graphite transition-colors shrink-0 w-fit"
        >
          View all on Services <span aria-hidden="true">→</span>
        </Link>
      </motion.div>

      {/* Interactive Showcase */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={slideUp}
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch"
      >
        {/* Left: Interactive Selector List */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-3">
          <div className="flex flex-col gap-3" role="group" aria-label="Select a featured website">
            {FEATURED_WEBSITES.map((site, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={site.name}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isActive}
                  className={`relative w-full text-left rounded-2xl p-5 md:p-6 transition-colors duration-200 border cursor-pointer ${
                    isActive
                      ? "border-deep-graphite text-canvas-white"
                      : "border-deep-graphite/10 bg-white text-deep-graphite hover:border-deep-graphite/30"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeWebsiteBg"
                      transition={{ type: "spring", duration: 0.35, bounce: 0 }}
                      className="absolute inset-0 rounded-2xl bg-deep-graphite -z-0"
                    />
                  )}

                  <div className="relative z-10 flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2.5 mb-2">
                        <span
                          className={`text-[11px] font-mono font-bold tabular-nums ${
                            isActive ? "text-canvas-white/70" : "text-deep-graphite/60"
                          }`}
                        >
                          {site.number}
                        </span>
                        <span
                          className={`text-[10px] font-mono tracking-[0.2em] uppercase ${
                            isActive ? "text-canvas-white/65" : "text-deep-graphite/60"
                          }`}
                        >
                          {site.category}
                        </span>
                      </div>
                      <h3 className="text-[18px] md:text-[21px] font-aftenscreen font-semibold tracking-tight leading-snug">
                        {site.name}
                      </h3>
                    </div>

                    <motion.span
                      animate={{ x: isActive ? 0 : -4, opacity: isActive ? 1 : 0.45 }}
                      transition={{ duration: 0.2 }}
                      aria-hidden="true"
                      className="shrink-0 mt-1"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </motion.span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Controls Bar */}
          <div className="flex items-center justify-between pt-2 px-1">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous website"
                className="w-10 h-10 rounded-full border border-deep-graphite/15 bg-white text-deep-graphite flex items-center justify-center hover:bg-deep-graphite hover:text-canvas-white transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next website"
                className="w-10 h-10 rounded-full border border-deep-graphite/15 bg-white text-deep-graphite flex items-center justify-center hover:bg-deep-graphite hover:text-canvas-white transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-20 h-1 rounded-full bg-deep-graphite/10 overflow-hidden">
                <motion.div
                  className="h-full bg-deep-graphite rounded-full"
                  initial={false}
                  animate={{ width: `${((activeIndex + 1) / total) * 100}%` }}
                  transition={{ type: "spring", duration: 0.35, bounce: 0 }}
                />
              </div>
              <span className="text-[12px] font-mono font-bold tabular-nums text-deep-graphite/70">
                {String(activeIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Animated Live Preview Stage */}
        <div className="lg:col-span-7 rounded-2xl border border-deep-graphite/10 bg-white p-5 md:p-7 shadow-xs flex flex-col justify-between min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSite.name}
              initial={{ opacity: 0, y: 10, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.99 }}
              transition={{ duration: 0.25, ease }}
              className="flex flex-col flex-1 justify-between"
            >
              {activeSite.image && (
                <a
                  href={activeSite.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${activeSite.name} live site (opens in a new tab)`}
                  className="group relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-surface-media outline-1 -outline-offset-1 outline-black/10 mb-6 block"
                >
                  <Image
                    src={activeSite.image}
                    alt={`${activeSite.name} front page preview`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                </a>
              )}

              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                <div className="min-w-0">
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-deep-graphite/5 text-[11px] font-mono font-bold text-deep-graphite/70 tabular-nums">
                      {activeSite.number}
                    </span>
                    <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-deep-graphite/60">
                      {activeSite.category}
                    </span>
                  </div>
                  <h3 className="text-[22px] md:text-[28px] font-aftenscreen font-semibold tracking-tight text-deep-graphite">
                    {activeSite.name}
                  </h3>
                  <p className="text-[14px] md:text-[15px] text-deep-graphite/65 mt-2 max-w-xl leading-relaxed">
                    {activeSite.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <a
                    href={activeSite.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${activeSite.name} (opens in a new tab)`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-deep-graphite/15 text-[11px] font-mono font-bold tracking-[0.15em] uppercase text-deep-graphite hover:bg-deep-graphite hover:text-canvas-white transition-colors shrink-0 w-fit"
                  >
                    Visit Site <span aria-hidden="true">↗</span>
                  </a>
                  {activeSite.productHref && (
                    <Link
                      href={activeSite.productHref}
                      aria-label={`View ${activeSite.name} app product page`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-deep-graphite text-canvas-white text-[11px] font-mono font-bold tracking-[0.15em] uppercase hover:bg-deep-graphite/85 transition-colors shrink-0 w-fit"
                    >
                      Get the App <span aria-hidden="true">→</span>
                    </Link>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>

      {/* ── START A PROJECT CTA ── */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={slideUp}
        className="mt-16 md:mt-24"
      >
        <div className="bg-deep-graphite rounded-xl px-8 md:px-18 py-10 md:py-22 flex flex-col md:flex-row items-start md:items-center mt-10 justify-between gap-8">
          <div className="flex flex-col items-start gap-2 md:max-w-sm">
            <h3 className="text-[30px] md:text-[40px] font-aftenscreen font-bold text-canvas-white leading-tight tracking-tight">
              Start a Project
            </h3>
            <p className="text-[13px] md:text-[14px] text-canvas-white/60 font-medium leading-relaxed">
              Need a custom Next.js web app, an e-commerce storefront, or
              technical SEO? Tell us what you&rsquo;re building.
            </p>
          </div>

          <Link
            href="/contact"
            className="bg-canvas-white text-deep-graphite px-7 py-3.5 text-[12px] font-mono font-bold tracking-[0.2em] uppercase hover:bg-canvas-white/90 transition-colors duration-200 inline-flex items-center gap-3 shrink-0"
          >
            Get in Touch <span className="text-[16px] leading-none" aria-hidden="true">→</span>
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
