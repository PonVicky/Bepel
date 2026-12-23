"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const slideUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] as const },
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
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={slideUp}
        className="flex flex-col gap-6"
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
            <h3 className="text-[24px] md:text-[32px] font-semibold text-deep-graphite tracking-tight font-aftenscreen">
              {FEATURED_SERVICE.name}
            </h3>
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
                <h3 className="text-[22px] md:text-[26px] font-semibold text-deep-graphite tracking-tight font-aftenscreen">
                  {service.name}
                </h3>
                <p className="text-[14px] md:text-[15px] text-deep-graphite/65 mt-2.5 leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div>
                <div className="w-full h-px bg-deep-graphite/10 my-5" />
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-8 py-2.5 rounded-full border border-deep-graphite/15 text-[11px] font-mono font-bold tracking-[0.15em] uppercase text-deep-graphite hover:bg-deep-graphite hover:text-canvas-white transition-colors"
                >
                  Inquire <span>→</span>
                </Link>
              </div>
            </div>
          ))}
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
            Get in Touch <span className="text-[16px] leading-none">→</span>
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
