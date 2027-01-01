import { useEffect } from "react";
import {
  ChevronDown,
  ExternalLink,
  FolderGit2,
  MessageCircle,
  Terminal,
} from "lucide-react";
import { projects } from "../projectsData";

const PROJECT_IMAGE_SIZES = "(max-width: 960px) calc(100vw - 3rem), 45vw";

function ProjectPreview({ project, priority }) {
  if (!project.image) {
    const meta = project.previewMeta;

    return (
      <div className="project-preview">
        <div className="project-preview__window project-preview__window--spec">
          <div className="project-preview__spec">
            <div className="project-preview__spec-bar">
              <span>{meta?.platform ?? project.category}</span>
              <span>{project.year}</span>
            </div>

            <div className="project-preview__spec-body">
              <p className="project-preview__spec-title">{project.name}</p>
              <p className="project-preview__spec-tagline">
                {meta?.tagline ?? project.shortDescription}
              </p>

              {meta?.metrics?.length ? (
                <dl className="project-preview__spec-metrics">
                  {meta.metrics.map((item) => (
                    <div key={item.label}>
                      <dt>{item.label}</dt>
                      <dd>{item.value}</dd>
                    </div>
                  ))}
                </dl>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="project-preview">
      <div className="project-preview__window">
        <picture className="project-preview__picture">
          <source
            type="image/avif"
            srcSet={project.imageAvifSrcSet}
            sizes={PROJECT_IMAGE_SIZES}
          />
          <img
            src={project.image}
            alt={project.imageAlt}
            width={project.imageWidth}
            height={project.imageHeight}
            className={`project-preview__image project-preview__image--${project.imageFit ?? "cover"}`}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            decoding="async"
          />
        </picture>
      </div>
    </div>
  );
}

function ProjectActions({ project, onOpenChat }) {
  const opensChat = project.demoAction === "chat";
  const isExternalDemo = project.liveDemo?.startsWith("http");
  const hasAnyAction = opensChat || Boolean(project.liveDemo) || Boolean(project.github);

  return (
    <div className="project-actions">
      {opensChat ? (
        <button
          type="button"
          onClick={onOpenChat}
          aria-label="Open the Aaron Intelligence chat demo"
          aria-controls="aaron-intelligence-chat"
        >
          Live demo
          <MessageCircle size={15} aria-hidden="true" />
        </button>
      ) : project.liveDemo ? (
        <a
          href={project.liveDemo}
          aria-label={`View ${project.name} live demo`}
          target={isExternalDemo ? "_blank" : undefined}
          rel={isExternalDemo ? "noopener noreferrer" : undefined}
        >
          Live demo
          <ExternalLink size={15} aria-hidden="true" />
        </a>
      ) : null}
      {project.github ? (
        <a
          href={project.github}
          aria-label={`View ${project.name} source code`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Source code
          <FolderGit2 size={15} aria-hidden="true" />
        </a>
      ) : !hasAnyAction ? (
        <span className="project-actions__status">
          Local prototype · Source private
        </span>
      ) : null}
    </div>
  );
}

function ProjectShowcase({ project, index, onOpenChat }) {
  return (
    <article
      className="project-showcase"
      style={{
        "--project-index": index,
        "--project-accent": project.previewColor,
      }}
    >
      <div className="projects-windowbar">
        <span className="projects-windowbar__title">{project.name}</span>
        <span className="projects-windowbar__meta">{project.category}</span>
      </div>

      <div className="project-showcase__copy">
        <header className="project-showcase__header">
          <div>
            <h2>{project.name}</h2>
            <p>{project.tags.join(" · ")}</p>
          </div>
          <time>{project.year}</time>
        </header>

        <ul className="project-showcase__highlights">
          {project.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>

        {project.caseStudy ? (
          <details className="group rounded-lg border border-[var(--ctp-surface0)] bg-[var(--ctp-base)] px-4 py-3 text-sm">
            <summary
              className="flex cursor-pointer list-none items-center justify-between gap-2 font-mono text-xs font-semibold uppercase tracking-wider focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{ color: "var(--ctp-accent)", outlineColor: "var(--ctp-accent)" }}
            >
              <span>Architecture &amp; engineering trade-offs</span>
              <ChevronDown
                size={15}
                aria-hidden="true"
                className="transition-transform duration-200 group-open:rotate-180"
              />
            </summary>
            <dl className="mt-3 space-y-3 border-t border-[var(--ctp-surface0)] pt-3 font-sans text-xs leading-relaxed">
              <div>
                <dt className="font-mono uppercase tracking-wider" style={{ color: "var(--ctp-subtext0)" }}>
                  Problem
                </dt>
                <dd className="mt-1" style={{ color: "var(--ctp-subtext1)" }}>
                  {project.caseStudy.problem}
                </dd>
              </div>
              <div>
                <dt className="font-mono uppercase tracking-wider" style={{ color: "var(--ctp-subtext0)" }}>
                  Architecture
                </dt>
                <dd className="mt-1 font-mono" style={{ color: "var(--ctp-text)" }}>
                  {project.caseStudy.architecture}
                </dd>
              </div>
              <div>
                <dt className="font-mono uppercase tracking-wider" style={{ color: "var(--ctp-subtext0)" }}>
                  Key Trade-off
                </dt>
                <dd className="mt-1" style={{ color: "var(--ctp-subtext1)" }}>
                  {project.caseStudy.tradeoffs}
                </dd>
              </div>
              <div>
                <dt className="font-mono uppercase tracking-wider" style={{ color: "var(--ctp-subtext0)" }}>
                  Outcomes
                </dt>
                <dd className="mt-1" style={{ color: "var(--ctp-subtext1)" }}>
                  {project.caseStudy.outcomes}
                </dd>
              </div>
            </dl>
          </details>
        ) : null}

        <dl className="project-showcase__meta">
          <div>
            <dt>Role</dt>
            <dd>{project.role}</dd>
          </div>
          <div>
            <dt>Context</dt>
            <dd>{project.context}</dd>
          </div>
        </dl>

        <ProjectActions project={project} onOpenChat={onOpenChat} />
      </div>

      <ProjectPreview project={project} priority={index === 0} />
    </article>
  );
}

export function ProjectsPage({ onOpenChat }) {
  useEffect(() => {
    document.title = "Projects — Aaron Arada | AI & Software Engineer";
  }, []);

  return (
    <main id="main-content" className="projects-page">
      <section className="projects-page__inner">
        <header className="projects-hero">
          <h1>Projects</h1>
          <p className="projects-hero__output">
            {projects.length} selected AI, ML, mobile, and full-stack engineering projects
          </p>
          <div className="projects-hero__rule">
            <span>
              <Terminal size={26} strokeWidth={1.5} aria-hidden="true" />
            </span>
          </div>
        </header>

        <div className="project-showcase-list">
          {projects.map((project, index) => (
            <ProjectShowcase
              key={project.name}
              project={project}
              index={index}
              onOpenChat={onOpenChat}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
