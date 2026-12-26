import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Stroky Case Study — Typing Platform",
  description:
    "Case study for Stroky — a minimal typing web application engineered with Next.js and TypeScript, focused on speed, rhythm, and consistency.",
  alternates: {
    canonical: "https://bepel.in/work/stroky",
  },
  openGraph: {
    type: "website",
    url: "https://bepel.in/work/stroky",
    title: "Stroky Case Study — Bepel",
    description:
      "Case study for Stroky — a minimal typing web application engineered with Next.js and TypeScript, focused on speed, rhythm, and consistency.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Stroky Case Study by Bepel",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Stroky Case Study — Bepel",
    description:
      "Case study for Stroky — a minimal typing web application engineered with Next.js and TypeScript, focused on speed, rhythm, and consistency.",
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
            "@type": "CreativeWork",
            name: "Stroky Case Study",
            description:
              "A minimal typing platform focused on speed, rhythm, and consistency.",
            url: "https://bepel.in/work/stroky",
            creator: {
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
