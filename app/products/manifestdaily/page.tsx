"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Navbar from "@/components/NavBar";
import Breadcrumb from "@/components/Breadcrumb";
import Footer from "@/components/landing/Footer";

const APP_STORE_URL =
  "https://apps.apple.com/in/app/manifestdaily-affirmations/id6780954528";
const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.bepel.manifestdaily&hl=en_IN";
const WEBSITE_URL = "https://manifestdaily.bepel.in/";

const slideUpVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] as const },
  },
};

const slideLeftVariant = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] as const },
  },
};

const slideRightVariant = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] as const },
  },
};

export default function ManifestDailyProductPage() {
  return (
    <div className="min-h-screen bg-canvas-white text-deep-graphite flex flex-col selection:bg-deep-graphite selection:text-canvas-white">
      <Navbar />

      <main
        id="main-content"
        className="flex-grow pt-16 md:pt-24 flex flex-col overflow-hidden"
      >
        {/* 1. HERO SECTION */}
        <section className="w-full max-w-[1440px] mx-auto px-6 pt-4 pb-12 md:pt-6 md:pb-16">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Products", href: "/products" },
              { label: "ManifestDaily" },
            ]}
            className="mb-4 md:mb-5"
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            {/* Left: Text Content + Store Buttons */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={slideLeftVariant}
              className="lg:col-span-5 flex flex-col items-start"
            >
              <div className="border border-deep-graphite/20 px-3 py-1 rounded-full text-[10px] font-mono tracking-widest font-bold uppercase text-deep-graphite/65 inline-block mb-6">
                PRODUCT · IOS &amp; ANDROID APP
              </div>
              <h1 className="text-[44px] sm:text-[60px] md:text-[72px] font-aftenscreen font-black leading-[0.95] text-deep-graphite uppercase tracking-tight">
                MANIFEST
                <br />
                DAILY
              </h1>
              <p className="text-[16px] md:text-[18px] text-deep-graphite/70 font-medium leading-relaxed mt-6 max-w-md">
                Daily affirmations, calm focus sessions, and sealed letters to
                who you&rsquo;re becoming. A quiet five-minute ritual built for
                steady daily practice.
              </p>

              {/* Store Download Buttons */}
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 mt-8 md:mt-10 w-full">
                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Get ManifestDaily on Google Play (opens in a new tab)"
                  className="bg-black text-white px-5 py-3.5 rounded-xl hover:bg-black/85 transition-colors border border-black shadow-sm inline-flex items-center justify-center sm:justify-start gap-3 w-full sm:w-auto sm:min-w-[180px]"
                >
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M3.609 1.814L13.792 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.34V3.154c0-.517.224-.998.609-1.34zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z" />
                  </svg>
                  <span className="flex flex-col items-start leading-tight">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-white/75">
                      Get it on
                    </span>
                    <span className="text-[14px] font-semibold tracking-tight">
                      Google Play
                    </span>
                  </span>
                </a>

                <a
                  href={APP_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Download ManifestDaily on the App Store (opens in a new tab)"
                  className="border border-deep-graphite/20 bg-white text-deep-graphite px-5 py-3.5 rounded-xl hover:bg-deep-graphite hover:text-canvas-white transition-colors shadow-sm inline-flex items-center justify-center sm:justify-start gap-3 w-full sm:w-auto sm:min-w-[180px]"
                >
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.08-.52 2.72-1.3z" />
                  </svg>
                  <span className="flex flex-col items-start leading-tight">
                    <span className="text-[10px] font-mono uppercase tracking-wider opacity-70">
                      Download on the
                    </span>
                    <span className="text-[14px] font-semibold tracking-tight">
                      App Store
                    </span>
                  </span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-6 mt-6">
                <a
                  href={WEBSITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 pb-0.5 border-b border-deep-graphite/30 text-[12px] font-mono font-bold tracking-wider uppercase text-deep-graphite hover:border-deep-graphite transition-colors"
                >
                  Visit App Website <span aria-hidden="true">↗</span>
                </a>
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 pb-0.5 border-b border-deep-graphite/30 text-[12px] font-mono font-bold tracking-wider uppercase text-deep-graphite hover:border-deep-graphite transition-colors"
                >
                  All Products <span aria-hidden="true">→</span>
                </Link>
              </div>
            </motion.div>

            {/* Right: Website Landing Page Preview */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={slideRightVariant}
              className="lg:col-span-7"
            >
              <div className="relative aspect-[16/10] w-full rounded-[24px] overflow-hidden border border-deep-graphite/10 bg-[#FBF3E7] shadow-sm">
                <Image
                  src="/images/websites/manifestdaily-web.webp"
                  alt="ManifestDaily official website landing page"
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  priority
                  className="object-cover"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Section Divider */}
        <div className="w-full max-w-[1440px] mx-auto px-6">
          <div className="border-t border-deep-graphite/10 w-full my-6 md:my-10" />
        </div>

        {/* 2. FEATURES LIST SECTION ("01") */}
        <section className="w-full max-w-[1440px] mx-auto px-6 py-12 md:py-20">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-24 items-start">
            {/* Left Column: Big "01" indicator */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={slideUpVariant}
              className="lg:w-1/4 shrink-0"
            >
              <span className="text-[96px] sm:text-[120px] md:text-[160px] font-aftenscreen font-black leading-none text-deep-graphite/10 select-none">
                01
              </span>
            </motion.div>

            {/* Right Column: Intro + 2x2 grid */}
            <div className="flex-grow flex flex-col items-start w-full">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={slideUpVariant}
                className="w-full"
              >
                <h2 className="text-[12px] font-mono font-semibold tracking-[0.25em] text-deep-graphite/60 uppercase mb-4">
                  CALM DAILY PRACTICE
                </h2>
                <p className="text-[20px] md:text-[24px] text-deep-graphite font-medium leading-relaxed max-w-3xl mb-10 md:mb-16">
                  ManifestDaily gives you a quiet five-minute ritual to pause,
                  set an intention, focus deeply, and reconnect with yourself —
                  without clutter or guilt.
                </p>
              </motion.div>

              {/* 2x2 Grid of features */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12 w-full">
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  variants={slideUpVariant}
                  className="border-l-2 border-deep-graphite/20 pl-6 flex flex-col items-start"
                >
                  <h3 className="font-mono font-bold text-[16px] md:text-[17px] text-deep-graphite tracking-wide mb-2">
                    Daily Affirmations
                  </h3>
                  <p className="text-[14px] md:text-[15px] text-deep-graphite/70 leading-relaxed font-medium">
                    Grounded daily affirmations designed to gently shift your
                    inner dialogue without rushing past.
                  </p>
                </motion.div>

                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  variants={slideUpVariant}
                  className="border-l-2 border-deep-graphite/20 pl-6 flex flex-col items-start"
                >
                  <h3 className="font-mono font-bold text-[16px] md:text-[17px] text-deep-graphite tracking-wide mb-2">
                    Focus Sessions
                  </h3>
                  <p className="text-[14px] md:text-[15px] text-deep-graphite/70 leading-relaxed font-medium">
                    15, 25, or 45-minute calm focus timers with optional Rain,
                    Ocean, and Forest ambient soundscapes.
                  </p>
                </motion.div>

                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  variants={slideUpVariant}
                  className="border-l-2 border-deep-graphite/20 pl-6 flex flex-col items-start"
                >
                  <h3 className="font-mono font-bold text-[16px] md:text-[17px] text-deep-graphite tracking-wide mb-2">
                    Future-Self Vault
                  </h3>
                  <p className="text-[14px] md:text-[15px] text-deep-graphite/70 leading-relaxed font-medium">
                    Write honest notes to your future self and seal them away
                    until the exact day you&rsquo;re ready to open them.
                  </p>
                </motion.div>

                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  variants={slideUpVariant}
                  className="border-l-2 border-deep-graphite/20 pl-6 flex flex-col items-start"
                >
                  <h3 className="font-mono font-bold text-[16px] md:text-[17px] text-deep-graphite tracking-wide mb-2">
                    Gentle Progress
                  </h3>
                  <p className="text-[14px] md:text-[15px] text-deep-graphite/70 leading-relaxed font-medium">
                    Track sessions, focus hours, and daily momentum without
                    harsh streak pressure.
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Section Divider */}
        <div className="w-full max-w-[1440px] mx-auto px-6">
          <div className="border-t border-deep-graphite/10 w-full my-6 md:my-10" />
        </div>

        {/* 3. HOME & AFFIRMATIONS SECTION (FIRST FEATURE) */}
        <section className="w-full max-w-[1440px] mx-auto px-6 py-12 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={slideLeftVariant}
              className="lg:col-span-7"
            >
              <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full rounded-[24px] overflow-hidden border border-deep-graphite/10 bg-[#FBF3E7] shadow-sm flex items-center justify-center gap-3 sm:gap-8 p-4 sm:p-6 md:p-10">
                <div className="relative h-full aspect-[9/19.5] rounded-[18px] sm:rounded-[22px] overflow-hidden border border-[#3A3028]/15 shadow-md bg-white">
                  <Image
                    src="/images/products/manifestdaily/home.jpg"
                    alt="ManifestDaily Home screen showing daily practice overview"
                    fill
                    sizes="(max-width: 640px) 38vw, (max-width: 1024px) 32vw, 22vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative h-[90%] aspect-[9/19.5] rounded-[18px] sm:rounded-[22px] overflow-hidden border border-[#3A3028]/15 shadow-md bg-white">
                  <Image
                    src="/images/products/manifestdaily/affirmations.jpg"
                    alt="ManifestDaily Affirmations screen"
                    fill
                    sizes="(max-width: 640px) 35vw, (max-width: 1024px) 30vw, 20vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={slideRightVariant}
              className="lg:col-span-5 flex flex-col items-start"
            >
              <h2 className="text-[12px] font-mono font-semibold tracking-wider text-deep-graphite/60 uppercase mb-4">
                Home &amp; Daily Affirmations
              </h2>
              <p className="text-[16px] md:text-[18px] text-deep-graphite/70 font-medium leading-relaxed max-w-md">
                Open to a calm Home overview with today&rsquo;s intention and
                daily practice, paired with grounded Affirmations designed to
                gently shift your inner dialogue.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Section Divider */}
        <div className="w-full max-w-[1440px] mx-auto px-6">
          <div className="border-t border-deep-graphite/10 w-full my-6 md:my-10" />
        </div>

        {/* 4. FOCUS, VAULT & PROGRESS SECTION */}
        <section className="w-full max-w-[1440px] mx-auto px-6 py-12 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={slideLeftVariant}
              className="lg:col-span-5 order-last lg:order-first flex flex-col items-start"
            >
              <h2 className="text-[12px] font-mono font-semibold tracking-wider text-deep-graphite/60 uppercase mb-4">
                Focus, Future-Self Vault &amp; Progress
              </h2>
              <p className="text-[16px] md:text-[18px] text-deep-graphite/70 font-medium leading-relaxed max-w-md">
                Step away from noise with calm Focus timers and ambient
                soundscapes, seal letters to your future self in the Vault, and
                watch steady Progress unfold.
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={slideRightVariant}
              className="lg:col-span-7 order-first lg:order-last"
            >
              <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full rounded-[24px] overflow-hidden border border-deep-graphite/10 bg-[#FBF3E7] shadow-sm flex items-center justify-center gap-3 sm:gap-6 p-4 sm:p-6 md:p-10">
                <div className="relative h-[90%] aspect-[9/19.5] rounded-[18px] sm:rounded-[22px] overflow-hidden border border-[#3A3028]/15 shadow-md bg-white">
                  <Image
                    src="/images/products/manifestdaily/focus.jpg"
                    alt="ManifestDaily Focus timer screen"
                    fill
                    sizes="(max-width: 640px) 28vw, (max-width: 1024px) 26vw, 16vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative h-full aspect-[9/19.5] rounded-[18px] sm:rounded-[22px] overflow-hidden border border-[#3A3028]/15 shadow-md bg-white">
                  <Image
                    src="/images/products/manifestdaily/vault.jpg"
                    alt="ManifestDaily Vault sealed letter screen"
                    fill
                    sizes="(max-width: 640px) 30vw, (max-width: 1024px) 28vw, 18vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative h-[90%] aspect-[9/19.5] rounded-[18px] sm:rounded-[22px] overflow-hidden border border-[#3A3028]/15 shadow-md bg-white">
                  <Image
                    src="/images/products/manifestdaily/progress.jpg"
                    alt="ManifestDaily Progress tracking screen"
                    fill
                    sizes="(max-width: 640px) 28vw, (max-width: 1024px) 26vw, 16vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 5. PLATFORMS & STACK BANNER */}
        <section className="w-full max-w-[1440px] mx-auto px-6 py-12 md:py-16">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={slideUpVariant}
            className="bg-black text-white p-8 md:p-16 rounded-[32px] overflow-hidden flex flex-col justify-start"
          >
            <div className="text-[11px] md:text-[12px] font-mono tracking-[0.25em] text-white/60 mb-8 font-bold">
              AVAILABLE ON &amp; BUILT WITH
            </div>
            <div className="flex flex-wrap items-center gap-8 md:gap-16">
              {["iOS", "Android", "TypeScript", "Supabase"].map((tech) => (
                <span
                  key={tech}
                  className="text-[20px] md:text-[28px] font-medium tracking-tight pb-2 border-b border-white/20 hover:border-white transition-colors duration-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
