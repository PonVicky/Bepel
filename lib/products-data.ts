export interface ProductItem {
  slug: string;
  number: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  status: string;
  href: string;
  image: string;
  imageFit?: "cover" | "contain";
  liveUrl?: string;
  appStoreUrl?: string;
  playStoreUrl?: string;
}

export const PRODUCTS: ProductItem[] = [
    {
    slug: "manifestdaily",
    number: "01",
    name: "ManifestDaily",
    tagline: "Daily Affirmations, Focus & Future-Self Letters",
    description:
      "A calm daily ritual app for iOS and Android featuring grounded affirmations, focus sessions, and sealed letters to who you are becoming.",
    category: "Mindfulness App · iOS & Android",
    status: "LIVE",
    href: "/products/manifestdaily",
    image: "/images/websites/manifestdaily-web.webp",
    imageFit: "cover",
    liveUrl: "https://manifestdaily.bepel.in/",
    appStoreUrl: "https://apps.apple.com/in/app/manifestdaily-affirmations/id6780954528",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.bepel.manifestdaily&hl=en_IN",
  },
  {
    slug: "stroky",
    number: "02",
    name: "Stroky",
    tagline: "Minimal Typing Web App",
    description:
      "Improve speed, accuracy, and focus through an immersive typing experience engineered with Next.js and TypeScript.",
    category: "Typing Platform · Web App",
    status: "LIVE",
    href: "/products/stroky",
    image: "/images/products/stroky/strokyDp.png",
    imageFit: "cover",
    liveUrl: "https://stroky.vercel.app/",
  },

];
