"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  socialCampaigns,
  SOCIAL_CAMPAIGN_DISCLOSURE,
  type SocialCampaignBrand,
} from "@/data/social-data";
import { InstagramPostPreview } from "./InstagramPostPreview";
import { InstagramStoryPreview } from "./InstagramStoryPreview";
import { CampaignLightbox, type LightboxAsset } from "./CampaignLightbox";

export function SocialCampaignGallery({
  initialBrandSlug,
  hideBrandFilter = false,
}: {
  initialBrandSlug?: string;
  hideBrandFilter?: boolean;
}) {
  const [brandFilter, setBrandFilter] = useState(initialBrandSlug || "all");
  const [formatFilter, setFormatFilter] = useState<"all" | "feed" | "stories" | "reels">("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleBrands: SocialCampaignBrand[] = useMemo(() => {
    if (brandFilter === "all") return socialCampaigns;
    return socialCampaigns.filter((b) => b.slug === brandFilter);
  }, [brandFilter]);

  const lightboxItems: LightboxAsset[] = useMemo(() => {
    const items: LightboxAsset[] = [];
    for (const brand of visibleBrands) {
      if (formatFilter === "all" || formatFilter === "feed") {
        for (const p of brand.feedPosts) {
          items.push({
            id: p.id,
            brandName: brand.brandName,
            formatLabel: "Instagram Feed (4:5)",
            headline: p.headline,
            subline: p.subline,
            caption: p.caption,
            imagePath: p.imagePath,
            aspect: "4/5",
          });
        }
      }
      if (formatFilter === "all" || formatFilter === "stories") {
        for (const s of brand.stories) {
          items.push({
            id: s.id,
            brandName: brand.brandName,
            formatLabel: "Instagram Story (9:16)",
            headline: s.headline,
            subline: s.cta,
            imagePath: s.imagePath,
            aspect: "9/16",
          });
        }
      }
      if (formatFilter === "all" || formatFilter === "reels") {
        for (const r of brand.reelCovers) {
          items.push({
            id: r.id,
            brandName: brand.brandName,
            formatLabel: "Reel Cover (9:16)",
            headline: r.title,
            subline: r.hook,
            imagePath: r.imagePath,
            aspect: "9/16",
          });
        }
      }
    }
    return items;
  }, [visibleBrands, formatFilter]);

  const openById = (id: string) => {
    const idx = lightboxItems.findIndex((i) => i.id === id);
    if (idx !== -1) setLightboxIndex(idx);
  };

  return (
    <div className="space-y-12">
      {/* Filter Bar */}
      <div className="bg-[var(--surface)] border border-[var(--border)] p-5 rounded-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {!hideBrandFilter && (
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setBrandFilter("all")}
              className={`font-mono text-[11px] uppercase tracking-[0.14em] px-3.5 py-2 border rounded-sm transition-colors ${
                brandFilter === "all"
                  ? "bg-[var(--text-primary)] text-[var(--bg)] border-[var(--text-primary)]"
                  : "bg-[var(--bg)] text-[var(--text-primary)] border-[var(--border)] hover:border-[var(--accent)]"
              }`}
            >
              All Brands
            </button>
            {socialCampaigns.map((c) => (
              <button
                key={c.slug}
                type="button"
                onClick={() => setBrandFilter(c.slug)}
                className={`font-mono text-[11px] uppercase tracking-[0.14em] px-3.5 py-2 border rounded-sm transition-colors ${
                  brandFilter === c.slug
                    ? "bg-[var(--text-primary)] text-[var(--bg)] border-[var(--text-primary)]"
                    : "bg-[var(--bg)] text-[var(--text-primary)] border-[var(--border)] hover:border-[var(--accent)]"
                }`}
              >
                {c.brandName.split(" ")[0]}
              </button>
            ))}
          </div>
        )}

        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: "all", label: "All Formats" },
              { id: "feed", label: "Feed (4:5)" },
              { id: "stories", label: "Stories (9:16)" },
              { id: "reels", label: "Reels (9:16)" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFormatFilter(tab.id)}
              className={`font-mono text-[11px] uppercase tracking-[0.12em] px-3.5 py-2 border rounded-sm transition-colors ${
                formatFilter === tab.id
                  ? "bg-[var(--accent)] text-[var(--bg)] border-[var(--accent)]"
                  : "bg-[var(--bg)] text-[var(--text-primary)] border-[var(--border)] hover:border-[var(--accent)]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Brands */}
      <div className="space-y-16">
        {visibleBrands.map((brand) => (
          <section
            key={brand.slug}
            className="space-y-8 border-b border-[var(--border)] pb-14 last:border-b-0"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
                  {SOCIAL_CAMPAIGN_DISCLOSURE}
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                    {brand.brandName}
                  </h2>
                  {!hideBrandFilter && (
                    <Link
                      href={`/social/${brand.slug}`}
                      className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)] hover:text-[var(--text-primary)]"
                    >
                      <span>Open Brand View</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                  Theme: {brand.theme} · {brand.market}
                </p>
              </div>
              <p className="lg:col-span-5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {brand.creativeBrief}
              </p>
            </div>

            {(formatFilter === "all" || formatFilter === "feed") && (
              <div className="space-y-3">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                  Feed Posts — 4:5
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {brand.feedPosts.map((post) => (
                    <InstagramPostPreview
                      key={post.id}
                      brandName={brand.brandName}
                      handle={brand.handle}
                      post={post}
                      accentHex={brand.palette[0]?.hex}
                      onInspect={() => openById(post.id)}
                    />
                  ))}
                </div>
              </div>
            )}

            {(formatFilter === "all" || formatFilter === "stories") && (
              <div className="space-y-3">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                  Instagram Stories — 9:16
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {brand.stories.map((story, idx) => (
                    <InstagramStoryPreview
                      key={story.id}
                      brandName={brand.brandName}
                      handle={brand.handle}
                      story={story}
                      storyIndex={idx}
                      onInspect={() => openById(story.id)}
                    />
                  ))}
                </div>
              </div>
            )}

            {(formatFilter === "all" || formatFilter === "reels") && (
              <div className="space-y-3">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                  Reel Cover Concepts — 9:16
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
                  {brand.reelCovers.map((reel) => (
                    <div
                      key={reel.id}
                      onClick={() => openById(reel.id)}
                      className="relative aspect-[9/16] bg-[#151615] border border-[var(--border)] overflow-hidden rounded-sm cursor-pointer group"
                    >
                      <Image
                        src={reel.imagePath}
                        alt={`${brand.brandName} Reel cover: ${reel.title}`}
                        fill
                        sizes="(max-width: 768px) 50vw, 25vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                      <div className="absolute inset-0 bg-black/50" />
                      <div className="absolute inset-x-0 bottom-0 p-4 text-[#F2F0E9] space-y-1">
                        <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#C5A17C]">
                          Reel Cover · 9:16
                        </span>
                        <p className="font-display text-sm font-bold leading-tight">
                          {reel.title}
                        </p>
                        <p className="text-[11px] text-[#F2F0E9]/80">{reel.hook}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Example Captions */}
            <div className="bg-[var(--surface)] border border-[var(--border)] p-6 rounded-sm grid grid-cols-1 md:grid-cols-3 gap-5">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent)] mb-1.5">
                  Educational Caption Example
                </p>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  {brand.exampleCaptions.educational}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent)] mb-1.5">
                  Promotional Caption Example
                </p>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  {brand.exampleCaptions.promotional}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent)] mb-1.5">
                  Story Poll Example
                </p>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  {brand.exampleCaptions.storyPoll}
                </p>
              </div>
            </div>
          </section>
        ))}
      </div>

      <CampaignLightbox
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </div>
  );
}
