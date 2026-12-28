"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Navbar from "@/components/NavBar";
import Breadcrumb from "@/components/Breadcrumb";
import Footer from "@/components/landing/Footer";
import { PRODUCTS } from "@/lib/products-data";

const ease = [0.21, 0.47, 0.32, 0.98] as const;

const slideUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease },
  },
};

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-canvas-white text-deep-graphite flex flex-col">
      <Navbar />

      <main
        id="main-content"
        className="flex-1 pt-20 md:pt-28 pb-24 md:pb-32 px-6 w-full max-w-[1440px] mx-auto"
      >
        {/* Header */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={slideUp}
          className="mb-14 md:mb-20 flex flex-col items-start"
        >
          <Breadcrumb
            items={[{ label: "Home", href: "/" }, { label: "Products" }]}
            className="mb-4 md:mb-5"
          />
          <div className="text-[12px] font-mono font-medium tracking-[0.25em] uppercase text-deep-graphite/60 mb-3">
            BUILT IN-HOUSE
          </div>
          <h1 className="text-[56px] sm:text-[80px] md:text-[90px] lg:text-[110px] font-aftenscreen font-black leading-[0.85] tracking-tighter text-deep-graphite uppercase">
            PRODUCTS
          </h1>
          <p className="text-[16px] md:text-[18px] text-deep-graphite/70 font-medium leading-relaxed max-w-[560px] mt-6">
            Independent web and mobile apps built by Bepel — crafted with the
            same speed, clarity, and engineering polish we bring to client work.
          </p>
        </motion.div>

        {/* Product Cards */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={slideUp}
          className="flex flex-col gap-6"
        >
          {PRODUCTS.map((product) => (
            <div
              key={product.slug}
              className="rounded-2xl border border-deep-graphite/10 bg-white p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-xs"
            >
              <div className="lg:col-span-6 flex flex-col items-start min-w-0">
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-2.5 py-0.5 rounded-full bg-deep-graphite/5 text-[11px] font-mono font-bold text-deep-graphite/70 tabular-nums">
                    {product.number}
                  </span>
                  <span className="bg-deep-graphite text-canvas-white px-2 py-0.5 text-[10px] font-mono font-bold tracking-widest leading-none">
                    {product.status}
                  </span>
                  <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-deep-graphite/60">
                    {product.category}
                  </span>
                </div>

                <h2 className="text-[28px] md:text-[36px] font-semibold text-deep-graphite tracking-tight font-aftenscreen">
                  <Link
                    href={product.href}
                    className="hover:opacity-75 transition-opacity"
                  >
                    {product.name}
                  </Link>
                </h2>
                <p className="text-[14px] md:text-[16px] text-deep-graphite/65 mt-3 max-w-xl leading-relaxed">
                  {product.description}
                </p>

                <div className="w-full h-px bg-deep-graphite/10 my-6" />

                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href={product.href}
                    aria-label={`View ${product.name} product page`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-deep-graphite text-canvas-white text-[11px] font-mono font-bold tracking-[0.15em] uppercase hover:bg-deep-graphite/85 transition-colors"
                  >
                    View Product <span aria-hidden="true">→</span>
                  </Link>
                  {product.liveUrl && (
                    <a
                      href={product.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${product.name} website (opens in a new tab)`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-deep-graphite/15 text-[11px] font-mono font-bold tracking-[0.15em] uppercase text-deep-graphite hover:bg-deep-graphite hover:text-canvas-white transition-colors"
                    >
                      Visit Site <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </div>

              <div className="lg:col-span-6">
                <Link
                  href={product.href}
                  aria-label={`Open ${product.name} details`}
                  className={`group relative aspect-[16/10] w-full rounded-xl overflow-hidden outline-1 -outline-offset-1 outline-black/10 block ${
                    product.imageFit === "contain"
                      ? "bg-[#FBF3E7] p-4"
                      : "bg-surface-media"
                  }`}
                >
                  <Image
                    src={product.image}
                    alt={`${product.name} preview`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className={`transition-transform duration-500 ease-out group-hover:scale-[1.02] ${
                      product.imageFit === "contain"
                        ? "object-contain p-3"
                        : "object-cover"
                    }`}
                  />
                </Link>
              </div>
            </div>
          ))}
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
