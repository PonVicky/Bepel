import type { Metadata } from "next";
import { FAQS } from "@/lib/faq-data";

export const metadata: Metadata = {
  title: "FAQ — Website, E-Commerce & SEO Questions",
  description:
    "Answers to common questions about Bepel's web & app development services, pricing, timelines, technical SEO, and working with our team in Madurai.",
  alternates: {
    canonical: "https://bepel.in/faq",
  },
  openGraph: {
    type: "website",
    url: "https://bepel.in/faq",
    title: "Frequently Asked Questions — Bepel",
    description:
      "Common questions about web development, e-commerce storefronts, pricing, timelines, and technical SEO at Bepel.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Bepel FAQ",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Frequently Asked Questions — Bepel",
    description:
      "Common questions about web development, e-commerce storefronts, pricing, timelines, and technical SEO at Bepel.",
    images: ["/og.png"],
  },
};

export default function FaqLayout({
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
            "@type": "FAQPage",
            mainEntity: FAQS.map((item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
              },
            })),
          }),
        }}
      />
      {children}
    </>
  );
}
