import { useState } from "react";

function ProjectWalkthrough({ copy, projects, getProjectCopy, onOpenCaseStudy }) {
  const availableProjects = projects.filter((project) => copy.projects[project.key]);
  const [activeProjectKey, setActiveProjectKey] = useState("podlab");
  const [activeStep, setActiveStep] = useState(0);
  const project = availableProjects.find((item) => item.key === activeProjectKey) ?? availableProjects[0];
  const tour = copy.projects[project.key];
  const step = tour.steps[activeStep];
  const content = getProjectCopy(project);
  const demo = content.links.find((link) => /demo|preview|pratinjau|langsung/i.test(link.label));
  const projectIndex = availableProjects.findIndex((item) => item.key === project.key) + 1;

  const selectProject = (key) => {
    setActiveProjectKey(key);
    setActiveStep(0);
  };

  const changeStep = (nextStep) => {
    setActiveStep(Math.max(0, Math.min(tour.steps.length - 1, nextStep)));
  };

  return (
    <section className="project-walkthrough" aria-labelledby="project-walkthrough-title" data-reveal>
      <div className="lab-feature-heading">
        <div>
          <span className="lab-feature-kicker">{copy.eyebrow}</span>
          <h3 id="project-walkthrough-title">{copy.title}</h3>
          <p>{copy.description}</p>
        </div>
        <span className="lab-feature-index" aria-hidden="true">02 / 02</span>
      </div>

      <div className="walkthrough-project-picker" role="group" aria-label={copy.projectLabel}>
        {availableProjects.map((item, index) => (
          <button
            className={"walkthrough-project-option" + (project.key === item.key ? " is-active" : "")}
            type="button"
            key={item.key}
            aria-pressed={project.key === item.key}
            onClick={() => selectProject(item.key)}
          >
            <span>0{index + 1}</span>{item.title}
          </button>
        ))}
      </div>

      <div className="walkthrough-layout">
        <div className="walkthrough-visual-column">
          <div className="walkthrough-visual-frame">
            <div className="walkthrough-visual-toolbar">
              <span className="code-editor-window-mark" aria-hidden="true"><i /><i /><i /></span>
              <span>{copy.previewLabel}</span>
              <span>{String(projectIndex).padStart(2, "0")} / 03</span>
            </div>
            {project.image ? (
              <img src={project.image} alt={content.imageAlt} loading="lazy" decoding="async" />
            ) : (
              <div className="walkthrough-visual-placeholder">{project.title}</div>
            )}
            <div className="walkthrough-visual-caption">
              <span>{tour.caption}</span>
              <span>{project.title}</span>
            </div>
          </div>
          <p className="walkthrough-visual-note">{copy.visualNote}</p>
        </div>

        <div className="walkthrough-detail">
          <div className="walkthrough-step-topline">
            <span>{copy.stepLabel} {String(activeStep + 1).padStart(2, "0")}</span>
            <span>{String(tour.steps.length).padStart(2, "0")}</span>
          </div>
          <div
            className="walkthrough-progress"
            role="progressbar"
            aria-label={copy.stepsLabel}
            aria-valuemin={1}
            aria-valuemax={tour.steps.length}
            aria-valuenow={activeStep + 1}
          >
            <span style={{ transform: "scaleX(" + ((activeStep + 1) / tour.steps.length) + ")" }} />
          </div>

          <div className="walkthrough-step-list" role="group" aria-label={copy.stepsLabel}>
            {tour.steps.map((item, index) => (
              <button
                className={"walkthrough-step-option" + (activeStep === index ? " is-active" : "")}
                type="button"
                key={project.key + "-" + item.label}
                aria-pressed={activeStep === index}
                onClick={() => changeStep(index)}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{item.label}</strong>
                <i aria-hidden="true">{activeStep === index ? "●" : "↗"}</i>
              </button>
            ))}
          </div>

          <div className="walkthrough-step-content" aria-live="polite">
            <span className="lab-feature-kicker">{step.label}</span>
            <h4>{step.title}</h4>
            <p>{step.description}</p>
            <p className="walkthrough-step-detail">{step.detail}</p>
          </div>

          <div className="walkthrough-controls">
            <button className="button button-secondary" type="button" onClick={() => changeStep(activeStep - 1)} disabled={activeStep === 0}>
              ← {copy.previous}
            </button>
            <button className="button button-secondary" type="button" onClick={() => changeStep(activeStep + 1)} disabled={activeStep === tour.steps.length - 1}>
              {copy.next} →
            </button>
          </div>
          <div className="walkthrough-links">
            {demo ? <a className="button button-primary" href={demo.href} target="_blank" rel="noopener noreferrer">{copy.openDemo} ↗</a> : null}
            {project.caseStudy ? (
              <button className="button button-secondary" type="button" onClick={() => onOpenCaseStudy(project)}>
                {copy.openCaseStudy} ↗
              </button>
            ) : null}
          </div>
        </div>
      </div>

      <aside className="walkthrough-scope">
        <span>{copy.scopeLabel}</span>
        <p>{tour.scope}</p>
      </aside>
    </section>
  );
}

export default ProjectWalkthrough;
