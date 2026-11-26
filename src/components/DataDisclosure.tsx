import { Info } from "lucide-react";
import { SYNTHETIC_DATA_DISCLOSURE } from "@/data/seo-data";

export function DataDisclosure({
  compact = false,
  className = "",
  message,
}: {
  compact?: boolean;
  className?: string;
  message?: string;
}) {
  return (
    <div
      role="note"
      className={`flex items-start sm:items-center gap-3 bg-[var(--surface-alt)] border border-[var(--accent)]/60 text-[var(--text-primary)] rounded-sm ${
        compact ? "px-3.5 py-2.5" : "px-4 py-3"
      } ${className}`}
    >
      <Info className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5 sm:mt-0" />
      <p className="font-mono text-[11px] uppercase tracking-[0.14em] leading-relaxed">
        {message ?? SYNTHETIC_DATA_DISCLOSURE}
      </p>
    </div>
  );
}
