import type { Metadata } from "next";
import Link from "next/link";
import { Mail, ExternalLink } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { ScrollReveal } from "@/components/ScrollReveal";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Alan Dsouza — independent web designer and digital marketer available for website design, SEO and social media projects.",
  alternates: { canonical: `${siteConfig.url}/contact` },
};

const faq = [
  {
    q: "Who do you typically work with?",
    a: "Small businesses, independent brands, entrepreneurs and growing companies — primarily in Australia and the United Kingdom. If your business needs a stronger digital presence, I'd love to hear about your project.",
  },
  {
    q: "Can I combine services?",
    a: "Absolutely. Many projects benefit from combining website design with SEO foundations or social media content. I'll recommend what makes sense based on your goals, not just tick boxes.",
  },
  {
    q: "What happens after I submit the form?",
    a: "I'll review your message and respond within 1–2 business days. If your project sounds like a good fit, we'll arrange a brief conversation to understand your needs and discuss next steps.",
  },
  {
    q: "Do you work remotely?",
    a: "Yes — entirely. I work with clients remotely across time zones. Most communication happens via email and video calls, which works well for collaborative projects.",
  },
];

export default function ContactPage() {
  const hasEmail = !siteConfig.contact.isEmailPlaceholder;
  const hasLinkedIn = Boolean(siteConfig.contact.linkedinUrl);
  const hasGitHub = Boolean(siteConfig.contact.githubUrl);

  return (
    <div className="pt-28 pb-24">
      {/* Page Header */}
      <section className="px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto mb-16">
        <ScrollReveal>
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)] block mb-4">
            Get in Touch
          </span>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-[var(--text-primary)] leading-[1.05] mb-6">
            HAVE AN IDEA?
            <br />
            <span className="font-serif italic font-normal">Let&apos;s make it real.</span>
          </h1>
          <p className="text-[var(--text-secondary)] font-sans text-lg max-w-2xl leading-relaxed">
            Whether you need a new website built from scratch, want to improve your search
            visibility or are looking for creative social media content — I&apos;d love
            to hear about your project.
          </p>
        </ScrollReveal>
      </section>

      {/* Content Grid */}
      <section className="px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16">
          {/* Form */}
          <div className="lg:col-span-3">
            <ScrollReveal>
              <ContactForm />
            </ScrollReveal>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-2 space-y-10">
            {/* Contact Info */}
            <ScrollReveal delay={0.1}>
              <div className="bg-[var(--surface)] border border-[var(--border)] rounded-sm p-7 space-y-6">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-secondary)] block">
                  Direct Contact
                </span>

                {hasEmail ? (
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="group flex items-center gap-3 text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
                  >
                    <Mail className="w-4 h-4 shrink-0" />
                    <span className="font-sans text-sm">{siteConfig.contact.email}</span>
                    <ExternalLink className="w-3 h-3 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                ) : (
                  <p className="font-mono text-xs text-[var(--text-secondary)]">
                    Email address not yet configured.
                    Use the form to get in touch.
                  </p>
                )}

                {(hasLinkedIn || hasGitHub) && (
                  <div className="border-t border-[var(--border)] pt-6 space-y-3">
                    <span className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-secondary)] block mb-4">
                      Find Me Online
                    </span>
                    {hasLinkedIn && (
                      <a
                        href={siteConfig.contact.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-3 text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
                      >
                        <span className="font-mono text-xs uppercase tracking-widest">LinkedIn</span>
                        <ExternalLink className="w-3 h-3 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                      </a>
                    )}
                    {hasGitHub && (
                      <a
                        href={siteConfig.contact.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-3 text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
                      >
                        <span className="font-mono text-xs uppercase tracking-widest">GitHub</span>
                        <ExternalLink className="w-3 h-3 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </ScrollReveal>

            {/* FAQ */}
            <ScrollReveal delay={0.15}>
              <div className="space-y-5">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-secondary)] block">
                  Quick Answers
                </span>
                {faq.map((item) => (
                  <div
                    key={item.q}
                    className="border-b border-[var(--border)] pb-5 last:border-b-0 last:pb-0"
                  >
                    <h3 className="font-display text-sm font-semibold text-[var(--text-primary)] mb-2">
                      {item.q}
                    </h3>
                    <p className="text-[var(--text-secondary)] font-sans text-sm leading-relaxed">
                      {item.a}
                    </p>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            {/* Back to Work */}
            <ScrollReveal delay={0.2}>
              <Link
                href="/work"
                className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
              >
                View My Work First
                <ExternalLink className="w-3 h-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
