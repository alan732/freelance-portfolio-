"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { ExperimentCard } from "./ExperimentCard";

const FONT_OPTIONS = [
  { id: "display", label: "Space Grotesk", cssVar: "var(--font-space-grotesk)" },
  { id: "serif", label: "Instrument Serif", cssVar: "var(--font-instrument-serif)" },
  { id: "sans", label: "Inter", cssVar: "var(--font-inter)" },
  { id: "mono", label: "DM Mono", cssVar: "var(--font-dm-mono)" },
] as const;

const DEFAULTS = {
  text: "Designing. Building. Growing.",
  size: 44,
  weight: 600,
  tracking: -0.02,
  fontId: "display" as (typeof FONT_OPTIONS)[number]["id"],
};

export function TypographyPlayground() {
  const [text, setText] = useState(DEFAULTS.text);
  const [size, setSize] = useState(DEFAULTS.size);
  const [weight, setWeight] = useState(DEFAULTS.weight);
  const [tracking, setTracking] = useState(DEFAULTS.tracking);
  const [fontId, setFontId] = useState(DEFAULTS.fontId);

  const selectedFont =
    FONT_OPTIONS.find((f) => f.id === fontId) ?? FONT_OPTIONS[0];

  const handleReset = () => {
    setText(DEFAULTS.text);
    setSize(DEFAULTS.size);
    setWeight(DEFAULTS.weight);
    setTracking(DEFAULTS.tracking);
    setFontId(DEFAULTS.fontId);
  };

  return (
    <ExperimentCard
      number="EXPERIMENT 02"
      title="TYPOGRAPHY PLAYGROUND"
      subtitle="Live local font specimen & spacing tester"
    >
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-end">
          <label className="md:col-span-5 block space-y-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
              Preview Text
            </span>
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type custom headline..."
              className="w-full bg-[var(--bg)] border border-[var(--border)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] rounded-sm"
            />
          </label>

          <label className="md:col-span-3 block space-y-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
              Local Font Family
            </span>
            <select
              value={fontId}
              onChange={(e) =>
                setFontId(e.target.value as (typeof FONT_OPTIONS)[number]["id"])
              }
              className="w-full bg-[var(--bg)] border border-[var(--border)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] rounded-sm"
            >
              {FONT_OPTIONS.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.label}
                </option>
              ))}
            </select>
          </label>

          <label className="md:col-span-2 block space-y-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
              Weight
            </span>
            <select
              value={weight}
              onChange={(e) => setWeight(Number(e.target.value))}
              className="w-full bg-[var(--bg)] border border-[var(--border)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] rounded-sm"
            >
              {[400, 500, 600, 700].map((w) => (
                <option key={w} value={w}>
                  {w}
                </option>
              ))}
            </select>
          </label>

          <div className="md:col-span-2">
            <button
              type="button"
              onClick={handleReset}
              className="w-full inline-flex items-center justify-center gap-2 border border-[var(--border)] bg-[var(--bg)] text-[var(--text-primary)] hover:border-[var(--accent)] font-mono text-xs uppercase tracking-[0.14em] px-4 py-2.5 rounded-sm transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <label className="block space-y-2">
            <div className="flex justify-between font-mono text-[11px] uppercase tracking-[0.14em]">
              <span className="text-[var(--text-secondary)]">Font Size</span>
              <span className="text-[var(--text-primary)]">{size}px</span>
            </div>
            <input
              type="range"
              min={16}
              max={76}
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
              className="w-full accent-[var(--accent)]"
            />
          </label>

          <label className="block space-y-2">
            <div className="flex justify-between font-mono text-[11px] uppercase tracking-[0.14em]">
              <span className="text-[var(--text-secondary)]">Letter Spacing</span>
              <span className="text-[var(--text-primary)]">{tracking.toFixed(2)}em</span>
            </div>
            <input
              type="range"
              min={-0.06}
              max={0.2}
              step={0.01}
              value={tracking}
              onChange={(e) => setTracking(Number(e.target.value))}
              className="w-full accent-[var(--accent)]"
            />
          </label>
        </div>

        <div className="min-h-40 bg-[var(--bg)] border border-[var(--border)] p-6 sm:p-8 flex items-center rounded-sm overflow-hidden">
          <p
            style={{
              fontFamily: selectedFont.cssVar,
              fontSize: `${size}px`,
              fontWeight: weight,
              letterSpacing: `${tracking}em`,
              lineHeight: 1.12,
            }}
            className="text-[var(--text-primary)] break-words w-full"
          >
            {text || "Enter text above to preview"}
          </p>
        </div>
      </div>
    </ExperimentCard>
  );
}
