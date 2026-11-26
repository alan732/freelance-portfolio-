"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { ExperimentCard } from "./ExperimentCard";

const PALETTE_PRESETS = [
  { name: "Studio Olive", bg: "#6E775E", text: "#F5F4EF" },
  { name: "Espresso", bg: "#2A1F1A", text: "#F5F0E6" },
  { name: "Warm Cream", bg: "#EAE5DA", text: "#20211F" },
  { name: "Charcoal", bg: "#151615", text: "#F2F0E9" },
];

export function SocialPostBuilder() {
  const [bgColor, setBgColor] = useState(PALETTE_PRESETS[0].bg);
  const [textColor, setTextColor] = useState(PALETTE_PRESETS[0].text);
  const [eyebrow, setEyebrow] = useState("CONCEPT CREATIVE · 4:5");
  const [headline, setHeadline] = useState("GOOD DESIGN FEELS CONSIDERED.");
  const [supporting, setSupporting] = useState(
    "A clean promotional layout tester for Instagram feed posts."
  );

  const handleDownloadPng = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle editorial border
    ctx.strokeStyle = textColor;
    ctx.globalAlpha = 0.25;
    ctx.lineWidth = 3;
    ctx.strokeRect(56, 56, canvas.width - 112, canvas.height - 112);
    ctx.globalAlpha = 1;

    // Eyebrow
    ctx.fillStyle = textColor;
    ctx.font = "500 24px monospace";
    ctx.fillText(eyebrow.toUpperCase(), 96, 150);

    // Headline wrapped
    ctx.font = "700 72px sans-serif";
    const words = headline.split(" ");
    let line = "";
    let y = 620;
    for (const word of words) {
      const testLine = line + word + " ";
      if (ctx.measureText(testLine).width > 860 && line !== "") {
        ctx.fillText(line.trim(), 96, y);
        line = word + " ";
        y += 86;
      } else {
        line = testLine;
      }
    }
    if (line.trim()) {
      ctx.fillText(line.trim(), 96, y);
    }

    // Supporting copy
    ctx.globalAlpha = 0.85;
    ctx.font = "400 32px sans-serif";
    const subWords = supporting.split(" ");
    let subLine = "";
    let subY = y + 90;
    for (const word of subWords) {
      const testLine = subLine + word + " ";
      if (ctx.measureText(testLine).width > 860 && subLine !== "") {
        ctx.fillText(subLine.trim(), 96, subY);
        subLine = word + " ";
        subY += 44;
      } else {
        subLine = testLine;
      }
    }
    if (subLine.trim()) {
      ctx.fillText(subLine.trim(), 96, subY);
    }

    const link = document.createElement("a");
    link.download = "social-post-concept.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  return (
    <ExperimentCard
      number="EXPERIMENT 04"
      title="SOCIAL POST BUILDER"
      subtitle="Interactive 4:5 Instagram creative preview & PNG export"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 space-y-5">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-secondary)] mb-2">
              Colour Presets
            </p>
            <div className="flex flex-wrap gap-2">
              {PALETTE_PRESETS.map((preset) => (
                <button
                  key={preset.name}
                  type="button"
                  onClick={() => {
                    setBgColor(preset.bg);
                    setTextColor(preset.text);
                  }}
                  className="inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--bg)] hover:border-[var(--accent)] px-3 py-2 text-xs text-[var(--text-primary)] rounded-sm"
                >
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-[var(--border)]"
                    style={{ backgroundColor: preset.bg }}
                  />
                  <span>{preset.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <label className="block space-y-1.5">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                Background
              </span>
              <input
                type="color"
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                aria-label="Post background colour"
                className="w-full h-10 cursor-pointer border border-[var(--border)] bg-[var(--bg)] p-1 rounded-sm"
              />
            </label>
            <label className="block space-y-1.5">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                Text Colour
              </span>
              <input
                type="color"
                value={textColor}
                onChange={(e) => setTextColor(e.target.value)}
                aria-label="Post text colour"
                className="w-full h-10 cursor-pointer border border-[var(--border)] bg-[var(--bg)] p-1 rounded-sm"
              />
            </label>
          </div>

          <label className="block space-y-1.5">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
              Eyebrow Label
            </span>
            <input
              type="text"
              value={eyebrow}
              onChange={(e) => setEyebrow(e.target.value)}
              className="w-full bg-[var(--bg)] border border-[var(--border)] px-3.5 py-2.5 font-mono text-xs text-[var(--text-primary)] rounded-sm"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
              Headline Text
            </span>
            <input
              type="text"
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
              className="w-full bg-[var(--bg)] border border-[var(--border)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] rounded-sm"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
              Supporting Text
            </span>
            <textarea
              rows={2}
              value={supporting}
              onChange={(e) => setSupporting(e.target.value)}
              className="w-full bg-[var(--bg)] border border-[var(--border)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] rounded-sm"
            />
          </label>

          <button
            type="button"
            onClick={handleDownloadPng}
            className="inline-flex items-center gap-2 bg-[var(--text-primary)] text-[var(--bg)] hover:bg-[var(--accent)] font-mono text-xs uppercase tracking-[0.16em] px-6 py-3 rounded-sm transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Download 1080×1350 PNG</span>
          </button>
        </div>

        {/* 4:5 Preview */}
        <div className="lg:col-span-6 flex justify-center">
          <div
            className="w-full max-w-sm aspect-[4/5] p-8 flex flex-col justify-between border border-[var(--border)] rounded-sm transition-colors"
            style={{ backgroundColor: bgColor, color: textColor }}
          >
            <div
              className="border-b pb-3 font-mono text-[10px] uppercase tracking-[0.18em]"
              style={{ borderColor: `${textColor}33` }}
            >
              {eyebrow}
            </div>
            <div className="space-y-4">
              <h3 className="font-display text-2xl sm:text-3xl font-bold leading-tight">
                {headline}
              </h3>
              <p className="text-sm leading-relaxed opacity-85">{supporting}</p>
            </div>
          </div>
        </div>
      </div>
    </ExperimentCard>
  );
}
