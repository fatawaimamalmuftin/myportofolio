function EngineeringJournal({ copy, projects, onOpenProject }) {
  const findProject = (name) => projects.find((project) => project.title.toLowerCase() === name.toLowerCase());

  return (
    <section className="section section-muted engineering-journal-section" id="journal">
      <div className="container">
        <div className="section-heading" data-reveal>
          <div className="section-eyebrow"><span>04</span>{copy.eyebrow}</div>
          <h2>{copy.title}</h2>
          <p>{copy.description}</p>
        </div>
        <div className="engineering-journal-grid">
          {copy.entries.map((entry) => (
            <article className="engineering-journal-card" data-reveal key={entry.number}>
              <div className="engineering-journal-topline"><span>{entry.number}</span><span>{entry.category}</span></div>
              <h3>{entry.title}</h3>
              <p>{entry.detail}</p>
              <div className="engineering-journal-projects">
                {entry.projects.map((name) => {
                  const project = findProject(name);
                  return project ? (
                    <button type="button" key={name} onClick={() => onOpenProject(project)}>{name} <span aria-hidden="true">↗</span></button>
                  ) : <span key={name}>{name}</span>;
                })}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default EngineeringJournal;
