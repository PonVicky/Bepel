"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";

export interface TocItem {
  id: string;
  label: string;
}

interface TableOfContentsProps {
  items: TocItem[];
}

export default function TableOfContents({ items }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    if (items.length === 0) return;

    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length > 0) {
          visible.sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top) -
              Math.abs(b.boundingClientRect.top)
          );
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-96px 0px -60% 0px",
        threshold: 0.1,
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [items]);

  if (items.length === 0) return null;

  return (
    <nav aria-label="Table of contents" className="lg:sticky lg:top-28">
      <p className="lg:sr-only mb-3 text-[11px] font-mono uppercase tracking-[0.2em] text-deep-graphite/55">
        In this guide
      </p>
      <ul className="border-t border-deep-graphite/12">
        {items.map((item) => {
          const isActive = activeId === item.id;
          return (
            <li key={item.id} className="border-b border-deep-graphite/12">
              <a
                href={`#${item.id}`}
                onClick={() => setActiveId(item.id)}
                className={`group flex items-center justify-between gap-4 py-3.5 text-[14px] leading-snug transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-graphite ${
                  isActive
                    ? "text-deep-graphite font-semibold"
                    : "text-deep-graphite/70 font-medium hover:text-deep-graphite"
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  {isActive && (
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#12B76A] shrink-0"
                      aria-hidden="true"
                    />
                  )}
                  <span className="truncate">{item.label}</span>
                </span>
                <ArrowRight
                  className="hidden lg:block w-4 h-4 shrink-0 text-deep-graphite/55 group-hover:text-deep-graphite group-hover:translate-x-0.5 transition-transform duration-200"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <ArrowDown
                  className="lg:hidden w-4 h-4 shrink-0 text-deep-graphite/55 group-hover:text-deep-graphite transition-transform duration-200"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
