"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Navbar from "@/components/NavBar";
import Breadcrumb from "@/components/Breadcrumb";
import Footer from "@/components/landing/Footer";

// ─── Animation constants ──────────────────────────────────────────────────────

const ease = [0.21, 0.47, 0.32, 0.98] as const;

const slideUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

const slideLeft = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease } },
};

const slideRight = {
  hidden: { opacity: 0, x: 30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};

const childFade = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

// ─── Data ─────────────────────────────────────────────────────────────────────

const PROCESS = [
  { n: "01", label: "Discover", desc: "Understand your business goals, users, and growth bottlenecks." },
  { n: "02", label: "Architect", desc: "Plan clean UX, scalable Next.js architecture, and SEO structure." },
  { n: "03", label: "Build", desc: "Develop fast, responsive web apps and e-commerce storefronts." },
  { n: "04", label: "Launch", desc: "Deploy with Core Web Vitals tuning, analytics, and indexing." },
  { n: "05", label: "Grow", desc: "Continuously optimize conversion, speed, and organic search." },
];

const CATEGORIES = [
  { n: "01", label: "Web & App Development", desc: "Custom websites and applications engineered with Next.js and React." },
  { n: "02", label: "E-commerce Storefronts", desc: "High-converting online stores built for fast browsing and smooth checkout." },
  { n: "03", label: "Technical SEO", desc: "Search architecture, structured data, and Core Web Vitals optimization." },
  { n: "04", label: "Performance & Speed", desc: "Lean frontend engineering that loads fast and keeps bounce rates low." },
  { n: "05", label: "Ongoing Support", desc: "Continuous iteration, feature upgrades, and growth tuning post-launch." },
];

const PRODUCTS = [
  { name: "Stroky", status: "LIVE", category: "Typing Platform · Web", href: "/products/stroky" },
  { name: "ManifestDaily", status: "LIVE", category: "Mindfulness · iOS & Android", href: "/products/manifestdaily" },
];

const PRINCIPLES = [
  "Understand the goal.",
  "Build it right.",
  "Optimize for growth.",
  "Deliver results.",
];

// ─── Divider ──────────────────────────────────────────────────────────────────

function Divider() {
  return (
    <div className="w-full max-w-[1440px] mx-auto px-6">
      <div className="border-t border-deep-graphite/10 w-full" />
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-canvas-white text-deep-graphite flex flex-col selection:bg-deep-graphite selection:text-canvas-white">
      <Navbar />

      <main id="main-content" className="flex-grow pt-16 md:pt-24">

        {/* ══════════════════════════════════════════════════════════════════
            1 — HERO
        ══════════════════════════════════════════════════════════════════ */}
        <section className="w-full max-w-[1440px] mx-auto px-6 pt-4 pb-20 md:pt-6 md:pb-28">
          <Breadcrumb
            items={[{ label: "Home", href: "/" }, { label: "About" }]}
            className="mb-4 md:mb-5"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease }}
            className="mb-8"
          >
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-deep-graphite/20 bg-white">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="6" cy="6" r="2" fill="currentColor" />
              </svg>
              <span className="text-[12px] font-semibold tracking-widest uppercase text-deep-graphite">
                ABOUT BEPEL
              </span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease, delay: 0.06 }}
            className="text-[38px] sm:text-[52px] md:text-[68px] lg:text-[84px] xl:text-[96px] font-aftenscreen font-black leading-[0.92] tracking-tighter text-deep-graphite max-w-5xl"
          >
            Building Digital Experiences,<br />
            Built for Your Business.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.16 }}
            className="mt-8 md:mt-10 text-[16px] md:text-[18px] text-deep-graphite/60 leading-relaxed max-w-2xl"
          >
            Bepel is a collaborative digital team focused on custom web &amp; app
            development (Next.js / React), e-commerce storefronts, and technical SEO.
          </motion.p>

        </section>

        <Divider />

        {/* ══════════════════════════════════════════════════════════════════
            2 — WHY BEPEL EXISTS
        ══════════════════════════════════════════════════════════════════ */}
        <section className="w-full max-w-[1440px] mx-auto px-6 py-20 md:py-28">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-20 items-start">

            {/* Left */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={slideLeft}
              className="md:col-span-4"
            >
              <p className="text-[11px] font-mono tracking-[0.25em] uppercase text-deep-graphite/60 mb-6">
                WHY IT EXISTS
              </p>
              <h2 className="text-[28px] md:text-[34px] font-aftenscreen font-bold leading-[1.05] tracking-tight text-deep-graphite">
                Great digital work doesn&rsquo;t need bloated agency layers.
              </h2>
            </motion.div>

            {/* Right */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={slideRight}
              className="md:col-span-8 flex flex-col gap-6"
            >
              <p className="text-[17px] md:text-[18px] text-deep-graphite font-medium leading-relaxed">
                The best client outcomes come from direct collaboration, clean engineering,
                and a clear focus on measurable growth.
              </p>
              <p className="text-[15px] md:text-[16px] text-deep-graphite/60 leading-relaxed">
                Whether you need a custom Next.js web application, a fast e-commerce
                storefront, or stronger organic rankings through technical SEO, you work
                directly with the builder executing your project.
              </p>
              <p className="text-[15px] md:text-[16px] text-deep-graphite/60 leading-relaxed">
                That belief is what drives Bepel. Build fast, maintainable web experiences.
                Keep them simple. Optimize them for real business results.
              </p>
            </motion.div>

          </div>
        </section>

        <Divider />

        {/* ══════════════════════════════════════════════════════════════════
            3 — HOW WE BUILD
        ══════════════════════════════════════════════════════════════════ */}
        <section className="w-full max-w-[1440px] mx-auto px-6 py-20 md:py-28">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={slideUp}
            className="mb-14 md:mb-16"
          >
            <p className="text-[11px] font-mono tracking-[0.25em] uppercase text-deep-graphite/60 mb-4">
              HOW WE WORK
            </p>
            <p className="text-[16px] md:text-[18px] text-deep-graphite/60 leading-relaxed max-w-xl">
              Every project moves from clear discovery to fast launch and ongoing optimization.
            </p>
          </motion.div>

          {/* Process grid */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-5 gap-0"
          >
            {PROCESS.map((step, i) => (
              <motion.div
                key={step.n}
                variants={childFade}
                className={[
                  "flex flex-col gap-5 py-8 sm:py-10",
                  "border-t-2 border-deep-graphite/15",
                  // Desktop: vertical separator between columns (not before first)
                  i > 0 ? "sm:border-l sm:border-l-deep-graphite/10 sm:pl-7" : "sm:pr-7",
                ].join(" ")}
              >
                <span className="text-[11px] font-mono tabular-nums text-deep-graphite/60">
                  {step.n}
                </span>
                <h3 className="text-[22px] md:text-[26px] font-aftenscreen font-bold tracking-tight text-deep-graphite leading-none">
                  {step.label}
                </h3>
                <p className="text-[13px] md:text-[14px] text-deep-graphite/65 leading-relaxed">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>

        </section>

        <Divider />

        {/* ══════════════════════════════════════════════════════════════════
            4 — WHAT WE BUILD
        ══════════════════════════════════════════════════════════════════ */}
        <section className="w-full max-w-[1440px] mx-auto px-6 py-20 md:py-28">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-20 items-start">

            {/* Left — sticky on desktop */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={slideLeft}
              className="md:col-span-4 md:sticky md:top-32"
            >
              <p className="text-[11px] font-mono tracking-[0.25em] uppercase text-deep-graphite/60 mb-6">
                WHAT WE OFFER
              </p>
              <h2 className="text-[28px] md:text-[34px] font-aftenscreen font-bold leading-[1.05] tracking-tight text-deep-graphite mb-5">
                Three core pillars.<br />One high bar.
              </h2>
              <p className="text-[14px] md:text-[15px] text-deep-graphite/65 leading-relaxed">
                Bepel focuses on web &amp; app development, e-commerce, and SEO — engineered
                together so your site looks sharp, converts well, and gets found.
              </p>
            </motion.div>

            {/* Right — category list */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={stagger}
              className="md:col-span-8"
            >
              {CATEGORIES.map((item) => (
                <motion.div
                  key={item.n}
                  variants={childFade}
                  className="group flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-8 py-6 border-t border-deep-graphite/10 cursor-default"
                  initial="rest"
                  whileHover="hover"
                  animate="rest"
                >
                  <motion.span
                    className="text-[11px] font-mono tabular-nums text-deep-graphite shrink-0"
                    variants={{ rest: { opacity: 0.6 }, hover: { opacity: 1 } }}
                    transition={{ duration: 0.2 }}
                  >
                    {item.n}
                  </motion.span>

                  <motion.h3
                    className="text-[19px] md:text-[21px] font-aftenscreen font-bold tracking-tight text-deep-graphite shrink-0"
                    variants={{ rest: { x: 0 }, hover: { x: 6 } }}
                    transition={{ type: "spring", stiffness: 400, damping: 28 }}
                  >
                    {item.label}
                  </motion.h3>

                  <p className="text-[14px] md:text-[15px] text-deep-graphite/65 leading-relaxed sm:pt-0.5">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
              <div className="border-t border-deep-graphite/10" />
            </motion.div>

          </div>
        </section>

        <Divider />

        {/* ══════════════════════════════════════════════════════════════════
            5 — OUR PRODUCTS
        ══════════════════════════════════════════════════════════════════ */}
        <section className="w-full max-w-[1440px] mx-auto px-6 py-20 md:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">

            {/* Left */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={slideLeft}
              className="lg:col-span-5"
            >
              <p className="text-[11px] font-mono tracking-[0.25em] uppercase text-deep-graphite/60 mb-6">
                IN-HOUSE PRODUCTS
              </p>
              <h2 className="text-[40px] sm:text-[48px] md:text-[56px] font-aftenscreen font-black leading-[0.9] tracking-tighter text-deep-graphite mb-6">
                Craft Shown<br />In Practice.
              </h2>
              <p className="text-[15px] md:text-[16px] text-deep-graphite/60 leading-relaxed">
                Alongside client services, we build and ship our own web and
                mobile products — held to the same standard of speed and craft.
              </p>
              <div className="flex flex-wrap items-center gap-6 mt-8">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 pb-0.5 border-b border-deep-graphite/25 text-[13px] font-mono font-bold tracking-wider uppercase text-deep-graphite hover:border-deep-graphite transition-colors duration-200"
                >
                  Explore our services <span>→</span>
                </Link>
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 pb-0.5 border-b border-deep-graphite/25 text-[13px] font-mono font-bold tracking-wider uppercase text-deep-graphite hover:border-deep-graphite transition-colors duration-200"
                >
                  View products <span>→</span>
                </Link>
              </div>
            </motion.div>

            {/* Right — products */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={stagger}
              className="lg:col-span-7"
            >
              {PRODUCTS.map((product, i) => (
                <motion.div
                  key={product.name}
                  variants={childFade}
                  className={`flex items-center justify-between gap-6 py-6 border-t border-deep-graphite/10 ${i === PRODUCTS.length - 1 ? "border-b" : ""
                    }`}
                >
                  <div className="flex items-center gap-5">
                    <span className="text-[10px] font-mono font-bold tracking-widest leading-none px-2 py-0.5 shrink-0 bg-deep-graphite text-white">
                      {product.status}
                    </span>

                    <Link
                      href={product.href}
                      className="text-[19px] md:text-[21px] font-aftenscreen font-bold tracking-tight text-deep-graphite hover:text-deep-graphite/60 transition-colors duration-200"
                    >
                      {product.name}
                    </Link>
                  </div>

                  <span className="text-[11px] font-mono tracking-widest uppercase text-deep-graphite/60 shrink-0">
                    {product.category}
                  </span>
                </motion.div>
              ))}

              <motion.p
                variants={childFade}
                className="mt-6 text-[12px] font-mono text-deep-graphite/60 tracking-wide"
              >
                Available for custom web, e-commerce, and SEO engagements.
              </motion.p>
            </motion.div>

          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════════
            6 — LOOKING AHEAD
        ══════════════════════════════════════════════════════════════════ */}
        <section className="w-full max-w-[1440px] mx-auto px-6 pb-20 md:pb-28">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={slideUp}
            className="bg-deep-graphite rounded-[32px] px-8 md:px-16 py-14 md:py-20 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center"
          >
            {/* Left: label + description */}
            <div className="flex flex-col gap-5">
              <p className="text-[11px] font-mono tracking-[0.25em] uppercase text-canvas-white/60">
                LOOKING AHEAD
              </p>
              <p className="text-[15px] md:text-[16px] text-canvas-white/70 leading-relaxed">
                The goal is simple. Build fast, reliable web applications and
                e-commerce stores that help clients win online.
              </p>
              <p className="text-[15px] md:text-[16px] text-canvas-white/70 leading-relaxed">
                Every launch pairs clean Next.js engineering with technical SEO so
                your digital presence compounds over time.
              </p>
            </div>

            {/* Right: principles */}
            <div className="flex flex-col gap-1">
              {PRINCIPLES.map((item, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, ease, delay: i * 0.09 }}
                  className="text-[30px] sm:text-[36px] md:text-[40px] font-aftenscreen font-black tracking-tight text-canvas-white leading-[1.1]"
                >
                  {item}
                </motion.p>
              ))}
            </div>

          </motion.div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
