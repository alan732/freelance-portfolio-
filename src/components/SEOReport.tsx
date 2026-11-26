import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Clock } from "lucide-react";
import type { SEODemoReport } from "@/data/seo-data";
import { DataDisclosure } from "./DataDisclosure";
import { SEOChart } from "./SEOChart";
import { BackToTop } from "./BackToTop";

export function SEOReport({ report }: { report: SEODemoReport }) {
  const totalImpressions = report.monthlyMetrics.reduce((s, m) => s + m.impressions, 0);
  const totalClicks = report.monthlyMetrics.reduce((s, m) => s + m.clicks, 0);
  const calculatedCtr = Number(((totalClicks / totalImpressions) * 100).toFixed(2));
  const latestPosition =
    report.monthlyMetrics[report.monthlyMetrics.length - 1]?.avgPosition ?? 0;

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20 space-y-14">
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/seo"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-secondary)] hover:text-[var(--accent)]"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to SEO Showcase
          </Link>
          <Link
            href={`/work/${report.slug}`}
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)] hover:text-[var(--text-primary)]"
          >
            <span>View Website Case Study</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <DataDisclosure />
      </div>

      {/* Overview */}
      <header className="pb-10 border-b border-[var(--border)] space-y-4">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
          SEO DEMONSTRATION · {report.market} · {report.industry}
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-[var(--text-primary)]">
          {report.brandName}
        </h1>
        <p className="text-lg text-[var(--text-secondary)] max-w-3xl leading-relaxed">
          {report.overview}
        </p>
      </header>

      {/* Summary Synthetic Metrics */}
      <section className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Illustrative Impressions (6m)", val: totalImpressions.toLocaleString() },
            { label: "Illustrative Clicks (6m)", val: totalClicks.toLocaleString() },
            { label: "Calculated CTR", val: `${calculatedCtr}%` },
            { label: "Illustrative Avg Position (Jun)", val: latestPosition.toFixed(1) },
          ].map((m) => (
            <div
              key={m.label}
              className="bg-[var(--surface)] border border-[var(--border)] p-5 rounded-sm"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-secondary)] mb-2">
                {m.label}
              </p>
              <p className="font-display text-3xl font-bold text-[var(--text-primary)]">
                {m.val}
              </p>
            </div>
          ))}
        </div>

        <SEOChart data={report.monthlyMetrics} brandName={report.brandName} />
      </section>

      {/* Keyword Intent Mapping & Metadata */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 bg-[var(--surface)] border border-[var(--border)] p-7 space-y-5 rounded-sm">
          <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
            Keyword Intent Mapping
          </h2>
          {report.keywordIntentMapping.map((group) => (
            <div key={group.group} className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
                <span className="font-display text-base font-semibold text-[var(--text-primary)]">
                  {group.group}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] bg-[var(--surface-alt)] px-2.5 py-1 border border-[var(--border)] rounded-sm">
                  {group.intent}
                </span>
              </div>
              <p className="font-mono text-xs text-[var(--text-secondary)]">
                Target Route: {group.targetRoute}
              </p>
              <div className="flex flex-wrap gap-2">
                {group.sampleTargets.map((kw) => (
                  <span
                    key={kw}
                    className="font-mono text-xs px-3 py-1.5 bg-[var(--bg)] border border-[var(--border)] text-[var(--text-primary)] rounded-sm"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-5 bg-[var(--surface)] border border-[var(--border)] p-7 space-y-4 rounded-sm">
          <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
            Metadata Example
          </h2>
          <div className="bg-[var(--bg)] border border-[var(--border)] p-5 space-y-2 rounded-sm">
            <p className="font-mono text-[11px] text-[var(--accent)]">
              {report.metadataSample.canonical}
            </p>
            <p className="font-display text-base font-semibold text-[var(--text-primary)]">
              {report.metadataSample.title}
            </p>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {report.metadataSample.description}
            </p>
          </div>
        </div>
      </section>

      {/* Technical SEO Checks */}
      <section className="bg-[var(--surface)] border border-[var(--border)] p-7 sm:p-8 space-y-5 rounded-sm">
        <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
          Technical SEO Checks
        </h2>
        <div className="divide-y divide-[var(--border)]">
          {report.technicalChecks.map((check) => (
            <div
              key={check.id}
              className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="flex items-start gap-3">
                {check.status === "Demonstration" ? (
                  <CheckCircle2 className="w-4 h-4 text-[var(--accent)] shrink-0 mt-1" />
                ) : (
                  <Clock className="w-4 h-4 text-[var(--text-secondary)] shrink-0 mt-1" />
                )}
                <div>
                  <p className="text-sm font-medium text-[var(--text-primary)]">
                    {check.label}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                    {check.note}
                  </p>
                </div>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 bg-[var(--surface-alt)] border border-[var(--border)] text-[var(--text-primary)] self-start sm:self-center rounded-sm">
                {check.status}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Structure, Internal Linking, Images, Mobile */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[
          { title: "Page Structure Improvements", items: report.pageStructureImprovements },
          { title: "Internal Linking", items: report.internalLinking },
          { title: "Image Optimisation", items: report.imageOptimisation },
          { title: "Mobile Checks", items: report.mobileChecks },
        ].map((block) => (
          <div
            key={block.title}
            className="bg-[var(--surface)] border border-[var(--border)] p-7 space-y-4 rounded-sm"
          >
            <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
              {block.title}
            </h3>
            <ul className="space-y-2.5">
              {block.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                >
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <div className="pt-4 flex justify-end">
        <BackToTop />
      </div>
    </div>
  );
}
