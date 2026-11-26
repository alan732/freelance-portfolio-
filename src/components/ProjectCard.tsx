import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import type { PortfolioProject } from "@/data/projects";

export function ProjectCard({ project }: { project: PortfolioProject }) {
  return (
    <article className="group bg-[var(--surface)] border border-[var(--border)] rounded-sm overflow-hidden flex flex-col justify-between transition-colors hover:border-[var(--accent)]">
      <div>
        <Link
          href={`/work/${project.slug}`}
          className="block relative aspect-[16/10] bg-[var(--surface-alt)] overflow-hidden border-b border-[var(--border)]"
        >
          <Image
            src={project.desktopImage}
            alt={`${project.title} concept website preview`}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
          />
          <span className="absolute top-4 left-4 bg-[var(--bg)]/92 border border-[var(--border)] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-primary)] rounded-sm">
            Fictional Concept
          </span>
        </Link>

        <div className="p-7 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
              {project.number} · {project.market}
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-secondary)]">
              {project.industry}
            </span>
          </div>

          <div>
            <h3 className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]">
              <Link
                href={`/work/${project.slug}`}
                className="hover:text-[var(--accent)] transition-colors"
              >
                {project.title}
              </Link>
            </h3>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-secondary)] mt-1">
              {project.projectType}
            </p>
          </div>

          <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
            {project.briefIntro}
          </p>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="font-mono text-[10px] uppercase tracking-[0.12em] px-2.5 py-1 bg-[var(--surface-alt)] border border-[var(--border)] text-[var(--text-primary)] rounded-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="px-7 sm:px-8 pb-7 pt-4 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
        <Link
          href={`/work/${project.slug}`}
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
        >
          <span>View Case Study</span>
          <ArrowUpRight className="w-4 h-4" />
        </Link>
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)] hover:opacity-80 transition-opacity"
        >
          <span>Live Site</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </article>
  );
}
