export const siteConfig = {
  name: "ALAN DSOUZA",
  wordmark: "ALAN DSOUZA.",
  title: "Alan Dsouza — Independent Web Designer & Digital Marketer",
  shortTitle: "Independent Web Designer & Digital Marketer",
  tagline: "DESIGNING. BUILDING. GROWING.",
  secondaryTagline: "CREATIVE THINKING / TECHNICAL EXECUTION / DIGITAL GROWTH.",
  description:
    "I design and develop modern digital experiences, improve website search foundations and create engaging social media content for growing businesses.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://alandsouza.example",
  availability: {
    // Only displays live availability if explicitly configured; otherwise shows neutral status
    isLiveConfigured: Boolean(process.env.NEXT_PUBLIC_AVAILABILITY_STATUS),
    label:
      process.env.NEXT_PUBLIC_AVAILABILITY_STATUS ||
      "INDEPENDENT DIGITAL FREELANCER / OPEN TO PROJECT ENQUIRIES",
  },
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "adsouza978@gmail.com",
    isEmailPlaceholder: false,
    linkedinUrl:
      process.env.NEXT_PUBLIC_LINKEDIN_URL ||
      "https://www.linkedin.com/in/alan-dsouza-smm",
    githubUrl: process.env.NEXT_PUBLIC_GITHUB_URL || "https://github.com/alan732",
    contactEndpoint:
      process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ||
      "https://formsubmit.co/ajax/adsouza978@gmail.com",
  },
  navLinks: [
    { label: "HOME", href: "/" },
    { label: "WORK", href: "/work" },
    { label: "EXPERIMENTS", href: "/experiments" },
    { label: "ABOUT", href: "/about" },
    { label: "STACK", href: "/stack" },
  ],
  exploreLinks: [
    { label: "SEO / SEARCH VISIBILITY", href: "/seo" },
    { label: "SOCIAL / CREATIVE CAMPAIGNS", href: "/social" },
    { label: "CONTACT", href: "/contact" },
  ],
} as const;
