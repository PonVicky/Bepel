import type { Metadata } from "next";
import { Syne, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["700", "800"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["500", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bepel.in"),

  title: {
    default: "Bepel — Web Development, E-commerce & SEO Studio",
    template: "%s | Bepel",
  },

  description:
    "Bepel is an independent digital service studio specializing in custom web & app development (Next.js / React), e-commerce storefronts, and technical SEO.",

  keywords: [
    "Bepel",
    "bepel.in",
    "web development studio",
    "Next.js development",
    "React web apps",
    "e-commerce development",
    "technical SEO",
    "SEO services",
    "custom web applications",
    "Stroky",
  ],

  alternates: {
    canonical: "https://bepel.in",
  },

  openGraph: {
    type: "website",
    url: "https://bepel.in",
    siteName: "Bepel",
    title: "Bepel — Web Development, E-commerce & SEO Studio",
    description:
      "We build custom web & mobile apps, high-converting e-commerce stores, and technical SEO strategies for growing businesses.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Bepel — Web Development, E-commerce & SEO Studio",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Bepel — Web Development, E-commerce & SEO Studio",
    description:
      "We build custom web & mobile apps, high-converting e-commerce stores, and technical SEO strategies for growing businesses.",
    images: ["/og.png"],
  },

  icons: {
    icon: "/favicon.svg",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FFFDF5] text-black selection:bg-[#FF00FF] selection:text-[#FFFF00]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://bepel.in/#organization",
                  name: "Bepel",
                  url: "https://bepel.in",
                  logo: "https://bepel.in/favicon.svg",
                  description:
                    "Independent digital service studio offering custom web & app development (Next.js / React), e-commerce storefronts, and technical SEO.",
                  foundingLocation: "Madurai, India",
                },
                {
                  "@type": "WebSite",
                  "@id": "https://bepel.in/#website",
                  name: "Bepel",
                  url: "https://bepel.in",
                  publisher: { "@id": "https://bepel.in/#organization" },
                },
              ],
            }),
          }}
        />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
