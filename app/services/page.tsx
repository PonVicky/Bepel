"use client";

import Image from "next/image";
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

const FEATURED_SERVICE = {
  number: "01",
  category: "NEXT.JS · REACT",
  name: "Custom Web & App Development",
  description:
    "Fast, scalable web applications and marketing websites engineered with Next.js, React, and TypeScript.",
  image: "/images/service_images/WEBSITEimg.png",
};

const SECONDARY_SERVICES = [
  {
    number: "02",
    category: "STOREFRONTS · CHECKOUT",
    name: "E-commerce Development",
    description:
      "Conversion-focused online storefronts with seamless product discovery, cart flows, and checkout integration.",
    image: "/images/service_images/E-Commerece.png",
  },
  {
    number: "03",
    category: "TECHNICAL SEO · VITALS",
    name: "SEO & Search Growth",
    description:
      "Technical SEO, structured data, metadata architecture, and Core Web Vitals optimization built to rank.",
    image: "/images/service_images/SEOimg.png",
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
          className="mb-14 md:mb-20 flex flex-col items-start"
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

        {/* Core Services Cards */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={slideUp}
          className="flex flex-col gap-6 mb-24 md:mb-32"
        >
          {/* Featured Card 01 */}
          <div className="rounded-2xl border border-deep-graphite/10 bg-white p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-xs">
            <div className="lg:col-span-6 flex flex-col items-start">
              <div className="flex items-center gap-3 mb-4">
                <span className="px-2.5 py-0.5 rounded-full bg-deep-graphite/5 text-[11px] font-mono font-bold text-deep-graphite/60">
                  {FEATURED_SERVICE.number}
                </span>
                <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-deep-graphite/45">
                  {FEATURED_SERVICE.category}
                </span>
              </div>
              <h2 className="text-[24px] md:text-[32px] font-semibold text-deep-graphite tracking-tight font-aftenscreen">
                {FEATURED_SERVICE.name}
              </h2>
              <p className="text-[14px] md:text-[16px] text-deep-graphite/65 mt-3 max-w-xl leading-relaxed">
                {FEATURED_SERVICE.description}
              </p>
              <div className="w-full h-px bg-deep-graphite/10 my-6" />
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-deep-graphite/15 text-[11px] font-mono font-bold tracking-[0.15em] uppercase text-deep-graphite hover:bg-deep-graphite hover:text-canvas-white transition-colors"
              >
                Inquire <span>→</span>
              </Link>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#f4f6fb]">
                <Image
                  src={FEATURED_SERVICE.image}
                  alt={FEATURED_SERVICE.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Secondary Cards 02 & 03 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SECONDARY_SERVICES.map((service) => (
              <div
                key={service.name}
                className="rounded-2xl border border-deep-graphite/10 bg-white p-6 md:p-8 flex flex-col justify-between shadow-xs"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#f4f6fb] mb-6">
                    <Image
                      src={service.image}
                      alt={service.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 45vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-2.5 py-0.5 rounded-full bg-deep-graphite/5 text-[11px] font-mono font-bold text-deep-graphite/60">
                      {service.number}
                    </span>
                    <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-deep-graphite/45">
                      {service.category}
                    </span>
                  </div>
                  <h2 className="text-[22px] md:text-[26px] font-semibold text-deep-graphite tracking-tight font-aftenscreen">
                    {service.name}
                  </h2>
                  <p className="text-[14px] md:text-[15px] text-deep-graphite/65 mt-2.5 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div>
                  <div className="w-full h-px bg-deep-graphite/10 my-5" />
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-deep-graphite/15 text-[11px] font-mono font-bold tracking-[0.15em] uppercase text-deep-graphite hover:bg-deep-graphite hover:text-canvas-white transition-colors"
                  >
                    Inquire <span>→</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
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
