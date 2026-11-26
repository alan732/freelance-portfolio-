"use client";

import Image from "next/image";
import { Heart, MessageCircle, Send, Bookmark, Maximize2 } from "lucide-react";
import type { FeedPostAsset } from "@/data/social-data";

export function InstagramPostPreview({
  brandName,
  handle,
  post,
  accentHex = "#A77D5D",
  onInspect,
}: {
  brandName: string;
  handle: string;
  post: FeedPostAsset;
  accentHex?: string;
  onInspect?: () => void;
}) {
  return (
    <article className="bg-[var(--surface)] border border-[var(--border)] rounded-sm overflow-hidden flex flex-col justify-between">
      {/* Fictional Profile Header */}
      <div className="px-4 py-3 flex items-center justify-between border-b border-[var(--border)]">
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className="w-7 h-7 rounded-full flex items-center justify-center font-mono text-[10px] text-white shrink-0"
            style={{ backgroundColor: accentHex }}
          >
            {brandName.slice(0, 2)}
          </div>
          <div className="min-w-0">
            <p className="font-display text-xs font-semibold text-[var(--text-primary)] truncate">
              {handle}
            </p>
            <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
              Fictional Brand Concept
            </p>
          </div>
        </div>
        {onInspect && (
          <button
            type="button"
            onClick={onInspect}
            aria-label={`Inspect ${post.headline}`}
            className="p-1.5 text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* 4:5 Feed Artwork */}
      <div
        onClick={onInspect}
        className={`relative aspect-[4/5] w-full overflow-hidden bg-[var(--surface-alt)] ${
          onInspect ? "cursor-pointer group" : ""
        }`}
      >
        <Image
          src={post.imagePath}
          alt={`${brandName} concept feed post: ${post.headline}`}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
        />
        <span className="absolute top-3 left-3 bg-black/70 text-[#F2F0E9] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em]">
          Concept Post · 4:5
        </span>
        <div className="absolute inset-x-0 bottom-0 p-5 text-[#F2F0E9]">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#F2F0E9]/80 mb-1.5">
            {post.subline}
          </p>
          <h4 className="font-display text-lg font-bold leading-tight">
            {post.headline}
          </h4>
        </div>
      </div>

      {/* Visual-only interface icons & caption */}
      <div className="p-4 space-y-2.5">
        <div className="flex items-center justify-between text-[var(--text-primary)]" aria-hidden="true">
          <div className="flex items-center gap-3.5">
            <Heart className="w-4 h-4" />
            <MessageCircle className="w-4 h-4" />
            <Send className="w-4 h-4" />
          </div>
          <Bookmark className="w-4 h-4" />
        </div>
        <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
          <span className="font-semibold text-[var(--text-primary)] mr-1.5">
            {handle}
          </span>
          {post.caption}
        </p>
        <p className="font-mono text-[10px] text-[var(--accent)]">
          {post.hashtags.join(" ")}
        </p>
      </div>
    </article>
  );
}
