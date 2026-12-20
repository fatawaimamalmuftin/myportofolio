import { useRef } from "react";
import { useDialogAccessibility } from "../hooks/useDialogAccessibility";

function RecruiterOverview({ copy, projects, contentByKey, profile, onClose, onOpenCaseStudy, onOpenCv }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);

  useDialogAccessibility({
    isOpen: true,
    onClose,
    containerRef: dialogRef,
    initialFocusRef: closeRef,
  });

  return (
    <div className="recruiter-backdrop" onClick={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section
        className="recruiter-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="recruiter-title"
        ref={dialogRef}
        tabIndex={-1}
      >
        <header className="recruiter-header">
          <div>
            <p className="recruiter-kicker">{copy.kicker}</p>
            <h2 id="recruiter-title">{copy.title}</h2>
            <p className="recruiter-role">{copy.role}</p>
          </div>
          <button ref={closeRef} className="recruiter-close" type="button" onClick={onClose} aria-label={copy.close}>×</button>
        </header>

        <div className="recruiter-content">
          <section className="recruiter-intro">
            <p>{copy.summary}</p>
            <div className="recruiter-facts">
              <div><span>{copy.locationLabel}</span><strong>{copy.location}</strong></div>
              <div><span>{copy.educationLabel}</span><strong>{copy.education}</strong></div>
              <div><span>{copy.gpaLabel}</span><strong>{copy.gpa}</strong></div>
            </div>
          </section>

          <section className="recruiter-strengths">
            <p className="case-study-section-label">{copy.strengthsTitle}</p>
            <ul>
              {copy.strengths.map((strength) => <li key={strength}>{strength}</li>)}
            </ul>
          </section>

          <section className="recruiter-projects">
            <p className="case-study-section-label">{copy.featuredTitle}</p>
            <div className="recruiter-project-grid">
              {projects.map((project) => {
                const content = contentByKey[project.key];
                return (
                  <article className="recruiter-project-card" key={project.key}>
                    {project.image ? <img src={project.image} alt="" loading="lazy" decoding="async" /> : null}
                    <div className="recruiter-project-copy">
                      <span>{project.number} / {content.category}</span>
                      <h3>{project.title}</h3>
                      <p>{content.description}</p>
                      <button type="button" onClick={() => onOpenCaseStudy(project)}>
                        {copy.exploreProject} <span aria-hidden="true">↗</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          <p className="recruiter-learning-note">{copy.note}</p>
        </div>

        <footer className="recruiter-footer">
          <div>
            <button type="button" className="button button-primary" onClick={onOpenCv}>{copy.cv}</button>
            <a className="button button-secondary" href={"mailto:" + profile.email}>{copy.contact}</a>
          </div>
          <a className="recruiter-linkedin" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
        </footer>
      </section>
    </div>
  );
}

export default RecruiterOverview;
