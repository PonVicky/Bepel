"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FEATURED_SERVICE, SECONDARY_SERVICES } from "@/lib/services-data";

const slideUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] as const },
  },
};

export default function ServicesCards({
  className = "",
  headingTag = "h3",
}: {
  className?: string;
  headingTag?: "h2" | "h3";
}) {
  const CardHeading = headingTag;

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={slideUp}
      className={`flex flex-col gap-6 ${className}`}
    >
      {/* Featured Card 01 */}
      <div className="rounded-2xl border border-deep-graphite/10 bg-white p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-xs">
        <div className="lg:col-span-6 flex flex-col items-start min-w-0">
          <div className="flex items-center gap-3 mb-4">
            <span className="px-2.5 py-0.5 rounded-full bg-deep-graphite/5 text-[11px] font-mono font-bold text-deep-graphite/70">
              {FEATURED_SERVICE.number}
            </span>
            <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-deep-graphite/60">
              {FEATURED_SERVICE.category}
            </span>
          </div>
          <CardHeading className="text-[24px] md:text-[32px] font-semibold text-deep-graphite tracking-tight font-aftenscreen">
            {FEATURED_SERVICE.name}
          </CardHeading>
          <p className="text-[14px] md:text-[16px] text-deep-graphite/65 mt-3 max-w-xl leading-relaxed">
            {FEATURED_SERVICE.description}
          </p>
          <div className="w-full h-px bg-deep-graphite/10 my-6" />
          <Link
            href="/contact"
            aria-label={`Inquire about ${FEATURED_SERVICE.name}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-deep-graphite/15 text-[11px] font-mono font-bold tracking-[0.15em] uppercase text-deep-graphite hover:bg-deep-graphite hover:text-canvas-white transition-colors"
          >
            Inquire <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="lg:col-span-6">
          <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-surface-media outline-1 -outline-offset-1 outline-black/10">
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
            className="rounded-2xl border border-deep-graphite/10 bg-white p-6 md:p-8 flex flex-col justify-between shadow-xs min-w-0"
          >
            <div>
              <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-surface-media outline-1 -outline-offset-1 outline-black/10 mb-6">
                <Image
                  src={service.image}
                  alt={service.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>
              <div className="flex items-center gap-3 mb-3">
                <span className="px-2.5 py-0.5 rounded-full bg-deep-graphite/5 text-[11px] font-mono font-bold text-deep-graphite/70">
                  {service.number}
                </span>
                <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-deep-graphite/60">
                  {service.category}
                </span>
              </div>
              <CardHeading className="text-[22px] md:text-[26px] font-semibold text-deep-graphite tracking-tight font-aftenscreen">
                {service.name}
              </CardHeading>
              <p className="text-[14px] md:text-[15px] text-deep-graphite/65 mt-2.5 leading-relaxed">
                {service.description}
              </p>
            </div>

            <div>
              <div className="w-full h-px bg-deep-graphite/10 my-5" />
              <Link
                href="/contact"
                aria-label={`Inquire about ${service.name}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-deep-graphite/15 text-[11px] font-mono font-bold tracking-[0.15em] uppercase text-deep-graphite hover:bg-deep-graphite hover:text-canvas-white transition-colors"
              >
                Inquire <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
