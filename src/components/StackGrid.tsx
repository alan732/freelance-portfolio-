import { stackCategories } from "@/data/stack-and-journey";

export function StackGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {stackCategories.map((cat, idx) => (
        <article
          key={cat.id}
          className="bg-[var(--surface)] border border-[var(--border)] p-7 rounded-sm flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-4 mb-5">
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
                0{idx + 1}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                Category
              </span>
            </div>

            <h2 className="font-display text-xl font-bold text-[var(--text-primary)] mb-2">
              {cat.title}
            </h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-6">
              {cat.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-2 pt-4 border-t border-[var(--border)]">
            {cat.items.map((item) => (
              <span
                key={item}
                className="font-mono text-xs px-3 py-1.5 bg-[var(--bg)] border border-[var(--border)] text-[var(--text-primary)] rounded-sm"
              >
                {item}
              </span>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}
