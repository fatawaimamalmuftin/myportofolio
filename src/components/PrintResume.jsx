import { cvProfile, getProjectCopy, learningSkills, projects, skillGroups } from "../portfolioData";

function PrintResume({ t }) {
  return (
    <article className="print-resume" aria-label={t.cv.documentLabel} lang={t.language.code}>
      <header className="print-cv-header">
        <h1>Fatawa Imam Al Muftin</h1>
        <p className="print-cv-role">{t.hero.roleLead} · {t.hero.roleSecondary}</p>
        <p className="print-cv-availability">{t.hero.availability}</p>
        <ul className="print-cv-contact">
          <li>
            <span>{t.cv.contactLocationLabel}:</span> {t.hero.location}
          </li>
          <li>
            <span>{t.cv.contactEmailLabel}:</span>{" "}
            <a href={`mailto:${cvProfile.email}`}>{cvProfile.email}</a>
          </li>
          <li>
            <span>{t.cv.contactGithubLabel}:</span>{" "}
            <a href={cvProfile.github}>{cvProfile.github.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}</a>
          </li>
          <li>
            <span>{t.cv.contactLinkedinLabel}:</span>{" "}
            <a href={cvProfile.linkedin}>{cvProfile.linkedin.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}</a>
          </li>
          <li>
            <span>{t.cv.contactWebsiteLabel}:</span>{" "}
            <a href={cvProfile.website}>{cvProfile.website.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}</a>
          </li>
        </ul>
      </header>

      <section className="print-cv-section">
        <h2>{t.cv.summaryHeading}</h2>
        {t.cv.summary.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </section>

      <section className="print-cv-section">
        <h2>{t.cv.skillsHeading}</h2>
        <dl className="print-cv-skills">
          {skillGroups.map((group, index) => (
            <div key={group.key}>
              <dt>{t.skills.groups[index].title}</dt>
              <dd>{group.skills.join(", ")}</dd>
            </div>
          ))}
        </dl>
        <p className="print-cv-learning">
          <strong>{t.cv.learningHeading}:</strong> {learningSkills.join(", ")} · {t.skills.learningLevel}
          {". "}{t.cv.learningSeparate}
        </p>
      </section>

      <section className="print-cv-section">
        <h2>{t.cv.projectsHeading}</h2>
        <div className="print-cv-projects">
          {projects.map((project) => {
            const content = getProjectCopy(t, project);
            return (
              <article className="print-cv-project" key={project.key}>
                <div className="print-cv-project-head">
                  <h3>{project.title}</h3>
                  <p>{content.category} · {content.status}</p>
                </div>
                <p>{content.description}</p>
                {content.note ? <p className="print-cv-note">{content.note}</p> : null}
                <p className="print-cv-tech">
                  <strong>{t.cv.technologiesLabel}:</strong> {project.technologies.join(", ")}
                </p>
                {content.links.length > 0 ? (
                  <p className="print-cv-links">
                    <strong>{t.cv.linksLabel}:</strong>{" "}
                    {content.links.map((link, index) => (
                      <span key={link.href}>
                        {index > 0 ? " · " : ""}
                        <a href={link.href}>{link.href.replace(/^https?:\/\//, "")}</a>
                      </span>
                    ))}
                  </p>
                ) : null}
              </article>
            );
          })}
        </div>
      </section>

      <section className="print-cv-section">
        <h2>{t.cv.educationHeading}</h2>
        <div className="print-cv-education">
          <article>
            <div className="print-cv-edu-head">
              <h3>{t.journey.bootcamp.title}</h3>
              <span>{t.journey.bootcamp.date}</span>
            </div>
            <p className="print-cv-edu-place">{t.cv.bootcampTitle}</p>
            <p>{t.journey.bootcamp.description}</p>
          </article>
          <article>
            <div className="print-cv-edu-head">
              <h3>{t.journey.degree.title}</h3>
              <span>{t.journey.degree.date}</span>
            </div>
            <p className="print-cv-edu-place">{t.cv.degreeInstitution}</p>
            <p>{t.journey.degree.description}</p>
            <p className="print-cv-edu-tags">
              <strong>{t.cv.degreeTagsLabel}:</strong> {t.journey.degree.tags.join(", ")}
            </p>
          </article>
        </div>
      </section>
    </article>
  );
}

export default PrintResume;
