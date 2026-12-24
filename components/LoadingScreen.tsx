"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { CHAOS_EASE } from "@/lib/motion";

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const alreadyShown = sessionStorage.getItem("bepel_loader_shown");

    if (alreadyShown) {
      const quickTimer = setTimeout(() => setVisible(false), 0);
      return () => clearTimeout(quickTimer);
    }

    const timer = setTimeout(() => {
      sessionStorage.setItem("bepel_loader_shown", "true");
      setVisible(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.45, ease: CHAOS_EASE }}
          className="fixed inset-0 z-[9999] bg-[#00FF00] bg-chaos-grid flex items-center justify-center p-6 select-none pointer-events-none"
        >
          <motion.div
            initial={{ scale: 0.9, rotate: -4, opacity: 0 }}
            animate={{ scale: 1, rotate: -2, opacity: 1 }}
            transition={{ duration: 0.4, ease: CHAOS_EASE }}
            className="w-full max-w-[380px] bg-white border-[4px] border-black shadow-[10px_10px_0_#000]"
          >
            {/* Retro OS bar */}
            <div className="bg-[#FF00FF] border-b-[4px] border-black px-3 py-2 flex items-center justify-between">
              <span className="font-mono text-[11px] font-black uppercase tracking-wider text-black">
                BEPEL_STUDIO.EXE // BOOT
              </span>
              <span className="px-1.5 py-0.5 bg-[#FFFF00] border-2 border-black font-mono text-[10px] font-black">
                v2.6
              </span>
            </div>

            <div className="p-6 flex flex-col items-center gap-5">
              <div className="flex items-center gap-4">
                <div className="p-2 bg-[#FFFF00] border-[3px] border-black shadow-[4px_4px_0_#000] -rotate-3">
                  <Image
                    src="/bepelLogo.svg"
                    alt="Bepel"
                    width={44}
                    height={44}
                    priority
                    className="w-11 h-11 object-contain"
                  />
                </div>
                <div>
                  <p className="font-display font-black text-3xl uppercase leading-none tracking-tight">
                    BEPEL
                  </p>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-widest mt-1 bg-black text-[#00FF00] px-2 py-0.5 inline-block">
                    LOADING CHAOS...
                  </p>
                </div>
              </div>

              <div className="w-full h-6 border-[3px] border-black bg-[#FFFDF5] p-1 relative overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#FF00FF] via-[#0000FF] to-[#00FF00]"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 1.25, ease: CHAOS_EASE, delay: 0.05 }}
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
