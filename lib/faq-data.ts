export interface FaqItem {
  number: string;
  category: "Services" | "Pricing & Process" | "SEO & Tech";
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    number: "01",
    category: "Services",
    question: "What services does Bepel offer?",
    answer:
      "Bepel specializes in three core services: custom web and app development using Next.js, React, and TypeScript; conversion-focused e-commerce storefronts; and technical SEO with Core Web Vitals optimization.",
  },
  {
    number: "02",
    category: "Services",
    question: "Where is Bepel based, and do you work outside Madurai?",
    answer:
      "Bepel is based in Madurai, Tamil Nadu, India, and collaborates with businesses both locally in Madurai/across India and remotely with founders worldwide.",
  },
  {
    number: "03",
    category: "Pricing & Process",
    question: "How much does a business website or e-commerce store cost?",
    answer:
      "In Madurai and Tamil Nadu, static business websites typically range from ₹10k to ₹25k, custom dynamic Next.js/React web apps range from ₹25k to ₹60k, and full e-commerce storefronts start around ₹40k up to ₹1.2L depending on catalog and payment complexity. Ongoing domain renewal is typically ₹800–₹1,200/year plus hosting.",
  },
  {
    number: "04",
    category: "Pricing & Process",
    question: "How long does it take to launch a website?",
    answer:
      "A clean static business website typically takes 1 to 2 weeks, while a custom dynamic web app or e-commerce store takes 3 to 6 weeks depending on catalog size and payment integrations.",
  },
  {
    number: "05",
    category: "SEO & Tech",
    question: "What tech stack do you build websites with?",
    answer:
      "We primarily engineer web applications and marketing sites using Next.js, React, TypeScript, and Tailwind CSS — delivering fast page loads, clean maintainability, and strong SEO foundations instead of bloated templates.",
  },
  {
    number: "06",
    category: "SEO & Tech",
    question: "Is technical SEO included in your web development projects?",
    answer:
      "Yes. Every website we build includes clean semantic HTML, mobile responsiveness, metadata architecture, canonical URLs, XML sitemaps, structured data (JSON-LD), and Core Web Vitals optimization.",
  },
  {
    number: "07",
    category: "Pricing & Process",
    question: "Do I own the domain, website, and source code?",
    answer:
      "Yes. You retain full ownership of your domain, hosting accounts, and project deliverables without lock-in.",
  },
  {
    number: "08",
    category: "Services",
    question: "Do you provide ongoing support and updates after launch?",
    answer:
      "Yes. Beyond initial launch, we offer ongoing maintenance, feature iterations, performance tuning, and technical SEO improvements to keep your site growing.",
  },
];
