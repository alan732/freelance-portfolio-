import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export function Footer() {
  const { contact } = siteConfig;

  return (
    <footer className="bg-[var(--surface-alt)] border-t border-[var(--border)] text-[var(--text-primary)]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-[var(--border)]">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <Link
              href="/"
              className="inline-block font-display text-lg font-bold tracking-[0.08em] text-[var(--text-primary)]"
            >
              {siteConfig.wordmark}
            </Link>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
              {siteConfig.shortTitle}
            </p>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)] max-w-sm">
              {siteConfig.description}
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-secondary)] pt-1">
              {siteConfig.tagline}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-secondary)]">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-[var(--accent)] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/work" className="hover:text-[var(--accent)] transition-colors">
                  Selected Work
                </Link>
              </li>
              <li>
                <Link href="/experiments" className="hover:text-[var(--accent)] transition-colors">
                  Experiments
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[var(--accent)] transition-colors">
                  About Me
                </Link>
              </li>
              <li>
                <Link href="/stack" className="hover:text-[var(--accent)] transition-colors">
                  My Stack
                </Link>
              </li>
            </ul>
          </div>

          {/* Showcases */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-secondary)]">
              Specialties
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/seo" className="hover:text-[var(--accent)] transition-colors">
                  SEO / Search Visibility
                </Link>
              </li>
              <li>
                <Link href="/social" className="hover:text-[var(--accent)] transition-colors">
                  Social / Campaigns
                </Link>
              </li>
              <li>
                <Link href="/work/velora" className="hover:text-[var(--accent)] transition-colors">
                  Velora Concept
                </Link>
              </li>
              <li>
                <Link href="/work/commonform" className="hover:text-[var(--accent)] transition-colors">
                  Commonform Concept
                </Link>
              </li>
              <li>
                <Link href="/work/groundstate" className="hover:text-[var(--accent)] transition-colors">
                  Groundstate Concept
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-secondary)]">
              Connect
            </h3>
            <div className="space-y-2.5 text-sm">
              <p className="break-all">
                {contact.isEmailPlaceholder ? (
                  <span className="text-[var(--text-secondary)]">
                    Email: <span className="font-mono text-xs">{contact.email}</span>{" "}
                    <span className="text-xs">(configurable placeholder)</span>
                  </span>
                ) : (
                  <a
                    href={`mailto:${contact.email}`}
                    className="hover:text-[var(--accent)] transition-colors"
                  >
                    {contact.email}
                  </a>
                )}
              </p>

              <div className="flex flex-wrap gap-4 pt-1 font-mono text-xs uppercase tracking-[0.14em]">
                {contact.linkedinUrl ? (
                  <a
                    href={contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[var(--accent)] transition-colors"
                  >
                    LinkedIn
                  </a>
                ) : (
                  <span className="text-[var(--text-secondary)]">LinkedIn (Placeholder)</span>
                )}
                {contact.githubUrl ? (
                  <a
                    href={contact.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[var(--accent)] transition-colors"
                  >
                    GitHub
                  </a>
                ) : (
                  <span className="text-[var(--text-secondary)]">GitHub (Placeholder)</span>
                )}
              </div>

              <p className="text-xs text-[var(--text-secondary)] pt-2">
                Working with businesses in Australia, the UK &amp; worldwide.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[var(--text-secondary)]">
          <p>&copy; 2026 Alan Dsouza. Independent Digital Freelancer.</p>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em]">
            {siteConfig.tagline}
          </p>
        </div>
      </div>

      {/* Closing Quote */}
      <div className="bg-black border-t border-[var(--border)] py-10 sm:py-14 px-5 sm:px-8">
        <div className="max-w-xl mx-auto flex justify-center">
          <Image
            src="/images/steve-jobs-quote.png"
            alt="Design is not just what it looks like and feels like. Design is how it works — Steve Jobs"
            width={640}
            height={300}
            className="w-full max-w-md h-auto object-contain select-none"
          />
        </div>
      </div>
    </footer>
  );
}
