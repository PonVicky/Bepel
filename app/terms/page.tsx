import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/NavBar";
import Breadcrumb from "@/components/Breadcrumb";
import Footer from "@/components/landing/Footer";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms & Conditions governing the use of Bepel (https://bepel.in), client service engagements, intellectual property, and jurisdiction in Madurai, Tamil Nadu.",
  alternates: {
    canonical: "https://bepel.in/terms",
  },
  openGraph: {
    type: "website",
    url: "https://bepel.in/terms",
    title: "Terms & Conditions — Bepel",
    description:
      "Terms & Conditions for using https://bepel.in and engaging Bepel for web development, e-commerce, and SEO services.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Bepel Terms & Conditions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms & Conditions — Bepel",
    description:
      "Terms & Conditions for using https://bepel.in and engaging Bepel for web development, e-commerce, and SEO services.",
    images: ["/og.png"],
  },
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-canvas-white text-deep-graphite flex flex-col">
      <Navbar />

      <main
        id="main-content"
        className="flex-1 pt-20 md:pt-28 pb-24 md:pb-32 px-6 w-full max-w-[1440px] mx-auto"
      >
        <article className="max-w-3xl">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Terms & Conditions" },
            ]}
            className="mb-4 md:mb-5"
          />
          <div className="text-[12px] font-mono font-medium tracking-[0.25em] uppercase text-deep-graphite/60 mb-3">
            LEGAL · LAST UPDATED: DECEMBER 27, 2026
          </div>
          <h1 className="text-[44px] sm:text-[64px] md:text-[78px] font-aftenscreen font-black leading-[0.9] tracking-tighter text-deep-graphite uppercase">
            TERMS &amp; CONDITIONS
          </h1>
          <p className="text-[16px] md:text-[17px] text-deep-graphite/75 leading-relaxed mt-6">
            Welcome to{" "}
            <Link
              href="https://bepel.in"
              className="underline underline-offset-4 text-deep-graphite"
            >
              https://bepel.in
            </Link>
            . By accessing or using this website you agree to be bound by these
            Terms &amp; Conditions. If you do not agree with any of the terms
            please do not use our website.
          </p>

          <div className="mt-12 space-y-10 text-[15px] md:text-[16px] text-deep-graphite/75 leading-relaxed">
            <section>
              <h2 className="text-[22px] md:text-[26px] font-aftenscreen font-bold text-deep-graphite mb-3">
                1. About This Website
              </h2>
              <p>
                This site is all about Bepel, our web development, e-commerce
                and SEO services, our in-house products and how to get in touch
                with us. All the information on this site (including the blog
                guides, pricing estimates and timelines) is for general
                information purposes only and is not in any way a binding
                commercial offer.
              </p>
            </section>

            <section>
              <h2 className="text-[22px] md:text-[26px] font-aftenscreen font-bold text-deep-graphite mb-3">
                2. Client Projects &amp; Separate Agreements
              </h2>
              <p>
                All client engagements (scope, deliverables, exact pricing,
                payment schedule, revisions, timescales and source code ownership)
                are subject to a separate written quotation, proposal or service
                agreement between Bepel and the client.
              </p>
            </section>

            <section>
              <h2 className="text-[22px] md:text-[26px] font-aftenscreen font-bold text-deep-graphite mb-3">
                3. Intellectual Property
              </h2>
              <p>
                Unless otherwise stated, all content on{" "}
                <Link
                  href="https://bepel.in"
                  className="underline underline-offset-4 text-deep-graphite"
                >
                  https://bepel.in
                </Link>{" "}
                (including text, graphics, logos, branding, blog posts, layout
                and code) is the property of Bepel and is protected by
                applicable intellectual property rights. You may view and share
                links to our pages for your own personal or business purposes
                only. You may not copy, republish, scrape or resell any of the
                content on our website without our prior written permission.
                Client work displayed on the site remains the client&rsquo;s
                where agreed.
              </p>
            </section>

            <section>
              <h2 className="text-[22px] md:text-[26px] font-aftenscreen font-bold text-deep-graphite mb-3">
                4. Acceptable Use
              </h2>
              <p className="mb-3">
                You agree not to use this website in any way that:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  Violates any and all applicable Indian or international law.
                </li>
                <li>
                  Attempts to gain unauthorised access to our site, forms, APIs
                  or our hosting infrastructure.
                </li>
                <li>
                  Introduces malware, spam or automated abuse via our contact
                  forms.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-[22px] md:text-[26px] font-aftenscreen font-bold text-deep-graphite mb-3">
                5. In-House Products
              </h2>
              <p>
                Separate in-house products listed on our site (e.g.
                ManifestDaily) may have their own dedicated privacy policies and
                terms of service which will be hosted on their individual pages
                or subdomains. The product specific terms will of course govern
                your use of those apps.
              </p>
            </section>

            <section>
              <h2 className="text-[22px] md:text-[26px] font-aftenscreen font-bold text-deep-graphite mb-3">
                6. Disclaimer &amp; Limitation of Liability
              </h2>
              <p>
                We endeavour to keep all the information on{" "}
                <Link
                  href="https://bepel.in"
                  className="underline underline-offset-4 text-deep-graphite"
                >
                  https://bepel.in
                </Link>{" "}
                as accurate and up to date as possible, but the site is provided
                &ldquo;as is&rdquo; without any warranties of any kind (express or
                implied). To the fullest extent permitted by law Bepel shall be
                under no liability for any indirect, incidental or consequential
                damages arising out of your use of, or your inability to use,
                this site or any third party sites linked from it.
              </p>
            </section>

            <section>
              <h2 className="text-[22px] md:text-[26px] font-aftenscreen font-bold text-deep-graphite mb-3">
                7. Governing Law &amp; Jurisdiction
              </h2>
              <p>
                These Terms &amp; Conditions are governed by the laws of India.
                Any dispute arising out of or in connection with the use of this
                website shall be subject to the exclusive jurisdiction of the
                courts at Madurai, Tamil Nadu.
              </p>
            </section>

            <section>
              <h2 className="text-[22px] md:text-[26px] font-aftenscreen font-bold text-deep-graphite mb-3">
                8. Changes to These Terms
              </h2>
              <p>
                We may at any time amend these Terms &amp; Conditions by posting
                the revised version on this page with a new &ldquo;Last
                Updated&rdquo; date. Your continued use of the website following
                the posting of any changes shall be deemed to be your acceptance
                of those changes.
              </p>
            </section>

            <section>
              <h2 className="text-[22px] md:text-[26px] font-aftenscreen font-bold text-deep-graphite mb-3">
                9. Contact Us
              </h2>
              <p className="mb-3">
                For any questions regarding these Terms &amp; Conditions,
                contact us at:
              </p>
              <ul className="space-y-1.5 text-deep-graphite">
                <li className="font-semibold">
                  Bepel — Madurai, Tamil Nadu, India
                </li>
                <li>
                  Email:{" "}
                  <a
                    href="mailto:bepelofficial@gmail.com"
                    className="underline underline-offset-4"
                  >
                    bepelofficial@gmail.com
                  </a>
                </li>
                <li>
                  Phone:{" "}
                  <a
                    href="tel:+919159644947"
                    className="underline underline-offset-4"
                  >
                    +91 91596 44947
                  </a>
                </li>
              </ul>
            </section>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
