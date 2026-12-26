import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/NavBar";
import Footer from "@/components/landing/Footer";
import { BLOG_POSTS, getBlogPost } from "@/lib/blog-data";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    return { title: "Guide Not Found" };
  }

  const url = `https://bepel.in/blog/${post.slug}`;

  return {
    title: post.seoTitle,
    description: post.description,
    keywords: post.keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: `${post.seoTitle} | Bepel`,
      description: post.description,
      publishedTime: post.publishedAt,
      images: [
        {
          url: "/og.png",
          width: 1200,
          height: 630,
          alt: post.seoTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.seoTitle} | Bepel`,
      description: post.description,
      images: ["/og.png"],
    },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    notFound();
  }

  const currentIndex = BLOG_POSTS.findIndex((p) => p.slug === post.slug);
  const nextPost = BLOG_POSTS[(currentIndex + 1) % BLOG_POSTS.length];
  const url = `https://bepel.in/blog/${post.slug}`;

  const graph: Record<string, unknown>[] = [
    {
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      datePublished: post.publishedAt,
      dateModified: post.publishedAt,
      mainEntityOfPage: url,
      url,
      keywords: post.keywords.join(", "),
      author: {
        "@type": "Organization",
        name: "Bepel",
        url: "https://bepel.in",
      },
      publisher: {
        "@type": "Organization",
        name: "Bepel",
        url: "https://bepel.in",
        logo: {
          "@type": "ImageObject",
          url: "https://bepel.in/favicon.svg",
        },
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://bepel.in",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Blog",
          item: "https://bepel.in/blog",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: post.title,
          item: url,
        },
      ],
    },
  ];

  if (post.faqs && post.faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: post.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": graph,
  };

  return (
    <div className="min-h-screen bg-canvas-white text-deep-graphite flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Navbar />

      <main
        id="main-content"
        className="flex-1 pt-28 md:pt-40 pb-24 md:pb-32 px-6 w-full max-w-[1440px] mx-auto"
      >
        <article className="max-w-4xl mx-auto">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2 text-[12px] font-mono uppercase tracking-wider text-deep-graphite/60"
          >
            <Link
              href="/blog"
              className="hover:text-deep-graphite transition-colors"
            >
              Blog
            </Link>
            <span aria-hidden="true">/</span>
            <span className="truncate">{post.category}</span>
          </nav>

          {/* Header */}
          <header className="mb-12">
            <div className="flex flex-wrap items-center gap-3 mb-4 text-[11px] font-mono uppercase tracking-[0.2em] text-deep-graphite/60">
              <span>{post.category}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={post.publishedAt}>{post.publishedAt}</time>
              <span aria-hidden="true">·</span>
              <span>{post.readTime}</span>
            </div>

            <h1 className="text-[36px] sm:text-[48px] md:text-[60px] font-aftenscreen font-black leading-[0.98] tracking-tight text-deep-graphite">
              {post.title}
            </h1>

            <p className="text-[17px] md:text-[19px] text-deep-graphite/70 leading-relaxed mt-6 max-w-[65ch]">
              {post.description}
            </p>
          </header>

          {/* Optional Key Takeaways */}
          {post.keyTakeaways && post.keyTakeaways.length > 0 && (
            <section
              aria-labelledby="takeaways-heading"
              className="rounded-2xl border border-deep-graphite/10 bg-white p-6 md:p-8 mb-12 shadow-xs"
            >
              <h2
                id="takeaways-heading"
                className="text-[11px] font-mono font-bold tracking-[0.22em] uppercase text-deep-graphite/65 mb-4"
              >
                KEY TAKEAWAYS
              </h2>
              <ul className="space-y-3 text-[15px] md:text-[16px] text-deep-graphite/80 leading-relaxed list-disc pl-5">
                {post.keyTakeaways.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          )}

          {/* Body Sections */}
          <div className="space-y-12 max-w-[65ch]">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-[24px] md:text-[30px] font-aftenscreen font-bold tracking-tight text-deep-graphite leading-snug mb-4">
                  {section.heading}
                </h2>
                <div className="space-y-4 text-[16px] md:text-[17px] text-deep-graphite/75 leading-[1.65]">
                  {section.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                {section.bullets && (
                  <ul className="mt-4 space-y-2.5 text-[15px] md:text-[16px] text-deep-graphite/75 leading-[1.6] list-disc pl-5">
                    {section.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {/* Frequently Asked Questions inside post */}
            {post.faqs && post.faqs.length > 0 && (
              <section
                aria-labelledby="post-faq-heading"
                className="pt-8 border-t border-deep-graphite/10"
              >
                <h2
                  id="post-faq-heading"
                  className="text-[24px] md:text-[30px] font-aftenscreen font-bold tracking-tight text-deep-graphite leading-snug mb-6"
                >
                  Frequently Asked Questions
                </h2>
                <div className="space-y-6">
                  {post.faqs.map((faq) => (
                    <div
                      key={faq.question}
                      className="rounded-2xl border border-deep-graphite/10 bg-white p-6"
                    >
                      <h3 className="text-[17px] md:text-[19px] font-aftenscreen font-semibold text-deep-graphite mb-2">
                        {faq.question}
                      </h3>
                      <p className="text-[15px] md:text-[16px] text-deep-graphite/75 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* CTA Card */}
          <div className="mt-16 bg-deep-graphite text-canvas-white rounded-2xl p-8 md:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-xl">
              {post.ctaText ? (
                <p className="text-[16px] md:text-[18px] text-canvas-white/90 leading-relaxed">
                  {post.ctaText.prefix}
                  <Link
                    href="/services"
                    className="underline underline-offset-4 font-semibold text-canvas-white hover:opacity-80 transition-opacity"
                  >
                    {post.ctaText.servicesLabel}
                  </Link>
                  {post.ctaText.middle}
                  <Link
                    href="/contact"
                    className="underline underline-offset-4 font-semibold text-canvas-white hover:opacity-80 transition-opacity"
                  >
                    {post.ctaText.contactLabel}
                  </Link>
                  {post.ctaText.suffix}
                </p>
              ) : (
                <>
                  <h2 className="text-[26px] md:text-[34px] font-aftenscreen font-bold leading-tight">
                    Planning a website or SEO upgrade?
                  </h2>
                  <p className="text-[14px] md:text-[15px] text-canvas-white/70 mt-2 leading-relaxed">
                    Explore our services or tell us about your goals for a
                    clear, honest scope.
                  </p>
                </>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/services"
                className="px-6 py-3 rounded-full border border-canvas-white/25 text-[11px] font-mono font-bold tracking-[0.15em] uppercase text-canvas-white hover:bg-canvas-white hover:text-deep-graphite transition-colors"
              >
                Services
              </Link>
              <Link
                href="/contact"
                className="px-6 py-3 rounded-full bg-canvas-white text-deep-graphite text-[11px] font-mono font-bold tracking-[0.15em] uppercase hover:bg-canvas-white/90 transition-colors"
              >
                Get in Touch <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          {/* Next Guide Navigation */}
          <div className="mt-12 pt-8 border-t border-deep-graphite/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <Link
              href="/blog"
              className="text-[12px] font-mono font-bold uppercase tracking-wider text-deep-graphite/70 hover:text-deep-graphite transition-colors"
            >
              ← Back to all guides
            </Link>
            <Link
              href={`/blog/${nextPost.slug}`}
              className="text-[12px] font-mono font-bold uppercase tracking-wider text-deep-graphite hover:opacity-70 transition-opacity"
            >
              Next: {nextPost.title} →
            </Link>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
