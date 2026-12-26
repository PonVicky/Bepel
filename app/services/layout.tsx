import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Bepel's services: custom web & app development (Next.js / React), e-commerce storefronts, and SEO & search growth.",
  alternates: {
    canonical: "https://bepel.in/services",
  },
  openGraph: {
    type: "website",
    url: "https://bepel.in/services",
    title: "Services — Bepel",
    description:
      "Explore Bepel's services: custom web & app development (Next.js / React), e-commerce storefronts, and SEO & search growth.",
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
    title: "Services — Bepel",
    description:
      "Explore Bepel's services: custom web & app development (Next.js / React), e-commerce storefronts, and SEO & search growth.",
    images: ["/og.png"],
  },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
