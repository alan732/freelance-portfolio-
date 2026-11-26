import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DataDisclosure } from "@/components/DataDisclosure";
import { SocialCampaignGallery } from "@/components/SocialCampaignGallery";
import { ScrollReveal } from "@/components/ScrollReveal";
import { socialCampaigns, getSocialBrandBySlug, SOCIAL_CAMPAIGN_DISCLOSURE } from "@/data/social-data";
import { siteConfig } from "@/lib/site-config";

export function generateStaticParams() {
  return socialCampaigns.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const brand = getSocialBrandBySlug(slug);
  if (!brand) return {};
  return {
    title: `Social Campaign — ${brand.brandName}`,
    description: `AI-generated concept social media campaign for ${brand.brandName}: ${brand.creativeBrief}`,
    alternates: { canonical: `${siteConfig.url}/social/${slug}` },
  };
}

export default async function SocialBrandPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const brand = getSocialBrandBySlug(slug);
  if (!brand) notFound();

  return (
    <div className="pt-28 pb-24">
      {/* Brand Header */}
      <section className="px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto mb-10">
        <ScrollReveal>
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)] block mb-4">
            Social Campaign · {brand.market}
          </span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[var(--text-primary)] leading-tight mb-4">
            {brand.brandName}
          </h1>
          <p className="font-mono text-xs text-[var(--text-secondary)] uppercase tracking-[0.14em] mb-6">
            {brand.handle} · &ldquo;{brand.theme}&rdquo;
          </p>
          <p className="text-[var(--text-secondary)] font-sans text-base max-w-2xl leading-relaxed">
            {brand.creativeBrief}
          </p>
        </ScrollReveal>

        {/* Colour Palette */}
        <ScrollReveal delay={0.1}>
          <div className="mt-8 flex flex-wrap gap-3">
            {brand.palette.map((colour) => (
              <div key={colour.hex} className="flex items-center gap-2">
                <span
                  className="w-5 h-5 rounded-sm border border-[var(--border)] inline-block shrink-0"
                  style={{ backgroundColor: colour.hex }}
                />
                <span className="font-mono text-xs text-[var(--text-secondary)]">
                  {colour.name} · {colour.hex}
                </span>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* Disclosure */}
      <section className="px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto mb-10">
        <ScrollReveal>
          <DataDisclosure message={SOCIAL_CAMPAIGN_DISCLOSURE} />
        </ScrollReveal>
      </section>

      {/* Gallery — brand locked */}
      <section className="px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto">
        <SocialCampaignGallery initialBrandSlug={slug} hideBrandFilter={true} />
      </section>
    </div>
  );
}
