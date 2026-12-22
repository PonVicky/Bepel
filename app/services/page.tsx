"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Navbar from "@/components/NavBar";
import Footer from "@/components/landing/Footer";

const ease = [0.21, 0.47, 0.32, 0.98] as const;

const slideUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease },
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

const FEATURED_WEBSITES = [
  {
    number: "01",
    name: "Portfolio",
    url: "https://benevolent-pavlova-0db68b.netlify.app/",
    description:
      "A clean, responsive portfolio website crafted under Bepel with modern layout, smooth interactions, and fast performance.",
    category: "Website · Bepel",
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-canvas-white text-deep-graphite flex flex-col">
      <Navbar />

      <main className="flex-1 pt-28 md:pt-40 pb-24 md:pb-32 px-6 w-full max-w-[1440px] mx-auto">
        {/* Header */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={slideUp}
          className="mb-16 md:mb-24 flex flex-col items-start"
        >
          <div className="text-[12px] font-mono font-medium tracking-[0.25em] uppercase text-deep-graphite/60 mb-3">
            WHAT WE OFFER
          </div>
          <h1 className="text-[56px] sm:text-[80px] md:text-[90px] lg:text-[110px] font-aftenscreen font-black leading-[0.85] tracking-tighter text-deep-graphite uppercase">
            SERVICES
          </h1>
          <p className="text-[16px] md:text-[18px] text-deep-graphite/70 font-medium leading-relaxed max-w-[540px] mt-6">
            Focused engineering and growth services designed to launch fast,
            convert visitors, and rank sustainably.
          </p>
        </motion.div>

        {/* Core Services List */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={slideUp}
          className="flex flex-col gap-0 mb-24 md:mb-32"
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
                  <h2 className="text-[22px] md:text-[28px] font-semibold text-deep-graphite tracking-tight font-aftenscreen">
                    {service.name}
                  </h2>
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

        {/* Websites Created Under Bepel */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={slideUp}
          className="flex flex-col"
        >
          <div className="mb-10 md:mb-14">
            <div className="text-[12px] font-mono font-medium tracking-[0.25em] uppercase text-deep-graphite/60 mb-3">
              CREATED UNDER BEPEL
            </div>
            <h2 className="text-[36px] sm:text-[48px] md:text-[56px] font-aftenscreen font-black leading-[0.9] tracking-tighter text-deep-graphite uppercase">
              WEBSITES WE BUILT
            </h2>
          </div>

          <div className="flex flex-col gap-0">
            {FEATURED_WEBSITES.map((site, i) => (
              <div
                key={site.name}
                className={`flex flex-col md:flex-row md:items-center justify-between gap-4 py-8 border-t border-deep-graphite/10 ${
                  i === FEATURED_WEBSITES.length - 1 ? "border-b" : ""
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-3 sm:gap-8">
                  <span className="text-[12px] font-mono font-bold tracking-widest text-deep-graphite/40 shrink-0">
                    {site.number}
                  </span>
                  <div>
                    <h3 className="text-[22px] md:text-[28px] font-semibold text-deep-graphite tracking-tight font-aftenscreen">
                      {site.name}
                    </h3>
                    <p className="text-[14px] md:text-[16px] text-deep-graphite/60 mt-2 max-w-2xl leading-relaxed">
                      {site.description}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-6 shrink-0">
                  <span className="text-[11px] font-mono tracking-widest uppercase text-deep-graphite/40">
                    {site.category}
                  </span>
                  <a
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 pb-0.5 border-b border-deep-graphite/30 text-[12px] font-mono tracking-wider uppercase font-bold text-deep-graphite hover:border-deep-graphite transition-colors"
                  >
                    Visit Site <span>↗</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
