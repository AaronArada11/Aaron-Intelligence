import { ExternalLink, FolderGit2, MessageCircle } from "lucide-react";
import { projects } from "../projectsData";

const FEATURED_PROJECTS = projects.slice(0, 3);
const PROJECT_IMAGE_SIZES =
  "(max-width: 699px) calc(100vw - 3rem), (max-width: 1024px) calc(50vw - 3.5rem), 28rem";

function FeaturedProjectCard({ project, index, onOpenChat }) {
  const opensChat = project.demoAction === "chat";
  const hasDemo = opensChat || project.liveDemo;

  return (
    <div
      className="homepage-project-card__parallax scroll-parallax scroll-parallax-card"
      style={{
        "--parallax-distance": index === 0 ? "40px" : "56px",
        "--parallax-end": index === 0 ? "-8px" : "-14px",
      }}
    >
      <article
        className="homepage-project-card"
        style={{ "--project-accent": project.previewColor }}
      >
        <div className="homepage-project-card__windowbar">
          <span className="homepage-project-card__window-path">
            {project.category}
          </span>
          <span className="homepage-project-card__year">{project.year}</span>
        </div>

        <div className="homepage-project-card__preview">
          <picture>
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
              className={`homepage-project-card__image homepage-project-card__image--${project.imageFit ?? "cover"}`}
              loading={index === 0 ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : "auto"}
              decoding="async"
            />
          </picture>
        </div>

        <div className="homepage-project-card__body">
          <div className="homepage-project-card__heading">
            <h3>{project.name}</h3>
            <p>{project.shortDescription}</p>
          </div>

          <div className="homepage-project-card__tags" aria-label={`${project.name} technology stack`}>
            {project.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>

          <div className="homepage-project-card__links">
            {opensChat ? (
              <button
                type="button"
                onClick={onOpenChat}
                aria-label="Open the Aaron Intelligence chat demo"
                aria-controls="aaron-intelligence-chat"
                className="homepage-project-card__link homepage-project-card__link--primary"
              >
                Live demo
                <MessageCircle size={14} aria-hidden="true" />
              </button>
            ) : project.liveDemo ? (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.name} live demo`}
                className="homepage-project-card__link homepage-project-card__link--primary"
              >
                Live demo
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            ) : null}
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.name} source code on GitHub`}
              className={`homepage-project-card__link${
                hasDemo ? "" : " homepage-project-card__link--source"
              }`}
            >
              Source
              <FolderGit2 size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </article>
    </div>
  );
}

export function Projects({ onOpenChat, onNavigate }) {
  const handleAllProjectsClick = (event) => {
    if (!onNavigate) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate("/projects");
  };

  return (
    <section
      id="projects"
      className="homepage-projects px-6 py-16"
      style={{ background: "var(--ctp-base)" }}
    >
      <div className="homepage-projects__inner mx-auto max-w-6xl">
        <div className="scroll-parallax scroll-parallax-soft mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <h2
            className="font-sans text-2xl font-semibold tracking-tight sm:text-3xl"
            style={{ color: "var(--ctp-text)" }}
          >
            Featured Projects
          </h2>
          <a
            href="/projects"
            onClick={handleAllProjectsClick}
            className="inline-flex min-h-9 items-center transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ color: "var(--ctp-subtext1)", outlineColor: "var(--ctp-accent)" }}
          >
            View all {projects.length} projects &amp; case studies →
          </a>
        </div>

        <div className="homepage-projects__grid">
          {FEATURED_PROJECTS.map((project, index) => (
            <FeaturedProjectCard
              key={project.name}
              project={project}
              index={index}
              onOpenChat={onOpenChat}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
