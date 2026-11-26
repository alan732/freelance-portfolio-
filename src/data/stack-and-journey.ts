export interface StackCategory {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export const stackCategories: StackCategory[] = [
  {
    id: "web-dev",
    title: "WEB DEVELOPMENT",
    description: "Core languages and modern frameworks I use to build responsive, maintainable websites.",
    items: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
    ],
  },
  {
    id: "design",
    title: "DESIGN",
    description: "Visual systems, wireframing and interface design tools for clean digital presentation.",
    items: [
      "Figma",
      "Canva",
      "Framer",
      "Graphic Design",
      "Responsive UI Design",
    ],
  },
  {
    id: "seo-analytics",
    title: "SEO & ANALYTICS",
    description: "Practical search auditing, keyword structure and measurement tools.",
    items: [
      "Google Search Console",
      "Google Analytics",
      "SEO Auditing",
      "Keyword Research",
      "On-page SEO",
    ],
  },
  {
    id: "social-media",
    title: "SOCIAL MEDIA",
    description: "Content creation, scheduling and short-form visual planning tools.",
    items: [
      "Canva",
      "Meta Business Suite",
      "Instagram Content Strategy",
      "CapCut",
      "Social Media Analytics",
    ],
  },
  {
    id: "ai-automation",
    title: "AI & AUTOMATION",
    description: "Modern AI assistants and workflow tools I explore to speed up ideation and execution.",
    items: [
      "Antigravity",
      "Claude",
      "ChatGPT",
      "Gemini",
      "AI-assisted workflows",
    ],
  },
];

export interface JourneyMilestone {
  step: string;
  tag: string;
  title: string;
  description: string;
}

export const personalJourneyMilestones: JourneyMilestone[] = [
  {
    step: "01",
    tag: "Self-Directed Foundation",
    title: "Started exploring website development",
    description:
      "Began learning HTML, CSS, responsive layout systems and modern frontend tooling to turn visual ideas into working web pages.",
  },
  {
    step: "02",
    tag: "Self-Directed Project",
    title: "Built the first portfolio concepts",
    description:
      "Designed and developed original fictional brand concepts—such as Velora Home Care and Stillform Studio—to practise editorial layout and typography.",
  },
  {
    step: "03",
    tag: "Self-Directed Project",
    title: "Expanded into e-commerce & booking UX",
    description:
      "Explored product variant flows, cart interactions and multi-step booking concepts through Groundstate Coffee Co. and Commonform Barber Studio.",
  },
  {
    step: "04",
    tag: "Self-Directed Practice",
    title: "Started documenting SEO workflows",
    description:
      "Built structured technical SEO checklists, metadata previewers and synthetic reporting dashboards to demonstrate search readiness.",
  },
  {
    step: "05",
    tag: "Self-Directed Creative",
    title: "Developed social media campaign concepts",
    description:
      "Paired website concepts with cohesive Instagram feed posts, Stories, Reel covers and content calendars for each fictional brand.",
  },
];
