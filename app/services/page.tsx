"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Navbar from "@/components/NavBar";
import Breadcrumb from "@/components/Breadcrumb";
import Footer from "@/components/landing/Footer";
import ServicesCards from "@/components/ServicesCards";
import { FEATURED_WEBSITES } from "@/lib/services-data";
import { FAQS } from "@/lib/faq-data";

const ease = [0.21, 0.47, 0.32, 0.98] as const;

const slideUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease },
  },
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-canvas-white text-deep-graphite flex flex-col">
      <Navbar />

      <main id="main-content" className="flex-1 pt-20 md:pt-28 pb-24 md:pb-32 px-6 w-full max-w-[1440px] mx-auto">
        {/* Header */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={slideUp}
          className="mb-14 md:mb-20 flex flex-col items-start"
        >
          <Breadcrumb
            items={[{ label: "Home", href: "/" }, { label: "Services" }]}
            className="mb-4 md:mb-5"
          />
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
        <ServicesCards className="mb-24 md:mb-32" headingTag="h2" />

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

          <div className="flex flex-col gap-6">
            {FEATURED_WEBSITES.map((site) => (
              <div
                key={site.name}
                className="rounded-2xl border border-deep-graphite/10 bg-white p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-xs"
              >
                <div className={`${site.image ? "lg:col-span-6" : "lg:col-span-12"} flex flex-col items-start min-w-0`}>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-2.5 py-0.5 rounded-full bg-deep-graphite/5 text-[11px] font-mono font-bold text-deep-graphite/70">
                      {site.number}
                    </span>
                    <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-deep-graphite/60">
                      {site.category}
                    </span>
                  </div>
                  <h3 className="text-[24px] md:text-[32px] font-semibold text-deep-graphite tracking-tight font-aftenscreen">
                    {site.name}
                  </h3>
                  <p className="text-[14px] md:text-[16px] text-deep-graphite/65 mt-3 max-w-xl leading-relaxed">
                    {site.description}
                  </p>
                  <div className="w-full h-px bg-deep-graphite/10 my-6" />
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={site.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${site.name} (opens in a new tab)`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-deep-graphite/15 text-[11px] font-mono font-bold tracking-[0.15em] uppercase text-deep-graphite hover:bg-deep-graphite hover:text-canvas-white transition-colors"
                    >
                      Visit Site <span aria-hidden="true">↗</span>
                    </a>
                    {site.productHref && (
                      <Link
                        href={site.productHref}
                        aria-label={`View ${site.name} app product page`}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-deep-graphite text-canvas-white text-[11px] font-mono font-bold tracking-[0.15em] uppercase hover:bg-deep-graphite/85 transition-colors"
                      >
                        Get the App <span aria-hidden="true">→</span>
                      </Link>
                    )}
                  </div>
                </div>

                {site.image && (
                  <div className="lg:col-span-6">
                    <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-surface-media outline-1 -outline-offset-1 outline-black/10">
                      <Image
                        src={site.image}
                        alt={site.name}
                        fill
                        sizes="(max-width: 1024px) 100vw, 45vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Common Questions Preview (synced with FAQPage schema in services/layout.tsx) */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={slideUp}
          className="flex flex-col mt-24 md:mt-32"
        >
          <div className="mb-10 md:mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="text-[12px] font-mono font-medium tracking-[0.25em] uppercase text-deep-graphite/60 mb-3">
                COMMON QUESTIONS
              </div>
              <h2 className="text-[36px] sm:text-[48px] md:text-[56px] font-aftenscreen font-black leading-[0.9] tracking-tighter text-deep-graphite uppercase">
                SERVICE FAQ
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-6 shrink-0">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 pb-0.5 border-b border-deep-graphite/30 text-[12px] font-mono font-bold tracking-[0.15em] uppercase text-deep-graphite hover:border-deep-graphite transition-colors"
              >
                Read Guides <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/faq"
                className="inline-flex items-center gap-2 pb-0.5 border-b border-deep-graphite/30 text-[12px] font-mono font-bold tracking-[0.15em] uppercase text-deep-graphite hover:border-deep-graphite transition-colors"
              >
                View all FAQs <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-0">
            {FAQS.slice(0, 3).map((item, idx) => (
              <div
                key={item.number}
                className={`py-7 border-t border-deep-graphite/10 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-12 ${
                  idx === 2 ? "border-b" : ""
                }`}
              >
                <div className="lg:col-span-5 flex items-baseline gap-4">
                  <span className="text-[12px] font-mono font-bold tracking-widest text-deep-graphite/60 tabular-nums shrink-0">
                    {item.number}
                  </span>
                  <h3 className="text-[20px] md:text-[22px] font-aftenscreen font-semibold text-deep-graphite tracking-tight leading-snug">
                    {item.question}
                  </h3>
                </div>
                <div className="lg:col-span-7 flex items-center">
                  <p className="text-[14px] md:text-[16px] text-deep-graphite/70 leading-relaxed max-w-[65ch]">
                    {item.answer}
                  </p>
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
