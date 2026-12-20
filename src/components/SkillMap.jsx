import { useMemo, useState } from "react";

function normalize(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "");
}

function SkillMap({ groups, groupTitles, projects, copy, onOpenProject, onExploreSkill }) {
  const [activeGroup, setActiveGroup] = useState("all");
  const [selectedSkill, setSelectedSkill] = useState("Go");
  const visibleGroups = activeGroup === "all" ? groups : groups.filter((group) => group.key === activeGroup);
  const handleGroupChange = (groupKey) => {
    setActiveGroup(groupKey);
    const nextGroup = groups.find((group) => group.key === groupKey);
    setSelectedSkill(groupKey === "all" ? "Go" : nextGroup?.skills[0] ?? "Go");
  };

  const relatedProjects = useMemo(() => {
    if (!selectedSkill) return [];
    const selected = normalize(selectedSkill);
    return projects.filter((project) => project.technologies.some((technology) => {
      const current = normalize(technology);
      const aliases = {
        "swaggeropenapi": ["swagger", "openapi"],
        "restapis": ["restapi"],
      };
      return current === selected || (aliases[selected] ?? []).includes(current);
    }));
  }, [projects, selectedSkill]);

  return (
    <section className="skill-map-panel" data-reveal aria-labelledby="skill-map-title">
      <div className="skill-map-heading">
        <div>
          <p className="case-study-section-label">{copy.eyebrow}</p>
          <h3 id="skill-map-title">{copy.title}</h3>
          <p>{copy.description}</p>
        </div>
        <span className="skill-map-count">{groups.reduce((total, group) => total + group.skills.length, 0)} {copy.skillCountLabel}</span>
      </div>

      <div className="skill-map-filters" role="group" aria-label={copy.filterLabel}>
        <button type="button" className={activeGroup === "all" ? "is-active" : ""} aria-pressed={activeGroup === "all"} onClick={() => handleGroupChange("all")}>{copy.allGroups}</button>
        {groups.map((group, index) => (
          <button type="button" className={activeGroup === group.key ? "is-active" : ""} aria-pressed={activeGroup === group.key} onClick={() => handleGroupChange(group.key)} key={group.key}>
            {groupTitles[index]?.title ?? group.key}
          </button>
        ))}
      </div>

      <div className="skill-map-layout">
        <div className="skill-map-groups">
          {visibleGroups.map((group) => {
            const groupIndex = groups.findIndex((item) => item.key === group.key);
            return (
              <div className="skill-map-group" key={group.key}>
                <div className="skill-map-group-heading"><span>0{groupIndex + 1}</span><strong>{groupTitles[groupIndex]?.title ?? group.key}</strong></div>
                <div className="skill-map-nodes">
                  {group.skills.map((skill) => (
                    <button
                      key={skill}
                      type="button"
                      className={selectedSkill === skill ? "is-selected" : ""}
                      aria-pressed={selectedSkill === skill}
                      onClick={() => setSelectedSkill(skill)}
                    >
                      <span aria-hidden="true">✳</span>{skill}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <aside className="skill-map-results" aria-live="polite">
          <p className="case-study-section-label">{copy.relatedProjects}</p>
          <h4>{selectedSkill}</h4>
          <p className="skill-map-result-count">{relatedProjects.length} {copy.projectMatches}</p>
          {relatedProjects.length > 0 ? (
            <div className="skill-map-project-list">
              {relatedProjects.map((project) => (
                <button type="button" key={project.key} onClick={() => onOpenProject(project)}>
                  <span><small>{project.number} / {project.filterCategory}</small><strong>{project.title}</strong></span>
                  <span aria-hidden="true">↗</span>
                </button>
              ))}
            </div>
          ) : (
            <p className="skill-map-empty">{copy.noProjects}</p>
          )}
          <button type="button" className="skill-map-view-all" onClick={() => onExploreSkill(selectedSkill)}>
            {copy.viewInProjects} <span aria-hidden="true">↗</span>
          </button>
        </aside>
      </div>
    </section>
  );
}

export default SkillMap;
