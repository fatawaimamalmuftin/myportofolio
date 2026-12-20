import { useRef, useState } from "react";
import { useDialogAccessibility } from "../hooks/useDialogAccessibility";

const tabs = ["overview", "architecture", "gallery"];

function ProjectCaseStudy({ project, content, copy, language, onClose }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [activeLayer, setActiveLayer] = useState(null);
  const isOpen = Boolean(project && content);

  useDialogAccessibility({
    isOpen,
    onClose,
    containerRef: dialogRef,
    initialFocusRef: closeRef,
  });

  if (!isOpen) return null;

  const study = copy.studies[project.key];
  if (!study) return null;

  const stackEntries = Object.entries(project.stackMap ?? {});
  const links = content.links ?? [];
  const preview = links.find((link) => /Preview|Demo|Pratinjau|langsung/i.test(link.label));
  const sourceLinks = links.filter((link) => link !== preview);

  const setTab = (tab) => {
    setActiveTab(tab);
    if (tab !== "architecture") setActiveLayer(null);
  };

  return (
    <div className="case-study-backdrop" onClick={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section
        className="case-study-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        ref={dialogRef}
        tabIndex={-1}
      >
        <header className="case-study-header">
          <div>
            <p className="case-study-kicker">{copy.eyebrow} / {project.number}</p>
            <h2 id="case-study-title">{project.title}</h2>
            <p>{content.category}</p>
          </div>
          <button ref={closeRef} className="case-study-close" type="button" onClick={onClose} aria-label={copy.close}>×</button>
        </header>

        <nav className="case-study-tabs" role="tablist" aria-label={project.title + " case study sections"}>
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={activeTab === tab}
              className={activeTab === tab ? "is-active" : ""}
              onClick={() => setTab(tab)}
            >
              {copy.tabs[tab]}
            </button>
          ))}
        </nav>

        <div className="case-study-content">
          {activeTab === "overview" ? (
            <div className="case-overview">
              <div className="case-overview-main">
                <span className="case-study-section-label">{copy.overview}</span>
                <h3>{study.title}</h3>
                <p className="case-study-summary">{study.summary}</p>
                <div className="case-study-story">
                  <div>
                    <h4>{study.contextTitle}</h4>
                    <p>{study.context}</p>
                  </div>
                  <div>
                    <h4>{study.approachTitle}</h4>
                    <ul>{study.approach.map((item) => <li key={item}>{item}</li>)}</ul>
                  </div>
                </div>
              </div>
              <aside className="case-overview-aside">
                {project.image ? <img src={project.image} alt={content.imageAlt} loading="lazy" decoding="async" /> : null}
                <div className="case-project-status"><span>{content.status}</span><strong>{project.technologies.length} {language === "id" ? "teknologi" : "technologies"}</strong></div>
                <div className="case-chip-list">{project.technologies.slice(0, 8).map((tech) => <span className="tag" key={tech}>{tech}</span>)}</div>
              </aside>
            </div>
          ) : null}

          {activeTab === "architecture" ? (
            <div className="case-architecture">
              <div className="case-architecture-intro">
                <span className="case-study-section-label">{copy.architecture}</span>
                <h3>{language === "id" ? "Jelajahi peran setiap lapisan." : "Explore the role of each layer."}</h3>
                <p>{copy.architectureHint}</p>
              </div>
              <div className="case-architecture-layout">
                <div className="case-architecture-nodes" role="group" aria-label={copy.architecture}>
                  {stackEntries.map(([key, technologies], index) => (
                    <button
                      className={"case-architecture-node" + (activeLayer === key ? " is-active" : "")}
                      type="button"
                      key={key}
                      aria-pressed={activeLayer === key}
                      onClick={() => setActiveLayer(key)}
                    >
                      <span className="case-node-number">0{index + 1}</span>
                      <span className="case-node-copy">
                        <strong>{copy.layers[key] ?? key}</strong>
                        <small>{technologies.join(" · ")}</small>
                      </span>
                      <span className="case-node-arrow" aria-hidden="true">↗</span>
                    </button>
                  ))}
                </div>
                <aside className="case-architecture-detail" aria-live="polite">
                  <span className="case-study-section-label">{language === "id" ? "Lapisan terpilih" : "Selected layer"}</span>
                  <h4>{activeLayer ? (copy.layers[activeLayer] ?? activeLayer) : (language === "id" ? "Pilih bagian peta teknologi" : "Select a technology layer")}</h4>
                  <div className="case-chip-list">
                    {(activeLayer ? project.stackMap[activeLayer] ?? [] : []).map((tech) => <span className="tag" key={tech}>{tech}</span>)}
                  </div>
                  <p>{activeLayer
                    ? (language === "id" ? "Teknologi ini tercatat sebagai bagian dari kelompok stack proyek." : "These technologies are documented as part of this project's stack group.")
                    : (language === "id" ? "Pilih salah satu kelompok di sebelah kiri untuk melihat teknologi yang digunakan." : "Choose a group on the left to inspect the technologies used.")}</p>
                </aside>
              </div>
            </div>
          ) : null}

          {activeTab === "gallery" ? (
            <div className="case-gallery">
              <div className="case-gallery-heading">
                <span className="case-study-section-label">{copy.gallery}</span>
                <h3>{project.title}</h3>
                <p>{copy.galleryHint}</p>
              </div>
              <figure className="case-gallery-figure">
                {project.image ? <img src={project.image} alt={content.imageAlt} loading="lazy" decoding="async" /> : <div className="case-gallery-fallback">{project.title}</div>}
                <figcaption>{study.galleryCaption}</figcaption>
              </figure>
            </div>
          ) : null}

          <aside className="case-scope-note">
            <span className="case-study-section-label">{copy.scope}</span>
            <p>{study.scope}</p>
          </aside>
        </div>

        <footer className="case-study-footer">
          <div>
            {preview ? <a className="button button-primary" href={preview.href} target="_blank" rel="noopener noreferrer">{copy.openDemo} ↗</a> : null}
            {sourceLinks.map((link) => <a className="button button-secondary" href={link.href} key={link.href} target="_blank" rel="noopener noreferrer">{link.label} ↗</a>)}
          </div>
          <button className="button button-secondary" type="button" onClick={onClose}>{language === "id" ? "Kembali ke proyek" : "Back to projects"}</button>
        </footer>
      </section>
    </div>
  );
}

export default ProjectCaseStudy;
