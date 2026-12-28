import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/NavBar";
import Breadcrumb from "@/components/Breadcrumb";
import Footer from "@/components/landing/Footer";
import { BLOG_POSTS } from "@/lib/blog-data";

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-canvas-white text-deep-graphite flex flex-col">
      <Navbar />

      <main
        id="main-content"
        className="flex-1 pt-20 md:pt-28 pb-24 md:pb-32 px-6 w-full max-w-[1280px] mx-auto"
      >
        {/* Editorial Header */}
        <header className="mb-14 md:mb-16 pb-10 border-b border-deep-graphite/12 flex flex-col items-start">
          <Breadcrumb
            items={[{ label: "Home", href: "/" }, { label: "Blog" }]}
            className="mb-4 md:mb-5"
          />
          <div className="text-[11px] font-mono font-medium tracking-[0.22em] uppercase text-deep-graphite/60 mb-3">
            INSIGHTS &amp; GUIDES
          </div>
          <h1 className="text-[42px] sm:text-[56px] md:text-[68px] font-aftenscreen font-bold leading-[0.98] tracking-tight text-deep-graphite text-balance">
            Practical guides for founders &amp; teams
          </h1>
          <p className="text-[16px] md:text-[18px] text-deep-graphite/70 font-medium leading-relaxed max-w-[60ch] mt-5">
            Clear, practical breakdowns on website pricing in Madurai, modern
            architecture choices, and ranking higher on Google.
          </p>
        </header>

        {/* Minimal Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-12 mb-20">
          {BLOG_POSTS.map((post) => (
            <article key={post.slug} className="group flex flex-col">
              <Link
                href={`/blog/${post.slug}`}
                className="relative aspect-[16/10] w-full overflow-hidden bg-deep-graphite/5 border border-deep-graphite/10 mb-5 block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-graphite"
              >
                <Image
                  src={post.coverImage}
                  alt={post.coverAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/55 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-[11px] font-medium text-white">
                  <span>{post.author}</span>
                  <time dateTime={post.publishedAt}>{post.publishedLabel}</time>
                </div>
              </Link>

              <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-deep-graphite/60 mb-2.5">
                <span>{post.category}</span>
                <span aria-hidden="true">·</span>
                <span>{post.readTime}</span>
              </div>

              <h2 className="text-[21px] md:text-[23px] font-aftenscreen font-bold text-deep-graphite tracking-tight leading-[1.22] mb-2.5">
                <Link
                  href={`/blog/${post.slug}`}
                  className="hover:opacity-75 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-graphite"
                >
                  {post.title}
                </Link>
              </h2>

              <p className="text-[14px] md:text-[15px] text-deep-graphite/70 leading-[1.6] mb-5 line-clamp-3">
                {post.description}
              </p>

              <div className="mt-auto pt-4 border-t border-deep-graphite/12">
                <Link
                  href={`/blog/${post.slug}`}
                  aria-label={`Read guide: ${post.title}`}
                  className="inline-flex items-center justify-between w-full text-[13px] font-semibold text-deep-graphite hover:opacity-75 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-graphite"
                >
                  <span>Read post</span>
                  <span
                    className="transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    →
                  </span>
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Links (Hairline Editorial Band) */}
        <section className="border-t border-b border-deep-graphite/12 py-10 md:py-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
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
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-deep-graphite/20 text-[11px] font-mono font-bold tracking-[0.15em] uppercase text-deep-graphite hover:bg-deep-graphite hover:text-canvas-white transition-colors"
            >
              Read FAQ <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-deep-graphite text-canvas-white text-[11px] font-mono font-bold tracking-[0.15em] uppercase hover:bg-deep-graphite/85 transition-colors"
            >
              Contact Us <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
