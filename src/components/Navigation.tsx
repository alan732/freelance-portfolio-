"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { ThemeToggle } from "./ThemeToggle";

export function Navigation() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openPath, setOpenPath] = useState<string | null>(null);
  const mobileOpen = openPath === pathname;

  const closeMobile = useCallback(() => setOpenPath(null), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMobile();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen, closeMobile]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-colors duration-200 border-b ${
          scrolled
            ? "bg-[var(--bg)]/92 backdrop-blur-md border-[var(--border)]"
            : "bg-[var(--bg)]/80 backdrop-blur-xs border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-6">
          {/* Left: Wordmark */}
          <Link
            href="/"
            className="font-display text-sm sm:text-base font-bold tracking-[0.08em] text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors shrink-0"
          >
            {siteConfig.wordmark}
          </Link>

          {/* Centre: Main Nav */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 lg:gap-9"
          >
            {siteConfig.navLinks.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative font-mono text-xs uppercase tracking-[0.16em] py-1 transition-colors ${
                    active
                      ? "text-[var(--text-primary)] font-medium"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[var(--accent)]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right: Theme Toggle + CTA + Mobile Trigger */}
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center justify-center font-mono text-xs uppercase tracking-[0.16em] px-5 py-2.5 bg-[var(--text-primary)] text-[var(--bg)] hover:bg-[var(--accent)] hover:text-[var(--bg)] rounded-sm transition-colors"
            >
              LET&apos;S TALK
            </Link>
            <button
              type="button"
              onClick={() => setOpenPath(pathname)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="md:hidden w-9 h-9 inline-flex items-center justify-center border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] rounded-sm"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden bg-black/50 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-[var(--bg)] border-l border-[var(--border)] flex flex-col justify-between p-6 shadow-2xl">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-[var(--border)]">
                <span className="font-display text-base font-bold tracking-[0.08em] text-[var(--text-primary)]">
                  {siteConfig.wordmark}
                </span>
                <button
                  type="button"
                  onClick={closeMobile}
                  aria-label="Close navigation menu"
                  className="w-9 h-9 inline-flex items-center justify-center border border-[var(--border)] text-[var(--text-primary)] rounded-sm"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <nav aria-label="Mobile primary" className="mt-6 space-y-1">
                {siteConfig.navLinks.map((link) => {
                  const active =
                    link.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`flex items-center justify-between py-3 px-2 font-display text-xl font-medium border-b border-[var(--border)]/60 transition-colors ${
                        active
                          ? "text-[var(--accent)]"
                          : "text-[var(--text-primary)] hover:text-[var(--accent)]"
                      }`}
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="w-4 h-4 opacity-60" />
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-7 space-y-2">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                  Explore Showcases
                </p>
                {siteConfig.exploreLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block font-mono text-xs uppercase tracking-[0.12em] bg-[var(--surface)] border border-[var(--border)] px-3.5 py-2.5 text-[var(--text-primary)] hover:border-[var(--accent)] rounded-sm"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-[var(--border)] space-y-3">
              <Link
                href="/contact"
                className="w-full inline-flex items-center justify-center gap-2 bg-[var(--text-primary)] text-[var(--bg)] hover:bg-[var(--accent)] font-mono text-xs uppercase tracking-[0.16em] py-3.5 px-6 rounded-sm transition-colors"
              >
                LET&apos;S TALK
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <p className="font-mono text-[10px] text-center uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                {siteConfig.tagline}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
