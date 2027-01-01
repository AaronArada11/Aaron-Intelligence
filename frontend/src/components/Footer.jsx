import { User, FolderGit2, Mail, FileText } from "lucide-react";
import { profileLinks } from "../profileLinks";

export function Footer() {
  const footerLinks = [
    { icon: FolderGit2, external: true, ...profileLinks.github },
    { icon: User, external: true, ...profileLinks.linkedin },
    { icon: Mail, external: false, ...profileLinks.email },
    { icon: FileText, external: true, ...profileLinks.resume },
  ];

  return (
    <footer
      className="site-footer"
      style={{ background: "var(--ctp-base)" }}
    >
      <div className="site-footer__bar">
        <div className="site-footer__identity">
          <span className="site-footer__path">~/</span>
          <span className="site-footer__copyright">© 2026 Aaron Arada</span>
        </div>

        <nav className="site-footer__links" aria-label="Footer profile links">
          {footerLinks.map(({ icon: Icon, href, label, external }) => (
            <a
              key={label}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              aria-label={`Aaron Arada — ${label}`}
              className="site-footer__link"
            >
              <Icon size={15} aria-hidden="true" />
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
