import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function AboutSection({ showCta = true }: { showCta?: boolean }) {
  return (
    <section className="border-b border-[var(--border)] bg-[var(--bg)]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
              ABOUT ME
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.05] text-[var(--text-primary)]">
              THE PERSON BEHIND THE PIXELS.
            </h1>

            <div className="space-y-4 text-base sm:text-lg leading-relaxed text-[var(--text-secondary)] pt-2">
              <p className="text-[var(--text-primary)]">
                I&apos;m Alan Dsouza, an independent digital freelancer interested
                in design, development and digital marketing.
              </p>
              <p>
                I enjoy building things, learning new technologies and
                experimenting with ideas that combine creativity with practical
                execution.
              </p>
              <p>
                My work spans websites, search optimisation and social content.
              </p>
              <p>
                Outside project work, I enjoy exploring technology, creative
                tools and new digital ideas.
              </p>
            </div>

            {showCta && (
              <div className="pt-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-[var(--text-primary)] text-[var(--bg)] hover:bg-[var(--accent)] font-mono text-xs uppercase tracking-[0.16em] px-7 py-4 rounded-sm transition-colors"
                >
                  <span>HAVE AN IDEA? LET&apos;S TALK</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[var(--surface)] border border-[var(--border)] p-5 sm:p-6 rounded-sm">
              <div className="relative aspect-[4/5] bg-[#0B0B0B] border border-[var(--border)] overflow-hidden rounded-sm">
                <Image
                  src="/images/alan-portrait.jpg"
                  alt="Alan Dsouza — Independent Web Designer & Digital Marketer"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-top"
                />
              </div>
            </div>

            <div className="bg-[var(--surface)] border border-[var(--border)] p-6 space-y-3 rounded-sm">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
                Working Philosophy
              </p>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                Good digital work should feel calm, intentional and easy to use—combining clear visual craft with dependable technical foundations.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
