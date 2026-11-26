"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface Capability {
  number: string;
  title: string;
  description: string;
  skills: string[];
}

const CAPABILITIES: Capability[] = [
  {
    number: "01",
    title: "DIGITAL DESIGN & DEVELOPMENT.",
    description: "Creating modern, responsive websites and digital experiences.",
    skills: [
      "Website design",
      "Frontend development",
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "E-commerce",
      "Responsive design",
    ],
  },
  {
    number: "02",
    title: "SEARCH ENGINE OPTIMISATION.",
    description:
      "Improving website structure and search foundations through practical SEO work.",
    skills: [
      "Technical SEO",
      "Keyword research",
      "On-page SEO",
      "Internal linking",
      "Metadata",
      "Image optimisation",
      "Search Console",
      "SEO reporting",
    ],
  },
  {
    number: "03",
    title: "SOCIAL MEDIA & CONTENT.",
    description:
      "Creating coherent social media identities and content systems.",
    skills: [
      "Instagram content design",
      "Social media strategy",
      "Feed layouts",
      "Stories",
      "Reels concepts",
      "Captions",
      "Content calendars",
      "Campaign creative",
    ],
  },
];

export function CapabilitySection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section className="border-b border-[var(--border)] bg-[var(--bg)]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-28 space-y-12">
        <div className="max-w-3xl space-y-3">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
            CAPABILITIES &amp; SERVICES
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[var(--text-primary)]">
            WHAT I BRING TO THE TABLE.
          </h2>
        </div>

        <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {CAPABILITIES.map((cap, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={cap.number} className="py-6 sm:py-8">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-start sm:items-center justify-between gap-4 text-left group"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-8">
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
                      {cap.number}
                    </span>
                    <span className="font-display text-xl sm:text-2xl font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                      {cap.title}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-[var(--text-secondary)] shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[var(--accent)]" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="mt-5 sm:pl-14 space-y-5">
                    <p className="text-base text-[var(--text-secondary)] max-w-2xl">
                      {cap.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {cap.skills.map((skill) => (
                        <span
                          key={skill}
                          className="font-mono text-xs px-3.5 py-1.5 bg-[var(--surface)] border border-[var(--border)] text-[var(--text-primary)] rounded-sm"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
