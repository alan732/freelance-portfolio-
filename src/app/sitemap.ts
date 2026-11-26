import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { portfolioProjects } from "@/data/projects";
import { seoDemoReports } from "@/data/seo-data";
import { socialCampaigns } from "@/data/social-data";

export const dynamic = "force-static";

const BASE = siteConfig.url;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE, lastModified: now, changeFrequency: "monthly", priority: 1.0 },
    { url: `${BASE}/work`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/experiments`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/seo`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/social`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/about`, lastModified: now, changeFrequency: "yearly", priority: 0.7 },
    { url: `${BASE}/stack`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/contact`, lastModified: now, changeFrequency: "yearly", priority: 0.8 },
  ];

  const workRoutes: MetadataRoute.Sitemap = portfolioProjects.map((p) => ({
    url: `${BASE}/work/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const seoRoutes: MetadataRoute.Sitemap = seoDemoReports.map((r) => ({
    url: `${BASE}/seo/${r.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const socialRoutes: MetadataRoute.Sitemap = socialCampaigns.map((b) => ({
    url: `${BASE}/social/${b.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...workRoutes, ...seoRoutes, ...socialRoutes];
}
