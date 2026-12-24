"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import MagnetLines from "@/components/MagnetLines";
import ChaosMarquee from "@/components/chaos/ChaosMarquee";
import RetroWindow from "@/components/chaos/RetroWindow";
import SplitText from "@/components/motion/SplitText";
import { CHAOS_EASE } from "@/lib/motion";

export default function Footer() {
  return (
    <footer className="bg-black text-white border-t-[4px] border-black relative overflow-x-clip">
      {/* Loud Top Marquee */}
      <ChaosMarquee
        items={[
          "⚡ BASED IN MADURAI",
          "🌍 BUILDING GLOBALLY",
          "💥 NEXT.JS · E-COMMERCE · SEO",
          "🔥 LET'S BUILD SOMETHING LOUD",
          "★ BEPEL STUDIO 2026",
        ]}
        bgClass="bg-[#FF00FF]"
        textClass="text-black"
      />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 pt-14 pb-10">
        {/* Top Row: Brand Collage + Link Windows */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Loud Brand Block */}
          <motion.div
            initial={{ opacity: 0, y: 30, rotate: -2 }}
            whileInView={{ opacity: 1, y: 0, rotate: -1.5 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: CHAOS_EASE }}
            className="lg:col-span-5 bg-[#00FF00] text-black border-[4px] border-black shadow-[8px_8px_0_#FF00FF] p-6 md:p-8"
          >
            <div className="flex items-center gap-4 mb-5">
              <div className="bg-white border-[3px] border-black p-2 shadow-[4px_4px_0_#000] rotate-3">
                <Image
                  src="/bepelLogo.svg"
                  alt="Bepel Logo"
                  width={48}
                  height={48}
                  className="w-11 h-11 object-contain"
                />
              </div>
              <SplitText
                text="BEPEL"
                mode="chars"
                as="span"
                className="text-4xl md:text-6xl font-display font-black uppercase tracking-tighter text-black"
              />
            </div>

            <p className="font-bold text-sm md:text-base leading-snug text-black mb-5">
              Independent digital service studio crafting custom web apps,
              high-converting e-commerce stores, and technical SEO that ranks.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="chaos-btn bg-[#FFFF00] text-black px-5 py-2.5 text-xs hover:bg-[#FF00FF]"
              >
                Start a Project →
              </Link>
              <Link
                href="mailto:bepelofficial@gmail.com"
                className="chaos-btn bg-white text-black px-4 py-2.5 text-xs hover:bg-[#00FFFF]"
              >
                bepelofficial@gmail.com
              </Link>
            </div>
          </motion.div>

          {/* Right: Retro Link Windows */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: CHAOS_EASE, delay: 0.08 }}
            >
              <RetroWindow
                title="STUDIO_LINKS.DIR"
                barColor="bg-[#FFFF00]"
                bodyBg="bg-white"
                className="rotate-1"
                bodyClassName="p-5 flex flex-col gap-3 text-black"
              >
                <span className="font-mono text-[10px] font-black uppercase tracking-widest bg-black text-[#00FF00] px-2 py-0.5 w-fit">
                  STUDIO
                </span>
                <div className="flex flex-col gap-2 font-display font-black text-lg uppercase">
                  <Link href="/about" className="hover:bg-[#00FF00] px-1 w-fit transition-colors">
                    → About Bepel
                  </Link>
                  <Link href="/services" className="hover:bg-[#FF00FF] px-1 w-fit transition-colors">
                    → Services
                  </Link>
                  <Link href="/work/stroky" className="hover:bg-[#FFFF00] px-1 w-fit transition-colors">
                    → Case Studies
                  </Link>
                  <Link href="/contact" className="hover:bg-[#00FFFF] px-1 w-fit transition-colors">
                    → Contact
                  </Link>
                </div>
              </RetroWindow>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: CHAOS_EASE, delay: 0.16 }}
            >
              <RetroWindow
                title="WORK_&_CONTACT.TXT"
                barColor="bg-[#00FFFF]"
                bodyBg="bg-[#FFFDF5]"
                className="-rotate-1"
                bodyClassName="p-5 flex flex-col gap-3 text-black"
              >
                <span className="font-mono text-[10px] font-black uppercase tracking-widest bg-black text-[#FFFF00] px-2 py-0.5 w-fit">
                  FEATURED + PING
                </span>
                <div className="flex flex-col gap-2 font-display font-black text-lg uppercase">
                  <Link href="/work/stroky" className="hover:bg-[#FF00FF] px-1 w-fit transition-colors">
                    ★ Stroky Case Study
                  </Link>
                  <a
                    href="tel:+919159644947"
                    className="font-mono text-sm font-black hover:bg-[#00FF00] px-1 w-fit"
                  >
                    📞 +91 91596 44947
                  </a>
                </div>
                <div className="border-t-2 border-black pt-3 mt-1 flex flex-wrap gap-3 font-mono text-[11px] font-bold uppercase text-black/75">
                  <Link href="/about" className="hover:underline">Privacy</Link>
                  <Link href="/services" className="hover:underline">Terms</Link>
                  <Link href="/contact" className="hover:underline">Instagram</Link>
                </div>
              </RetroWindow>
            </motion.div>
          </div>
        </div>

        {/* Meta strip */}
        <div className="mt-12 pt-6 border-t-[3px] border-white/25 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 font-mono text-xs font-bold uppercase">
          <div className="bg-[#FFFF00] text-black px-3 py-1 border-2 border-black">
            © 2026 BEPEL STUDIO · ALL RIGHTS RESERVED
          </div>
          <div className="bg-[#0000FF] text-[#00FF00] px-3 py-1 border-2 border-[#00FF00]">
            BASED IN MADURAI. BUILDING GLOBALLY.
          </div>
        </div>
      </div>

      {/* Interactive MagnetLines Field */}
      <div className="hidden md:block w-full overflow-hidden border-t-[3px] border-[#00FF00]/40 bg-black">
        <MagnetLines
          rows={6}
          columns={28}
          lineColor="#00FF00"
          lineWidth="3px"
          lineHeight="20px"
          baseAngle={-10}
          style={{ width: "100%", height: "170px" }}
        />
      </div>
    </footer>
  );
}
