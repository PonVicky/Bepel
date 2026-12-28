export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogFaq {
  question: string;
  answer: string;
}

export interface BlogPost {
  slug: string;
  number: string;
  seoTitle: string;
  title: string;
  description: string;
  category: string;
  publishedAt: string;
  publishedLabel: string;
  author: string;
  readTime: string;
  coverImage: string;
  coverAlt: string;
  keywords: string[];
  keyTakeaways?: string[];
  sections: BlogSection[];
  faqs?: BlogFaq[];
  ctaText?: {
    prefix: string;
    servicesLabel: string;
    middle: string;
    contactLabel: string;
    suffix: string;
  };
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "website-cost-madurai",
    number: "01",
    seoTitle: "How much does a business website cost in Madurai? (2026)",
    title: "How much does a business website cost in Madurai? (2026 Guide)",
    description:
      "A no nonsense look at the cost of static, dynamic and e-commerce websites in Madurai for 2026. What drives the price, the hidden costs to watch out for and how you go about selecting the right one.",
    category: "PRICING & PLANNING",
    publishedAt: "2026-12-26",
    publishedLabel: "26 Dec 2026",
    author: "Bepel Team",
    readTime: "5 min read",
    coverImage: "/images/service_images/website-dev.webp",
    coverAlt: "Clean modern workspace representing custom web engineering and transparent website pricing",
    keywords: [
      "business website cost Madurai",
      "website development cost in Madurai",
      "static dynamic ecommerce website price Madurai",
      "web development pricing Tamil Nadu 2026",
    ],
    sections: [
      {
        heading: "Understanding Website Quotes in Madurai",
        paragraphs: [
          "If you're a business person in Madurai looking to go online you've probably seen the website quote spam. There are freelancers out there who will quote you a site for Rs.5000 and then there are agencies who will quote you Rs.1,00,000 and up.",
          "The price is pretty much entirely determined by what the site actually has to do, how quickly it loads and whether it's built to be Google friendly. Here's a simple breakdown of what business website costs are in Madurai and across Tamil Nadu in 2026.",
        ],
      },
      {
        heading: "Typical Website Pricing in Madurai",
        paragraphs: [
          "A static or basic business website is generally the right choice for a local shop, a clinic, a consultant or an industrial supplier. These come in at a price of between ₹10k and ₹25k and will typically have 3-5 custom pages, mobile responsive design, a WhatsApp or contact form and a basic level of SEO.",
          "A dynamic website or custom web app is ideal for gyms, agencies and service brands that are going to be regularly updating their site, have user dashboards or need some custom workflows. The price point for this tier is approximately ₹ 25k to ₹ 60k and this will generally include an admin panel/cms, a faster Next.js or React build, technical SEO and analytics tracking.",
          "An e-commerce store front is what you'd have for a retail store or a D2C brand selling products online. They generally start at around Rs. 40k and can go up to Rs. 1.2l or so depending on the complexity. They'll have the full product catalog, shopping cart, checkout, UPI and card gateways (Razorpay etc.) and order management.",
          "Remember that your ongoing costs (your domain name which is typically somewhere between ₹800 and ₹1200 a year and your hosting) will vary depending on your traffic and the platform you choose.",
        ],
      },
      {
        heading: "What actually changes the price?",
        paragraphs: [
          "Custom code versus ready-made templates? The ready-made template site is cheaper to build initially but will typically be very slow to load and will look just like every other site in your category. A custom built site using modern stacks (Next.js, React, TypeScript etc) takes a lot more engineering effort but will load a lot quicker on mobile data and will generally perform better in Google rankings.",
          "Technical SEO and speed optimisation: if a website is completely invisible then it's just an online brochure. Good technical SEO (structured data, compressed WebP images, clean heading structure, sitemap etc) takes a bit of extra setup but that's what turns a website into a reliable source of calls and leads.",
          "Features and integrations: Adding in online payments, WhatsApp automation, a booking calendar, a custom inventory dashboard etc will of course take it from being a basic brochure site to a full fledged web app or e-commerce site.",
        ],
      },
      {
        heading: "Hidden Costs to Watch Out For",
        paragraphs: [
          "Before you sign off on any quote ask whether you're going to own the domain and source code and that the domain is actually registered in your business name. Find out whether mobile optimisation and basic SEO are included as a matter of course (the vast majority of local Madurai searches are going to be on mobile) and don't treat that as an optional extra. And then you need to find out what happens post launch so you know whether minor edits, SSL certs etc will all come with a surprise monthly fee.",
        ],
      },
    ],
    faqs: [
      {
        question: "How long does it take to build a business website?",
        answer:
          "A clean static business site will take 1 to 2 weeks. A custom dynamic site or an e-commerce store will take 3 to 6 weeks (this will vary depending on the size of your product catalogue and the complexity of your payment setup).",
      },
      {
        question:
          "Do we need an e-commerce site if we're already selling on WhatsApp and Instagram?",
        answer:
          "If you're only getting a handful of orders a day then a fast business website with direct WhatsApp buttons is absolutely perfect. Once you've got a few dozen products or you want people to be able to pay via UPI and cards without having to go through the manual chat, an e-commerce store is going to save you hours every week.",
      },
    ],
    ctaText: {
      prefix:
        "Ready to build a fast, search-ready website for your business in Madurai? Take a look at our ",
      servicesLabel: "Web Development, E-Commerce & SEO Services",
      middle: " or ",
      contactLabel: "get in touch with Bepel",
      suffix: " for a full, up-front quote.",
    },
  },
  {
    slug: "nextjs-vs-wordpress",
    number: "02",
    seoTitle: "Custom Next.js Website vs. WordPress: Which Is Better?",
    title: "Custom Next.js Website vs WordPress: Which should your business choose?",
    description:
      "Custom Next.js websites versus WordPress for small businesses and e-commerce brands—speed, SEO, security and long term cost.",
    category: "ARCHITECTURE GUIDE",
    publishedAt: "2026-12-26",
    publishedLabel: "26 Dec 2026",
    author: "Bepel Team",
    readTime: "5 min read",
    coverImage: "/images/service_images/ecommerce.webp",
    coverAlt: "Modern storefront interface engineered with Next.js",
    keywords: [
      "Next.js vs WordPress",
      "custom website vs WordPress",
      "Next.js small business SEO",
      "WordPress speed vs Next.js",
    ],
    sections: [
      {
        heading: "Choosing Between WordPress and Custom Next.js",
        paragraphs: [
          "When you're building a website you're going to face one big decision almost invariably: do you go with WordPress or do you build a custom website using modern technology (Next.js and React etc)?",
          "Neither option is in any way bad. They're just built for different stages of the business. Here's how they actually compare in terms of speed, SEO, maintenance and long term value.",
        ],
      },
      {
        heading: "How They Compare Day to Day",
        paragraphs: [
          "When it comes to page speed and Core Web Vitals, WordPress tends to get slower over time as you accumulate more and more plugins, whereas a custom Next.js or React site is built from the ground up for near-instant page load times and efficient image delivery. On the security front, WordPress is reliant on a massive plugin ecosystem which is riddled with vulnerabilities and requires constant patching, whereas Next.js has a very small attack surface with a lot fewer moving parts.",
          "For SEO control WordPress is pretty much reliant on third party plugins (Yoast and RankMath are the usual suspects) whereas Next.js gives you complete control over your metadata, sitemaps and JSON-LD schema. WordPress does have the advantage in terms of out of the box content editing with its own admin dashboard, Next.js is just as easy to use when you've got a lightweight headless CMS in place. In terms of cost, WordPress is generally the cheaper option up front with all the ready made themes, Next.js is a bit more expensive to set up initially but tends to have far fewer maintenance issues down the line.",
        ],
      },
      {
        heading: "When WordPress Makes Sense",
        paragraphs: [
          "If you've got a content heavy blog where a number of non-technical editors are writing articles every day and you want to get going quickly on a very tight budget using a pre-made theme then WordPress is still a viable option.",
        ],
      },
      {
        heading: "When a Custom Next.js Website Wins",
        paragraphs: [
          "For growing businesses, e-commerce brands and local service businesses who want to stand out and get ranked on Google, a custom Next.js site has three very clear benefits.",
          "First, they offer much better speed on Indian mobile networks. Heavy page-builder themes load tons of unused code, whereas a custom Next.js build serves optimized, compressed images and clean HTML so visitors don't bounce before your page even loads.",
          "Secondly you get cleaner technical SEO and AI search visibility. With Next.js the structured data, canonical tags and llms.txt files are all baked into the codebase rather than being bolted on with various paid plugins.",
          "Thirdly you avoid plugin breakage. You don't have to be concerned about a random software update inadvertently breaking your contact form, your layout or your checkout page.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is a custom Next.js website any harder to update later on?",
        answer:
          "Not if it's cleanly structured. Minor bits of text or image can be dealt with easily and if you're adding products and articles on a regular basis then a clean admin panel / CMS can be plugged right in.",
      },
      {
        question: "Does Google actually prefer Next.js over WordPress?",
        answer:
          "Google doesn't have a preference for any particular framework by name. What it does care about is fast load times, clean mobile layouts and well-structured content. A custom Next.js build is just going to make it a whole lot easier to achieve all of those.",
      },
    ],
    ctaText: {
      prefix: "Not sure which setup is right for your business? Take a look at our ",
      servicesLabel: "Services",
      middle: " or ",
      contactLabel: "get in touch with our Madurai team",
      suffix:
        " and we’ll recommend the simplest option that actually works for your objectives.",
    },
  },
  {
    slug: "why-fast-websites-core-web-vitals-rank-higher",
    number: "03",
    seoTitle: "Why Fast Websites (Core Web Vitals) Rank Higher on Google",
    title: "Why Fast Websites (Core Web Vitals) Rank Higher on Google",
    description:
      "Learn how Core Web Vitals (LCP, INP and CLS) impact Google rankings, conversion rates and mobile bounce rates and how clean Next.js engineering can improve them.",
    category: "TECHNICAL SEO",
    publishedAt: "2026-12-26",
    publishedLabel: "26 Dec 2026",
    author: "Bepel Team",
    readTime: "4 min read",
    coverImage: "/images/service_images/seo.webp",
    coverAlt: "Performance analytics and Core Web Vitals optimization display",
    keywords: [
      "Core Web Vitals SEO",
      "why fast websites rank higher",
      "LCP INP CLS explained",
      "technical SEO Next.js",
      "page speed conversion rate",
    ],
    keyTakeaways: [
      "Google measure real user speed and stability via Core Web Vitals: LCP (loading), INP (interactivity / responsiveness) and CLS (visual stability).",
      "Slow mobile sites lose visitors before the headline even loads — bad for both organic rankings and paid ad ROI.",
      "Clean frontend engineering (Next.js SSR/SSG, WebP images, minimal scripts, stable layout) fixes the speed issue at the source rather than depending on a host of heavy plugins.",
    ],
    sections: [
      {
        heading: "Speed Is Both a Ranking Signal and a Conversion Lever",
        paragraphs: [
          "The vast majority of visitors are browsing on mobile networks. If a site takes four or five seconds to even display its headline or to shift the buttons around as it's loading, people just tap Back. The search engines see that bounce rate along with the technical speed metrics.",
        ],
      },
      {
        heading: "The Three Core Web Vitals in Plain English",
        paragraphs: [
          "Google evaluates real-world page experience using three primary metrics:",
        ],
        bullets: [
          "LCP (Largest Contentful Paint) is how quickly your main hero headline or primary image loads (target is under 2.5 seconds).",
          "INP (Interaction to Next Paint): How quickly buttons, menus and forms respond when you tap them (target: under 200ms).",
          "CLS (Cumulative Layout Shift): Whether or not text and buttons shift unexpectedly as images and fonts are loading (target: under 0.1).",
        ],
      },
      {
        heading: "Common Mistakes That Slow Down Business Websites",
        paragraphs: [
          "Many websites struggle on PageSpeed Insights not because of their hosting, but because of how they were built:",
        ],
        bullets: [
          "Upload uncompressed multi-megabyte PNG or JPEG screenshots directly into the pages.",
          "Stacking up dozens of third party plugins, heavy sliders and all the JavaScript bundles that you never actually use.",
          "Missing width/height dimensions on the images which is causing the rather jarring layout shifts.",
        ],
      },
      {
        heading: "How Bepel Engineers Sites for Speed & Search",
        paragraphs: [
          "We build on Next.js, React and TypeScript to deliver lean HTML first. Every image is optimised using next/image and modern WebP formats. Pages are served with clean metadata and JSON-LD structured data. All Core Web Vitals are tested prior to launch so you can be confident your site will rank and convert.",
        ],
      },
    ],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
