import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ExternalLink, Info } from "lucide-react";
import { portfolioProjects, type PortfolioProject } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import { BackToTop } from "./BackToTop";

export function ProjectCaseStudy({ project }: { project: PortfolioProject }) {
  const { caseStudy: cs } = project;
  const relatedProjects = portfolioProjects
    .filter((p) => p.slug !== project.slug)
    .slice(0, 2);

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20 space-y-16">
      {/* Top Bar & Concept Disclosure */}
      <div className="space-y-6">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Selected Work
        </Link>

        <div className="flex items-start gap-3 bg-[var(--surface-alt)] border border-[var(--accent)]/50 p-4 rounded-sm">
          <Info className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-primary)] leading-relaxed">
            {project.conceptDisclosure}
          </p>
        </div>
      </div>

      {/* Header */}
      <header className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-[var(--border)]">
        <div className="lg:col-span-8 space-y-5">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
            {project.number} · {project.category} · {project.market}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.04] text-[var(--text-primary)]">
            {project.title}
          </h1>
          <p className="text-lg sm:text-xl leading-relaxed text-[var(--text-secondary)] max-w-2xl">
            {cs.overview}
          </p>
        </div>

        <div className="lg:col-span-4 bg-[var(--surface)] border border-[var(--border)] p-6 space-y-4 self-start rounded-sm">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
              Industry &amp; Market
            </p>
            <p className="font-display text-base font-semibold text-[var(--text-primary)] mt-1">
              {project.industry} · {project.market}
            </p>
          </div>
          <div className="border-t border-[var(--border)] pt-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-secondary)] mb-2">
              Technologies
            </p>
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.map((t) => (
                <span
                  key={t}
                  className="font-mono text-[10px] uppercase tracking-[0.12em] px-2.5 py-1 bg-[var(--surface-alt)] border border-[var(--border)] text-[var(--text-primary)] rounded-sm"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="border-t border-[var(--border)] pt-3 flex flex-col gap-2.5">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-between bg-[var(--accent)] text-[var(--bg)] px-4 py-2.5 rounded-sm font-mono text-xs uppercase tracking-[0.14em] hover:opacity-90 transition-opacity mb-1"
            >
              <span>Visit Live Concept Site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <Link
              href={project.seoRoute}
              className="inline-flex items-center justify-between font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-primary)] hover:text-[var(--accent)]"
            >
              <span>SEO Demonstration</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href={project.socialRoute}
              className="inline-flex items-center justify-between font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-primary)] hover:text-[var(--accent)]"
            >
              <span>Social Campaign</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Desktop & Mobile Screenshots */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 bg-[var(--surface)] border border-[var(--border)] p-4 sm:p-6 rounded-sm">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-secondary)] mb-3">
            Desktop Concept Preview
          </p>
          <div className="relative aspect-[16/10] w-full overflow-hidden border border-[var(--border)] bg-[var(--surface-alt)]">
            <Image
              src={project.desktopImage}
              alt={`${project.title} desktop concept preview`}
              fill
              sizes="(max-width: 1024px) 100vw, 66vw"
              className="object-cover object-top"
              priority
            />
          </div>
        </div>

        <div className="lg:col-span-4 bg-[var(--surface)] border border-[var(--border)] p-4 sm:p-6 rounded-sm">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-secondary)] mb-3">
            Mobile Responsive Preview
          </p>
          <div className="relative aspect-[9/16] max-w-[260px] mx-auto overflow-hidden border border-[var(--border)] bg-[var(--surface-alt)]">
            <Image
              src={project.mobileImage}
              alt={`${project.title} mobile responsive preview`}
              fill
              sizes="(max-width: 1024px) 60vw, 25vw"
              className="object-cover object-top"
            />
          </div>
        </div>
      </section>

      {/* 01–12 Case Study Breakdown */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[
          { num: "02", title: "Project Objective", text: cs.projectObjective },
          { num: "03", title: "Brand Direction", text: cs.brandDirection },
          { num: "04", title: "Target Audience", text: cs.targetAudience },
          { num: "05", title: "Visual Exploration", text: cs.visualExploration },
        ].map((item) => (
          <div
            key={item.num}
            className="bg-[var(--surface)] border border-[var(--border)] p-7 space-y-3 rounded-sm"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
              {item.num} · {item.title}
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
              {item.text}
            </p>
          </div>
        ))}
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[var(--surface)] border border-[var(--border)] p-7 space-y-4 rounded-sm">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
            06 · Design Decisions
          </p>
          <ul className="space-y-3">
            {cs.designDecisions.map((d) => (
              <li key={d} className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]">
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-[var(--surface)] border border-[var(--border)] p-7 space-y-4 rounded-sm">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
            07 · Main Features
          </p>
          <ul className="space-y-3">
            {cs.mainFeatures.map((f) => (
              <li key={f} className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]">
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[var(--surface)] border border-[var(--border)] p-7 space-y-3 rounded-sm">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
            08 · Responsive Experience
          </p>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {cs.responsiveExperience}
          </p>
        </div>

        <div className="bg-[var(--surface)] border border-[var(--border)] p-7 space-y-3 rounded-sm">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
            09 · Technical Architecture
          </p>
          <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
            {cs.technicalArchitecture.map((t) => (
              <li key={t}>— {t}</li>
            ))}
          </ul>
        </div>

        <div className="bg-[var(--surface)] border border-[var(--border)] p-7 space-y-3 rounded-sm">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
            10 · SEO Considerations
          </p>
          <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
            {cs.seoConsiderations.map((s) => (
              <li key={s}>— {s}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {cs.socialCampaignNote && (
          <div className="bg-[var(--surface-alt)] border border-[var(--border)] p-7 space-y-4 rounded-sm">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
              11 · Social Campaign Concept
            </p>
            <p className="text-sm leading-relaxed text-[var(--text-primary)]">
              {cs.socialCampaignNote}
            </p>
            <Link
              href={project.socialRoute}
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-primary)] hover:text-[var(--accent)]"
            >
              <span>View Campaign Assets</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        )}

        <div className="bg-[var(--surface)] border border-[var(--border)] p-7 space-y-3 rounded-sm">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
            12 · What I Learned
          </p>
          <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
            {cs.whatILearned}
          </p>
        </div>
      </section>

      {/* Related Projects */}
      <section className="pt-8 border-t border-[var(--border)] space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
            Related Concept Projects
          </h2>
          <BackToTop />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {relatedProjects.map((rel) => (
            <ProjectCard key={rel.slug} project={rel} />
          ))}
        </div>
      </section>
    </div>
  );
}
