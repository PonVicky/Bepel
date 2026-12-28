import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/NavBar";
import Breadcrumb from "@/components/Breadcrumb";
import Footer from "@/components/landing/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Bepel (https://bepel.in) — what personal data we collect, how we use it, and your rights under India's DPDP Act, 2023.",
  alternates: {
    canonical: "https://bepel.in/privacy",
  },
  openGraph: {
    type: "website",
    url: "https://bepel.in/privacy",
    title: "Privacy Policy — Bepel",
    description:
      "How Bepel collects, uses, and protects your contact and inquiry data under India's DPDP Act, 2023.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Bepel Privacy Policy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy — Bepel",
    description:
      "How Bepel collects, uses, and protects your contact and inquiry data under India's DPDP Act, 2023.",
    images: ["/og.png"],
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-canvas-white text-deep-graphite flex flex-col">
      <Navbar />

      <main
        id="main-content"
        className="flex-1 pt-20 md:pt-28 pb-24 md:pb-32 px-6 w-full max-w-[1440px] mx-auto"
      >
        <article className="max-w-3xl">
          <Breadcrumb
            items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
            className="mb-4 md:mb-5"
          />
          <div className="text-[12px] font-mono font-medium tracking-[0.25em] uppercase text-deep-graphite/60 mb-3">
            LEGAL · LAST UPDATED: DECEMBER 27, 2026
          </div>
          <h1 className="text-[44px] sm:text-[64px] md:text-[78px] font-aftenscreen font-black leading-[0.9] tracking-tighter text-deep-graphite uppercase">
            PRIVACY POLICY
          </h1>
          <p className="text-[16px] md:text-[17px] text-deep-graphite/75 leading-relaxed mt-6">
            Bepel (&ldquo;we&rdquo;, &ldquo;our&rdquo; or &ldquo;us&rdquo;)
            operates{" "}
            <Link
              href="https://bepel.in"
              className="underline underline-offset-4 text-deep-graphite"
            >
              https://bepel.in
            </Link>{" "}
            out of Madurai, Tamil Nadu, India. This Privacy Policy sets out what
            personal data we will collect from you when you visit our website or
            when you contact us for web development, e-commerce or SEO services,
            how we will use that data and the rights you have in respect of your
            data under applicable Indian law, including the Digital Personal Data
            Protection (DPDP) Act, 2023.
          </p>

          <div className="mt-12 space-y-10 text-[15px] md:text-[16px] text-deep-graphite/75 leading-relaxed">
            <section>
              <h2 className="text-[22px] md:text-[26px] font-aftenscreen font-bold text-deep-graphite mb-3">
                1. Information We Collect
              </h2>
              <p className="mb-3">
                We only collect personal data that you voluntarily provide to us
                or that is technically required to serve the website:
              </p>
              <ul className="list-disc pl-5 space-y-2.5">
                <li>
                  <strong className="text-deep-graphite font-semibold">
                    Contact &amp; Enquiry Information:
                  </strong>{" "}
                  Your name, email address, phone number, company name and
                  project details when you get in touch with us via our contact
                  form, email us or via WhatsApp/phone.
                </li>
                <li>
                  <strong className="text-deep-graphite font-semibold">
                    Basic Technical Logs:
                  </strong>{" "}
                  standard server and hosting logs (IP address, browser type,
                  timestamps of page request etc.) generated automatically by
                  our hosting provider as part of the normal operation of the
                  site and to keep it secure.
                </li>
              </ul>
              <p className="mt-3">
                We don&rsquo;t sell, rent or trade your personal data to any
                third parties.
              </p>
            </section>

            <section>
              <h2 className="text-[22px] md:text-[26px] font-aftenscreen font-bold text-deep-graphite mb-3">
                2. How We Use Your Information
              </h2>
              <p className="mb-3">
                We use the personal data we collect strictly to:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  Respond to queries, put together project quotes and get on
                  with the business of communicating about the services that
                  have been requested.
                </li>
                <li>
                  Deliver, maintain and improve our websites and digital
                  services.
                </li>
                <li>Meet legal, accounting and regulatory obligations.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-[22px] md:text-[26px] font-aftenscreen font-bold text-deep-graphite mb-3">
                3. Third-Party Services &amp; Links
              </h2>
              <p>
                Our site is hosted on third party infrastructure providers who
                in turn process our basic technical logs on our behalf under
                reasonable security arrangements. Our site also contains links
                to external websites (client projects, app stores, social
                profiles etc). We are not in any way responsible for the privacy
                practices of those third party sites.
              </p>
            </section>

            <section>
              <h2 className="text-[22px] md:text-[26px] font-aftenscreen font-bold text-deep-graphite mb-3">
                4. Data Retention &amp; Security
              </h2>
              <p>
                We only hold inquiry and client contact information for as long
                as is necessary to carry out the purpose for which it was
                collected, to manage the ongoing client relationship or to
                comply with any applicable legal requirement. We apply
                appropriate technical and organisational measures to ensure that
                personal data is protected against unauthorised access or
                disclosure.
              </p>
            </section>

            <section>
              <h2 className="text-[22px] md:text-[26px] font-aftenscreen font-bold text-deep-graphite mb-3">
                5. Your Rights
              </h2>
              <p className="mb-3">
                In line with India&rsquo;s DPDP framework, you have the right
                to:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  Ask for a summary of the personal data which we hold about you
                  and how it is used.
                </li>
                <li>
                  Request that inaccurate or incomplete personal data be
                  corrected or updated.
                </li>
                <li>
                  Request erasure of your personal data when it is no longer
                  required for the purpose for which it was collected.
                </li>
                <li>
                  You can at any time withdraw your consent to our processing of
                  your contact data.
                </li>
              </ul>
              <p className="mt-3">
                To exercise any of these rights please email us at{" "}
                <a
                  href="mailto:bepelofficial@gmail.com"
                  className="underline underline-offset-4 text-deep-graphite"
                >
                  bepelofficial@gmail.com
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className="text-[22px] md:text-[26px] font-aftenscreen font-bold text-deep-graphite mb-3">
                6. Children&rsquo;s Privacy
              </h2>
              <p>
                Our website and services are for business owners and adults. We
                do not knowingly collect any personal data from anyone under 18.
              </p>
            </section>

            <section>
              <h2 className="text-[22px] md:text-[26px] font-aftenscreen font-bold text-deep-graphite mb-3">
                7. Changes to This Policy
              </h2>
              <p>
                We may amend this Privacy Policy from time to time. Any such
                amendments will be posted on this page with a new &ldquo;Last
                Updated&rdquo; date.
              </p>
            </section>

            <section>
              <h2 className="text-[22px] md:text-[26px] font-aftenscreen font-bold text-deep-graphite mb-3">
                8. Contact &amp; Grievance Officer
              </h2>
              <p className="mb-3">
                If you have any questions, concerns, or data requests regarding
                this Privacy Policy, please contact:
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
