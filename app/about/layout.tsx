import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us — Web & SEO Team in Madurai",
  description:
    "Bepel is a collaborative digital team in Madurai specializing in custom web & app development (Next.js / React), e-commerce storefronts, and technical SEO.",
  alternates: {
    canonical: "https://bepel.in/about",
  },
  openGraph: {
    type: "website",
    url: "https://bepel.in/about",
    title: "About Us — Web, E-Commerce & SEO Team | Bepel",
    description:
      "Bepel is a collaborative digital team specializing in custom web & app development (Next.js / React), e-commerce storefronts, and technical SEO.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "About Bepel — Web, E-Commerce & SEO Team",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us — Web, E-Commerce & SEO Team | Bepel",
    description:
      "Bepel is a collaborative digital team specializing in custom web & app development (Next.js / React), e-commerce storefronts, and technical SEO.",
    images: ["/og.png"],
  },
};

export default function AboutLayout({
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
            "@type": "AboutPage",
            name: "About Bepel",
            description:
              "Bepel is a collaborative digital team offering custom web & app development, e-commerce storefronts, and technical SEO.",
            url: "https://bepel.in/about",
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
