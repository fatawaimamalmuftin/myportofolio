import { useRef } from "react";
import { useDialogAccessibility } from "../hooks/useDialogAccessibility";

function ProjectQuickView({ project, content, copy, onClose, titleId = "project-quickview-title" }) {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const isOpen = Boolean(project);

  useDialogAccessibility({
    isOpen,
    onClose,
    containerRef: dialogRef,
    initialFocusRef: closeButtonRef,
  });

  if (!project || !content) return null;

  return (
    <div
      className="quickview-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="quickview-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={content.note ? `${titleId}-note` : undefined}
        ref={dialogRef}
        tabIndex={-1}
      >
        <div className="quickview-header">
          <div>
            <p className="quickview-meta">{project.number} · {content.category}</p>
            <h2 id={titleId}>{project.title}</h2>
            <p className="quickview-status">{content.status}</p>
          </div>
          <button
            className="quickview-close"
            type="button"
            onClick={onClose}
            aria-label={copy.closeLabel.replace("{title}", project.title)}
            ref={closeButtonRef}
          >
            ×
          </button>
        </div>

        <div className="quickview-content">
          <div className="quickview-media" aria-hidden="true">
            {project.image ? (
              <img src={project.image} alt="" width="1536" height="1024" loading="lazy" decoding="async" />
            ) : (
              <div className={`quickview-visual quickview-visual--${project.visual}`}>
                <span>{project.title}</span>
              </div>
            )}
          </div>

          <div className="quickview-body">
            <section aria-label={copy.overview}>
              <h3>{copy.overview}</h3>
              <p>{content.description}</p>
            </section>

            <section aria-label={copy.highlights}>
              <h3>{copy.highlights}</h3>
              <ul>
                {content.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
            </section>

            <section aria-label={copy.technologies}>
              <h3>{copy.technologies}</h3>
              <div className="tag-list">
                {project.technologies.map((technology) => <span className="tag" key={technology}>{technology}</span>)}
              </div>
            </section>
          </div>
        </div>

        {content.note ? (
          <p className="project-note" id={`${titleId}-note`}>{content.note}</p>
        ) : null}

        <div className="quickview-footer">
          {content.links.length > 0 ? (
            <div className="quickview-links">
              {content.links.map((link) => (
                <a
                  key={link.href}
                  className="button button-secondary"
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          ) : (
            <p className="quickview-no-links">{copy.noLinks}</p>
          )}
          <button className="button button-primary" type="button" onClick={onClose}>{copy.backToProjects}</button>
        </div>
      </div>
    </div>
  );
}

export default ProjectQuickView;
