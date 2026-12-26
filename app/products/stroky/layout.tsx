import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Stroky — Minimal Typing Web App",
  description:
    "Stroky is a minimal typing platform built by Bepel, focused on speed, rhythm, and consistency with real-time WPM and accuracy tracking.",
  alternates: {
    canonical: "https://bepel.in/products/stroky",
  },
  openGraph: {
    type: "website",
    url: "https://bepel.in/products/stroky",
    title: "Stroky — Typing Platform by Bepel",
    description:
      "Stroky is a minimal typing platform focused on speed, rhythm, and consistency. Practice typing tests with real-time WPM and accuracy tracking.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Stroky Typing Platform by Bepel",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Stroky — Typing Platform by Bepel",
    description:
      "Stroky is a minimal typing platform focused on speed, rhythm, and consistency. Practice typing tests with real-time WPM and accuracy tracking.",
    images: ["/og.png"],
  },
};

export default function StrokyLayout({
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
            "@graph": [
              {
                "@type": "SoftwareApplication",
                name: "Stroky",
                description:
                  "A minimal typing platform focused on speed, rhythm, and consistency.",
                url: "https://bepel.in/products/stroky",
                applicationCategory: "UtilitiesApplication",
                operatingSystem: "Web",
                author: { "@id": "https://bepel.in/#organization" },
                offers: {
                  "@type": "Offer",
                  price: "0",
                  priceCurrency: "USD",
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
                    name: "Products",
                    item: "https://bepel.in/products",
                  },
                  {
                    "@type": "ListItem",
                    position: 3,
                    name: "Stroky",
                    item: "https://bepel.in/products/stroky",
                  },
                ],
              },
            ],
          }),
        }}
      />
      {children}
    </>
  );
}
