import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HeroSection } from "@/components/HeroSection";
import { IntroSection } from "@/components/IntroSection";
import { CapabilitySection } from "@/components/CapabilitySection";
import { ProjectCard } from "@/components/ProjectCard";
import { ScrollReveal } from "@/components/ScrollReveal";
import { portfolioProjects } from "@/data/projects";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
  alternates: { canonical: siteConfig.url },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <IntroSection />
      <CapabilitySection />

      {/* Selected Work */}
      <section className="py-24 sm:py-32 px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)] block mb-3">
                Portfolio
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-[var(--text-primary)] leading-tight">
                SELECTED WORK.
              </h2>
              <p className="mt-4 text-[var(--text-secondary)] font-sans max-w-lg">
                All projects below are fictional concepts created to demonstrate design,
                development and digital marketing capabilities. No real clients are represented.
              </p>
            </div>
            <Link
              href="/work"
              className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-primary)] border border-[var(--border)] px-5 py-3 rounded-sm hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors whitespace-nowrap"
            >
              View All Work
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {portfolioProjects.map((project, i) => (
            <ScrollReveal key={project.slug} delay={i * 0.08}>
              <ProjectCard project={project} />
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* CTA Strip */}
      <section className="bg-[var(--text-primary)] py-24 sm:py-32 px-6 sm:px-10">
        <ScrollReveal>
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)] block">
              Let&apos;s Work Together
            </span>
            <h2 className="font-display text-4xl sm:text-6xl font-bold text-[var(--bg)] leading-tight">
              HAVE AN IDEA?
              <br />
              <span className="font-serif italic font-normal">Let&apos;s make it real.</span>
            </h2>
            <p className="text-[var(--bg)]/60 font-sans max-w-xl mx-auto">
              Whether you need a new website, better search visibility or engaging social
              media content — I&apos;d love to hear about your project.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-[var(--accent)] text-[var(--bg)] font-mono text-xs uppercase tracking-[0.16em] px-8 py-4 rounded-sm hover:opacity-90 transition-opacity"
              >
                Start a Conversation
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/work"
                className="inline-flex items-center justify-center gap-2 border border-[var(--bg)]/30 text-[var(--bg)] font-mono text-xs uppercase tracking-[0.16em] px-8 py-4 rounded-sm hover:border-[var(--bg)]/60 transition-colors"
              >
                Explore My Work
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Quick Links */}
      <section className="py-20 px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Link
              href="/seo"
              className="group bg-[var(--surface)] border border-[var(--border)] rounded-sm p-8 hover:border-[var(--accent)] transition-colors"
            >
              <div className="flex items-start justify-between mb-6">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
                  SEO
                </span>
                <ArrowUpRight className="w-4 h-4 text-[var(--text-secondary)] group-hover:text-[var(--accent)] transition-colors group-hover:translate-x-0.5 group-hover:-translate-y-0.5 duration-200" />
              </div>
              <h3 className="font-display text-2xl font-bold text-[var(--text-primary)] mb-3">
                SEO / SEARCH VISIBILITY.
              </h3>
              <p className="text-[var(--text-secondary)] font-sans text-sm leading-relaxed">
                Explore illustrated SEO demonstrations across four fictional brand concepts,
                covering keyword strategy, technical audits and site structure.
              </p>
            </Link>

            <Link
              href="/social"
              className="group bg-[var(--surface)] border border-[var(--border)] rounded-sm p-8 hover:border-[var(--accent)] transition-colors"
            >
              <div className="flex items-start justify-between mb-6">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
                  Social Media
                </span>
                <ArrowUpRight className="w-4 h-4 text-[var(--text-secondary)] group-hover:text-[var(--accent)] transition-colors group-hover:translate-x-0.5 group-hover:-translate-y-0.5 duration-200" />
              </div>
              <h3 className="font-display text-2xl font-bold text-[var(--text-primary)] mb-3">
                SOCIAL / CREATIVE CAMPAIGNS.
              </h3>
              <p className="text-[var(--text-secondary)] font-sans text-sm leading-relaxed">
                AI-generated concept social media campaigns — feed posts, stories and reel
                covers designed for four fictional brands across Australia and the UK.
              </p>
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
