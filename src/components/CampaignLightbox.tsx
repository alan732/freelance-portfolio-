"use client";

import { useEffect } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Download } from "lucide-react";

export interface LightboxAsset {
  id: string;
  brandName: string;
  formatLabel: string;
  headline: string;
  subline?: string;
  caption?: string;
  imagePath: string;
  aspect: "4/5" | "9/16";
}

export function CampaignLightbox({
  items,
  activeIndex,
  onClose,
  onNavigate,
}: {
  items: LightboxAsset[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}) {
  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate((activeIndex + 1) % items.length);
      if (e.key === "ArrowLeft")
        onNavigate((activeIndex - 1 + items.length) % items.length);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [activeIndex, items.length, onClose, onNavigate]);

  if (activeIndex === null || !items[activeIndex]) return null;
  const item = items[activeIndex];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`${item.brandName} creative preview`}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[var(--surface)] border border-[var(--border)] grid grid-cols-1 md:grid-cols-12 overflow-hidden max-h-[90vh] rounded-sm"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="absolute top-3 right-3 z-10 p-2 bg-[var(--surface)] border border-[var(--border)] text-[var(--text-primary)] hover:border-[var(--accent)] rounded-sm"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="md:col-span-7 bg-[#151615] flex items-center justify-center p-5">
          <div
            className={`relative w-full overflow-hidden ${
              item.aspect === "4/5"
                ? "max-w-sm aspect-[4/5]"
                : "max-w-[260px] aspect-[9/16]"
            }`}
          >
            <Image
              src={item.imagePath}
              alt={`${item.brandName}: ${item.headline}`}
              fill
              sizes="(max-width: 768px) 90vw, 45vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-[#F2F0E9]">
              {item.subline && (
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#F2F0E9]/80 mb-1">
                  {item.subline}
                </p>
              )}
              <p className="font-display text-lg font-bold leading-tight">
                {item.headline}
              </p>
            </div>
          </div>
        </div>

        <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
          <div className="space-y-4">
            <span className="inline-block font-mono text-[10px] uppercase tracking-[0.16em] px-2.5 py-1 bg-[var(--surface-alt)] border border-[var(--border)] text-[var(--text-primary)] rounded-sm">
              AI-GENERATED CONCEPT CAMPAIGN — FICTIONAL BRAND.
            </span>
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
                {item.brandName} · {item.formatLabel}
              </p>
              <h3 className="font-display text-2xl font-bold text-[var(--text-primary)] mt-1">
                {item.headline}
              </h3>
            </div>
            {item.caption && (
              <p className="text-sm leading-relaxed text-[var(--text-secondary)] border-t border-[var(--border)] pt-4">
                {item.caption}
              </p>
            )}
          </div>

          <div className="pt-6 mt-6 border-t border-[var(--border)] space-y-4">
            <a
              href={item.imagePath}
              download={`${item.id}.png`}
              className="w-full inline-flex items-center justify-center gap-2 bg-[var(--text-primary)] text-[var(--bg)] hover:bg-[var(--accent)] font-mono text-xs uppercase tracking-[0.16em] py-3 px-4 rounded-sm transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Download Asset</span>
            </a>

            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() =>
                  onNavigate((activeIndex - 1 + items.length) % items.length)
                }
                className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-primary)] hover:text-[var(--accent)]"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Prev</span>
              </button>
              <span className="font-mono text-xs text-[var(--text-secondary)]">
                {activeIndex + 1} / {items.length}
              </span>
              <button
                type="button"
                onClick={() => onNavigate((activeIndex + 1) % items.length)}
                className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-primary)] hover:text-[var(--accent)]"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
