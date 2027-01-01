import { useEffect, useRef, useState } from "react";
import { Menu, X, Terminal, FileText } from "lucide-react";
import { ThemeSelector } from "./ThemeSelector";
import { profileLinks } from "../profileLinks";

const navLinks = [
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar({ currentPath = "/", onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const customizeTriggerRef = useRef(null);
  const closeSidebarRef = useRef(null);
  const sidebarPanelRef = useRef(null);

  const promptPath =
    currentPath === "/about"
      ? "~/about/"
      : currentPath === "/projects"
        ? "~/projects/"
        : "~/";

  useEffect(() => {
    if (!sidebarOpen) return undefined;

    closeSidebarRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setSidebarOpen(false);
        customizeTriggerRef.current?.focus();
        return;
      }

      if (event.key !== "Tab" || !sidebarPanelRef.current) return;

      const focusable = sidebarPanelRef.current.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [sidebarOpen]);

  const closeSidebar = () => {
    setSidebarOpen(false);
    customizeTriggerRef.current?.focus();
  };

  const handleLinkClick = (event, href) => {
    if (!onNavigate || !href.startsWith("/")) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setMobileOpen(false);
    onNavigate(href);
  };

  const toggleMobileMenu = () => {
    if (mobileOpen) {
      setSidebarOpen(false);
    }
    setMobileOpen((isOpen) => !isOpen);
  };

  return (
    <>
      <header
        className="sticky top-0 z-50"
        style={{
          background: "color-mix(in srgb, var(--ctp-mantle) 75%, transparent)",
          borderBottom:
            "1px solid color-mix(in srgb, var(--ctp-surface0) 75%, transparent)",
          backdropFilter: "blur(16px) saturate(140%)",
          WebkitBackdropFilter: "blur(16px) saturate(140%)",
        }}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6"
        >
          {/* Logo */}
          <a
            href="/"
            onClick={(event) => handleLinkClick(event, "/")}
            aria-label="Aaron Arada home"
            className="inline-flex min-h-10 items-center gap-1.5 font-mono text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ color: "var(--ctp-text)", outlineColor: "var(--ctp-accent)" }}
          >
            <span>{promptPath}</span>
            <span
              className="animate-pulse motion-reduce:animate-none"
              style={{ animationDuration: "0.8s" }}
              aria-hidden="true"
            >
              ▎
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden items-center gap-7 md:flex">
            {navLinks.map((link) => {
              const isActive = currentPath === link.href;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(event) => handleLinkClick(event, link.href)}
                  aria-current={isActive ? "page" : undefined}
                  className="inline-flex min-h-9 items-center font-sans text-sm font-medium transition-colors hover:text-[var(--ctp-text)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{
                    color: isActive ? "var(--ctp-accent)" : "var(--ctp-subtext0)",
                    outlineColor: "var(--ctp-accent)",
                  }}
                >
                  {link.label}
                </a>
              );
            })}

            <a
              href={profileLinks.resume.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-9 items-center gap-1.5 font-sans text-sm font-medium transition-colors hover:text-[var(--ctp-text)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{ color: "var(--ctp-subtext0)", outlineColor: "var(--ctp-accent)" }}
            >
              <FileText size={14} aria-hidden="true" />
              Resume
            </a>

            <button
              ref={customizeTriggerRef}
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={sidebarOpen}
              className="inline-flex min-h-9 items-center font-sans text-sm font-medium transition-colors hover:text-[var(--ctp-text)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{ color: "var(--ctp-subtext0)", outlineColor: "var(--ctp-accent)" }}
            >
              Customize
            </button>
          </div>

          {/* Mobile Menu Button (>= 44x44px touch target) */}
          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg md:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ color: "var(--ctp-subtext0)", outlineColor: "var(--ctp-accent)" }}
            onClick={toggleMobileMenu}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
          >
            {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div
            id="mobile-navigation"
            className="border-t md:hidden"
            style={{
              background: "var(--ctp-mantle)",
              borderColor: "var(--ctp-surface0)",
            }}
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="inline-flex min-h-11 items-center font-sans text-sm font-medium"
                  aria-current={currentPath === link.href ? "page" : undefined}
                  style={{
                    color:
                      currentPath === link.href
                        ? "var(--ctp-accent)"
                        : "var(--ctp-subtext1)",
                  }}
                  onClick={(event) => handleLinkClick(event, link.href)}
                >
                  {link.label}
                </a>
              ))}

              <a
                href={profileLinks.resume.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 font-sans text-sm font-medium"
                style={{ color: "var(--ctp-subtext1)" }}
                onClick={() => setMobileOpen(false)}
              >
                <FileText size={14} aria-hidden="true" />
                Resume PDF
              </a>

              <button
                type="button"
                onClick={() => {
                  setSidebarOpen(true);
                  setMobileOpen(false);
                }}
                className="inline-flex min-h-11 items-center text-left font-sans text-sm font-medium"
                style={{ color: "var(--ctp-accent)" }}
              >
                Customize
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Sidebar */}
      {sidebarOpen && (
        <>
          <button
            type="button"
            className="fixed inset-0 z-40 bg-black/40"
            onClick={closeSidebar}
            aria-label="Close portfolio customization"
            tabIndex={-1}
          />

          <div
            ref={sidebarPanelRef}
            className="fixed top-0 right-0 z-50 h-dvh w-full max-w-80 overflow-y-auto border-l p-6"
            role="dialog"
            aria-modal="true"
            aria-label="Customize portfolio appearance"
            style={{
              background: "var(--ctp-base)",
              borderColor: "var(--ctp-surface0)",
            }}
          >
            <div className="mb-8 flex items-center justify-between">
              <span
                className="font-sans font-semibold uppercase tracking-widest"
                style={{
                  fontSize: "0.7rem",
                  color: "var(--ctp-accent)",
                }}
              >
                Customize portfolio
              </span>

              <button
                ref={closeSidebarRef}
                type="button"
                onClick={closeSidebar}
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{ color: "var(--ctp-subtext0)", outlineColor: "var(--ctp-accent)" }}
                aria-label="Close portfolio customization"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <ThemeSelector />
            <a
              href="https://terminal-aaron.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 flex min-h-11 w-full min-w-0 items-center justify-center gap-2 rounded-lg border border-[var(--ctp-surface1)] px-4 py-2 font-sans text-sm font-medium text-[var(--ctp-text)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--ctp-accent)] hover:bg-[var(--ctp-surface0)] hover:text-[var(--ctp-accent)] active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                outlineColor: "var(--ctp-accent)",
              }}
            >
              <Terminal size={14} aria-hidden="true" />
              Open terminal
            </a>
          </div>
        </>
      )}
    </>
  );
}
