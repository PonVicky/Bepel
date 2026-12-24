"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import Navbar from "@/components/NavBar";
import Footer from "@/components/landing/Footer";
import SplitText from "@/components/motion/SplitText";
import RetroWindow from "@/components/chaos/RetroWindow";
import ChaosMarquee from "@/components/chaos/ChaosMarquee";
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
    <div className="min-h-screen bg-[#FFFDF5] text-black flex flex-col selection:bg-[#FF00FF] selection:text-[#FFFF00]">
      <Navbar />

      <main className="flex-1 pt-24 md:pt-28">
        {/* Hero Header */}
        <section className="relative border-b-[4px] border-black overflow-x-clip">
          <ChaosShaderCanvas variant="hero" className="absolute inset-0 z-0 opacity-75" />
          <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 pt-10 pb-16 md:py-20">
            <span className="inline-block px-3.5 py-1.5 bg-[#FFFF00] border-[3px] border-black shadow-[4px_4px_0_#000] font-mono text-xs font-black uppercase tracking-[0.2em] mb-6 -rotate-2">
              WHAT WE OFFER
            </span>
            <div className="bg-[#00FF00] border-[4px] border-black shadow-[10px_10px_0_#000] p-5 sm:p-8 w-fit">
              <SplitText
                text="SERVICES"
                mode="chars"
                as="h1"
                immediate
                chaosRotate
                className="text-[48px] sm:text-[78px] md:text-[108px] font-display font-black leading-[0.85] tracking-tighter text-black uppercase"
              />
            </div>
            <p className="mt-6 text-[16px] md:text-[19px] font-bold leading-relaxed max-w-[560px] bg-white border-[3px] border-black shadow-[5px_5px_0_#000] p-4">
              Focused engineering and growth services designed to launch fast,
              convert visitors, and rank sustainably.
            </p>
          </div>
          <ChaosMarquee />
        </section>

        {/* Core Services */}
        <section className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 py-16 md:py-24 flex flex-col gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: CHAOS_EASE }}
          >
            <RetroWindow
              title={`SERVICE_${FEATURED_SERVICE.number} // ${FEATURED_SERVICE.category}`}
              barColor="bg-[#FFFF00]"
              badge="PRIMARY"
              badgeColor="bg-[#FF00FF]"
              bodyBg="bg-white"
              bodyClassName="p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-6 flex flex-col items-start gap-4">
                <span className="px-3 py-1 bg-black text-[#00FF00] font-mono text-xs font-black uppercase">
                  {FEATURED_SERVICE.number} · {FEATURED_SERVICE.category}
                </span>
                <h2 className="text-[28px] md:text-[38px] font-display font-black uppercase leading-tight">
                  {FEATURED_SERVICE.name}
                </h2>
                <p className="text-[15px] md:text-[17px] font-medium text-black/85 leading-relaxed">
                  {FEATURED_SERVICE.description}
                </p>
                <Link
                  href="/contact"
                  className="chaos-btn bg-[#00FF00] text-black px-6 py-3 text-xs mt-2 hover:bg-[#FFFF00]"
                >
                  Inquire →
                </Link>
              </div>
              <div className="lg:col-span-6">
                <div className="relative aspect-[16/10] w-full border-[3px] border-black shadow-[6px_6px_0_#000] overflow-hidden bg-white">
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SECONDARY_SERVICES.map((service, i) => (
              <motion.div
                key={service.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: CHAOS_EASE, delay: i * 0.1 }}
                className={i === 0 ? "-rotate-1" : "rotate-1"}
              >
                <RetroWindow
                  title={`SERVICE_${service.number} // ${service.category}`}
                  barColor={service.bar}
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
                    <h2 className="text-[24px] md:text-[30px] font-display font-black uppercase text-black">
                      {service.name}
                    </h2>
                    <p className="text-[14px] md:text-[16px] font-bold text-black bg-white/90 border-2 border-black p-3 mt-3">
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

          {/* Websites Created Under Bepel */}
          <div className="mt-16">
            <span className="px-3 py-1 bg-[#FF00FF] border-2 border-black font-mono text-xs font-black uppercase">
              CREATED UNDER BEPEL
            </span>
            <SplitText
              text="WEBSITES WE BUILT"
              mode="words"
              as="h2"
              className="mt-3 mb-8 text-[36px] sm:text-[52px] font-display font-black uppercase tracking-tighter text-black"
            />

            <div className="flex flex-col gap-5">
              {FEATURED_WEBSITES.map((site) => (
                <RetroWindow
                  key={site.name}
                  title={`${site.number} // ${site.category}`}
                  barColor="bg-[#00FFFF]"
                  badge="LIVE"
                  badgeColor="bg-[#00FF00]"
                  bodyBg="bg-white"
                  bodyClassName="p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
                >
                  <div>
                    <h3 className="text-2xl md:text-3xl font-display font-black uppercase text-black">
                      {site.name}
                    </h3>
                    <p className="text-sm md:text-base font-medium text-black/80 mt-2 max-w-2xl">
                      {site.description}
                    </p>
                  </div>
                  <a
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="chaos-btn bg-[#FFFF00] text-black px-6 py-3 text-xs shrink-0 hover:bg-[#00FF00]"
                  >
                    Visit Site ↗
                  </a>
                </RetroWindow>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
