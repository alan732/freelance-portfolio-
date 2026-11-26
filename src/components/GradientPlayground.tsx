"use client";

import { useState } from "react";
import { Copy, Check, RotateCcw } from "lucide-react";
import { ExperimentCard } from "./ExperimentCard";

const DEFAULT_STATE = {
  primary: "#A77D5D",
  secondary: "#20211F",
  angle: 135,
  blur: 0,
};

export function GradientPlayground() {
  const [primary, setPrimary] = useState(DEFAULT_STATE.primary);
  const [secondary, setSecondary] = useState(DEFAULT_STATE.secondary);
  const [angle, setAngle] = useState(DEFAULT_STATE.angle);
  const [blur, setBlur] = useState(DEFAULT_STATE.blur);
  const [copied, setCopied] = useState(false);

  const gradientCss = `linear-gradient(${angle}deg, ${primary}, ${secondary})`;
  const fullCss = `background: ${gradientCss};${
    blur > 0 ? `\nfilter: blur(${blur}px);` : ""
  }`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullCss);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleReset = () => {
    setPrimary(DEFAULT_STATE.primary);
    setSecondary(DEFAULT_STATE.secondary);
    setAngle(DEFAULT_STATE.angle);
    setBlur(DEFAULT_STATE.blur);
  };

  return (
    <ExperimentCard
      number="EXPERIMENT 01"
      title="GRADIENT PLAYGROUND"
      subtitle="Interactive CSS gradient & blur generator"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Controls */}
        <div className="lg:col-span-5 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <label className="block space-y-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                Primary Colour
              </span>
              <div className="flex items-center gap-2 border border-[var(--border)] bg-[var(--bg)] p-2 rounded-sm">
                <input
                  type="color"
                  value={primary}
                  onChange={(e) => setPrimary(e.target.value)}
                  aria-label="Primary gradient colour"
                  className="w-8 h-8 cursor-pointer bg-transparent border-0"
                />
                <span className="font-mono text-xs text-[var(--text-primary)] uppercase">
                  {primary}
                </span>
              </div>
            </label>

            <label className="block space-y-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                Secondary Colour
              </span>
              <div className="flex items-center gap-2 border border-[var(--border)] bg-[var(--bg)] p-2 rounded-sm">
                <input
                  type="color"
                  value={secondary}
                  onChange={(e) => setSecondary(e.target.value)}
                  aria-label="Secondary gradient colour"
                  className="w-8 h-8 cursor-pointer bg-transparent border-0"
                />
                <span className="font-mono text-xs text-[var(--text-primary)] uppercase">
                  {secondary}
                </span>
              </div>
            </label>
          </div>

          <label className="block space-y-2">
            <div className="flex justify-between font-mono text-[11px] uppercase tracking-[0.14em]">
              <span className="text-[var(--text-secondary)]">Gradient Angle</span>
              <span className="text-[var(--text-primary)]">{angle}°</span>
            </div>
            <input
              type="range"
              min={0}
              max={360}
              value={angle}
              onChange={(e) => setAngle(Number(e.target.value))}
              className="w-full accent-[var(--accent)]"
            />
          </label>

          <label className="block space-y-2">
            <div className="flex justify-between font-mono text-[11px] uppercase tracking-[0.14em]">
              <span className="text-[var(--text-secondary)]">Softness / Blur</span>
              <span className="text-[var(--text-primary)]">{blur}px</span>
            </div>
            <input
              type="range"
              min={0}
              max={32}
              value={blur}
              onChange={(e) => setBlur(Number(e.target.value))}
              className="w-full accent-[var(--accent)]"
            />
          </label>

          <pre className="bg-[var(--bg)] border border-[var(--border)] p-3.5 font-mono text-xs text-[var(--text-primary)] overflow-x-auto rounded-sm">
            {fullCss}
          </pre>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 bg-[var(--text-primary)] text-[var(--bg)] hover:bg-[var(--accent)] font-mono text-xs uppercase tracking-[0.14em] px-5 py-2.5 rounded-sm transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? "Copied CSS" : "Copy CSS"}</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--bg)] text-[var(--text-primary)] hover:border-[var(--accent)] font-mono text-xs uppercase tracking-[0.14em] px-4 py-2.5 rounded-sm transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Live Preview */}
        <div className="lg:col-span-7">
          <div className="relative h-72 sm:h-80 border border-[var(--border)] overflow-hidden rounded-sm bg-[var(--bg)]">
            <div
              className="absolute inset-0 transition-all duration-200"
              style={{
                background: gradientCss,
                filter: blur > 0 ? `blur(${blur}px)` : undefined,
                transform: blur > 0 ? "scale(1.08)" : undefined,
              }}
            />
            <div className="relative z-10 h-full flex items-end p-6">
              <span className="bg-[var(--bg)]/88 backdrop-blur-xs border border-[var(--border)] px-3 py-1.5 font-mono text-[11px] text-[var(--text-primary)] rounded-sm">
                Live Gradient Surface · {angle}°
              </span>
            </div>
          </div>
        </div>
      </div>
    </ExperimentCard>
  );
}
