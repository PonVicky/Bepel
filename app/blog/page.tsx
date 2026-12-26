import Link from "next/link";
import Navbar from "@/components/NavBar";
import Footer from "@/components/landing/Footer";
import { BLOG_POSTS } from "@/lib/blog-data";

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-canvas-white text-deep-graphite flex flex-col">
      <Navbar />

      <main
        id="main-content"
        className="flex-1 pt-28 md:pt-40 pb-24 md:pb-32 px-6 w-full max-w-[1440px] mx-auto"
      >
        {/* Header */}
        <div className="mb-14 md:mb-20 flex flex-col items-start">
          <div className="text-[12px] font-mono font-medium tracking-[0.25em] uppercase text-deep-graphite/60 mb-3">
            INSIGHTS &amp; GUIDES
          </div>
          <h1 className="text-[56px] sm:text-[80px] md:text-[90px] lg:text-[110px] font-aftenscreen font-black leading-[0.85] tracking-tighter text-deep-graphite uppercase">
            BLOG
          </h1>
          <p className="text-[16px] md:text-[18px] text-deep-graphite/70 font-medium leading-relaxed max-w-[580px] mt-6">
            Clear, practical guides for founders and business owners on website
            pricing, architecture choices, and ranking higher on Google.
          </p>
        </div>

        {/* Articles Grid */}
        <div className="flex flex-col gap-6 mb-20">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.slug}
              className="rounded-2xl border border-deep-graphite/10 bg-white p-6 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xs"
            >
              <div className="flex flex-col items-start min-w-0 max-w-3xl">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="px-2.5 py-0.5 rounded-full bg-deep-graphite/5 text-[11px] font-mono font-bold text-deep-graphite/70 tabular-nums">
                    {post.number}
                  </span>
                  <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-deep-graphite/60">
                    {post.category}
                  </span>
                  <span className="text-[11px] font-mono text-deep-graphite/60">
                    · {post.readTime}
                  </span>
                </div>

                <h2 className="text-[24px] md:text-[32px] font-semibold text-deep-graphite tracking-tight font-aftenscreen leading-tight">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="hover:opacity-75 transition-opacity"
                  >
                    {post.title}
                  </Link>
                </h2>

                <p className="text-[14px] md:text-[16px] text-deep-graphite/65 mt-3 leading-relaxed">
                  {post.description}
                </p>
              </div>

              <div className="shrink-0">
                <Link
                  href={`/blog/${post.slug}`}
                  aria-label={`Read guide: ${post.title}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-deep-graphite/15 text-[11px] font-mono font-bold tracking-[0.15em] uppercase text-deep-graphite hover:bg-deep-graphite hover:text-canvas-white transition-colors"
                >
                  Read Guide <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Links */}
        <div className="rounded-2xl border border-deep-graphite/10 bg-white p-6 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-[11px] font-mono tracking-[0.2em] uppercase text-deep-graphite/60 mb-2">
              HAVE SPECIFIC QUESTIONS?
            </p>
            <h2 className="text-[22px] md:text-[28px] font-aftenscreen font-bold text-deep-graphite">
              Check our Frequently Asked Questions or start a project.
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/faq"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-deep-graphite/15 text-[11px] font-mono font-bold tracking-[0.15em] uppercase text-deep-graphite hover:bg-deep-graphite hover:text-canvas-white transition-colors"
            >
              Read FAQ <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-deep-graphite text-canvas-white text-[11px] font-mono font-bold tracking-[0.15em] uppercase hover:bg-deep-graphite/85 transition-colors"
            >
              Contact Us <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
