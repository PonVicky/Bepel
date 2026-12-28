"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface BlogArticleActionsProps {
  slug: string;
  title: string;
  variant?: "overlay" | "inline";
}

export default function BlogArticleActions({
  slug,
  title,
  variant = "overlay",
}: BlogArticleActionsProps) {
  const [copied, setCopied] = useState(false);

  const shareUrl = `https://bepel.in/blog/${slug}`;
  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTitle = encodeURIComponent(title);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement("textarea");
      textarea.value = shareUrl;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const isOverlay = variant === "overlay";
  const buttonBase = isOverlay
    ? "inline-flex items-center justify-center border border-white/55 bg-black/35 backdrop-blur-sm text-white hover:bg-white hover:text-deep-graphite transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    : "inline-flex items-center justify-center border border-deep-graphite/20 bg-off-white text-deep-graphite hover:bg-deep-graphite hover:text-off-white transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-graphite";

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={handleCopyLink}
        className={`${buttonBase} h-9 px-3.5 gap-2 text-[12px] font-medium tracking-tight cursor-pointer`}
        aria-label={copied ? "Link copied to clipboard" : "Copy article link"}
      >
        {copied ? (
          <Check className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
        ) : (
          <Copy className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
        )}
        <span>{copied ? "Copied" : "Copy link"}</span>
      </button>

      <span className="sr-only" aria-live="polite">
        {copied ? "Article link copied to clipboard." : ""}
      </span>

      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share article on LinkedIn"
        className={`${buttonBase} w-9 h-9`}
      >
        <svg
          className="w-3.5 h-3.5"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
        </svg>
      </a>

      <a
        href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share article on X"
        className={`${buttonBase} w-9 h-9`}
      >
        <svg
          className="w-3.5 h-3.5"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      </a>
    </div>
  );
}
