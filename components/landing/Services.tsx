"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import ServicesCards from "@/components/ServicesCards";

const slideUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] as const },
  },
};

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
        className="mb-14 md:mb-20 flex flex-col items-start"
      >
        <div className="text-[12px] font-mono font-medium tracking-[0.25em] uppercase text-deep-graphite/60 mb-3">
          WHAT WE OFFER
        </div>
        <h2 className="text-[56px] sm:text-[80px] md:text-[90px] lg:text-[110px] font-aftenscreen font-black leading-[0.8] tracking-tighter text-deep-graphite uppercase">
          SERVICES
        </h2>
        <p className="text-[16px] md:text-[18px] text-deep-graphite/70 font-medium leading-relaxed max-w-[540px] mt-6">
          Focused engineering and growth services designed to launch fast,
          convert visitors, and rank sustainably.
        </p>
        <Link
          href="/services"
          className="inline-flex items-center gap-2 mt-5 pb-0.5 border-b border-deep-graphite/30 text-[12px] font-mono font-bold tracking-[0.15em] uppercase text-deep-graphite hover:border-deep-graphite transition-colors"
        >
          View all Services <span>→</span>
        </Link>
      </motion.div>

      {/* Core Services Cards */}
      <ServicesCards />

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
            Get in Touch <span className="text-[16px] leading-none">→</span>
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
