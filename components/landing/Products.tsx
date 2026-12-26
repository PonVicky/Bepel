"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PRODUCTS } from "@/lib/products-data";

const slideUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.21, 0.47, 0.32, 0.98] as const },
  },
};

export default function Products() {
  return (
    <section
      id="products-section"
      className="px-6 pb-20 md:pb-28 w-full max-w-[1440px] mx-auto bg-canvas-white relative z-10"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={slideUp}
        className="border-t border-deep-graphite/10 pt-14 md:pt-18"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="text-[11px] font-mono font-medium tracking-[0.25em] uppercase text-deep-graphite/60 mb-2">
              ALSO BUILT IN-HOUSE
            </div>
            <h2 className="text-[28px] md:text-[36px] font-aftenscreen font-bold tracking-tight text-deep-graphite">
              Our Products
            </h2>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-2 pb-0.5 border-b border-deep-graphite/30 text-[12px] font-mono font-bold tracking-[0.15em] uppercase text-deep-graphite hover:border-deep-graphite transition-colors w-fit shrink-0"
          >
            View all Products <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PRODUCTS.map((product) => (
            <Link
              key={product.slug}
              href={product.href}
              aria-label={`Explore ${product.name} product page`}
              className="group rounded-2xl border border-deep-graphite/10 bg-white p-6 flex items-center justify-between gap-6 hover:border-deep-graphite/30 transition-colors"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="text-[11px] font-mono font-bold text-deep-graphite/60 tabular-nums">
                    {product.number}
                  </span>
                  <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-deep-graphite/60">
                    {product.category}
                  </span>
                </div>
                <h3 className="text-[20px] md:text-[22px] font-aftenscreen font-semibold tracking-tight text-deep-graphite group-hover:opacity-75 transition-opacity">
                  {product.name}
                </h3>
                <p className="text-[13px] md:text-[14px] text-deep-graphite/65 mt-1 leading-relaxed">
                  {product.tagline}
                </p>
              </div>

              <span
                aria-hidden="true"
                className="w-10 h-10 rounded-full border border-deep-graphite/15 flex items-center justify-center text-deep-graphite group-hover:bg-deep-graphite group-hover:text-canvas-white transition-colors shrink-0"
              >
                →
              </span>
            </Link>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
