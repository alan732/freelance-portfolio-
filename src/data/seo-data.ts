import type { ProjectSlug } from "./projects";

export const SYNTHETIC_DATA_DISCLOSURE =
  "ILLUSTRATIVE DEMONSTRATION DATA — NOT ACTUAL CAMPAIGN RESULTS.";

export interface MonthlyMetricPoint {
  month: string;
  impressions: number;
  clicks: number;
  ctr: number; // Computed as (clicks / impressions) * 100
  avgPosition: number;
}

export interface TechnicalCheckItem {
  id: string;
  label: string;
  status: "Demonstration" | "Not measured";
  note: string;
}

export interface SEODemoReport {
  slug: ProjectSlug;
  brandName: string;
  market: string;
  industry: string;
  overview: string;
  keywordIntentMapping: {
    group: string;
    intent: string;
    sampleTargets: string[];
    targetRoute: string;
  }[];
  pageStructureImprovements: string[];
  metadataSample: {
    title: string;
    description: string;
    canonical: string;
  };
  technicalChecks: TechnicalCheckItem[];
  internalLinking: string[];
  imageOptimisation: string[];
  mobileChecks: string[];
  monthlyMetrics: MonthlyMetricPoint[];
}

function buildSeries(
  impressions: number[],
  clicks: number[],
  positions: number[]
): MonthlyMetricPoint[] {
  const months = ["January", "February", "March", "April", "May", "June"];
  return months.map((month, i) => ({
    month,
    impressions: impressions[i],
    clicks: clicks[i],
    ctr: Number(((clicks[i] / impressions[i]) * 100).toFixed(2)),
    avgPosition: positions[i],
  }));
}

export const seoDemoReports: SEODemoReport[] = [
  {
    slug: "velora",
    brandName: "VELORA HOME CARE",
    market: "United Kingdom",
    industry: "Residential Cleaning",
    overview:
      "Sample SEO architecture and reporting demonstration for a fictional UK residential cleaning website concept. Shows how service-specific pages, clean metadata and local intent mapping can be structured without keyword stuffing.",
    keywordIntentMapping: [
      {
        group: "Core Residential Services",
        intent: "Commercial / Local Service",
        sampleTargets: [
          "residential cleaning services",
          "deep cleaning services",
          "end of tenancy cleaning",
          "home cleaning services London",
        ],
        targetRoute: "/services/residential-cleaning & /services/end-of-tenancy",
      },
    ],
    pageStructureImprovements: [
      "Separated Regular Care, Deep Cleaning and End-of-Tenancy into distinct pages instead of one generic service list.",
      "Established a single H1 per page followed by semantic H2 inclusion checklists.",
      "Added an FAQ section addressing common household and key-holding questions.",
    ],
    metadataSample: {
      title: "Residential Cleaning Services in London | Velora Home Care",
      description:
        "Discreet regular housekeeping, deep seasonal cleans and end-of-tenancy care tailored for London homes. Request a quote online.",
      canonical: "/services/residential-cleaning",
    },
    technicalChecks: [
      { id: "title", label: "Page title & meta description", status: "Demonstration", note: "Unique titles and descriptions structured per service route." },
      { id: "headings", label: "Heading hierarchy (H1–H3)", status: "Demonstration", note: "Clean semantic outline without skipped heading levels." },
      { id: "canonical", label: "Canonical URL tags", status: "Demonstration", note: "Self-referencing canonicals configured." },
      { id: "sitemap", label: "XML sitemap & robots.txt", status: "Demonstration", note: "Public service routes included; quote confirmation excluded." },
      { id: "crawl", label: "Live crawl & broken links", status: "Not measured", note: "Requires inspection against a live deployed domain." },
      { id: "cwv", label: "Core Web Vitals (LCP / CLS / INP)", status: "Not measured", note: "Requires live Lighthouse / CrUX measurement." },
    ],
    internalLinking: [
      "Link homepage service cards directly to individual service scope pages using descriptive anchor text.",
      "Cross-link Deep Cleaning and End-of-Tenancy Cleaning where visitors compare inclusions.",
      "Include a consistent quote-request CTA at the end of each service checklist.",
    ],
    imageOptimisation: [
      "Serve residential photography in WebP/AVIF via Next.js Image with explicit aspect ratios.",
      "Write descriptive alt text reflecting room type and finish rather than repeating location keywords.",
    ],
    mobileChecks: [
      "Verified readable typography and zero horizontal overflow on 360px–430px viewports.",
      "Kept quote form inputs single-column on mobile with comfortable tap targets.",
    ],
    monthlyMetrics: buildSeries(
      [850, 980, 1250, 1480, 1820, 2150],
      [22, 26, 34, 41, 52, 63],
      [34.2, 31.8, 28.5, 25.6, 22.9, 20.7]
    ),
  },
  {
    slug: "commonform",
    brandName: "COMMONFORM BARBER STUDIO",
    market: "Australia",
    industry: "Men's Grooming",
    overview:
      "Sample SEO demonstration for a fictional Australian barber studio. Focuses on crawlable HTML service menus, transparent pricing structure and local studio discovery.",
    keywordIntentMapping: [
      {
        group: "Grooming & Studio Services",
        intent: "Local / Transactional",
        sampleTargets: [
          "men's barber",
          "skin fade barber",
          "men's haircut",
          "beard grooming",
        ],
        targetRoute: "/services & /book",
      },
    ],
    pageStructureImprovements: [
      "Replaced PDF-style service menus with semantic HTML tables/lists so services and durations are crawlable.",
      "Added clear H2 groupings for Haircuts, Skin Fades and Beard Grooming.",
      "Linked each service row directly to the simulated booking step.",
    ],
    metadataSample: {
      title: "Men's Haircuts & Skin Fades | Commonform Barber Studio",
      description:
        "Unhurried appointments, precision scissor work and clean skin fades. Explore our service menu and book online.",
      canonical: "/services",
    },
    technicalChecks: [
      { id: "title", label: "Page title & meta description", status: "Demonstration", note: "Concise service-focused metadata prepared." },
      { id: "headings", label: "Heading hierarchy (H1–H3)", status: "Demonstration", note: "Structured service menu headings." },
      { id: "canonical", label: "Canonical URL tags", status: "Demonstration", note: "Canonicalised core studio routes." },
      { id: "sitemap", label: "XML sitemap & robots.txt", status: "Demonstration", note: "Booking confirmation excluded from indexing." },
      { id: "crawl", label: "Live crawl & broken links", status: "Not measured", note: "Requires live production URL." },
      { id: "cwv", label: "Core Web Vitals (LCP / CLS / INP)", status: "Not measured", note: "Requires live Lighthouse audit." },
    ],
    internalLinking: [
      "Connect barber profile pages back to their primary specialty services.",
      "Link lookbook photography to the matching service description and booking flow.",
    ],
    imageOptimisation: [
      "Size 4:5 portrait grooming photography to container dimensions and lazy-load below-the-fold gallery items.",
      "Use natural, descriptive alt text for haircuts and studio interiors.",
    ],
    mobileChecks: [
      "Booking step controls and time-slot buttons sized for comfortable one-handed mobile use.",
      "Compact navigation drawer tested down to 360px width.",
    ],
    monthlyMetrics: buildSeries(
      [680, 810, 1020, 1290, 1530, 1810],
      [19, 24, 31, 38, 46, 55],
      [39.1, 36.5, 33.8, 30.9, 27.6, 24.8]
    ),
  },
  {
    slug: "stillform",
    brandName: "STILLFORM STUDIO",
    market: "Australia",
    industry: "Architecture & Interior Design",
    overview:
      "Sample SEO demonstration for a fictional Australian architecture and interior design practice. Shows how image-led minimalist portfolios can maintain strong semantic text and fast loading.",
    keywordIntentMapping: [
      {
        group: "Architecture & Interior Practice",
        intent: "Discovery / Commercial",
        sampleTargets: [
          "residential architecture",
          "interior architecture studio",
          "contemporary home design",
          "architectural design concepts",
        ],
        targetRoute: "/practice & /projects",
      },
    ],
    pageStructureImprovements: [
      "Paired minimalist architectural galleries with 250–400 word project briefs covering site context and materiality.",
      "Used descriptive project URL slugs instead of numeric project IDs.",
      "Included a structured practice overview page explaining residential design stages.",
    ],
    metadataSample: {
      title: "Residential Architecture & Interior Studio | Stillform Studio",
      description:
        "Contemporary residential architecture and interior design shaped by natural light, limestone and honest materials.",
      canonical: "/practice",
    },
    technicalChecks: [
      { id: "title", label: "Page title & meta description", status: "Demonstration", note: "Project titles paired with architectural scope." },
      { id: "headings", label: "Heading hierarchy (H1–H3)", status: "Demonstration", note: "Semantic headings preserved in minimalist layouts." },
      { id: "canonical", label: "Canonical URL tags", status: "Demonstration", note: "Self-referencing canonical tags." },
      { id: "sitemap", label: "XML sitemap & robots.txt", status: "Demonstration", note: "All project case studies listed in sitemap." },
      { id: "crawl", label: "Live crawl & broken links", status: "Not measured", note: "Requires live site crawl." },
      { id: "cwv", label: "Core Web Vitals (LCP / CLS / INP)", status: "Not measured", note: "Requires live performance testing." },
    ],
    internalLinking: [
      "Link related residential projects at the bottom of each case study.",
      "Connect project material studies directly to the studio enquiry page.",
    ],
    imageOptimisation: [
      "Enforce width caps and responsive srcset on large architectural photography to protect LCP.",
      "Provide clear architectural alt descriptions for accessibility and image search.",
    ],
    mobileChecks: [
      "Asymmetric 12-column desktop layouts collapse cleanly to single-column mobile views.",
      "Body text contrast verified across both light and dark modes.",
    ],
    monthlyMetrics: buildSeries(
      [520, 650, 830, 1010, 1260, 1490],
      [14, 18, 25, 32, 39, 47],
      [42.5, 39.8, 36.2, 32.7, 29.4, 26.1]
    ),
  },
  {
    slug: "groundstate",
    brandName: "GROUNDSTATE COFFEE CO.",
    market: "Australia",
    industry: "Specialty Coffee E-commerce",
    overview:
      "Sample e-commerce SEO demonstration for a fictional Australian specialty coffee roaster. Demonstrates collection architecture, variant canonicals and brew-guide internal linking.",
    keywordIntentMapping: [
      {
        group: "Product & Subscription",
        intent: "Transactional / Commercial",
        sampleTargets: [
          "specialty coffee beans",
          "espresso coffee beans",
          "filter coffee beans",
          "coffee subscription",
        ],
        targetRoute: "/shop, /collections/espresso & /subscribe",
      },
    ],
    pageStructureImprovements: [
      "Separated Espresso and Filter roasts into dedicated collection pages with concise intro copy.",
      "Canonicalised bag-weight and grind-type query parameters to the main product URL.",
      "Added a dedicated subscription overview page explaining cadence and flexibility.",
    ],
    metadataSample: {
      title: "Specialty Espresso & Filter Coffee Beans | Groundstate Coffee Co.",
      description:
        "Small-batch Australian roasted espresso and filter coffee beans, available as single bags or flexible home subscriptions.",
      canonical: "/collections/espresso",
    },
    technicalChecks: [
      { id: "title", label: "Page title & meta description", status: "Demonstration", note: "Product titles include roast style and brew method." },
      { id: "headings", label: "Heading hierarchy (H1–H3)", status: "Demonstration", note: "Collection H1s and structured product detail H2s." },
      { id: "canonical", label: "Canonical URL tags", status: "Demonstration", note: "Prevents duplicate URLs from filter/sort parameters." },
      { id: "sitemap", label: "XML sitemap & robots.txt", status: "Demonstration", note: "Cart and checkout excluded from search indexing." },
      { id: "crawl", label: "Live crawl & broken links", status: "Not measured", note: "Requires live storefront crawl." },
      { id: "cwv", label: "Core Web Vitals (LCP / CLS / INP)", status: "Not measured", note: "Requires live Lighthouse run." },
    ],
    internalLinking: [
      "Add breadcrumb navigation across Collection → Product pages.",
      "Link brewing guides directly to matching single-origin and house espresso bags.",
    ],
    imageOptimisation: [
      "Standardise 4:5 product card containers to eliminate layout shift during grid load.",
      "Lazy-load secondary product gallery images.",
    ],
    mobileChecks: [
      "Variant pills (250g / 500g / 1kg) wrap cleanly without horizontal overflow.",
      "Slide-over cart drawer tested for keyboard escape and mobile touch.",
    ],
    monthlyMetrics: buildSeries(
      [1100, 1390, 1650, 2030, 2480, 2910],
      [31, 42, 51, 64, 77, 95],
      [36.8, 33.9, 31.2, 28.4, 25.7, 22.6]
    ),
  },
];

export function getSEODemoBySlug(slug: string): SEODemoReport | undefined {
  return seoDemoReports.find((r) => r.slug === slug);
}
