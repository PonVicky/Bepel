import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Bepel is an independent digital service studio specializing in custom web & app development (Next.js / React), e-commerce storefronts, and technical SEO.",
  alternates: {
    canonical: "https://bepel.in/about",
  },
  openGraph: {
    type: "website",
    url: "https://bepel.in/about",
    title: "About Bepel — Web, E-commerce & SEO Studio",
    description:
      "Bepel is an independent digital service studio specializing in custom web & app development (Next.js / React), e-commerce storefronts, and technical SEO.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "About Bepel — Web, E-commerce & SEO Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Bepel — Web, E-commerce & SEO Studio",
    description:
      "Bepel is an independent digital service studio specializing in custom web & app development (Next.js / React), e-commerce storefronts, and technical SEO.",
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
              "Bepel is an independent digital service studio offering custom web & app development, e-commerce storefronts, and technical SEO.",
            url: "https://bepel.in/about",
            isPartOf: {
              "@type": "WebSite",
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
