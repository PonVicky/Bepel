import type { Metadata } from "next";
import { FEATURED_SERVICE, SECONDARY_SERVICES } from "@/lib/services-data";
import { FAQS } from "@/lib/faq-data";

export const metadata: Metadata = {
  title: "Web Development, E-Commerce & SEO Services",
  description:
    "Explore Bepel's services in Madurai and globally: custom web & app development (Next.js / React), e-commerce storefronts, and technical SEO growth.",
  keywords: [
    "web development services Madurai",
    "Next.js development agency",
    "e-commerce website development",
    "technical SEO services India",
    "custom web applications",
  ],
  alternates: {
    canonical: "https://bepel.in/services",
  },
  openGraph: {
    type: "website",
    url: "https://bepel.in/services",
    title: "Web Development, E-Commerce & SEO Services | Bepel",
    description:
      "Custom web & app development (Next.js / React), e-commerce storefronts, and technical SEO by Bepel.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Bepel Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Web Development, E-Commerce & SEO Services | Bepel",
    description:
      "Custom web & app development (Next.js / React), e-commerce storefronts, and technical SEO by Bepel.",
    images: ["/og.png"],
  },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const allServices = [FEATURED_SERVICE, ...SECONDARY_SERVICES];
  const serviceFaqs = FAQS.slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: "Bepel Services",
        url: "https://bepel.in/services",
        description:
          "Custom web & app development, e-commerce storefronts, and technical SEO services.",
        isPartOf: { "@id": "https://bepel.in/#website" },
      },
      {
        "@type": "Service",
        serviceType: "Web Development, E-Commerce & Technical SEO",
        provider: { "@id": "https://bepel.in/#organization" },
        areaServed: ["Madurai", "India", "Worldwide"],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Bepel Digital Services",
          itemListElement: allServices.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.name,
              description: service.description,
            },
          })),
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: serviceFaqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
