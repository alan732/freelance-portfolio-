import type { ProjectSlug } from "./projects";

export const SOCIAL_CAMPAIGN_DISCLOSURE =
  "AI-GENERATED CONCEPT CAMPAIGN — FICTIONAL BRAND.";

export interface FeedPostAsset {
  id: string;
  headline: string;
  subline: string;
  imagePath: string;
  caption: string;
  hashtags: string[];
}

export interface StoryAsset {
  id: string;
  headline: string;
  cta: string;
  imagePath: string;
}

export interface ReelCoverAsset {
  id: string;
  title: string;
  hook: string;
  imagePath: string;
}

export interface SocialCampaignBrand {
  slug: ProjectSlug;
  brandName: string;
  handle: string;
  market: string;
  theme: string;
  creativeBrief: string;
  palette: { name: string; hex: string }[];
  feedPosts: FeedPostAsset[];
  stories: StoryAsset[];
  reelCovers: ReelCoverAsset[];
  exampleCaptions: {
    educational: string;
    promotional: string;
    storyPoll: string;
  };
}

export const socialCampaigns: SocialCampaignBrand[] = [
  {
    slug: "commonform",
    brandName: "COMMONFORM BARBER STUDIO",
    handle: "@commonform.studio",
    market: "Australia",
    theme: "GOOD CUTS. NO SHORTCUTS.",
    creativeBrief:
      "Premium Australian barber editorial combining muted olive, warm cream and charcoal. Built to showcase unhurried craft, clean skin fades and appointment clarity without noisy promotional clutter.",
    palette: [
      { name: "Studio Olive", hex: "#6E775E" },
      { name: "Warm Cream", hex: "#F4F1EA" },
      { name: "Charcoal", hex: "#181916" },
      { name: "Warm Stone", hex: "#D8D2C5" },
    ],
    feedPosts: [
      {
        id: "cf-post-1",
        headline: "GOOD CUTS. NO SHORTCUTS.",
        subline: "PRECISION SCISSOR & CLIPPER WORK",
        imagePath: "/images/campaigns/commonform/feed-1-v2.png",
        caption:
          "A good haircut should still sit well three weeks later. Every appointment starts with growth pattern, head shape and how you actually style your hair at home.",
        hashtags: ["#CommonformStudio", "#MelbourneBarber", "#ConceptCampaign"],
      },
      {
        id: "cf-post-2",
        headline: "THE DETAIL MAKES THE CUT.",
        subline: "SKIN FADES & CLEAN TAPERS",
        imagePath: "/images/campaigns/commonform/feed-2-v2.png",
        caption:
          "Clean transitions aren't rushed. Taking an extra ten minutes around the crown and temple is what separates an average fade from one that grows out evenly.",
        hashtags: ["#SkinFade", "#BarberCraft", "#ConceptCampaign"],
      },
      {
        id: "cf-post-3",
        headline: "FIND YOUR FORM.",
        subline: "CONTEMPORARY MEN'S GROOMING",
        imagePath: "/images/campaigns/commonform/feed-3-v2.png",
        caption:
          "Tailored to the individual, never a one-size template. Explore our full service menu and book your next studio session online.",
        hashtags: ["#MensGrooming", "#AustralianBarber", "#ConceptCampaign"],
      },
    ],
    stories: [
      {
        id: "cf-story-1",
        headline: "A new week. A fresh cut.",
        cta: "DISCOVER THE STUDIO",
        imagePath: "/images/campaigns/commonform/story-1-v2.png",
      },
      {
        id: "cf-story-2",
        headline: "Precision in every detail.",
        cta: "EXPLORE SERVICES",
        imagePath: "/images/campaigns/commonform/story-2-v2.png",
      },
      {
        id: "cf-story-3",
        headline: "Your next cut starts here.",
        cta: "BOOK YOUR CUT",
        imagePath: "/images/campaigns/commonform/story-3-v2.png",
      },
    ],
    reelCovers: [
      {
        id: "cf-reel-1",
        title: "THREE THINGS TO TELL YOUR BARBER",
        hook: "Stop saying 'just short on the sides'.",
        imagePath: "/images/campaigns/commonform/reel-1-v2.png",
      },
      {
        id: "cf-reel-2",
        title: "INSIDE THE STUDIO",
        hook: "45 minutes. Unhurried craft.",
        imagePath: "/images/campaigns/commonform/reel-2-v2.png",
      },
    ],
    exampleCaptions: {
      educational:
        "Not sure whether to ask for a low, mid or high fade? A low fade keeps weight around the temple and grows out softer—ideal if you visit every 4 weeks.",
      promotional:
        "A few Thursday and Friday slots remain open this week. Select your barber and preferred time directly through our booking page.",
      storyPoll: "What's your usual styling finish? [Matte Clay] / [Natural Texture]",
    },
  },
  {
    slug: "groundstate",
    brandName: "GROUNDSTATE COFFEE CO.",
    handle: "@groundstate.coffee",
    market: "Australia",
    theme: "FIND YOUR EVERYDAY COFFEE.",
    creativeBrief:
      "Warm, tactile specialty coffee advertising using espresso brown, roastery cream, burnt orange and warm ochre. Designed to clarify brew methods and drive online store discovery.",
    palette: [
      { name: "Espresso Brown", hex: "#2A1F1A" },
      { name: "Roastery Cream", hex: "#F5F0E6" },
      { name: "Burnt Orange", hex: "#C86D44" },
      { name: "Warm Ochre", hex: "#D9A84E" },
    ],
    feedPosts: [
      {
        id: "gs-post-1",
        headline: "GOOD COFFEE. CLEAR INTENT.",
        subline: "SMALL-BATCH AUSTRALIAN ROASTING",
        imagePath: "/images/campaigns/groundstate/feed-1-v2.png",
        caption:
          "Roasted to be reliable every single morning. Our house espresso blend balances dark cocoa, toasted hazelnut and a clean caramel finish.",
        hashtags: ["#GroundstateCoffee", "#AustralianCoffee", "#ConceptCampaign"],
      },
      {
        id: "gs-post-2",
        headline: "MADE FOR YOUR MORNING.",
        subline: "HOUSE ESPRESSO & SINGLE ORIGINS",
        imagePath: "/images/campaigns/groundstate/feed-2-v2.png",
        caption:
          "18g in, 36g out, 29 seconds. Simple ratios, consistent extraction, zero guesswork before 8am.",
        hashtags: ["#HomeEspresso", "#MorningRitual", "#ConceptCampaign"],
      },
      {
        id: "gs-post-3",
        headline: "FIND YOUR DAILY FAVOURITE.",
        subline: "ESPRESSO, FILTER & SUBSCRIPTIONS",
        imagePath: "/images/campaigns/groundstate/feed-3-v2.png",
        caption:
          "Whole bean or ground to order for your brewer. Pick a single bag to try or set up a fortnightly delivery you can pause anytime.",
        hashtags: ["#FilterCoffee", "#CoffeeSubscription", "#ConceptCampaign"],
      },
    ],
    stories: [
      {
        id: "gs-story-1",
        headline: "Your morning deserves better.",
        cta: "EXPLORE THE COLLECTION",
        imagePath: "/images/campaigns/groundstate/story-1-v2.png",
      },
      {
        id: "gs-story-2",
        headline: "Espresso or filter?",
        cta: "FIND YOUR BREW",
        imagePath: "/images/campaigns/groundstate/story-2-v2.png",
      },
      {
        id: "gs-story-3",
        headline: "Good coffee, on your schedule.",
        cta: "DISCOVER THE BRAND",
        imagePath: "/images/campaigns/groundstate/story-3-v2.png",
      },
    ],
    reelCovers: [
      {
        id: "gs-reel-1",
        title: "OUR 1:16 POUR-OVER RECIPE",
        hook: "Clean, sweet filter coffee in 3 minutes.",
        imagePath: "/images/campaigns/groundstate/reel-1-v2.png",
      },
      {
        id: "gs-reel-2",
        title: "CHOOSING YOUR GRIND SIZE",
        hook: "Why your espresso runs too fast.",
        imagePath: "/images/campaigns/groundstate/reel-2-v2.png",
      },
    ],
    exampleCaptions: {
      educational:
        "If your pour-over tastes sharp or sour, try grinding one step finer or extending your bloom to 45 seconds so the coffee extracts evenly.",
      promotional:
        "Freshly roasted every Tuesday and dispatched across Australia. Explore our core espresso and filter range online.",
      storyPoll: "How do you brew at home? [Espresso Machine] / [Pour-Over]",
    },
  },
  {
    slug: "stillform",
    brandName: "STILLFORM STUDIO",
    handle: "@stillform.architecture",
    market: "Australia",
    theme: "FORM FOLLOWS THE WAY WE LIVE.",
    creativeBrief:
      "Architectural editorial photography direction built around warm white, limestone, charcoal and muted olive. Focuses on daylight, materiality and spatial restraint.",
    palette: [
      { name: "Warm White", hex: "#F5F4EF" },
      { name: "Limestone", hex: "#E2E0D7" },
      { name: "Charcoal", hex: "#20211F" },
      { name: "Muted Olive", hex: "#767E67" },
    ],
    feedPosts: [
      {
        id: "sf-post-1",
        headline: "SPACES SHAPED WITH INTENTION.",
        subline: "RESIDENTIAL ARCHITECTURE",
        imagePath: "/images/campaigns/stillform/feed-1-v2.png",
        caption:
          "Architecture should feel quiet long after completion. We begin every residential brief by studying how light, breeze and daily routines move through a site.",
        hashtags: ["#StillformStudio", "#AustralianArchitecture", "#ConceptCampaign"],
      },
      {
        id: "sf-post-2",
        headline: "THE QUIET BEAUTY OF MATERIALS.",
        subline: "STONE, TIMBER & BRONZE",
        imagePath: "/images/campaigns/stillform/feed-2-v2.png",
        caption:
          "We favour materials that age gracefully with touch and time—honed limestone, local timber and unlacquered hardware.",
        hashtags: ["#MaterialPalette", "#InteriorArchitecture", "#ConceptCampaign"],
      },
      {
        id: "sf-post-3",
        headline: "LET LIGHT DEFINE THE SPACE.",
        subline: "SPATIAL STORYTELLING",
        imagePath: "/images/campaigns/stillform/feed-3-v2.png",
        caption:
          "Natural light is our primary building material. Carefully placed apertures turn shifting daylight into a calm daily rhythm.",
        hashtags: ["#DaylightDesign", "#ContemporaryHomes", "#ConceptCampaign"],
      },
    ],
    stories: [
      {
        id: "sf-story-1",
        headline: "Design begins with an idea.",
        cta: "EXPLORE PROJECTS",
        imagePath: "/images/campaigns/stillform/story-1-v2.png",
      },
      {
        id: "sf-story-2",
        headline: "Material. Light. Form.",
        cta: "DISCOVER OUR APPROACH",
        imagePath: "/images/campaigns/stillform/story-2-v2.png",
      },
      {
        id: "sf-story-3",
        headline: "Good design feels considered.",
        cta: "EXPLORE STILLFORM",
        imagePath: "/images/campaigns/stillform/story-3-v2.png",
      },
    ],
    reelCovers: [
      {
        id: "sf-reel-1",
        title: "MATERIAL PALETTE WALKTHROUGH",
        hook: "Three finishes we return to on every project.",
        imagePath: "/images/campaigns/stillform/reel-1-v2.png",
      },
      {
        id: "sf-reel-2",
        title: "DESIGNING FOR MORNING LIGHT",
        hook: "How orientation shapes a calm living room.",
        imagePath: "/images/campaigns/stillform/reel-2-v2.png",
      },
    ],
    exampleCaptions: {
      educational:
        "Orientation comes before floorplan. Mapping winter sun angles early in concept design reduces reliance on artificial heating and cooling year-round.",
      promotional:
        "Planning a residential build or architectural renovation? Explore our recent concept studies and studio process online.",
      storyPoll: "Which timber tone do you prefer? [Natural Oak] / [Smoked Ash]",
    },
  },
  {
    slug: "velora",
    brandName: "VELORA HOME CARE",
    handle: "@velora.homecare",
    market: "United Kingdom",
    theme: "A HIGHER STANDARD OF CLEAN.",
    creativeBrief:
      "Quiet-luxury residential home-care direction in champagne, ivory, charcoal and warm bronze. Positions housekeeping around discretion, calm spaces and surface-safe care.",
    palette: [
      { name: "Ivory", hex: "#F7F4EE" },
      { name: "Champagne", hex: "#E6DDD0" },
      { name: "Charcoal", hex: "#20211F" },
      { name: "Warm Bronze", hex: "#A77D5D" },
    ],
    feedPosts: [
      {
        id: "vl-post-1",
        headline: "COME HOME TO A DIFFERENT FEELING.",
        subline: "DISCREET RESIDENTIAL CARE",
        imagePath: "/images/campaigns/velora/feed-1-v2.png",
        caption:
          "There is a distinct calm in walking through the door when everything has already been taken care of. Consistent schedules and surface-safe care.",
        hashtags: ["#VeloraHomeCare", "#LondonLiving", "#ConceptCampaign"],
      },
      {
        id: "vl-post-2",
        headline: "THE DETAILS MATTER.",
        subline: "SURFACE-SAFE BOTANICAL CARE",
        imagePath: "/images/campaigns/velora/feed-2-v2.png",
        caption:
          "Natural marble, brushed brass and oiled oak each need the right touch. We match our care routine to the finishes in your home.",
        hashtags: ["#HomeCare", "#InteriorCare", "#ConceptCampaign"],
      },
      {
        id: "vl-post-3",
        headline: "MAKE SPACE FOR WHAT MATTERS.",
        subline: "REGULAR & SEASONAL HOUSEKEEPING",
        imagePath: "/images/campaigns/velora/feed-3-v2.png",
        caption:
          "Give your weekends back. Request a tailored home care quote online in under two minutes.",
        hashtags: ["#LondonHomes", "#CalmSpaces", "#ConceptCampaign"],
      },
    ],
    stories: [
      {
        id: "vl-story-1",
        headline: "A more considered kind of home care.",
        cta: "EXPLORE SERVICES",
        imagePath: "/images/campaigns/velora/story-1-v2.png",
      },
      {
        id: "vl-story-2",
        headline: "Your home. Thoughtfully cared for.",
        cta: "DISCOVER VELORA",
        imagePath: "/images/campaigns/velora/story-2-v2.png",
      },
      {
        id: "vl-story-3",
        headline: "Ready for a fresh start?",
        cta: "REQUEST A QUOTE",
        imagePath: "/images/campaigns/velora/story-3-v2.png",
      },
    ],
    reelCovers: [
      {
        id: "vl-reel-1",
        title: "CARING FOR NATURAL MARBLE",
        hook: "Three everyday habits that protect stone surfaces.",
        imagePath: "/images/campaigns/velora/reel-1-v2.png",
      },
      {
        id: "vl-reel-2",
        title: "END-OF-TENANCY CHECKLIST",
        hook: "What property managers actually inspect.",
        imagePath: "/images/campaigns/velora/reel-2-v2.png",
      },
    ],
    exampleCaptions: {
      educational:
        "Acidic sprays can etch honed marble and limestone over time. Always opt for a pH-neutral cleaner and a soft microfibre cloth.",
      promotional:
        "Looking for reliable weekly housekeeping or an end-of-tenancy reset in London? Request a tailored quote through our website.",
      storyPoll: "Your favourite home reset day? [Friday Afternoon] / [Monday Morning]",
    },
  },
];

export function getSocialBrandBySlug(slug: string): SocialCampaignBrand | undefined {
  return socialCampaigns.find((c) => c.slug === slug);
}
