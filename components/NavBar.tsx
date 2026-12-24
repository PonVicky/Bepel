"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, Zap } from "lucide-react";
import { useScroll, useMotionValueEvent, AnimatePresence, motion } from "motion/react";
import { CHAOS_EASE } from "@/lib/motion";

const NAV_LINKS = [
  { label: "Services", href: "/services", tag: "01", bg: "bg-[#00FF00]" },
  { label: "Case Studies", href: "/work/stroky", tag: "02", bg: "bg-[#FF00FF]" },
  { label: "About", href: "/about", tag: "03", bg: "bg-[#00FFFF]" },
  { label: "Contact", href: "/contact", tag: "04", bg: "bg-[#FF5733]" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrollPercent, setScrollPercent] = useState(0);
  const { scrollYProgress } = useScroll();

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setScrollPercent(Math.round(latest * 100));
  });

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  return (
    <nav className="fixed top-3 left-0 right-0 z-[100] px-3 py-2 md:px-8 md:py-4 flex items-start justify-between pointer-events-none">
      {/* Left: Brand Sticker Logo */}
      <div className="pointer-events-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 px-3 py-1.5 bg-[#00FF00] border-[3px] border-black shadow-[4px_4px_0_#000] -rotate-2 hover:rotate-0 transition-transform duration-200"
        >
          <Image
            src="/bepelLogo.svg"
            alt="Bepel Logo"
            width={28}
            height={28}
            priority
            className="w-7 h-7 object-contain"
          />
          <span className="font-display font-black text-base md:text-lg tracking-tight uppercase text-black">
            BEPEL
          </span>
        </Link>
      </div>

      {/* Center: Brutalist Control Pill & Expandable Retro Drawer */}
      <div className="relative md:absolute md:left-1/2 md:-translate-x-1/2 pointer-events-auto">
        <div className="flex flex-col items-center">
          <div className="flex items-center gap-2 bg-black border-[3px] border-black shadow-[5px_5px_0_#FF00FF] p-1.5">
            <button
              onClick={() => setIsOpen((v) => !v)}
              aria-expanded={isOpen}
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              className="flex items-center gap-2 px-3 py-1.5 bg-[#FFFF00] border-2 border-black text-black font-mono text-[11px] md:text-xs font-black uppercase tracking-wider hover:bg-[#00FF00] transition-colors cursor-pointer"
            >
              {isOpen ? (
                <>
                  <X size={15} strokeWidth={3} />
                  <span>Close</span>
                </>
              ) : (
                <>
                  <span className="flex flex-col gap-[3px]">
                    <span className="w-3.5 h-[2.5px] bg-black block" />
                    <span className="w-3.5 h-[2.5px] bg-black block" />
                  </span>
                  <span>Menu</span>
                </>
              )}
            </button>

            {/* Scroll % Badge (Topic 2 live scroll indicator) */}
            <div
              className="px-2.5 py-1.5 bg-[#0000FF] border-2 border-black text-[#FFFF00] font-mono text-[11px] font-black tabular-nums min-w-[50px] text-center"
              title="Scroll progress"
            >
              {String(scrollPercent).padStart(2, "0")}%
            </div>
          </div>

          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, y: -12, scale: 0.96, rotate: -1 }}
                animate={{ opacity: 1, y: 8, scale: 1, rotate: -1 }}
                exit={{ opacity: 0, y: -10, scale: 0.96 }}
                transition={{ duration: 0.28, ease: CHAOS_EASE }}
                className="w-[290px] sm:w-[320px] bg-[#FFFF00] border-[3px] border-black shadow-[8px_8px_0_#000] overflow-hidden"
              >
                {/* Retro OS bar */}
                <div className="bg-black text-[#00FF00] px-3 py-1.5 flex items-center justify-between border-b-[3px] border-black">
                  <span className="font-mono text-[10px] font-black uppercase tracking-widest">
                    NAVIGATE_SITE.EXE
                  </span>
                  <span className="font-mono text-[10px] font-black text-[#FF00FF]">
                    ★ LIVE
                  </span>
                </div>

                <div className="p-4 flex flex-col gap-3">
                  <p className="font-mono text-[10px] font-black uppercase tracking-widest text-black">
                    {"// DIRECTORY"}
                  </p>
                  <ul className="flex flex-col gap-2.5">
                    {NAV_LINKS.map((item, idx) => (
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          onClick={() => setIsOpen(false)}
                          className={`flex items-center justify-between px-3.5 py-2.5 border-[2.5px] border-black shadow-[3px_3px_0_#000] ${item.bg} text-black font-display font-black text-lg uppercase tracking-tight hover:translate-x-1 hover:-translate-y-0.5 transition-transform`}
                          style={{
                            transform: idx % 2 === 0 ? "rotate(-1deg)" : "rotate(1deg)",
                          }}
                        >
                          <span>{item.label}</span>
                          <span className="font-mono text-xs bg-black text-white px-1.5 py-0.5">
                            {item.tag}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>

                  <div className="border-t-[2.5px] border-black pt-3 mt-1 flex items-center justify-between text-[11px] font-mono font-bold uppercase">
                    <Link
                      href="/contact"
                      onClick={() => setIsOpen(false)}
                      className="underline decoration-2 hover:bg-[#FF00FF] px-1"
                    >
                      bepelofficial@gmail.com
                    </Link>
                    <span className="bg-black text-[#FFFF00] px-1.5 py-0.5">
                      MADURAI
                    </span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Right: Loud CTA Pill */}
      <div className="hidden md:flex items-center gap-3 pointer-events-auto">
        <Link
          href="/contact"
          className="chaos-btn bg-[#FF00FF] text-black px-5 py-2.5 text-xs inline-flex items-center gap-2 rotate-2 hover:rotate-0 hover:bg-[#00FF00]"
        >
          <Zap size={14} strokeWidth={3} />
          <span>Start Project</span>
        </Link>
      </div>
    </nav>
  );
}
