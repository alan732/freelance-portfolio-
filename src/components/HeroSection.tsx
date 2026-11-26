import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { RoleCarousel } from "./RoleCarousel";

export function HeroSection() {
  return (
    <section className="border-b border-[var(--border)] bg-[var(--bg)]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 rounded-sm">
              <span
                aria-hidden="true"
                className={`w-2 h-2 rounded-full ${
                  siteConfig.availability.isLiveConfigured
                    ? "bg-emerald-500"
                    : "bg-[var(--accent)]"
                }`}
              />
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                INDEPENDENT DIGITAL FREELANCER / AVAILABLE FOR SELECT PROJECTS
              </span>
            </div>

            <div className="space-y-2">
              <h1 className="font-display text-5xl sm:text-6xl lg:text-[4.75rem] font-bold tracking-[-0.03em] leading-[0.98] text-[var(--text-primary)]">
                DESIGNING.
                <br />
                BUILDING.
                <br />
                GROWING.
              </h1>
              <div className="pt-2">
                <RoleCarousel />
              </div>
            </div>

            <p className="text-lg sm:text-xl leading-relaxed text-[var(--text-primary)] max-w-2xl">
              I combine design, development and digital marketing to turn ideas
              into useful, thoughtful digital experiences.
            </p>

            <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)] max-w-xl">
              Hi, I&apos;m Alan Dsouza. I enjoy building websites, experimenting
              with technology and helping businesses strengthen their presence
              online.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-3">
              <Link
                href="/work"
                className="inline-flex items-center justify-center gap-2.5 bg-[var(--text-primary)] text-[var(--bg)] hover:bg-[var(--accent)] font-mono text-xs uppercase tracking-[0.16em] px-7 py-4 rounded-sm transition-colors"
              >
                <span>EXPLORE MY WORK</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] hover:border-[var(--accent)] font-mono text-xs uppercase tracking-[0.16em] px-7 py-4 rounded-sm transition-colors"
              >
                LET&apos;S TALK
              </Link>
            </div>
          </div>

          {/* Right Column: Portrait & Quick Index */}
          <div className="lg:col-span-5">
            <div className="bg-[var(--surface)] border border-[var(--border)] p-4 sm:p-5 space-y-4 rounded-sm">
              <div className="relative aspect-[4/5] bg-[#0B0B0B] border border-[var(--border)] overflow-hidden rounded-sm">
                <Image
                  src="/images/alan-portrait.jpg"
                  alt="Alan Dsouza — Independent Web Designer & Digital Marketer"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover object-top"
                />
              </div>

              <div className="flex items-center justify-between pt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                <span>AU · UK · Remote</span>
                <a
                  href="#intro"
                  className="inline-flex items-center gap-1.5 text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
                >
                  <span>Scroll</span>
                  <ArrowDown className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
