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
    url: "https://www.getspotted.live/",
    image: "/images/AIHiring/AIHiring.png_644e347c.png",
  },
  {
    number: "02",
    category: "WEBSITE · BEPEL",
    name: "Portfolio",
    description:
      "A clean, responsive portfolio website crafted under Bepel with modern layout, smooth interactions, and fast performance.",
    url: "https://benevolent-pavlova-0db68b.netlify.app/",
  },
];
