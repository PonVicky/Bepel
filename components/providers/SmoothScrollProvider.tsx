"use client";

import React from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import ChaosCursor from "@/components/chaos/ChaosCursor";
import LoadingScreen from "@/components/LoadingScreen";

/**
 * Global client wrapper mounted near app root:
 * - Topic 1: Lenis smooth scroll (useSmoothScroll)
 * - Topic 2: Scroll tracking top progress bar (useScroll)
 * - Topic 8: Lerp cursor follower (ChaosCursor)
 */
export default function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useSmoothScroll();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <>
      <LoadingScreen />
      {/* Topic 2: Top Scroll Progress Bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX, transformOrigin: "0% 50%" }}
        className="fixed top-0 left-0 right-0 h-[5px] z-[9999] bg-gradient-to-r from-[#00FF00] via-[#FF00FF] to-[#FFFF00] border-b border-black pointer-events-none"
      />
      <ChaosCursor />
      {children}
    </>
  );
}
