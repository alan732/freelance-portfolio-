import { personalJourneyMilestones } from "@/data/stack-and-journey";

export function JourneyTimeline() {
  return (
    <section className="border-b border-[var(--border)] bg-[var(--surface-alt)]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-24 space-y-12">
        <div className="max-w-3xl space-y-3">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
            PERSONAL JOURNEY
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[var(--text-primary)]">
            ALWAYS LEARNING. ALWAYS BUILDING.
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            Self-directed learning milestones and portfolio concept explorations.
          </p>
        </div>

        <div className="space-y-4">
          {personalJourneyMilestones.map((m) => (
            <div
              key={m.step}
              className="bg-[var(--surface)] border border-[var(--border)] p-6 sm:p-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start rounded-sm"
            >
              <div className="md:col-span-3 flex items-center gap-3">
                <span className="font-mono text-xs text-[var(--accent)]">
                  {m.step}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] bg-[var(--surface-alt)] border border-[var(--border)] px-2.5 py-1 text-[var(--text-secondary)] rounded-sm">
                  {m.tag}
                </span>
              </div>
              <div className="md:col-span-4">
                <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                  {m.title}
                </h3>
              </div>
              <div className="md:col-span-5">
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {m.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
