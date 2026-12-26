import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import MotionProvider from "@/components/MotionProvider";
import WhatsAppButton from "@/components/WhatsAppButton";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  metadataBase: new URL("https://bepel.in"),

  title: {
    default: "Bepel — Web Development, E-Commerce & SEO Team in Madurai",
    template: "%s | Bepel",
  },

  description:
    "Bepel is a collaborative digital team in Madurai specializing in custom web & app development (Next.js / React), e-commerce storefronts, and technical SEO.",

  keywords: [
    "Bepel",
    "bepel.in",
    "web development Madurai",
    "web development team India",
    "Next.js development",
    "React web apps",
    "e-commerce development",
    "technical SEO services",
    "Core Web Vitals optimization",
    "custom web applications",
  ],

  alternates: {
    canonical: "https://bepel.in",
  },

  openGraph: {
    type: "website",
    url: "https://bepel.in",
    siteName: "Bepel",
    title: "Bepel — Web Development, E-Commerce & SEO Team in Madurai",
    description:
      "We build custom Next.js web applications, conversion-focused e-commerce storefronts, and technical SEO strategies for growing businesses.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Bepel — Web Development, E-Commerce & SEO Team in Madurai",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Bepel — Web Development, E-Commerce & SEO Team in Madurai",
    description:
      "We build custom Next.js web applications, conversion-focused e-commerce storefronts, and technical SEO strategies for growing businesses.",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:bg-deep-graphite focus:text-canvas-white focus:px-4 focus:py-2 focus:rounded-full focus:text-xs focus:font-mono focus:font-bold focus:uppercase focus:tracking-widest"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": ["Organization", "ProfessionalService", "LocalBusiness"],
                  "@id": "https://bepel.in/#organization",
                  name: "Bepel",
                  url: "https://bepel.in",
                  logo: "https://bepel.in/favicon.svg",
                  image: "https://bepel.in/og.png",
                  description:
                    "Collaborative digital team in Madurai offering custom web & app development (Next.js / React), e-commerce storefronts, and technical SEO.",
                  email: "bepelofficial@gmail.com",
                  telephone: "+91-91596-44947",
                  sameAs: ["https://www.instagram.com/bepel.tech/"],
                  foundingLocation: "Madurai, India",
                  address: {
                    "@type": "PostalAddress",
                    addressLocality: "Madurai",
                    addressRegion: "Tamil Nadu",
                    addressCountry: "IN",
                  },
                  areaServed: ["Madurai", "India", "Worldwide"],
                  knowsAbout: [
                    "Next.js",
                    "React",
                    "TypeScript",
                    "E-Commerce Development",
                    "Technical SEO",
                    "Core Web Vitals",
                  ],
                  contactPoint: {
                    "@type": "ContactPoint",
                    contactType: "sales",
                    email: "bepelofficial@gmail.com",
                    telephone: "+91-91596-44947",
                    availableLanguage: ["English", "Tamil"],
                  },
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

        <MotionProvider>
          {children}
          <WhatsAppButton />
        </MotionProvider>
      </body>
    </html>
  );
}
