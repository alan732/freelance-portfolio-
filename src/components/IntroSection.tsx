import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";

export function IntroSection() {
  return (
    <section
      id="intro"
      className="border-b border-[var(--border)] bg-[var(--surface-alt)]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
                A LITTLE ABOUT ME.
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-[-0.025em] leading-[1.08] text-[var(--text-primary)]">
                CREATIVE BY NATURE.
                <br />
                TECHNICAL BY CHOICE.
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-5 text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]">
              <p className="text-[var(--text-primary)]">
                I&apos;m Alan, an independent digital freelancer working across
                website design, frontend development and digital marketing.
              </p>
              <p>
                I enjoy exploring how design, technology and creativity can come
                together to solve practical business problems.
              </p>
              <p>
                From developing responsive websites to planning SEO improvements
                and creating social media content, I focus on building useful
                digital experiences with attention to detail.
              </p>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-primary)] hover:text-[var(--accent)] border-b border-[var(--text-primary)] hover:border-[var(--accent)] pb-1 transition-colors"
                >
                  <span>MORE ABOUT ME</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
