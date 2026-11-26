import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AboutSection } from "@/components/AboutSection";
import { JourneyTimeline } from "@/components/JourneyTimeline";
import { ScrollReveal } from "@/components/ScrollReveal";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Alan Dsouza — independent web designer and digital marketer combining creative thinking with technical execution for growing businesses.",
  alternates: { canonical: `${siteConfig.url}/about` },
};

export default function AboutPage() {
  return (
    <div className="pt-28 pb-24">
      <AboutSection showCta={false} />

      {/* Interests */}
      <section className="px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto py-20 border-t border-[var(--border)]">
        <ScrollReveal>
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)] block mb-4">
            What I&apos;m Into
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--text-primary)] mb-10">
            OUTSIDE OF WORK.
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Design Tools",
                desc: "I spend a lot of time exploring design tools — experimenting with Figma, type systems, component patterns and visual systems.",
              },
              {
                title: "Creative Technology",
                desc: "Generative tools, AI-assisted creative workflows and the intersection of design and automation keep me genuinely curious.",
              },
              {
                title: "Digital Culture",
                desc: "Following shifts in social platforms, content formats, brand communication and how audiences engage online.",
              },
              {
                title: "Building Things",
                desc: "I enjoy making small interactive experiments, design playgrounds and tools — which is partly why the Experiments page exists.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-[var(--surface)] border border-[var(--border)] rounded-sm p-6"
              >
                <h3 className="font-display text-sm font-bold text-[var(--text-primary)] mb-3 uppercase tracking-wide">
                  {item.title}
                </h3>
                <p className="text-[var(--text-secondary)] font-sans text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      <JourneyTimeline />

      {/* CTA */}
      <section className="px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto mt-20 pt-20 border-t border-[var(--border)]">
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-8">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] mb-2">
                WANT TO WORK TOGETHER?
              </h2>
              <p className="text-[var(--text-secondary)] font-sans">
                I&apos;m available for select projects. Get in touch and let&apos;s talk.
              </p>
            </div>
            <div className="flex gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 bg-[var(--accent)] text-[var(--bg)] font-mono text-xs uppercase tracking-[0.16em] px-7 py-4 rounded-sm hover:opacity-90 transition-opacity whitespace-nowrap"
              >
                Let&apos;s Talk
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href="/stack"
                className="group inline-flex items-center gap-2 border border-[var(--border)] text-[var(--text-primary)] font-mono text-xs uppercase tracking-[0.16em] px-7 py-4 rounded-sm hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors whitespace-nowrap"
              >
                My Stack
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
