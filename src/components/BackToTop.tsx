"use client";

import { ArrowUp } from "lucide-react";

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
    >
      <ArrowUp className="w-3.5 h-3.5" />
      <span>Back to top</span>
    </button>
  );
}
