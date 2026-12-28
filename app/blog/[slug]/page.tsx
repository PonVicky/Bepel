import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/NavBar";
import Breadcrumb from "@/components/Breadcrumb";
import Footer from "@/components/landing/Footer";
import BlogArticleActions from "@/components/blog/BlogArticleActions";
import TableOfContents, { type TocItem } from "@/components/blog/TableOfContents";
import { BLOG_POSTS, getBlogPost } from "@/lib/blog-data";

function slugifyHeading(heading: string): string {
  return heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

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
      author: { "@id": "https://bepel.in/#organization" },
      publisher: { "@id": "https://bepel.in/#organization" },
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

  const tocItems: TocItem[] = [
    ...(post.keyTakeaways && post.keyTakeaways.length > 0
      ? [{ id: "takeaways-heading", label: "Key Takeaways" }]
      : []),
    ...post.sections.map((section) => ({
      id: slugifyHeading(section.heading),
      label: section.heading,
    })),
    ...(post.faqs && post.faqs.length > 0
      ? [{ id: "post-faq-heading", label: "Frequently Asked Questions" }]
      : []),
  ];

  return (
    <div className="min-h-screen bg-canvas-white text-deep-graphite flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Navbar />

      <main
        id="main-content"
        className="flex-1 pt-20 md:pt-28 pb-24 md:pb-32 px-6 w-full max-w-[1280px] mx-auto"
      >
        <article>
          {/* Breadcrumb & Category */}
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Blog", href: "/blog" },
              { label: post.title },
            ]}
            className="mb-4"
          />
          <div className="mb-6 flex flex-wrap items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-deep-graphite/55">
            <span>{post.category}</span>
            <span aria-hidden="true">·</span>
            <span>{post.readTime}</span>
          </div>

          {/* Editorial Header */}
          <header className="max-w-[780px] mb-10 md:mb-12">
            <h1 className="text-[34px] sm:text-[46px] md:text-[56px] font-aftenscreen font-bold leading-[1.06] tracking-tight text-deep-graphite text-balance">
              {post.title}
            </h1>

            <p className="mt-5 text-[17px] md:text-[19px] text-deep-graphite/70 leading-[1.6] max-w-[62ch]">
              {post.description}
            </p>
          </header>

          {/* Sharp-Cornered Hero Cover Image with Author/Date Overlay & Share Actions */}
          <figure className="relative w-full aspect-[4/3] sm:aspect-[16/9] lg:aspect-[2/1] bg-deep-graphite/5 overflow-hidden border border-deep-graphite/10">
            <Image
              src={post.coverImage}
              alt={post.coverAlt}
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1232px"
              className="object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"
              aria-hidden="true"
            />

            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 md:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-white">
              <div className="flex flex-wrap items-center gap-7 sm:gap-10">
                <div>
                  <p className="text-[11px] font-medium text-white/80 mb-0.5">
                    Written by
                  </p>
                  <p className="text-[14px] sm:text-[15px] font-semibold tracking-tight text-white">
                    {post.author}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-medium text-white/80 mb-0.5">
                    Published on
                  </p>
                  <time
                    dateTime={post.publishedAt}
                    className="block text-[14px] sm:text-[15px] font-semibold tracking-tight text-white"
                  >
                    {post.publishedLabel}
                  </time>
                </div>
              </div>

              <div className="hidden sm:block">
                <BlogArticleActions
                  slug={post.slug}
                  title={post.title}
                  variant="overlay"
                />
              </div>
            </div>
          </figure>

          {/* Mobile Share Bar */}
          <div className="mt-4 sm:hidden">
            <BlogArticleActions
              slug={post.slug}
              title={post.title}
              variant="inline"
            />
          </div>

          {/* Asymmetric Two-Column Body: Sticky TOC + Editorial Prose */}
          <div className="mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Left Sidebar: Sticky Table of Contents */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
              <TableOfContents items={tocItems} />
            </aside>

            {/* Right Column: Article Content */}
            <div className="lg:col-span-7 lg:col-start-6 min-w-0">
              {/* Key Takeaways (when provided) */}
              {post.keyTakeaways && post.keyTakeaways.length > 0 && (
                <section
                  aria-labelledby="takeaways-heading"
                  className="border-l-2 border-deep-graphite pl-5 sm:pl-6 py-1 mb-12 max-w-[65ch]"
                >
                  <h2
                    id="takeaways-heading"
                    className="scroll-mt-28 text-[11px] font-mono font-bold tracking-[0.22em] uppercase text-deep-graphite/65 mb-3"
                  >
                    KEY TAKEAWAYS
                  </h2>
                  <ul className="space-y-2.5 text-[15px] md:text-[16px] text-deep-graphite/80 leading-[1.65] list-disc pl-5 marker:text-deep-graphite/45">
                    {post.keyTakeaways.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Body Sections */}
              <div className="space-y-12 max-w-[65ch]">
                {post.sections.map((section) => {
                  const sectionId = slugifyHeading(section.heading);
                  return (
                    <section key={section.heading} aria-labelledby={sectionId}>
                      <h2
                        id={sectionId}
                        className="scroll-mt-28 text-[24px] md:text-[28px] font-aftenscreen font-bold tracking-tight text-deep-graphite leading-[1.2] mb-4"
                      >
                        {section.heading}
                      </h2>
                      <div className="space-y-4 text-[16px] md:text-[17px] text-deep-graphite/80 leading-[1.7]">
                        {section.paragraphs.map((p) => (
                          <p key={p}>{p}</p>
                        ))}
                      </div>
                      {section.bullets && (
                        <ul className="mt-5 space-y-2.5 text-[15px] md:text-[16px] text-deep-graphite/80 leading-[1.65] list-disc pl-5 marker:text-deep-graphite/45">
                          {section.bullets.map((b) => (
                            <li key={b}>{b}</li>
                          ))}
                        </ul>
                      )}
                    </section>
                  );
                })}

                {/* Frequently Asked Questions inside post */}
                {post.faqs && post.faqs.length > 0 && (
                  <section
                    aria-labelledby="post-faq-heading"
                    className="pt-10 border-t border-deep-graphite/12"
                  >
                    <h2
                      id="post-faq-heading"
                      className="scroll-mt-28 text-[24px] md:text-[28px] font-aftenscreen font-bold tracking-tight text-deep-graphite leading-[1.2] mb-6"
                    >
                      Frequently Asked Questions
                    </h2>
                    <div className="border-t border-deep-graphite/12">
                      {post.faqs.map((faq) => (
                        <div
                          key={faq.question}
                          className="py-6 border-b border-deep-graphite/12"
                        >
                          <h3 className="text-[17px] md:text-[19px] font-aftenscreen font-semibold text-deep-graphite mb-2">
                            {faq.question}
                          </h3>
                          <p className="text-[15px] md:text-[16px] text-deep-graphite/75 leading-[1.65]">
                            {faq.answer}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>
                )}
              </div>

              {/* Sharp Editorial CTA Banner */}
              <div className="mt-14 bg-deep-graphite text-canvas-white p-7 md:p-10 flex flex-col gap-6 max-w-[65ch]">
                <div>
                  {post.ctaText ? (
                    <p className="text-[16px] md:text-[17px] text-canvas-white/90 leading-relaxed">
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
                      <h2 className="text-[24px] md:text-[30px] font-aftenscreen font-bold leading-tight">
                        Planning a website or SEO upgrade?
                      </h2>
                      <p className="text-[14px] md:text-[15px] text-canvas-white/75 mt-2 leading-relaxed">
                        Explore our services or tell us about your goals for a
                        clear, honest scope.
                      </p>
                    </>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href="/services"
                    className="px-5 py-2.5 border border-canvas-white/30 text-[11px] font-mono font-bold tracking-[0.15em] uppercase text-canvas-white hover:bg-canvas-white hover:text-deep-graphite transition-colors"
                  >
                    Services
                  </Link>
                  <Link
                    href="/contact"
                    className="px-5 py-2.5 bg-canvas-white text-deep-graphite text-[11px] font-mono font-bold tracking-[0.15em] uppercase hover:bg-canvas-white/90 transition-colors"
                  >
                    Get in Touch <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>

              {/* Next Guide Navigation */}
              <div className="mt-10 pt-8 border-t border-deep-graphite/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4 max-w-[65ch]">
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
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
