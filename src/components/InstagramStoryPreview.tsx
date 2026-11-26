"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { StoryAsset } from "@/data/social-data";

export function InstagramStoryPreview({
  brandName,
  handle,
  story,
  storyIndex,
  totalStories = 3,
  onInspect,
}: {
  brandName: string;
  handle: string;
  story: StoryAsset;
  storyIndex: number;
  totalStories?: number;
  onInspect?: () => void;
}) {
  return (
    <article
      onClick={onInspect}
      className={`relative aspect-[9/16] w-full bg-[#151615] border border-[var(--border)] overflow-hidden rounded-sm ${
        onInspect ? "cursor-pointer group" : ""
      }`}
    >
      <Image
        src={story.imagePath}
        alt={`${brandName} concept story: ${story.headline}`}
        fill
        sizes="(max-width: 768px) 100vw, 25vw"
        className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/65 via-transparent to-black/85"
      />

      <div className="absolute inset-x-0 top-0 p-3.5 space-y-2.5">
        <div
          className="grid gap-1"
          style={{ gridTemplateColumns: `repeat(${totalStories}, 1fr)` }}
        >
          {Array.from({ length: totalStories }).map((_, idx) => (
            <span
              key={idx}
              className={`h-0.5 rounded-full ${
                idx <= storyIndex ? "bg-[#F2F0E9]" : "bg-[#F2F0E9]/35"
              }`}
            />
          ))}
        </div>
        <div className="flex items-center justify-between text-[#F2F0E9]">
          <span className="font-display text-[11px] font-medium">{handle}</span>
          <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#F2F0E9]/80">
            Story · 9:16
          </span>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 p-5 text-[#F2F0E9] space-y-3">
        <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#F2F0E9]/75">
          Concept Story
        </p>
        <h4 className="font-display text-lg font-bold leading-snug">
          {story.headline}
        </h4>
        <div className="inline-flex items-center gap-1.5 bg-[#F2F0E9] text-[#151615] px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em]">
          <span>{story.cta}</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </div>
      </div>
    </article>
  );
}
