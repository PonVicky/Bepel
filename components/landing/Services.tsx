"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import SplitText from "@/components/motion/SplitText";
import RetroWindow from "@/components/chaos/RetroWindow";
import ChaosShaderCanvas from "@/components/chaos/ChaosShaderCanvas";
import { CHAOS_EASE } from "@/lib/motion";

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
    bg: "bg-[#FF00FF]",
    bar: "bg-[#FFFF00]",
    tilt: "-rotate-1",
  },
  {
    number: "03",
    category: "TECHNICAL SEO · VITALS",
    name: "SEO & Search Growth",
    description:
      "Technical SEO, structured data, metadata architecture, and Core Web Vitals optimization built to rank.",
    image: "/images/service_images/SEOimg.png",
    bg: "bg-[#00FF00]",
    bar: "bg-[#00FFFF]",
    tilt: "rotate-1",
  },
];

export default function Services() {
  return (
    <section
      id="services-section"
      className="px-4 sm:px-6 md:px-10 py-20 md:py-28 w-full max-w-[1440px] mx-auto bg-[#FFFDF5] relative z-10"
    >
      {/* Header */}
      <div className="mb-14 md:mb-18 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="flex flex-col items-start gap-4">
          <span className="px-3.5 py-1.5 bg-black text-[#FFFF00] border-[3px] border-black shadow-[4px_4px_0_#FF00FF] font-mono text-xs font-black tracking-[0.2em] uppercase -rotate-1">
            WHAT WE OFFER
          </span>
          <div className="bg-[#00FFFF] border-[4px] border-black shadow-[8px_8px_0_#000] px-5 py-3 rotate-1">
            <SplitText
              text="SERVICES"
              mode="chars"
              as="h2"
              chaosRotate
              className="text-[48px] sm:text-[74px] md:text-[100px] font-display font-black leading-[0.85] tracking-tighter text-black uppercase"
            />
          </div>
          <p className="text-[16px] md:text-[18px] text-black font-bold leading-snug max-w-[540px] mt-2">
            Focused engineering and growth services designed to launch fast,
            convert visitors, and rank sustainably.
          </p>
        </div>

        <Link
          href="/services"
          className="chaos-btn bg-[#FFFF00] text-black px-6 py-3 text-xs md:text-sm inline-flex items-center gap-2 hover:bg-[#00FF00] w-fit"
        >
          <span>View All Services</span>
          <span>→</span>
        </Link>
      </div>

      {/* Core Services Cards */}
      <div className="flex flex-col gap-8">
        {/* Featured Card 01 */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: CHAOS_EASE }}
        >
          <RetroWindow
            title={`SERVICE_${FEATURED_SERVICE.number} // ${FEATURED_SERVICE.category}`}
            barColor="bg-[#FFFF00]"
            badge="FLAGSHIP"
            badgeColor="bg-[#FF00FF]"
            bodyBg="bg-white"
            bodyClassName="p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-6 flex flex-col items-start gap-4">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 bg-black text-[#00FF00] font-mono text-xs font-black">
                  {FEATURED_SERVICE.number}
                </span>
                <span className="px-3 py-1 bg-[#00FF00] border-2 border-black font-mono text-xs font-black uppercase">
                  {FEATURED_SERVICE.category}
                </span>
              </div>
              <h3 className="text-[28px] md:text-[40px] font-display font-black text-black leading-[0.98] uppercase tracking-tight">
                {FEATURED_SERVICE.name}
              </h3>
              <p className="text-[15px] md:text-[17px] font-medium text-black/85 leading-relaxed">
                {FEATURED_SERVICE.description}
              </p>
              <Link
                href="/contact"
                className="chaos-btn bg-[#FF00FF] text-black px-6 py-3 text-xs mt-2 hover:bg-[#00FF00]"
              >
                Inquire Now →
              </Link>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full border-[3px] border-black shadow-[6px_6px_0_#000] overflow-hidden bg-[#FFFDF5]">
                <Image
                  src={FEATURED_SERVICE.image}
                  alt={FEATURED_SERVICE.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>
            </div>
          </RetroWindow>
        </motion.div>

        {/* Secondary Cards 02 & 03 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SECONDARY_SERVICES.map((service, idx) => (
            <motion.div
              key={service.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: CHAOS_EASE, delay: idx * 0.1 }}
              className={service.tilt}
            >
              <RetroWindow
                title={`SERVICE_${service.number} // ${service.category}`}
                barColor={service.bar}
                badge="HOT"
                badgeColor="bg-white"
                bodyBg={service.bg}
                className="h-full"
                bodyClassName="p-6 md:p-8 flex flex-col justify-between gap-5 h-[calc(100%-41px)]"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full border-[3px] border-black shadow-[5px_5px_0_#000] overflow-hidden bg-white mb-5">
                    <Image
                      src={service.image}
                      alt={service.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 45vw"
                      className="object-cover"
                    />
                  </div>
                  <h3 className="text-[24px] md:text-[30px] font-display font-black text-black leading-tight uppercase">
                    {service.name}
                  </h3>
                  <p className="text-[14px] md:text-[16px] font-bold text-black bg-white/90 border-2 border-black p-3 mt-3 shadow-[3px_3px_0_#000]">
                    {service.description}
                  </p>
                </div>

                <Link
                  href="/contact"
                  className="chaos-btn bg-black text-[#FFFF00] px-6 py-3 text-xs w-fit hover:bg-white hover:text-black"
                >
                  Inquire →
                </Link>
              </RetroWindow>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── START A PROJECT GLSL SHADER CTA BANNER ── */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: CHAOS_EASE }}
        className="mt-16 md:mt-24 relative border-[4px] border-black shadow-[10px_10px_0_#FF00FF] bg-black overflow-hidden"
      >
        {/* Topic 9: Dark GLSL Shader Backdrop */}
        <ChaosShaderCanvas variant="dark" className="absolute inset-0 z-0" />

        <div className="relative z-10 px-6 sm:px-10 md:px-14 py-12 md:py-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="flex flex-col items-start gap-3 max-w-xl">
            <span className="px-3 py-1 bg-[#00FF00] text-black border-2 border-black font-mono text-xs font-black uppercase">
              READY TO LAUNCH?
            </span>
            <SplitText
              text="START A PROJECT"
              mode="words"
              as="h3"
              className="text-[36px] sm:text-[48px] md:text-[58px] font-display font-black text-[#FFFF00] leading-[0.95] uppercase drop-shadow-[4px_4px_0_#000]"
            />
            <p className="text-[14px] md:text-[16px] text-white font-bold leading-relaxed bg-black/75 border-2 border-white/40 p-3">
              Need a custom Next.js web app, an e-commerce storefront, or
              technical SEO? Tell us what you&rsquo;re building.
            </p>
          </div>

          <Link
            href="/contact"
            className="chaos-btn bg-[#00FF00] text-black px-8 py-4 text-sm inline-flex items-center gap-3 shrink-0 hover:bg-[#FFFF00]"
          >
            <span>Get in Touch</span>
            <span className="text-lg leading-none">→</span>
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
