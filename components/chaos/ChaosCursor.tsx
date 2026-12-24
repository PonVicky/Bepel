"use client";

import React, { useEffect, useRef } from "react";
import { lerp, mapRangeClamped } from "@/lib/math";

/**
 * Topic 8 (Bonus: lerp) + Topic 7 (Bonus: map range)
 * Trailing neon chaos cursor follower driven by requestAnimationFrame + lerp.
 */
export default function ChaosCursor() {
  const followerRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || prefersReduced) return;

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const current = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    let visible = false;
    let isInteractive = false;
    let rafId = 0;

    const onPointerMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!visible && followerRef.current) {
        visible = true;
        followerRef.current.style.opacity = "1";
      }

      const el = e.target as HTMLElement | null;
      isInteractive = Boolean(el?.closest("a, button, input, select, textarea, [data-chaos-hover]"));
    };

    const onPointerLeave = () => {
      visible = false;
      if (followerRef.current) {
        followerRef.current.style.opacity = "0";
      }
    };

    const tick = () => {
      const dx = target.x - current.x;
      const dy = target.y - current.y;

      current.x = lerp(current.x, target.x, 0.12);
      current.y = lerp(current.y, target.y, 0.12);

      // Map velocity to tilt & scale via mapRangeClamped
      const tilt = mapRangeClamped(dx, -60, 60, -18, 18);
      const speed = Math.hypot(dx, dy);
      const stretch = mapRangeClamped(speed, 0, 80, 1, 1.35);
      const hoverScale = isInteractive ? 1.35 : 1;

      if (followerRef.current) {
        followerRef.current.style.transform = `translate3d(${current.x}px, ${current.y}px, 0)`;
      }
      if (badgeRef.current) {
        badgeRef.current.style.transform = `translate(-50%, -50%) rotate(${tilt}deg) scale(${stretch * hoverScale})`;
        badgeRef.current.style.backgroundColor = isInteractive ? "#FF00FF" : "#00FF00";
        badgeRef.current.style.color = isInteractive ? "#FFFF00" : "#000000";
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
    };
  }, []);

  return (
    <div
      ref={followerRef}
      aria-hidden="true"
      className="fixed top-0 left-0 z-[9990] pointer-events-none opacity-0 transition-opacity duration-200 hidden md:block"
    >
      <div
        ref={badgeRef}
        className="w-7 h-7 border-[2.5px] border-black shadow-[3px_3px_0_#000] flex items-center justify-center text-[12px] font-mono font-black leading-none transition-colors duration-150"
      >
        ✦
      </div>
    </div>
  );
}
