import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ManifestDaily — Daily Affirmations, Focus & Vault App",
  description:
    "ManifestDaily is a calm mindfulness mobile app built by Bepel for iOS and Android — featuring daily affirmations, focus sessions, and sealed letters to your future self.",
  alternates: {
    canonical: "https://bepel.in/products/manifestdaily",
  },
  openGraph: {
    type: "website",
    url: "https://bepel.in/products/manifestdaily",
    title: "ManifestDaily — Affirmations & Focus App by Bepel",
    description:
      "Daily affirmations, calm focus sessions, and sealed letters to who you are becoming. Available on iOS and Android.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "ManifestDaily by Bepel",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ManifestDaily — Affirmations & Focus App by Bepel",
    description:
      "Daily affirmations, calm focus sessions, and sealed letters to who you are becoming. Available on iOS and Android.",
    images: ["/og.png"],
  },
};

export default function ManifestDailyLayout({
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
                name: "ManifestDaily",
                description:
                  "A calm mindfulness app with daily affirmations, focus sessions, and sealed letters to your future self.",
                url: "https://bepel.in/products/manifestdaily",
                applicationCategory: "LifestyleApplication",
                operatingSystem: "iOS, Android",
                downloadUrl: [
                  "https://apps.apple.com/in/app/manifestdaily-affirmations/id6780954528",
                  "https://play.google.com/store/apps/details?id=com.bepel.manifestdaily&hl=en_IN",
                ],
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
                    name: "ManifestDaily",
                    item: "https://bepel.in/products/manifestdaily",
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
