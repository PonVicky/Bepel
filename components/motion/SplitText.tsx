"use client";

import React from "react";
import { motion } from "motion/react";
import { CHAOS_EASE } from "@/lib/motion";

interface SplitTextProps {
  text: string;
  mode?: "words" | "chars";
  className?: string;
  tokenClassName?: string;
  stagger?: number;
  delay?: number;
  yOffset?: number;
  chaosRotate?: boolean;
  immediate?: boolean;
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
}

/**
 * Topic 6: Text splitting (word-by-word or character-by-character)
 * combined with Topic 3 (whileInView + viewport once) & Topic 5 (ease [0.22, 1, 0.36, 1]).
 */
export default function SplitText({
  text,
  mode = "words",
  className = "",
  tokenClassName = "",
  stagger = 0.05,
  delay = 0,
  yOffset = 24,
  chaosRotate = false,
  immediate = false,
  as = "p",
}: SplitTextProps) {
  const Tag = as;

  if (mode === "chars") {
    const words = text.split(" ");
    let globalIdx = 0;

    return (
      <Tag aria-label={text} className={className}>
        {words.map((word, wIdx) => (
          <span
            key={`${word}-${wIdx}`}
            aria-hidden
            className="inline-block whitespace-nowrap mr-[0.25em] last:mr-0"
          >
            {Array.from(word).map((char, cIdx) => {
              const i = globalIdx++;
              const rot = chaosRotate ? ((i % 2 === 0 ? -1 : 1) * ((i % 3) + 2)) : 0;

              return (
                <motion.span
                  key={`${char}-${cIdx}`}
                  aria-hidden
                  style={{ display: "inline-block" }}
                  className={tokenClassName}
                  initial={{ opacity: 0, y: yOffset, rotate: rot }}
                  {...(immediate
                    ? { animate: { opacity: 1, y: 0, rotate: 0 } }
                    : {
                        whileInView: { opacity: 1, y: 0, rotate: 0 },
                        viewport: { once: true, amount: 0.2 },
                      })}
                  transition={{
                    duration: 0.7,
                    ease: CHAOS_EASE,
                    delay: delay + i * stagger,
                  }}
                >
                  {char}
                </motion.span>
              );
            })}
          </span>
        ))}
      </Tag>
    );
  }

  const words = text.split(" ");

  return (
    <Tag aria-label={text} className={className}>
      {words.map((word, i) => {
        const rot = chaosRotate ? ((i % 2 === 0 ? -1 : 1) * ((i % 3) + 2)) : 0;

        return (
          <motion.span
            key={`${word}-${i}`}
            aria-hidden
            style={{ display: "inline-block", marginRight: "0.25em" }}
            className={tokenClassName}
            initial={{ opacity: 0, y: yOffset, rotate: rot }}
            {...(immediate
              ? { animate: { opacity: 1, y: 0, rotate: 0 } }
              : {
                  whileInView: { opacity: 1, y: 0, rotate: 0 },
                  viewport: { once: true, amount: 0.2 },
                })}
            transition={{
              duration: 0.8,
              ease: CHAOS_EASE,
              delay: delay + i * stagger,
            }}
          >
            {word}
          </motion.span>
        );
      })}
    </Tag>
  );
}
