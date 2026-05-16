import {
  BarChart3,
  Bot,
  Code2,
  Database,
  Gauge,
  Megaphone,
  Palette,
  Search,
  ShoppingCart,
  Workflow,
} from "lucide-react";

export type ServiceCategory = {
  title: string;
  slug: string;
  icon: keyof typeof categoryIconNames;
  summary: string;
  services: string[];
};

export const categoryIconNames = {
  website: Code2,
  lowCode: Workflow,
  design: Palette,
  seo: Search,
  marketing: Megaphone,
};

export const serviceCategories: ServiceCategory[] = [
  {
    title: "Website Development Services",
    slug: "website-development",
    icon: "website",
    summary:
      "High-performing websites, dashboards, stores, booking systems, and web apps built to win trust and generate leads.",
    services: [
      "Custom Website Development",
      "Business Websites",
      "Portfolio Websites",
      "E-Commerce Websites",
      "SaaS Platforms",
      "Dashboard Development",
      "Landing Pages",
      "Booking Systems",
      "CRM Systems",
      "Admin Panels",
      "API Integrations",
      "Responsive Web Applications",
      "AI-Powered Websites",
      "Automation Systems",
      "Next.js Development",
      "React Development",
      "WordPress Development",
      "Shopify Development",
    ],
  },
  {
    title: "Low Code / No Code Services",
    slug: "low-code-no-code",
    icon: "lowCode",
    summary:
      "Launch practical business tools faster with Bubble.io, Webflow, Airtable, Zapier, Make.com, and AI integrations.",
    services: [
      "Bubble.io Development",
      "Webflow Development",
      "Airtable Solutions",
      "Zapier Automation",
      "Make.com Automation",
      "Internal Tools",
      "Client Portals",
      "Marketplace Platforms",
      "MVP Development",
      "SaaS MVPs",
      "Workflow Automation",
      "AI Integrations",
      "CRM Automation",
      "Database Systems",
    ],
  },
  {
    title: "Graphic Design Services",
    slug: "graphic-design",
    icon: "design",
    summary:
      "Premium brand, UI, web, app, and marketing visuals that make your business look credible everywhere.",
    services: [
      "Logo Design",
      "Brand Identity",
      "Social Media Design",
      "Banner Design",
      "Flyer Design",
      "Business Cards",
      "UI/UX Design",
      "Web Design",
      "App Design",
      "Presentation Design",
      "Motion Graphics",
      "Marketing Creatives",
    ],
  },
  {
    title: "SEO Services",
    slug: "seo-services",
    icon: "seo",
    summary:
      "Technical, local, content, and on-page SEO services that help customers find and trust your business.",
    services: [
      "Technical SEO",
      "On-Page SEO",
      "Off-Page SEO",
      "Local SEO",
      "SEO Audits",
      "Keyword Research",
      "Speed Optimization",
      "Content Optimization",
      "Google Business Optimization",
      "SEO Strategy",
    ],
  },
  {
    title: "Marketing Services",
    slug: "marketing-services",
    icon: "marketing",
    summary:
      "Campaigns, funnels, ads, email, and automation that turn attention into qualified leads and revenue.",
    services: [
      "Social Media Marketing",
      "Facebook Ads",
      "Instagram Ads",
      "Google Ads",
      "Lead Generation",
      "Email Marketing",
      "Conversion Optimization",
      "Funnel Building",
      "Content Marketing",
      "Brand Growth Strategy",
      "Retargeting Campaigns",
      "Marketing Automation",
    ],
  },
];

export const technologyStack = [
  "Next.js",
  "React",
  "Bubble.io",
  "OpenAI",
  "Automation APIs",
  "WordPress",
  "Shopify",
  "Webflow",
  "Node.js",
  "AI Integrations",
];

export const processSteps = [
  "Discovery",
  "Strategy",
  "Design",
  "Development",
  "Automation",
  "Launch",
  "Growth",
];

export const whyChooseUs = [
  "Modern automation expertise",
  "Business-focused solutions",
  "Fast delivery",
  "Scalable systems",
  "Dedicated support",
  "Conversion-focused approach",
];

export const iconPool = [Code2, Bot, ShoppingCart, BarChart3, Database, Gauge, Workflow, Palette];

export function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

export const allServices = serviceCategories.flatMap((category) =>
  category.services.map((title) => ({
    title,
    slug: slugify(title),
    category: category.title,
    categorySlug: category.slug,
    summary: makeServiceSummary(title, category.title),
  })),
);

export function getService(slug: string) {
  return allServices.find((service) => service.slug === slug);
}

export function makeServiceSummary(title: string, category: string) {
  if (category.includes("SEO")) {
    return `${title} helps your business become easier to find, easier to trust, and better positioned for long-term organic growth.`;
  }
  if (category.includes("Marketing")) {
    return `${title} turns your message into focused campaigns that attract better leads and move customers toward action.`;
  }
  if (category.includes("Graphic")) {
    return `${title} gives your brand a polished, memorable visual presence across the places customers notice you.`;
  }
  if (category.includes("Low Code")) {
    return `${title} helps you launch practical tools and automations faster, without unnecessary complexity or long development cycles.`;
  }
  return `${title} gives your business a reliable, modern digital experience designed to impress visitors and convert them into clients.`;
}

export function serviceBenefits(title: string) {
  return [
    `Make ${title.toLowerCase()} clear and useful for your customers.`,
    "Reduce manual work and create a smoother business operation.",
    "Improve trust, speed, and conversion quality across the customer journey.",
    "Build a scalable foundation that can grow with your business.",
  ];
}

export function serviceFeatures(title: string) {
  return [
    "Strategy-led planning and clean user experience",
    "Responsive implementation for mobile, tablet, and desktop",
    "Performance, SEO, and conversion best practices",
    `Custom ${title.toLowerCase()} recommendations for your business goals`,
    "Launch support, testing, and post-delivery guidance",
  ];
}
