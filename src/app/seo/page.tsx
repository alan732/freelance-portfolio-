import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, TrendingUp } from "lucide-react";
import { DataDisclosure } from "@/components/DataDisclosure";
import { ScrollReveal } from "@/components/ScrollReveal";
import { seoDemoReports } from "@/data/seo-data";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "SEO / Search Visibility",
  description:
    "Illustrated SEO demonstrations across fictional brand concepts — keyword strategy, technical audits, site structure and synthetic performance data.",
  alternates: { canonical: `${siteConfig.url}/seo` },
};

export default function SEOPage() {
  return (
    <div className="pt-28 pb-24">
      {/* Page Header */}
      <section className="px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto mb-10">
        <ScrollReveal>
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)] block mb-4">
            Search Engine Optimisation
          </span>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-[var(--text-primary)] leading-[1.05] mb-6">
            SEO /
            <br />
            <span className="font-serif italic font-normal">Search Visibility.</span>
          </h1>
          <p className="text-[var(--text-secondary)] font-sans text-lg max-w-2xl leading-relaxed">
            I approach SEO as a foundation — not an afterthought. These illustrated
            demonstrations show how I think about keyword intent mapping, on-page
            structure, technical audits and site architecture for small business clients.
          </p>
        </ScrollReveal>
      </section>

      {/* Disclosure */}
      <section className="px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto mb-14">
        <ScrollReveal>
          <DataDisclosure />
        </ScrollReveal>
      </section>

      {/* Methodology Note */}
      <section className="px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto mb-16">
        <ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                label: "Keyword Intent",
                desc: "Mapping search intent to page types and content structures that match what potential customers are looking for.",
              },
              {
                label: "Technical Foundation",
                desc: "Crawlability, metadata, schema, mobile performance and site speed — the basics that enable search engines to understand a site.",
              },
              {
                label: "Content Architecture",
                desc: "Internal linking, URL structure, page hierarchy and semantic content organisation for long-term search visibility.",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="bg-[var(--surface)] border border-[var(--border)] rounded-sm p-6"
              >
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)] block mb-3">
                  {item.label}
                </span>
                <p className="text-[var(--text-secondary)] font-sans text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* SEO Report Cards */}
      <section className="px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto">
        <ScrollReveal>
          <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-secondary)] mb-8">
            Demonstration Reports — Fictional Brands
          </h2>
        </ScrollReveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {seoDemoReports.map((report, i) => (
            <ScrollReveal key={report.slug} delay={i * 0.07}>
              <Link
                href={`/seo/${report.slug}`}
                className="group block bg-[var(--surface)] border border-[var(--border)] rounded-sm p-8 hover:border-[var(--accent)] transition-colors h-full"
              >
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <span className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)] block mb-1">
                      {report.market}
                    </span>
                    <span className="font-mono text-xs text-[var(--text-secondary)] uppercase tracking-widest">
                      {report.industry}
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[var(--text-secondary)] group-hover:text-[var(--accent)] transition-colors mt-1 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 duration-200" />
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)] mb-3">
                  {report.brandName}
                </h3>
                <p className="text-[var(--text-secondary)] font-sans text-sm leading-relaxed mb-6">
                  {report.overview}
                </p>

                <div className="flex items-center gap-2 font-mono text-xs text-[var(--accent)] border-t border-[var(--border)] pt-5">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span className="uppercase tracking-[0.14em]">
                    {report.monthlyMetrics.length} months of synthetic data · View report
                  </span>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </div>
  );
}
