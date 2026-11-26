import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProjectCard } from "@/components/ProjectCard";
import { ScrollReveal } from "@/components/ScrollReveal";
import { portfolioProjects } from "@/data/projects";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Selected Work",
  description:
    "A collection of fictional concept projects demonstrating website design, development and digital marketing capabilities.",
  alternates: { canonical: `${siteConfig.url}/work` },
};

export default function WorkPage() {
  return (
    <div className="pt-28 pb-24">
      {/* Page Header */}
      <section className="px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto mb-16">
        <ScrollReveal>
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)] block mb-4">
            Portfolio
          </span>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-[var(--text-primary)] leading-[1.05] mb-6">
            SELECTED
            <br />
            <span className="font-serif italic font-normal">Work.</span>
          </h1>
          <p className="text-[var(--text-secondary)] font-sans text-lg max-w-2xl leading-relaxed">
            Each project below is a fictional concept created to demonstrate my approach to
            website design, development and digital thinking. No real clients or businesses
            are represented.
          </p>
        </ScrollReveal>

        {/* Concept Disclosure */}
        <ScrollReveal delay={0.1}>
          <div className="mt-8 border border-[var(--border)] rounded-sm p-5 bg-[var(--surface)] flex gap-4">
            <span className="font-mono text-xs text-[var(--accent)] uppercase tracking-widest shrink-0 mt-0.5">
              Note
            </span>
            <p className="font-mono text-xs text-[var(--text-secondary)] leading-relaxed">
              All brand names, identities and project materials presented here are fictional
              portfolio concepts. They are not real businesses, existing websites, or actual
              client work. Created to illustrate creative direction, technical capability
              and digital marketing thinking.
            </p>
          </div>
        </ScrollReveal>
      </section>

      {/* Projects Grid */}
      <section className="px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {portfolioProjects.map((project, i) => (
            <ScrollReveal key={project.slug} delay={i * 0.08}>
              <ProjectCard project={project} />
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto mt-20 pt-20 border-t border-[var(--border)]">
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-8">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] mb-2">
                INTERESTED IN WORKING TOGETHER?
              </h2>
              <p className="text-[var(--text-secondary)] font-sans">
                I&apos;m available for select projects. Let&apos;s talk about yours.
              </p>
            </div>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 bg-[var(--accent)] text-[var(--bg)] font-mono text-xs uppercase tracking-[0.16em] px-7 py-4 rounded-sm hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              Start a Conversation
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
