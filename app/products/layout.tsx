import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore independent software products built by Bepel — including Stroky, a minimal typing platform, and ManifestDaily, a calm affirmations and focus app for iOS and Android.",
  alternates: {
    canonical: "https://bepel.in/products",
  },
  openGraph: {
    type: "website",
    url: "https://bepel.in/products",
    title: "Products — Bepel",
    description:
      "Explore independent software products built by Bepel — including Stroky and ManifestDaily.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Bepel Products",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Products — Bepel",
    description:
      "Explore independent software products built by Bepel — including Stroky and ManifestDaily.",
    images: ["/og.png"],
  },
};

export default function ProductsLayout({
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
            "@type": "CollectionPage",
            name: "Bepel Products",
            description:
              "Independent software products built by Bepel, including Stroky and ManifestDaily.",
            url: "https://bepel.in/products",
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
