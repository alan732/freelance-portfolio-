import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SEOReport } from "@/components/SEOReport";
import { seoDemoReports, getSEODemoBySlug } from "@/data/seo-data";
import { siteConfig } from "@/lib/site-config";

export function generateStaticParams() {
  return seoDemoReports.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const report = getSEODemoBySlug(slug);
  if (!report) return {};
  return {
    title: `SEO Demonstration — ${report.brandName}`,
    description: `Illustrated SEO strategy demonstration for ${report.brandName}: ${report.overview}`,
    alternates: { canonical: `${siteConfig.url}/seo/${slug}` },
  };
}

export default async function SEOReportPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const report = getSEODemoBySlug(slug);
  if (!report) notFound();

  return <SEOReport report={report} />;
}
