"use client";

import { useState } from "react";
import { Info } from "lucide-react";
import { ExperimentCard } from "./ExperimentCard";

export function MetaPreview() {
  const [title, setTitle] = useState(
    "Alan Dsouza — Independent Web Designer & Digital Marketer"
  );
  const [slug, setSlug] = useState("services/web-design");
  const [description, setDescription] = useState(
    "Modern, responsive websites, practical technical SEO and social media creative for growing businesses in Australia, the UK and worldwide."
  );

  const cleanSlug = slug.replace(/^\/+/, "");
  const titleLen = title.length;
  const descLen = description.length;

  return (
    <ExperimentCard
      number="EXPERIMENT 03"
      title="SEO META PREVIEWER"
      subtitle="Simulated search snippet & character-length guide"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 space-y-4">
          <label className="block space-y-1.5">
            <div className="flex justify-between font-mono text-[11px] uppercase tracking-[0.14em]">
              <span className="text-[var(--text-secondary)]">Website Title</span>
              <span
                className={
                  titleLen > 60 ? "text-amber-600 dark:text-amber-400" : "text-[var(--accent)]"
                }
              >
                {titleLen} / 60 chars
              </span>
            </div>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-[var(--bg)] border border-[var(--border)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] rounded-sm"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
              URL Slug
            </span>
            <input
              type="text"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              className="w-full bg-[var(--bg)] border border-[var(--border)] px-3.5 py-2.5 font-mono text-xs text-[var(--text-primary)] rounded-sm"
            />
          </label>

          <label className="block space-y-1.5">
            <div className="flex justify-between font-mono text-[11px] uppercase tracking-[0.14em]">
              <span className="text-[var(--text-secondary)]">Meta Description</span>
              <span
                className={
                  descLen > 160 ? "text-amber-600 dark:text-amber-400" : "text-[var(--accent)]"
                }
              >
                {descLen} / 160 chars
              </span>
            </div>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-[var(--bg)] border border-[var(--border)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] rounded-sm"
            />
          </label>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div className="bg-[var(--bg)] border border-[var(--border)] p-6 rounded-sm space-y-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-secondary)] mb-3">
              Simulated Search Snippet Preview
            </p>
            <p className="text-xs text-[var(--text-secondary)] truncate">
              https://example.com/{cleanSlug}
            </p>
            <h3 className="text-lg sm:text-xl font-medium text-[#1a0dab] dark:text-[#8ab4f8] leading-snug break-words">
              {title || "Page Title Preview"}
            </h3>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed break-words">
              {description || "Enter a meta description to preview how your summary reads."}
            </p>
          </div>

          <div className="flex items-start gap-2.5 bg-[var(--surface-alt)] border border-[var(--border)] p-3.5 rounded-sm">
            <Info className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              This is a formatting reference only—it does not predict or
              guarantee how Google will actually render or rewrite your snippet
              in live search results.
            </p>
          </div>
        </div>
      </div>
    </ExperimentCard>
  );
}
