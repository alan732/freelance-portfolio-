import type { Metadata } from "next";
import { DataDisclosure } from "@/components/DataDisclosure";
import { SocialCampaignGallery } from "@/components/SocialCampaignGallery";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SOCIAL_CAMPAIGN_DISCLOSURE } from "@/data/social-data";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Social / Creative Campaigns",
  description:
    "AI-generated concept social media campaigns — feed posts, Instagram stories and reel covers for fictional brands across Australia and the UK.",
  alternates: { canonical: `${siteConfig.url}/social` },
};

export default function SocialPage() {
  return (
    <div className="pt-28 pb-24">
      {/* Page Header */}
      <section className="px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto mb-10">
        <ScrollReveal>
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)] block mb-4">
            Social Media Marketing
          </span>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-[var(--text-primary)] leading-[1.05] mb-6">
            SOCIAL /
            <br />
            <span className="font-serif italic font-normal">Creative Campaigns.</span>
          </h1>
          <p className="text-[var(--text-secondary)] font-sans text-lg max-w-2xl leading-relaxed">
            Social media content that feels like the brand — not generic. These concept
            campaigns show my approach to visual identity, caption writing and content
            strategy across Instagram feed posts, stories and reel covers.
          </p>
        </ScrollReveal>
      </section>

      {/* Disclosure */}
      <section className="px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto mb-10">
        <ScrollReveal>
          <DataDisclosure message={SOCIAL_CAMPAIGN_DISCLOSURE} />
        </ScrollReveal>
      </section>

      {/* Gallery */}
      <section className="px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto">
        <SocialCampaignGallery />
      </section>
    </div>
  );
}
