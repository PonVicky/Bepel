"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Navbar from "@/components/NavBar";
import Breadcrumb from "@/components/Breadcrumb";
import Footer from "@/components/landing/Footer";
import { FAQS, type FaqItem } from "@/lib/faq-data";

const CATEGORIES: Array<"All" | FaqItem["category"]> = [
  "All",
  "Services",
  "Pricing & Process",
  "SEO & Tech",
];

const slideUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.21, 0.47, 0.32, 0.98] as const },
  },
};

export default function FaqPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>("All");

  const visibleFaqs =
    selectedCategory === "All"
      ? FAQS
      : FAQS.filter((item) => item.category === selectedCategory);

  return (
    <div className="min-h-screen bg-canvas-white text-deep-graphite flex flex-col">
      <Navbar />

      <main
        id="main-content"
        className="flex-1 pt-20 md:pt-28 pb-24 md:pb-32 px-6 w-full max-w-[1440px] mx-auto"
      >
        {/* Header */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={slideUp}
          className="mb-12 md:mb-16 flex flex-col items-start"
        >
          <Breadcrumb
            items={[{ label: "Home", href: "/" }, { label: "FAQ" }]}
            className="mb-4 md:mb-5"
          />
          <div className="text-[12px] font-mono font-medium tracking-[0.25em] uppercase text-deep-graphite/60 mb-3">
            COMMON QUESTIONS
          </div>
          <h1 className="text-[56px] sm:text-[80px] md:text-[90px] lg:text-[110px] font-aftenscreen font-black leading-[0.85] tracking-tighter text-deep-graphite uppercase">
            FAQ
          </h1>
          <p className="text-[16px] md:text-[18px] text-deep-graphite/70 font-medium leading-relaxed max-w-[560px] mt-6">
            Straight answers about our web development, e-commerce, and
            technical SEO services, timelines, and working together.
          </p>

          {/* Category Filter */}
          <div
            role="group"
            aria-label="Filter questions by topic"
            className="flex flex-wrap gap-2 mt-8"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                    active
                      ? "bg-deep-graphite text-canvas-white border-deep-graphite"
                      : "bg-white text-deep-graphite border-deep-graphite/15 hover:border-deep-graphite/40"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* FAQ List (all answers rendered visibly for clarity & SEO parity) */}
        <div className="flex flex-col gap-0 mb-20">
          {visibleFaqs.map((item, idx) => (
            <div
              key={item.number}
              className={`py-8 border-t border-deep-graphite/10 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-12 ${
                idx === visibleFaqs.length - 1 ? "border-b" : ""
              }`}
            >
              <div className="lg:col-span-5 flex items-baseline gap-4">
                <span className="text-[12px] font-mono font-bold tracking-widest text-deep-graphite/60 tabular-nums shrink-0">
                  {item.number}
                </span>
                <div>
                  <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-deep-graphite/60 block mb-1.5">
                    {item.category}
                  </span>
                  <h2 className="text-[20px] md:text-[24px] font-aftenscreen font-semibold text-deep-graphite tracking-tight leading-snug">
                    {item.question}
                  </h2>
                </div>
              </div>

              <div className="lg:col-span-7 flex items-center">
                <p className="text-[15px] md:text-[16px] text-deep-graphite/70 leading-relaxed max-w-[65ch]">
                  {item.answer}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="bg-deep-graphite text-canvas-white rounded-2xl p-8 md:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-md">
            <h2 className="text-[28px] md:text-[36px] font-aftenscreen font-bold leading-tight">
              Still have a question?
            </h2>
            <p className="text-[14px] md:text-[15px] text-canvas-white/70 mt-2 leading-relaxed">
              Read our detailed guides on pricing and website types, or send us
              a quick message.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/blog"
              className="px-6 py-3 rounded-full border border-canvas-white/25 text-[11px] font-mono font-bold tracking-[0.15em] uppercase text-canvas-white hover:bg-canvas-white hover:text-deep-graphite transition-colors"
            >
              Read Guides
            </Link>
            <Link
              href="/contact"
              className="px-6 py-3 rounded-full bg-canvas-white text-deep-graphite text-[11px] font-mono font-bold tracking-[0.15em] uppercase hover:bg-canvas-white/90 transition-colors"
            >
              Contact Us <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
