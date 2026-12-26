import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — Start Your Web Project",
  description:
    "Get in touch with Bepel in Madurai for custom web & app development (Next.js / React), e-commerce storefronts, and technical SEO services. Replies within 48 hours.",
  alternates: {
    canonical: "https://bepel.in/contact",
  },
  openGraph: {
    type: "website",
    url: "https://bepel.in/contact",
    title: "Contact — Bepel",
    description:
      "Get in touch with Bepel for custom web & app development (Next.js / React), e-commerce storefronts, and SEO services. Replies within 48 hours.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Contact Bepel",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact — Bepel",
    description:
      "Get in touch with Bepel for custom web & app development (Next.js / React), e-commerce storefronts, and SEO services. Replies within 48 hours.",
    images: ["/og.png"],
  },
};

export default function ContactLayout({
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
            "@type": "ContactPage",
            name: "Contact Bepel",
            description:
              "Get in touch with Bepel — available for web & app development, e-commerce, and SEO projects.",
            url: "https://bepel.in/contact",
            mainEntity: { "@id": "https://bepel.in/#organization" },
            isPartOf: {
              "@id": "https://bepel.in/#website",
            },
          }),
        }}
      />
      {children}
    </>
  );
}
