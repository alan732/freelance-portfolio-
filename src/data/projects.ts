export type ProjectSlug = "velora" | "commonform" | "stillform" | "groundstate";

export interface CaseStudySection {
  overview: string;
  projectObjective: string;
  brandDirection: string;
  targetAudience: string;
  visualExploration: string;
  designDecisions: string[];
  mainFeatures: string[];
  responsiveExperience: string;
  technicalArchitecture: string[];
  seoConsiderations: string[];
  socialCampaignNote?: string;
  whatILearned: string;
}

export interface PortfolioProject {
  slug: ProjectSlug;
  number: string;
  title: string;
  shortTitle: string;
  category: string;
  industry: string;
  market: string;
  projectType: string;
  technologies: string[];
  briefIntro: string;
  features: string[];
  desktopImage: string;
  mobileImage: string;
  liveUrl: string;
  seoRoute: string;
  socialRoute: string;
  palette: { name: string; hex: string }[];
  conceptDisclosure: string;
  caseStudy: CaseStudySection;
}

export const portfolioProjects: PortfolioProject[] = [
  {
    slug: "velora",
    number: "01",
    title: "VELORA HOME CARE",
    shortTitle: "VELORA",
    category: "Premium Service Website",
    industry: "Residential Cleaning",
    market: "United Kingdom",
    projectType: "Service Website & SEO Concept",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    briefIntro:
      "A luxury residential cleaning website concept focused on elegant presentation, service discovery and enquiry UX.",
    features: [
      "Editorial landing page",
      "Service pages",
      "Quote enquiry demonstration",
      "Responsive layouts",
      "Technical SEO implementation",
    ],
    desktopImage: "/images/projects/velora-desktop-v2.png",
    mobileImage: "/images/projects/velora-mobile-v2.png",
    liveUrl: "https://velora-08ok.netlify.app/",
    seoRoute: "/seo/velora",
    socialRoute: "/social/velora",
    palette: [
      { name: "Ivory", hex: "#F7F4EE" },
      { name: "Champagne", hex: "#E6DDD0" },
      { name: "Charcoal", hex: "#20211F" },
      { name: "Warm Bronze", hex: "#A77D5D" },
    ],
    conceptDisclosure:
      "Fictional portfolio concept created by Alan Dsouza. Not a commissioned client project.",
    caseStudy: {
      overview:
        "Velora Home Care is a fictional UK residential cleaning brand built to explore how an everyday service category can be elevated through quiet editorial restraint, clear service scoping and calm conversion paths.",
      projectObjective:
        "Replace typical discount-heavy cleaning templates with a trustworthy, hospitality-inspired web experience that makes requesting a tailored quote straightforward.",
      brandDirection:
        "Understated luxury pairing warm ivory and champagne tones with crisp charcoal typography and unhurried whitespace.",
      targetAudience:
        "Homeowners, busy professionals and residential property managers in London and the South East of the United Kingdom.",
      visualExploration:
        "Explored warm architectural interiors, tactile linen and stone palettes, and structured checklists that make service inclusions immediately scannable.",
      designDecisions: [
        "Separated Regular Care, Deep Cleaning and End-of-Tenancy into dedicated pages for clarity and search intent.",
        "Used a progressive quote-request demonstration rather than an overwhelming 15-field form.",
        "Balanced editorial serif accents with highly legible sans-serif service details.",
      ],
      mainFeatures: [
        "Editorial homepage with clear service positioning",
        "Dedicated service scope & checklist pages",
        "Interactive quote enquiry demonstration",
        "Responsive mobile-first layout",
        "Technical SEO structure & synthetic reporting demo",
      ],
      responsiveExperience:
        "Designed mobile-first so visitors browsing on their phone can review inclusions and start a quote in two taps without horizontal scrolling.",
      technicalArchitecture: [
        "Next.js App Router with static route generation",
        "TypeScript modular service & checklist data",
        "Tailwind CSS design tokens for consistent spacing and contrast",
      ],
      seoConsiderations: [
        "Distinct page titles and meta descriptions per cleaning service",
        "Clean H1 → H2 hierarchy for UK residential search terms",
        "Descriptive alt attributes and XML sitemap readiness",
      ],
      socialCampaignNote:
        "Paired with a quiet-luxury Instagram concept campaign ('A HIGHER STANDARD OF CLEAN.').",
      whatILearned:
        "Structuring a service business around clarity and inclusion checklists does more for user confidence than decorative badges or exaggerated claims.",
    },
  },
  {
    slug: "commonform",
    number: "02",
    title: "COMMONFORM BARBER STUDIO",
    shortTitle: "COMMONFORM",
    category: "Hospitality / Grooming Website",
    industry: "Men's Grooming",
    market: "Australia",
    projectType: "Brand Web Concept & Social Campaign",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Figma"],
    briefIntro:
      "A contemporary barber studio concept combining modern heritage branding, premium imagery and a simulated booking experience.",
    features: [
      "Editorial homepage",
      "Service catalogue",
      "Lookbook gallery",
      "Barber profiles",
      "Booking demonstration",
      "AI-generated social campaign concepts",
    ],
    desktopImage: "/images/projects/commonform-desktop-v2.png",
    mobileImage: "/images/projects/commonform-mobile-v2.png",
    liveUrl: "https://commonform-barber-studio.netlify.app/",
    seoRoute: "/seo/commonform",
    socialRoute: "/social/commonform",
    palette: [
      { name: "Warm Cream", hex: "#F4F1EA" },
      { name: "Studio Olive", hex: "#6E775E" },
      { name: "Charcoal", hex: "#181916" },
      { name: "Warm Stone", hex: "#D8D2C5" },
    ],
    conceptDisclosure:
      "Fictional portfolio concept created by Alan Dsouza. Not a commissioned client project.",
    caseStudy: {
      overview:
        "Commonform Barber Studio is a fictional Australian men's grooming studio concept uniting modern heritage branding, transparent service pricing and a mobile-friendly simulated appointment flow.",
      projectObjective:
        "Create a cohesive digital experience where prospective studio guests can explore services, view haircut lookbook imagery and book an appointment in under a minute.",
      brandDirection:
        "Grounded olive, warm cream and charcoal palette inspired by architectural timber, travertine and unhurried craft.",
      targetAudience:
        "Men in metropolitan Australia looking for consistent, appointment-led haircuts, skin fades and beard grooming.",
      visualExploration:
        "Combined close-up editorial grooming framing with tabular service menus and clean portrait photography.",
      designDecisions: [
        "Built the service menu in semantic HTML instead of PDF downloads so pricing is readable on mobile and crawlable by search engines.",
        "Designed a 3-step simulated booking flow (Service → Barber → Time) to minimise friction.",
        "Unified the website identity with a 4:5 and 9:16 Instagram campaign.",
      ],
      mainFeatures: [
        "Editorial studio homepage",
        "Transparent service catalogue with durations",
        "Lookbook gallery & barber profile cards",
        "Simulated booking flow demonstration",
        "Cohesive AI-generated social campaign concepts",
      ],
      responsiveExperience:
        "Optimised thumb zones for mobile booking selection and stacked lookbook grids cleanly on narrow viewports.",
      technicalArchitecture: [
        "Next.js App Router with modular UI components",
        "TypeScript data schema for services and barbers",
        "Accessible keyboard-navigable booking step state",
      ],
      seoConsiderations: [
        "HTML-first service menu targeting men's haircut & skin fade intent",
        "Clean internal links from service descriptions to booking",
        "Responsive image sizing and alt descriptions",
      ],
      socialCampaignNote:
        "Extended into the 'GOOD CUTS. NO SHORTCUTS.' Instagram feed, Story and Reel cover concept campaign.",
      whatILearned:
        "Connecting a studio's website UI directly with its social media visual language makes a small independent brand feel immediately cohesive.",
    },
  },
  {
    slug: "stillform",
    number: "03",
    title: "STILLFORM STUDIO",
    shortTitle: "STILLFORM",
    category: "Architecture Portfolio Website",
    industry: "Architecture & Interior Design",
    market: "Australia",
    projectType: "Editorial Portfolio & SEO Concept",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    briefIntro:
      "A minimalist architectural studio concept designed around project storytelling and visual presentation.",
    features: [
      "Architectural editorial layout",
      "Project case studies",
      "Image gallery",
      "Studio storytelling",
      "Enquiry experience",
      "SEO foundation",
    ],
    desktopImage: "/images/projects/stillform-desktop-v2.png",
    mobileImage: "/images/projects/stillform-mobile-v2.png",
    liveUrl: "https://stillform-studio-alan.netlify.app/",
    seoRoute: "/seo/stillform",
    socialRoute: "/social/stillform",
    palette: [
      { name: "Warm White", hex: "#F5F4EF" },
      { name: "Limestone", hex: "#E2E0D7" },
      { name: "Charcoal", hex: "#20211F" },
      { name: "Muted Olive", hex: "#767E67" },
    ],
    conceptDisclosure:
      "Fictional portfolio concept created by Alan Dsouza. Not a commissioned client project.",
    caseStudy: {
      overview:
        "Stillform Studio is a fictional Australian architecture and interior design practice concept focused on spatial calm, asymmetric editorial grids and material storytelling.",
      projectObjective:
        "Showcase architectural projects with generous negative space while still providing strong written context and technical SEO foundations.",
      brandDirection:
        "Minimalist limestone, warm white, charcoal and muted olive palette reflecting natural building materials.",
      targetAudience:
        "Private residential clients and design-conscious homeowners across Australia seeking bespoke architectural services.",
      visualExploration:
        "Studied editorial print monographs and asymmetric 12-column grids that let architectural light and material textures take centre stage.",
      designDecisions: [
        "Paired large-scale imagery with concise architectural narratives so pages aren't empty of crawlable text.",
        "Used restrained scroll-reveal motion that respects reduced-motion preferences.",
        "Structured a calm residential brief enquiry form.",
      ],
      mainFeatures: [
        "Asymmetric architectural editorial layout",
        "Detailed project case-study templates",
        "Curated material & space image gallery",
        "Studio philosophy storytelling",
        "Enquiry experience & SEO foundation demo",
      ],
      responsiveExperience:
        "Asymmetric desktop compositions collapse cleanly into balanced single-column mobile narratives without cropping key architectural details.",
      technicalArchitecture: [
        "Next.js App Router with static generation",
        "Next/Image responsive sizing & lazy loading",
        "Reduced-motion aware Framer Motion transitions",
      ],
      seoConsiderations: [
        "Written project context on every case study to avoid thin image-only pages",
        "Semantic URL slugs and descriptive image alt text",
        "Internal linking between related residential typologies",
      ],
      socialCampaignNote:
        "Supported by the 'FORM FOLLOWS THE WAY WE LIVE.' Instagram architectural campaign concept.",
      whatILearned:
        "Minimalist design still needs clear hierarchy and written context—restraint should make information easier to absorb, not harder to find.",
    },
  },
  {
    slug: "groundstate",
    number: "04",
    title: "GROUNDSTATE COFFEE CO.",
    shortTitle: "GROUNDSTATE",
    category: "E-commerce Website",
    industry: "Specialty Coffee E-commerce",
    market: "Australia",
    projectType: "E-commerce UX, SEO & Social Launch",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Shopify (Concept)"],
    briefIntro:
      "A specialty coffee e-commerce concept featuring product browsing, variants, shopping cart and simulated checkout.",
    features: [
      "Product catalogue",
      "Product detail pages",
      "Variant selection",
      "Shopping cart",
      "Subscription demonstration",
      "AI-generated social campaign concepts",
    ],
    desktopImage: "/images/projects/groundstate-desktop-v2.png",
    mobileImage: "/images/projects/groundstate-mobile-v2.png",
    liveUrl: "https://groundstate-coffee-co.netlify.app/",
    seoRoute: "/seo/groundstate",
    socialRoute: "/social/groundstate",
    palette: [
      { name: "Espresso Brown", hex: "#2A1F1A" },
      { name: "Roastery Cream", hex: "#F5F0E6" },
      { name: "Burnt Orange", hex: "#C86D44" },
      { name: "Warm Yellow", hex: "#D9A84E" },
    ],
    conceptDisclosure:
      "Fictional portfolio concept created by Alan Dsouza. Not a commissioned client project.",
    caseStudy: {
      overview:
        "Groundstate Coffee Co. is a fictional Australian specialty coffee roaster and e-commerce storefront concept built around approachable everyday espresso, filter roasts and home subscriptions.",
      projectObjective:
        "Demonstrate clean e-commerce product discovery, effortless grind/weight variant selection and a transparent simulated checkout flow.",
      brandDirection:
        "Warm espresso brown, roastery cream, burnt orange and warm ochre tones that feel tactile and inviting.",
      targetAudience:
        "Home espresso and pour-over brewers across Australia looking for freshly roasted beans without pretentious coffee jargon.",
      visualExploration:
        "Focused on clear tasting-note tags, consistent 4:5 product cards and side-by-side one-off vs subscription toggles.",
      designDecisions: [
        "Organised collection filters by brew method (Espresso, Filter, Decaf) rather than confusing internal SKU names.",
        "Kept variant selectors (250g / 500g / 1kg and grind type) one click away on product detail views.",
        "Canonicalised filter query parameters in the SEO architecture demonstration.",
      ],
      mainFeatures: [
        "Filterable coffee product catalogue",
        "Product detail pages with tasting notes",
        "Bag weight & grind variant selection",
        "Slide-over shopping cart & simulated checkout",
        "Subscription cadence demonstration",
        "AI-generated product launch social campaign",
      ],
      responsiveExperience:
        "Mobile product pages keep variant pills, price and primary add-to-cart action within easy reach without horizontal overflow.",
      technicalArchitecture: [
        "Next.js App Router storefront architecture",
        "TypeScript product & variant state management",
        "Tailwind CSS responsive e-commerce grid",
      ],
      seoConsiderations: [
        "Separate collection pages for Espresso vs Filter coffee intent",
        "Canonical handling for product variants and faceted filters",
        "Brew-guide internal links pointing to matching roasts",
      ],
      socialCampaignNote:
        "Paired with the 'FIND YOUR EVERYDAY COFFEE.' Instagram product launch campaign.",
      whatILearned:
        "In e-commerce, reducing friction around variant choices and clarifying brew suitability directly improves both user confidence and search structure.",
    },
  },
];

export function getProjectBySlug(slug: string): PortfolioProject | undefined {
  return portfolioProjects.find((p) => p.slug === slug);
}
