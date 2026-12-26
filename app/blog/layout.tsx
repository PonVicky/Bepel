import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog & Guides — Web Development, E-Commerce & SEO",
  description:
    "Practical guides by Bepel on website pricing in Madurai, choosing static vs. dynamic vs. e-commerce architectures, and ranking faster with Core Web Vitals.",
  alternates: {
    canonical: "https://bepel.in/blog",
  },
  openGraph: {
    type: "website",
    url: "https://bepel.in/blog",
    title: "Blog & Guides — Bepel",
    description:
      "Practical guides on business website pricing, architecture decisions, and technical SEO.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Bepel Blog & Guides",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog & Guides — Bepel",
    description:
      "Practical guides on business website pricing, architecture decisions, and technical SEO.",
    images: ["/og.png"],
  },
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Blog",
            name: "Bepel Guides",
            description:
              "Practical guides on web development, e-commerce, and technical SEO.",
            url: "https://bepel.in/blog",
            publisher: {
              "@type": "Organization",
              name: "Bepel",
              url: "https://bepel.in",
            },
          }),
        }}
      />
      {children}
    </>
  );
}
