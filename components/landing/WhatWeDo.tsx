"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import TargetCursor from "../ui/TargetCursor";
import MediaBetweenText from "../fancy/blocks/media-between-text";
import ServicesCards from "../ServicesCards";

const emptySubscribe = () => () => {};

export default function WhatWeDo() {
  // Guard TargetCursor to client-only to prevent hydration mismatch
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  return (
    <section
      id="what-we-do-section"
      className="px-6 py-24 md:py-32 w-full max-w-[1440px] mx-auto bg-canvas-white relative z-10"
    >
      {mounted && (
        <TargetCursor
          containerSelector="#what-we-do-section"
          spinDuration={2}
          hideDefaultCursor
          parallaxOn
          hoverDuration={0.2}
        />
      )}
      <div className="mb-14 md:mb-20 flex flex-col items-start gap-8">
        <div className="cursor-target inline-flex items-center gap-3 px-4 py-2 rounded-full border border-deep-graphite/20 bg-white">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M16 12A4 4 0 1 1 8 12A4 4 0 0 1 16 12Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="text-[12px] font-semibold tracking-widest uppercase text-deep-graphite">
            OUR SERVICES
          </span>
        </div>

        {/* Static Heading for Mobile & Tablet (No animation, optimized performance) */}
        <h2 className="block md:hidden text-[56px] sm:text-[80px] font-aftenscreen font-black leading-[0.8] tracking-tighter text-deep-graphite uppercase">
          WHAT WE DO
        </h2>

        {/* Animated Heading for Desktop & Laptops */}
        <MediaBetweenText
          firstText="WHAT"
          secondText=" WE DO"
          mediaUrl="/images/animate_images/6.png"
          mediaType="image"
          triggerType="hover"
          as="span"
          className="hidden md:flex flex-row items-center whitespace-nowrap flex-nowrap md:text-[90px] lg:text-[130px] xl:text-[170px] 2xl:text-[180px] font-aftenscreen font-black leading-[0.8] tracking-tighter text-deep-graphite uppercase"
          mediaContainerClassName="overflow-hidden rounded-xl md:rounded-[24px] mx-2 md:mx-4 h-[0.85em] self-center"
          animationVariants={{
            initial: { width: 0, opacity: 0, scale: 0.8 },
            animate: {
              width: "1em",
              opacity: 1,
              scale: 1,
              transition: { duration: 0.4, type: "spring", bounce: 0 },
            },
          }}
        />

        <Link
          href="/services"
          className="cursor-target inline-flex items-center gap-2 pb-0.5 border-b border-deep-graphite/30 text-[12px] font-mono font-bold tracking-[0.15em] uppercase text-deep-graphite hover:border-deep-graphite transition-colors"
        >
          View all Services <span aria-hidden="true">→</span>
        </Link>
      </div>

      {/* Services Cards */}
      <ServicesCards />
    </section>
  );
}
