import { useState } from "react";
import { codeSpotlightSamples } from "../labData";

function CodeSpotlight({ copy, projects, onOpenProject }) {
  const [activeKey, setActiveKey] = useState("podlab");
  const [copyStatus, setCopyStatus] = useState("idle");
  const sample = codeSpotlightSamples.find((item) => item.key === activeKey) ?? codeSpotlightSamples[0];
  const project = projects.find((item) => item.key === sample.projectKey);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(sample.code);
        setCopyStatus("copied");
        return;
      }
    } catch {
      // Use the fallback below when clipboard access is blocked.
    }

    try {
      const input = document.createElement("textarea");
      input.value = sample.code;
      input.setAttribute("readonly", "");
      input.style.position = "fixed";
      input.style.opacity = "0";
      document.body.appendChild(input);
      input.select();
      const copied = document.execCommand("copy");
      input.remove();
      setCopyStatus(copied ? "copied" : "failed");
    } catch {
      setCopyStatus("failed");
    }
  };

  const selectSample = (key) => {
    setActiveKey(key);
    setCopyStatus("idle");
  };

  return (
    <section className="code-spotlight" aria-labelledby="code-spotlight-title" data-reveal>
      <div className="lab-feature-heading">
        <div>
          <span className="lab-feature-kicker">{copy.eyebrow}</span>
          <h3 id="code-spotlight-title">{copy.title}</h3>
          <p>{copy.description}</p>
        </div>
        <span className="lab-feature-index" aria-hidden="true">01 / 02</span>
      </div>

      <div className="code-spotlight-layout">
        <div className="code-spotlight-projects" role="group" aria-label={copy.projectLabel}>
          {codeSpotlightSamples.map((item, index) => (
            <button
              className={"code-project-option" + (activeKey === item.key ? " is-active" : "")}
              type="button"
              key={item.key}
              aria-pressed={activeKey === item.key}
              onClick={() => selectSample(item.key)}
            >
              <span className="code-project-number">0{index + 1}</span>
              <span className="code-project-copy">
                <strong>{item.projectName}</strong>
                <small>{item.category}</small>
              </span>
              <span className="code-project-arrow" aria-hidden="true">↗</span>
            </button>
          ))}
        </div>

        <div className="code-spotlight-editor">
          <div className="code-editor-toolbar">
            <div className="code-editor-window-mark" aria-hidden="true"><i /><i /><i /></div>
            <span>{sample.language}</span>
            <span className="code-editor-source-label">{copy.excerptLabel}</span>
          </div>
          <div className="code-editor-heading">
            <div>
              <strong>{sample.sourceDescription}</strong>
              <span>{sample.file}</span>
            </div>
            <button className="code-copy-button" type="button" onClick={handleCopy}>
              <span aria-hidden="true">⌘</span>{copyStatus === "copied" ? copy.copied : copy.copyCode}
            </button>
          </div>
          <div className="code-editor-scroll">
            <pre><code>{sample.code.split("\n").map((line, index) => (
              <span className="code-editor-line" key={sample.key + "-" + index}>
                <span className="code-line-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <span className="code-line-content">{line || " "}</span>
              </span>
            ))}</code></pre>
          </div>
          <div className="code-editor-footer">
            <span className="code-editor-language"><i />{sample.language}</span>
            <span>{sample.code.split("\n").length} {copy.linesLabel}</span>
          </div>
        </div>
      </div>

      <div className="code-spotlight-footer">
        <p className={copyStatus === "failed" ? "is-error" : ""} role="status" aria-live="polite">
          {copyStatus === "failed" ? copy.copyFailed : copyStatus === "copied" ? copy.copied : copy.sourceNote}
        </p>
        <div>
          {project ? (
            <button className="button button-secondary" type="button" onClick={() => onOpenProject(project)}>
              {copy.openProject} ↗
            </button>
          ) : null}
          <a className="button button-primary" href={sample.sourceUrl} target="_blank" rel="noopener noreferrer">
            {copy.openRepository} ↗
          </a>
        </div>
      </div>
    </section>
  );
}

export default CodeSpotlight;
