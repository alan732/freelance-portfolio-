import type { ReactNode } from "react";

interface ExperimentCardProps {
  number: string;
  title: string;
  subtitle: string;
  children: ReactNode;
}

export function ExperimentCard({
  number,
  title,
  subtitle,
  children,
}: ExperimentCardProps) {
  return (
    <section className="bg-[var(--surface)] border border-[var(--border)] rounded-sm overflow-hidden">
      <div className="px-6 sm:px-8 py-5 border-b border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[var(--surface-alt)]">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
            {number}
          </span>
          <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)]">
            {title}
          </h2>
        </div>
        <p className="font-mono text-[11px] text-[var(--text-secondary)]">
          {subtitle}
        </p>
      </div>
      <div className="p-6 sm:p-8">{children}</div>
    </section>
  );
}
