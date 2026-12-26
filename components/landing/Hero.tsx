"use client";

import React from 'react';
import Image from 'next/image';
import VerticalCutReveal from '../fancy/text/vertical-cut-reveal';
import { ImageTrail } from '../ui/image-trail';
import { ANIME_IMAGES } from '@/lib/anime-images';

const fire = "/images/animate_images/fire.png";

const TICKER_TAGS = [
  { emoji: "💻", text: "Web Apps" },
  { emoji: "⚡", text: "Next.js" },
  { emoji: "⚛️", text: "React" },
  { emoji: "🛒", text: "E-commerce" },
  { emoji: "🔍", text: "SEO" },
  { emoji: "📈", text: "Growth" },
  { emoji: "🚀", text: "Launch" },
  { emoji: "🌍", text: "Global" },
  { emoji: "🎯", text: "Conversion" },
  { emoji: "✨", text: "Custom UI" },
];

export default function Hero() {
  const [isDesktop, setIsDesktop] = React.useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = React.useState(false);
  const [tickerPaused, setTickerPaused] = React.useState(false);
  const doubledTags = [...TICKER_TAGS, ...TICKER_TAGS];

  React.useEffect(() => {
    const checkDesktop = () => setIsDesktop(window.innerWidth >= 768);
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setPrefersReducedMotion(motionQuery.matches);
    checkDesktop();
    updateMotion();
    window.addEventListener('resize', checkDesktop);
    motionQuery.addEventListener('change', updateMotion);
    return () => {
      window.removeEventListener('resize', checkDesktop);
      motionQuery.removeEventListener('change', updateMotion);
    };
  }, []);

  return (
    <section className="relative min-h-[100dvh] flex flex-col justify-center px-6 pt-24 md:pt-[clamp(5rem,9vh,7rem)] pb-12 md:pb-[clamp(2rem,5vh,3.5rem)] overflow-hidden bg-canvas-white">

      {/* Image trail — desktop only */}
      {isDesktop && !prefersReducedMotion && (
        <div className="absolute inset-0 pointer-events-none z-0 hidden md:block">
          <ImageTrail
            images={ANIME_IMAGES}
            imageWidth={200}
            imageHeight={250}
            threshold={60}
            duration={1.2}
          />
        </div>
      )}

      <div className="relative z-10 max-w-[1440px] mx-auto w-full">

        {/* ══════════════════════════════════════
            MOBILE HERO  (block md:hidden)
        ══════════════════════════════════════ */}
        <div className="block md:hidden">

          {/* Badge */}
          <p className="text-[11px] uppercase tracking-[0.22em] text-medium-gray-highlight mb-8 animate-reveal">
            Web, E-commerce &amp; SEO Team
          </p>

          {/* Headline */}
          <h1 className="mb-8">
            <span className="text-[62px] sm:text-[76px] font-semibold font-aftenscreen leading-[0.88] tracking-tight text-deep-graphite block">
              <VerticalCutReveal
                splitBy="characters"
                staggerDuration={0.02}
                staggerFrom="first"
                wordLevelClassName="pb-2"
                transition={{ type: "spring", stiffness: 220, damping: 22 }}
              >
                Build
              </VerticalCutReveal>
            </span>

            <div className="flex items-center gap-2 -mt-1">
              <span className="text-[62px] sm:text-[76px] font-aftenscreen leading-[0.88] tracking-tight text-soft-gray-highlight">
                &
              </span>
              <Image
                src={fire}
                alt=""
                width={62}
                height={62}
                priority
                className="w-[52px] h-[52px] sm:w-[62px] sm:h-[62px] object-contain"
              />
              <span className="text-[62px] sm:text-[76px] font-semibold font-aftenscreen leading-[0.88] tracking-tight text-deep-graphite">
                <VerticalCutReveal
                  splitBy="characters"
                  staggerDuration={0.02}
                  staggerFrom="first"
                  wordLevelClassName="pb-2"
                  transition={{ type: "spring", stiffness: 220, damping: 22, delay: 0.12 }}
                >
                  Launch
                </VerticalCutReveal>
              </span>
            </div>
          </h1>

          {/* Supporting text */}
          <p className="text-[15px] sm:text-[16px] text-deep-graphite/60 leading-relaxed max-w-[300px] mb-12 animate-reveal delay-3">
            We build custom web &amp; app experiences, e-commerce stores, and SEO strategies that grow your business.
          </p>

          {/* Three-step flow */}
          <div className="border-t border-deep-graphite/15 pt-6 animate-reveal delay-4">
            <div className="flex flex-wrap items-start gap-x-8 gap-y-4 text-[11px] uppercase tracking-[0.15em] text-medium-gray-highlight">
              <div className="min-w-max">
                <p className="text-deep-graphite font-semibold mb-1.5">01 WEB &amp; APPS</p>
                <p>NEXT.JS · REACT</p>
              </div>
              <div className="min-w-max">
                <p className="text-deep-graphite font-semibold mb-1.5">02 E-COMMERCE</p>
                <p>STOREFRONTS</p>
              </div>
              <div className="min-w-max">
                <p className="text-deep-graphite font-semibold mb-1.5">03 SEO</p>
                <p>GROWTH</p>
              </div>
            </div>
          </div>
        </div>

        {/* ══════════════════════════════════════
            DESKTOP HERO  (hidden md:block)
        ══════════════════════════════════════ */}
        <div className="hidden md:block">

          {/* Main Hero Row: Headline Left + Info & Ticker Vertically Centered Right */}
          <div className="flex flex-row items-center justify-between gap-6 lg:gap-10 mb-10 lg:mb-[clamp(2.5rem,6vh,5rem)]">
            {/* Headline */}
            <div className="relative min-w-0">
              <h1 className="flex flex-col animate-reveal delay-4">
                <span className="text-[78px] lg:text-[116px] xl:text-[156px] 2xl:text-[180px] font-semibold font-aftenscreen leading-[0.95] tracking-tight md:tracking-display text-deep-graphite">
                  <VerticalCutReveal
                    splitBy="characters"
                    staggerDuration={0.025}
                    staggerFrom="first"
                    wordLevelClassName="py-4 lg:py-8"
                    transition={{ type: "spring", stiffness: 200, damping: 21 }}
                  >
                    Build
                  </VerticalCutReveal>
                </span>
                <div className="flex items-center gap-3 lg:gap-8 -mt-4 lg:-mt-8">
                  <span className="text-[78px] lg:text-[116px] xl:text-[156px] 2xl:text-[180px] font-aftenscreen leading-[0.95] tracking-tight md:tracking-display text-soft-gray-highlight">
                    &
                  </span>
                  <Image
                    src={fire}
                    alt=""
                    width={160}
                    height={160}
                    priority
                    className="w-16 lg:w-28 xl:w-[140px] 2xl:w-[160px] object-contain self-center"
                    style={{ height: "auto" }}
                  />
                  <span className="text-[78px] lg:text-[116px] xl:text-[156px] 2xl:text-[180px] font-semibold font-aftenscreen leading-[0.95] tracking-tight md:tracking-display text-deep-graphite">
                    <VerticalCutReveal
                      splitBy="characters"
                      staggerDuration={0.025}
                      staggerFrom="first"
                      wordLevelClassName="py-4 lg:py-8 px-1"
                      transition={{ type: "spring", stiffness: 200, damping: 21, delay: 0.3 }}
                    >
                      Launch
                    </VerticalCutReveal>
                  </span>
                </div>
              </h1>
            </div>

            {/* Right Section: Description + Floating Vertical Ticker */}
            <div className="w-full md:max-w-[260px] lg:max-w-[340px] xl:max-w-[400px] shrink-0 text-right flex flex-col items-end">
              <p className="text-caption uppercase tracking-wider text-medium-gray-highlight mb-2 animate-reveal delay-1">
                Web, E-commerce &amp; SEO Team
              </p>
              <p className="text-body text-deep-graphite/70 animate-reveal delay-2 leading-tight uppercase">
                We build custom web &amp; app experiences, e-commerce stores, and SEO strategies that grow your business.
              </p>
              <div className="w-full h-[1px] bg-deep-graphite mt-3 animate-reveal delay-3" />

              {/* Floating Vertical Ticker */}
              <div className="hidden lg:flex flex-col items-end gap-2 w-[180px] mt-3 pointer-events-auto z-20">
                <div className="h-[clamp(160px,22vh,220px)] w-full overflow-hidden">
                  <div
                    style={{ animationPlayState: tickerPaused ? "paused" : undefined }}
                    className="flex flex-col items-end gap-3 py-3 animate-infinite-scroll-y hover:[animation-play-state:paused]"
                  >
                    {doubledTags.map((tag, idx) => (
                      <div
                        key={idx}
                        className="text-center px-3 py-1.5 rounded-[10px] border border-deep-graphite/10 bg-white/80 text-[11px] font-medium tracking-wider text-deep-graphite transition-colors duration-300 hover:bg-deep-graphite hover:text-canvas-white hover:border-deep-graphite flex items-center gap-1.5 justify-center"
                      >
                        <span className="text-[16px] leading-none" aria-hidden="true">{tag.emoji}</span>
                        <span>{tag.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setTickerPaused((prev) => !prev)}
                  aria-pressed={tickerPaused}
                  aria-label={tickerPaused ? "Play service tags animation" : "Pause service tags animation"}
                  className="px-2.5 py-1 rounded-full border border-deep-graphite/15 bg-white/80 text-[10px] font-mono font-semibold uppercase tracking-wider text-deep-graphite/80 hover:bg-deep-graphite hover:text-canvas-white transition-colors"
                >
                  {tickerPaused ? "Play" : "Pause"}
                </button>
              </div>
            </div>
          </div>

          {/* Bottom section */}
          <div className="mt-6 lg:mt-[clamp(1.5rem,3.5vh,3rem)] flex flex-row items-stretch justify-between border-t border-deep-graphite/20 pt-8 lg:pt-10">
            <div className="max-w-[500px] animate-reveal delay-5 flex flex-col justify-start">
              <p className="text-[20px] lg:text-heading-sm leading-tight text-deep-graphite font-aftenscreen">
                DESIGNING, BUILDING,
                AND SCALING WEB APPS,
                E-COMMERCE &amp; SEO
                FOR MODERN BRANDS.
              </p>
            </div>
            <div className="animate-reveal delay-5 flex flex-col justify-end border-l border-deep-graphite/20 pl-10 lg:pl-16">
              <div className="flex items-center flex-nowrap gap-16 lg:gap-24 text-caption uppercase tracking-widest text-medium-gray-highlight mb-1">
                <div className="min-w-max">
                  <p className="text-deep-graphite mb-2">01 WEB &amp; APPS</p>
                  <p>NEXT.JS · REACT</p>
                </div>
                <div className="min-w-max">
                  <p className="text-deep-graphite mb-2">02 E-COMMERCE</p>
                  <p>STOREFRONTS</p>
                </div>
                <div className="min-w-max">
                  <p className="text-deep-graphite mb-2">03 SEO</p>
                  <p>GROWTH</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
