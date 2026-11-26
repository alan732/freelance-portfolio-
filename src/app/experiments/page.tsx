"use client";

import { ExperimentCard } from "@/components/ExperimentCard";
import { GradientPlayground } from "@/components/GradientPlayground";
import { TypographyPlayground } from "@/components/TypographyPlayground";
import { MetaPreview } from "@/components/MetaPreview";
import { SocialPostBuilder } from "@/components/SocialPostBuilder";
import { ScrollReveal } from "@/components/ScrollReveal";

const experiments = [
  {
    id: "gradient",
    number: "01",
    title: "GRADIENT PLAYGROUND",
    subtitle:
      "Build and explore CSS gradients interactively. Adjust colours, angle, blur and copy the output directly.",
    component: <GradientPlayground />,
  },
  {
    id: "typography",
    number: "02",
    title: "TYPOGRAPHY EXPLORER",
    subtitle:
      "Explore type scale, weight and tracking combinations side by side. Useful for rapid typographic decision-making.",
    component: <TypographyPlayground />,
  },
  {
    id: "meta",
    number: "03",
    title: "META PREVIEW SIMULATOR",
    subtitle:
      "Simulate how a page title and description appear in a Google search result snippet with live character-count feedback.",
    component: <MetaPreview />,
  },
  {
    id: "social",
    number: "04",
    title: "SOCIAL POST BUILDER",
    subtitle:
      "Design a styled 4:5 social post with custom text, background and typography — then download it as a PNG.",
    component: <SocialPostBuilder />,
  },
];

export default function ExperimentsPage() {
  return (
    <div className="pt-28 pb-24">
      {/* Page Header */}
      <section className="px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto mb-16">
        <ScrollReveal>
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)] block mb-4">
            Creative Workspace
          </span>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-[var(--text-primary)] leading-[1.05] mb-6">
            EXPERIMENTS.
          </h1>
          <p className="text-[var(--text-secondary)] font-sans text-lg max-w-2xl leading-relaxed">
            An interactive creative workspace. These are small tools and playgrounds I
            built to explore ideas in design, typography and digital marketing. Try them
            out — they all work in the browser.
          </p>
        </ScrollReveal>
      </section>

      {/* Experiments */}
      <section className="px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto space-y-10">
        {experiments.map((exp, i) => (
          <ScrollReveal key={exp.id} delay={i * 0.06}>
            <ExperimentCard
              number={exp.number}
              title={exp.title}
              subtitle={exp.subtitle}
            >
              {exp.component}
            </ExperimentCard>
          </ScrollReveal>
        ))}
      </section>
    </div>
  );
}
