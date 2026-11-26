import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { StackGrid } from "@/components/StackGrid";
import { ScrollReveal } from "@/components/ScrollReveal";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Tools & Stack",
  description:
    "The tools, frameworks and platforms I use to design, build and grow digital projects — from Next.js and Tailwind to SEO tooling and social creative tools.",
  alternates: { canonical: `${siteConfig.url}/stack` },
};

export default function StackPage() {
  return (
    <div className="pt-28 pb-24">
      {/* Page Header */}
      <section className="px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto mb-16">
        <ScrollReveal>
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)] block mb-4">
            Tools &amp; Workflow
          </span>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-[var(--text-primary)] leading-[1.05] mb-6">
            TOOLS I USE TO
            <br />
            <span className="font-serif italic font-normal">Turn ideas into reality.</span>
          </h1>
          <p className="text-[var(--text-secondary)] font-sans text-lg max-w-2xl leading-relaxed">
            I work across design, development, SEO and social media — so my toolkit
            spans multiple disciplines. These are the tools and platforms I reach for
            most often. I&apos;m always learning, so this list evolves.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="mt-8 border border-[var(--border)] rounded-sm p-5 bg-[var(--surface)]">
            <p className="font-mono text-xs text-[var(--text-secondary)] leading-relaxed">
              Note: No certifications or formal qualifications are claimed here. This
              reflects hands-on experience with these tools through self-directed
              projects, learning and practical application.
            </p>
          </div>
        </ScrollReveal>
      </section>

      {/* Stack Grid */}
      <StackGrid />

      {/* What I&apos;m Exploring */}
      <section className="px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto mt-20 pt-20 border-t border-[var(--border)]">
        <ScrollReveal>
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)] block mb-4">
            Currently Exploring
          </span>
          <h2 className="font-display text-3xl font-bold text-[var(--text-primary)] mb-8">
            WHAT&apos;S NEXT.
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                label: "AI-Assisted Design",
                desc: "Integrating AI tools into the creative workflow — from generative assets to AI-accelerated prototyping and iteration.",
              },
              {
                label: "Motion & Interaction",
                desc: "Deepening my understanding of Framer Motion, GSAP and refined animation principles for more expressive interfaces.",
              },
              {
                label: "Content Strategy",
                desc: "Connecting SEO data with content planning — understanding how to build topical authority and content architecture systematically.",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="bg-[var(--surface)] border border-[var(--border)] rounded-sm p-6"
              >
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)] block mb-3">
                  {item.label}
                </span>
                <p className="text-[var(--text-secondary)] font-sans text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* CTA */}
      <section className="px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto mt-20 pt-20 border-t border-[var(--border)]">
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-8">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] mb-2">
                HAVE A PROJECT IN MIND?
              </h2>
              <p className="text-[var(--text-secondary)] font-sans">
                Let&apos;s talk about how these tools and my approach could help your business.
              </p>
            </div>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 bg-[var(--accent)] text-[var(--bg)] font-mono text-xs uppercase tracking-[0.16em] px-7 py-4 rounded-sm hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              Get in Touch
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
