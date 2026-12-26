export interface ServiceItem {
  number: string;
  category: string;
  name: string;
  description: string;
  image: string;
}

export interface WebsiteItem {
  number: string;
  category: string;
  name: string;
  description: string;
  url: string;
  image?: string;
  productHref?: string;
}

export const FEATURED_SERVICE: ServiceItem = {
  number: "01",
  category: "NEXT.JS · REACT",
  name: "Custom Web & App Development",
  description:
    "Fast, scalable web applications and marketing websites engineered with Next.js, React, and TypeScript.",
  image: "/images/service_images/WEBSITEimg.png",
};

export const SECONDARY_SERVICES: ServiceItem[] = [
  {
    number: "02",
    category: "STOREFRONTS · CHECKOUT",
    name: "E-commerce Development",
    description:
      "Conversion-focused online storefronts with seamless product discovery, cart flows, and checkout integration.",
    image: "/images/service_images/E-Commerece.png",
  },
  {
    number: "03",
    category: "TECHNICAL SEO · VITALS",
    name: "SEO & Search Growth",
    description:
      "Technical SEO, structured data, metadata architecture, and Core Web Vitals optimization built to rank.",
    image: "/images/service_images/SEOimg.png",
  },
];

export const FEATURED_WEBSITES: WebsiteItem[] = [
  {
    number: "01",
    category: "AI RECRUITING · BEPEL",
    name: "Spotted AI – Human-Guided AI Recruiting Platform",
    description:
      "An AI-powered, human-guided recruiting platform built under Bepel to streamline candidate discovery, screening, and hiring workflows.",
    url: "https://spotted-v1.vercel.app/",
    image: "/images/AIHiring/AIHiring.png_644e347c.png",
  },
  {
    number: "02",
    category: "E-COMMERCE & CATALOG · BEPEL",
    name: "Power Kitchen Equipments",
    description:
      "A product catalog and quote-driven website for a Madurai commercial kitchen equipment manufacturer specializing in SS 304 display counters, fast food stalls, and turnkey setups.",
    url: "https://powerkitchen.bepel.in/",
    image: "/images/websites/powerkitchen.png",
  },
  {
    number: "03",
    category: "FITNESS & WELLNESS · BEPEL",
    name: "Quaraa'z Fitness & Yoga",
    description:
      "A high-conversion landing website for a unisex gym and yoga studio in Madurai featuring program showcases, batch timings, and WhatsApp lead capture.",
    url: "https://quaraazfitness.bepel.in/",
    image: "/images/websites/quaraazfitness-web.png",
  },
  {
    number: "04",
    category: "MINDFULNESS APP · BEPEL",
    name: "ManifestDaily",
    description:
      "A calm early-access waitlist landing page for a daily affirmations, focus, and future-self letter app built under Bepel.",
    url: "https://manifestdaily.bepel.in/",
    image: "/images/websites/manifestdaily-web.png",
    productHref: "/products/manifestdaily",
  },
];
