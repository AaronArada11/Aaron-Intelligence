import { useRef, useState } from "react";
import {
  User,
  FolderGit2,
  Mail,
  MapPin,
  FileDown,
  FileText,
  ExternalLink,
  ArrowRight,
  X,
} from "lucide-react";
import { profileLinks } from "../profileLinks";

function GoldLink({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        color: "var(--ctp-accent)",
        textDecoration: "underline",
        textDecorationColor: "var(--ctp-accent)",
      }}
    >
      {children}
    </a>
  );
}

export function Hero({ onNavigate }) {
  const resumeDialogRef = useRef(null);
  const resumeTriggerRef = useRef(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const openResumePreview = () => {
    const dialog = resumeDialogRef.current;

    if (!dialog || dialog.open) return;

    setIsResumeOpen(true);

    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
  };

  const closeResumePreview = () => {
    const dialog = resumeDialogRef.current;

    if (!dialog) return;

    if (typeof dialog.close === "function" && dialog.open) {
      dialog.close();
    } else {
      dialog.removeAttribute("open");
      setIsResumeOpen(false);
      resumeTriggerRef.current?.focus();
    }
  };

  const handleLinkClick = (event, href) => {
    if (!onNavigate || !href.startsWith("/")) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(href);
  };

  return (
    <>
      <section
        id="about"
        style={{ background: "var(--ctp-base)" }}
        className="px-6 py-14 sm:px-8 sm:py-18 lg:py-20"
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-7">
          <div className="space-y-4">
            <p
              className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs font-medium"
              style={{ color: "var(--ctp-subtext1)" }}
            >
              <span
                className="inline-flex items-center gap-1.5"
                style={{ color: "var(--ctp-accent)" }}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ background: "var(--ctp-accent)" }}
                  aria-hidden="true"
                />
                Seeking AI Engineering &amp; SWE Internships
              </span>
              <span aria-hidden="true" style={{ color: "var(--ctp-surface2)" }}>·</span>
              <span>BS CS &apos;27</span>
              <span aria-hidden="true" style={{ color: "var(--ctp-surface2)" }}>·</span>
              <span className="inline-flex items-center gap-1">
                <MapPin size={12} aria-hidden="true" />
                Manila, PH (Remote / Hybrid)
              </span>
            </p>

            <h1
              className="font-sans font-bold leading-tight text-balance"
              style={{ fontSize: "clamp(1.9rem, 4.2vw, 2.75rem)", color: "var(--ctp-text)" }}
            >
              Hi! I&apos;m{" "}
              <span style={{ color: "var(--ctp-accent)" }}>Aaron Arada</span>
            </h1>

            <p
              className="max-w-2xl font-sans leading-relaxed text-pretty"
              style={{ fontSize: "1rem", color: "var(--ctp-subtext1)", lineHeight: "1.75" }}
            >
              3rd-year Computer Science student at{" "}
              <GoldLink href="https://www.feutech.edu.ph/">FEUTECH</GoldLink>{" "}
              and founder of{" "}
              <span style={{ color: "var(--ctp-text)", fontWeight: 500 }}>
                AWS Learning Club – FEUTECH
              </span>
              . I build production RAG systems, ML pipelines, and full-stack developer tools with Python, FastAPI, Gemini, and React.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 font-sans" style={{ fontSize: "0.85rem" }}>
            <a
              href="/projects"
              onClick={(event) => handleLinkClick(event, "/projects")}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2 font-sans text-sm font-semibold transition-opacity hover:opacity-85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                background: "var(--ctp-accent)",
                color: "var(--ctp-on-accent)",
                outlineColor: "var(--ctp-accent)",
              }}
            >
              Explore AI &amp; SWE projects
              <ArrowRight size={15} aria-hidden="true" />
            </a>

            <button
              ref={resumeTriggerRef}
              type="button"
              onClick={openResumePreview}
              aria-haspopup="dialog"
              aria-controls="resume-preview"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[var(--ctp-surface1)] px-4 py-2 font-sans text-sm font-medium text-[var(--ctp-text)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--ctp-accent)] hover:bg-[var(--ctp-surface0)] hover:text-[var(--ctp-accent)] active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                outlineColor: "var(--ctp-accent)",
              }}
            >
              <FileText size={14} aria-hidden="true" />
              Preview resume
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-sans" style={{ fontSize: "0.85rem" }}>
            {[
              { icon: <FolderGit2 size={14} aria-hidden="true" />, external: true, ...profileLinks.github },
              { icon: <User size={14} aria-hidden="true" />, external: true, ...profileLinks.linkedin },
              { icon: <Mail size={14} aria-hidden="true" />, external: false, ...profileLinks.email },
            ].map((item, i) => (
              <span key={item.label} className="flex items-center gap-3">
                {i > 0 && (
                  <span className="hidden sm:inline-block" aria-hidden="true" style={{ color: "var(--ctp-surface2)" }}>|</span>
                )}
                <a
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  aria-label={item.label}
                  className="inline-flex min-h-11 items-center gap-1.5 transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{ color: "var(--ctp-subtext1)", outlineColor: "var(--ctp-accent)" }}
                >
                  {item.icon}
                  {item.label}
                </a>
              </span>
            ))}
            <span className="flex basis-full items-center gap-3 sm:basis-auto">
              <span className="hidden sm:inline-block" aria-hidden="true" style={{ color: "var(--ctp-surface2)" }}>|</span>
              <a
                href="/about"
                onClick={(event) => handleLinkClick(event, "/about")}
                className="inline-flex min-h-11 items-center transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{ color: "var(--ctp-subtext1)", outlineColor: "var(--ctp-accent)" }}
              >
                About &amp; leadership →
              </a>
            </span>
          </div>
        </div>
      </section>

      <dialog
        ref={resumeDialogRef}
        id="resume-preview"
        className="resume-preview"
        aria-labelledby="resume-preview-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) closeResumePreview();
        }}
        onClose={() => {
          setIsResumeOpen(false);
          resumeTriggerRef.current?.focus();
        }}
      >
        <div className="resume-preview__header">
          <div>
            <h2 id="resume-preview-title">Resume preview</h2>
          </div>
          <button
            type="button"
            onClick={closeResumePreview}
            className="resume-preview__close"
            aria-label="Close resume preview"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="resume-preview__document">
          {isResumeOpen ? (
            <iframe
              src="/Aaron-Arada-Resume.pdf#view=FitH"
              title="Aaron Arada resume PDF preview"
            />
          ) : null}
        </div>

        <div className="resume-preview__footer">
          <span>PDF · Aaron Arada</span>
          <div className="resume-preview__actions">
            <a
              href="/Aaron-Arada-Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="resume-preview__action"
            >
              <ExternalLink size={14} aria-hidden="true" />
              Open in new tab
            </a>
            <a
              href="/Aaron-Arada-Resume.pdf"
              download
              className="resume-preview__action"
            >
              <FileDown size={14} aria-hidden="true" />
              Download PDF
            </a>
            <button
              type="button"
              onClick={closeResumePreview}
              className="resume-preview__action resume-preview__action--primary"
            >
              Close preview
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
