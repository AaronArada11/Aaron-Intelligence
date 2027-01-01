import { useState } from "react";
import {
  ArrowUpRight,
  CalendarDays,
  Check,
  Copy,
  FileText,
  Mail,
  MessageCircle,
} from "lucide-react";
import { profileLinks } from "../profileLinks";

const topics = [
  "AI Engineering Internships",
  "RAG & LLM Systems",
  "Software Engineering",
  "Full-Stack & Cloud",
];

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileLinks.email.value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: mailto link remains available
    }
  };

  return (
    <div className="homepage-contact md:col-span-2">
      <div
        className="scroll-parallax scroll-parallax-deep grid gap-4 rounded-lg p-5 md:grid-cols-[minmax(0,1fr)_minmax(280px,0.85fr)] md:p-6"
        style={{
          background: "var(--ctp-mantle)",
          border: "1px solid var(--ctp-surface0)",
        }}
      >
        <div className="flex min-w-0 flex-col justify-between gap-8">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <MessageCircle
                size={14}
                aria-hidden="true"
                style={{ color: "var(--ctp-accent)" }}
              />
              <span
                className="font-sans text-xs font-semibold uppercase tracking-widest"
                style={{ color: "var(--ctp-subtext0)" }}
              >
                Open to internships &amp; engineering roles
              </span>
            </div>

            <h2
              className="mb-4 max-w-2xl font-sans font-bold leading-tight text-balance"
              style={{
                color: "var(--ctp-text)",
                fontSize: "clamp(1.45rem, 3vw, 2.15rem)",
              }}
            >
              Have a project or role in mind?
            </h2>

            <p
              className="max-w-2xl font-sans text-base leading-relaxed"
              style={{ color: "var(--ctp-subtext1)" }}
            >
              I&apos;m seeking AI engineering and software engineering internships
              (Manila / Remote / Hybrid) and enjoy collaborating on practical AI
              and full-stack systems. Reach out directly or book a quick chat.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-xs">
              <span style={{ color: "var(--ctp-subtext0)" }}>
                {profileLinks.email.value}
              </span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-8 items-center gap-1 rounded border border-[var(--ctp-surface1)] px-2.5 py-1 font-mono text-xs transition-colors hover:border-[var(--ctp-accent)] hover:bg-[var(--ctp-surface0)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{
                  color: "var(--ctp-text)",
                  outlineColor: "var(--ctp-accent)",
                }}
              >
                {copied ? (
                  <>
                    <Check size={12} aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy size={12} aria-hidden="true" />
                    Copy
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={profileLinks.email.href}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2 font-sans text-sm font-semibold transition-opacity hover:opacity-85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                background: "var(--ctp-accent)",
                color: "var(--ctp-on-accent)",
                outlineColor: "var(--ctp-accent)",
              }}
            >
              Email Aaron
              <Mail size={15} aria-hidden="true" />
            </a>
            <a
              href={profileLinks.linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2 font-sans text-sm font-semibold transition-colors hover:border-[var(--ctp-accent)] hover:bg-[var(--ctp-surface0)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                border: "1px solid var(--ctp-surface1)",
                color: "var(--ctp-text)",
                outlineColor: "var(--ctp-accent)",
              }}
            >
              View LinkedIn
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a
              href={profileLinks.resume.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2 font-sans text-sm font-semibold transition-colors hover:border-[var(--ctp-accent)] hover:bg-[var(--ctp-surface0)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                border: "1px solid var(--ctp-surface1)",
                color: "var(--ctp-text)",
                outlineColor: "var(--ctp-accent)",
              }}
            >
              <FileText size={15} aria-hidden="true" />
              Resume PDF
            </a>
          </div>
        </div>

        <div className="space-y-4">
          <div
            className="rounded-xl p-5"
            style={{
              background: "var(--ctp-base)",
              border: "1px solid var(--ctp-surface0)",
            }}
          >
            <div className="mb-5 flex items-center gap-2">
              <CalendarDays
                size={13}
                aria-hidden="true"
                style={{ color: "var(--ctp-accent)" }}
              />
              <h3
                className="font-sans text-sm font-semibold"
                style={{ color: "var(--ctp-text)" }}
              >
                Let&apos;s Talk It Through
              </h3>
            </div>

            <p
              className="max-w-full font-sans text-sm leading-relaxed"
              style={{ color: "var(--ctp-subtext1)" }}
            >
              Have a project, role, or idea to discuss? Book a short chat and
              let&apos;s explore how I could help.
            </p>

            <a
              href="https://cal.com/aaronarada/15min"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg px-4 py-2 font-sans text-sm font-semibold transition-opacity hover:opacity-85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                background: "var(--ctp-accent)",
                color: "var(--ctp-on-accent)",
                outlineColor: "var(--ctp-accent)",
              }}
            >
              <CalendarDays size={14} aria-hidden="true" />
              Book a Chat
            </a>
          </div>

          <div className="flex flex-wrap gap-2">
            {topics.map((topic) => (
              <span
                key={topic}
                className="rounded px-2 py-1 font-sans font-medium"
                style={{
                  background: "var(--ctp-surface0)",
                  color: "var(--ctp-accent)",
                  fontSize: "0.72rem",
                }}
              >
                {topic}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
