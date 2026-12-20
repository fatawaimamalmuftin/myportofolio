import { useEffect, useRef, useState } from "react";
import profileImage from "./assets/profile.webp";
import CommandPalette from "./components/CommandPalette";
import InteractiveCursor from "./components/InteractiveCursor";
import ProjectQuickView from "./components/ProjectQuickView";
import ProjectCaseStudy from "./components/ProjectCaseStudy";
import RecruiterOverview from "./components/RecruiterOverview";
import SkillMap from "./components/SkillMap";
import EngineeringJournal from "./components/EngineeringJournal";
import CodeSpotlight from "./components/CodeSpotlight";
import ProjectWalkthrough from "./components/ProjectWalkthrough";
import { caseStudyCopy, engineeringJournalCopy, recruiterModeCopy, skillMapCopy } from "./experienceData";
import { codeSpotlightCopy, projectWalkthroughCopy } from "./labData";
import PrintResume from "./components/PrintResume";
import usePortfolioMotion from "./hooks/usePortfolioMotion";
import {
  cvProfile,
  getProjectCopy,
  learningSkills,
  projectFilters,
  projects,
  skillGroups,
} from "./portfolioData";
import { translations } from "./translations";

const LANGUAGE_STORAGE_KEY = "portfolio-language";
const PROJECT_QUERY_PARAM = "project";
const SECTION_IDS = ["about", "skills", "projects", "lab", "journal", "journey", "contact"];

function findProjectByKey(key) {
  if (!key) return null;
  return projects.find((project) => project.key === key) || null;
}

function getInitialQuickViewProject() {
  try {
    const key = new URLSearchParams(window.location.search).get(PROJECT_QUERY_PARAM);
    return findProjectByKey(key);
  } catch {
    return null;
  }
}

function updateProjectQuery(key) {
  try {
    const url = new URL(window.location.href);
    if (key) {
      url.searchParams.set(PROJECT_QUERY_PARAM, key);
    } else {
      url.searchParams.delete(PROJECT_QUERY_PARAM);
    }
    url.hash = "projects";
    window.history.replaceState(window.history.state, "", url);
  } catch {
    // The quick view still works when history updates are unavailable.
  }
}

function ProjectVisual({ variant, t }) {
  const item = t.projectData?.[variant]?.visual;
  if (!item) return null;
  const badges = t.projects.visual.badges;

  return (
    <div className={"project-visual project-visual--" + variant} aria-hidden="true">
      <div className="visual-window">
        <div className="visual-toolbar">
          <span className="visual-dots"><i /><i /><i /></span>
          <span>{item.title}</span>
          <span className="visual-toolbar-mark">●</span>
        </div>
        <div className="visual-content">
          <div className="visual-sidebar">
            <span className="visual-sidebar-logo" />
            <i /><i /><i /><i />
          </div>
          <div className="visual-main">
            <span className="visual-overline">{item.subtitle}</span>
            <div className="visual-title-row">
              <strong>{item.metric}</strong>
              <span className="visual-mini-button">{t.projects.visual.overview}</span>
            </div>
            <div className="visual-metrics">
              {item.values.map((value, index) => (
                <div className="visual-metric" key={value}>
                  <span>{value}</span>
                  <b>{badges[index] || badges[badges.length - 1]}</b>
                </div>
              ))}
            </div>
            <div className="visual-chart">
              <span /><span /><span /><span /><span /><span /><span />
            </div>
          </div>
        </div>
      </div>
      <span className="visual-caption">{t.projects.visual.caption}</span>
    </div>
  );
}

function ExternalLinks({ links }) {
  if (!links || links.length === 0) return null;

  return (
    <div className="project-links">
      {links.map((link) => (
        <a
          key={link.href}
          className="project-link"
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {link.label}<span aria-hidden="true">↗</span>
        </a>
      ))}
    </div>
  );
}

function ProjectCard({ project, content, t, language, onQuickView, onCaseStudy, isFeatured = false, viewMode = "grid" }) {
  const titleId = `project-title-${project.number}`;
  const cardClassName = [
    "project-card",
    project.key === "podlab" ? "project-card--podlab" : "",
    isFeatured ? "is-featured" : "",
    viewMode === "list" ? "project-card--list" : "",
  ].filter(Boolean).join(" ");

  return (
    <article className={cardClassName} data-reveal aria-labelledby={titleId}>
      <div className="project-media" data-cursor-label={t.projects.quickView}>
        {project.image ? (
          <img
            src={project.image}
            alt={content.imageAlt}
            width={project.imageDimensions?.width || 1536}
            height={project.imageDimensions?.height || 1024}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <ProjectVisual variant={project.visual} t={t} />
        )}
        <div className="project-media-badges">
          <span className="project-status">{content.status}</span>
          {isFeatured ? <span className="project-featured-badge">{t.projects.featuredBadge}</span> : null}
        </div>
      </div>

      <div className="project-body">
        <div className="project-meta">
          <span>{project.number}</span><span>{content.category}</span>
        </div>
        <h3 id={titleId}>{project.title}</h3>
        <p className="project-description">{content.description}</p>
        {project.caseStudy ? (
          <button className="project-case-study-button" type="button" onClick={() => onCaseStudy(project)} aria-haspopup="dialog">
            {language === "id" ? "Jelajahi studi kasus" : "Explore case study"} <span aria-hidden="true">↗</span>
          </button>
        ) : null}
        <button
          className="project-quickview-button"
          type="button"
          onClick={() => onQuickView(project)}
          aria-haspopup="dialog"
          data-cursor-label={t.projects.quickView}
        >
          {t.projects.quickView} <span aria-hidden="true">↗</span>
        </button>
        <ul className="project-highlights">
          {content.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
        </ul>
        <div className="tag-list" aria-label={t.projects.technologiesLabel}>
          {project.technologies.map((technology) => <span className="tag" key={technology}>{technology}</span>)}
        </div>
        {content.note ? <p className="project-note">{content.note}</p> : null}
        <ExternalLinks links={content.links} />
      </div>
    </article>
  );
}

function SectionHeading({ number, eyebrow, title, description }) {
  return (
    <div className="section-heading" data-reveal>
      <div className="section-eyebrow"><span>{number}</span>{eyebrow}</div>
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
    </div>
  );
}

function getInitialLanguage() {
  try {
    return window.localStorage.getItem(LANGUAGE_STORAGE_KEY) === "id" ? "id" : "en";
  } catch {
    return "en";
  }
}

function App() {
  usePortfolioMotion();

  const [menuOpen, setMenuOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState("all");
  const [projectSearch, setProjectSearch] = useState("");
  const [projectView, setProjectView] = useState("grid");
  const [emailCopied, setEmailCopied] = useState(false);
  const [shareStatus, setShareStatus] = useState("idle");
  const [commandOpen, setCommandOpen] = useState(false);
  const [quickViewProject, setQuickViewProject] = useState(getInitialQuickViewProject);
  const [caseStudyProject, setCaseStudyProject] = useState(null);
  const [recruiterOpen, setRecruiterOpen] = useState(false);
  const [quickViewCopyStatus, setQuickViewCopyStatus] = useState("idle");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [language, setLanguage] = useState(getInitialLanguage);
  const [activeSection, setActiveSection] = useState("");
  const searchInputRef = useRef(null);
  const sectionVisibilityRef = useRef(new Map());
  const t = translations[language] || translations.en;
  const [theme, setTheme] = useState(() => {
    try {
      return window.localStorage.getItem("portfolio-theme") === "light" ? "light" : "dark";
    } catch {
      return "dark";
    }
  });
  const closeMenu = () => setMenuOpen(false);

  const toggleTheme = () => setTheme((current) => (current === "dark" ? "light" : "dark"));

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem("portfolio-theme", theme);
    } catch {
      // The selected theme still works when browser storage is unavailable.
    }
  }, [theme]);

  useEffect(() => {
    const wrapper = document.querySelector(".hero-portrait-wrap");
    if (!wrapper) return undefined;

    const hoverQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!hoverQuery.matches || motionQuery.matches) return undefined;

    let frameId = 0;
    let pointerX = 0;
    let pointerY = 0;

    const renderTilt = () => {
      frameId = 0;
      wrapper.style.setProperty("--parallax-x", `${(pointerX * 3.5).toFixed(2)}deg`);
      wrapper.style.setProperty("--parallax-y", `${(pointerY * -3.5).toFixed(2)}deg`);
      wrapper.classList.add("is-parallax-active");
    };

    const handlePointerMove = (event) => {
      const rect = wrapper.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerX = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2));
      pointerY = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2));
      if (!frameId) frameId = window.requestAnimationFrame(renderTilt);
    };

    const resetTilt = () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      frameId = 0;
      wrapper.classList.remove("is-parallax-active");
      wrapper.style.removeProperty("--parallax-x");
      wrapper.style.removeProperty("--parallax-y");
    };

    wrapper.addEventListener("pointermove", handlePointerMove, { passive: true });
    wrapper.addEventListener("pointerleave", resetTilt, { passive: true });
    window.addEventListener("blur", resetTilt);

    return () => {
      resetTilt();
      wrapper.removeEventListener("pointermove", handlePointerMove);
      wrapper.removeEventListener("pointerleave", resetTilt);
      window.removeEventListener("blur", resetTilt);
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = t.meta.title;
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // The selected language still works when browser storage is unavailable.
    }
  }, [language, t]);

  useEffect(() => {
    let frameId = 0;

    const updateScrollState = () => {
      frameId = 0;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollHeight > 0 ? Math.min(1, Math.max(0, scrollTop / scrollHeight)) : 0;
      setScrollProgress(progress);
      setShowBackToTop(scrollTop > 520);
    };

    const requestUpdate = () => {
      if (frameId) return;
      frameId = window.requestAnimationFrame(updateScrollState);
    };

    updateScrollState();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate, { passive: true });

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, []);

  useEffect(() => {
    const sections = SECTION_IDS
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (sections.length === 0) return undefined;

    const updateActiveSection = () => {
      const visibility = sectionVisibilityRef.current;
      let current = "";
      let largestRatio = 0;

      sections.forEach((section) => {
        const ratio = visibility.get(section.id) || 0;
        if (ratio > largestRatio) {
          largestRatio = ratio;
          current = section.id;
        }
      });

      if (largestRatio < 0.08) {
        const referenceLine = window.innerHeight * 0.35;
        current = "";
        sections.forEach((section) => {
          if (section.getBoundingClientRect().top <= referenceLine) {
            current = section.id;
          }
        });
      }

      setActiveSection((previous) => (previous === current ? previous : current));
    };

    if (!("IntersectionObserver" in window)) {
      let frameId = 0;
      const requestFallback = () => {
        if (frameId) return;
        frameId = window.requestAnimationFrame(() => {
          frameId = 0;
          updateActiveSection();
        });
      };
      updateActiveSection();
      window.addEventListener("scroll", requestFallback, { passive: true });
      window.addEventListener("resize", requestFallback, { passive: true });
      return () => {
        if (frameId) window.cancelAnimationFrame(frameId);
        window.removeEventListener("scroll", requestFallback);
        window.removeEventListener("resize", requestFallback);
      };
    }

    const visibility = sectionVisibilityRef.current;
    visibility.clear();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibility.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        });
        updateActiveSection();
      },
      {
        rootMargin: "-22% 0px -42% 0px",
        threshold: [0, 0.15, 0.35, 0.6, 0.85, 1],
      }
    );

    sections.forEach((section) => observer.observe(section));
    updateActiveSection();

    return () => {
      observer.disconnect();
      visibility.clear();
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen((open) => !open);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    const revealItems = document.querySelectorAll("[data-reveal]");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion || !("IntersectionObserver" in window)) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
      return undefined;
    }

    revealItems.forEach((item) => item.classList.add("reveal-ready"));

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!emailCopied) return undefined;
    const timeoutId = window.setTimeout(() => setEmailCopied(false), 2200);
    return () => window.clearTimeout(timeoutId);
  }, [emailCopied]);

  useEffect(() => {
    if (shareStatus !== "copied" && shareStatus !== "shared") return undefined;
    const timeoutId = window.setTimeout(() => setShareStatus("idle"), 2400);
    return () => window.clearTimeout(timeoutId);
  }, [shareStatus]);

  useEffect(() => {
    if (quickViewCopyStatus !== "copied") return undefined;
    const timeoutId = window.setTimeout(() => setQuickViewCopyStatus("idle"), 2400);
    return () => window.clearTimeout(timeoutId);
  }, [quickViewCopyStatus]);

  useEffect(() => {
    if (!quickViewProject) return undefined;
    const focusProjects = () => {
      const target = document.getElementById("projects");
      target?.scrollIntoView({ behavior: "auto", block: "start" });
    };
    const frameId = window.requestAnimationFrame(focusProjects);
    return () => window.cancelAnimationFrame(frameId);
  }, [quickViewProject]);

  const filteredProjects = projects.filter((project) => {
    const matchesFilter = projectFilter === "all" || project.filterCategory === projectFilter;
    const content = getProjectCopy(t, project);
    const searchText = [
      project.title,
      content.category,
      content.description,
      content.status,
      content.note,
      ...content.highlights,
      ...project.technologies,
    ]
      .join(" ")
      .toLowerCase();
    return matchesFilter && searchText.includes(projectSearch.trim().toLowerCase());
  });

  const handlePrintCv = () => {
    window.print();
  };

  const copyShareLink = async (url) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
        return true;
      }
    } catch {
      // Fall back to a hidden textarea when clipboard access is blocked.
    }

    try {
      const shareInput = document.createElement("textarea");
      shareInput.value = url;
      shareInput.setAttribute("readonly", "");
      shareInput.style.position = "fixed";
      shareInput.style.opacity = "0";
      document.body.appendChild(shareInput);
      shareInput.select();
      const copied = document.execCommand("copy");
      shareInput.remove();
      return copied;
    } catch {
      return false;
    }
  };

  const handleSharePortfolio = async () => {
    const shareUrl = cvProfile.website;
    const shareTitle = t.meta.title;
    const shareText = t.hero.description;

    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title: shareTitle, text: shareText, url: shareUrl });
        setShareStatus("shared");
        return;
      } catch (error) {
        if (error?.name === "AbortError") {
          setShareStatus("idle");
          return;
        }
        // Native share is unavailable or failed; fall back to copying the link.
      }
    }

    const copied = await copyShareLink(shareUrl);
    setShareStatus(copied ? "copied" : "failed");
  };

  const handleCopyEmail = async () => {
    const email = cvProfile.email;

    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard API unavailable");
      await navigator.clipboard.writeText(email);
      setEmailCopied(true);
      return;
    } catch {
      // Fall back for browsers that block clipboard access.
    }

    if (await copyShareLink(email)) {
      setEmailCopied(true);
    } else {
      window.location.href = `mailto:${email}`;
    }
  };

  const openQuickView = (project) => {
    setQuickViewCopyStatus("idle");
    setQuickViewProject(project);
    updateProjectQuery(project.key);
  };

  const closeQuickView = () => {
    setQuickViewProject(null);
    setQuickViewCopyStatus("idle");
    updateProjectQuery(null);
  };

  const handleCopyProjectLink = async (project) => {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set(PROJECT_QUERY_PARAM, project.key);
      url.hash = "projects";
      const copied = await copyShareLink(url.toString());
      setQuickViewCopyStatus(copied ? "copied" : "failed");
    } catch {
      setQuickViewCopyStatus("failed");
    }
  };

  const handleSkillSelect = (skill) => {
    setProjectFilter("all");
    setProjectSearch(skill);
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const goToSection = (sectionId) => {
    setCommandOpen(false);
    const target = document.getElementById(sectionId);
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const focusProjectSearch = () => {
    setCommandOpen(false);
    window.setTimeout(() => {
      searchInputRef.current?.focus();
      searchInputRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 0);
  };

  const commandActions = [
    { id: "about", ...t.command.actions.about, onSelect: () => goToSection("about") },
    { id: "skills", ...t.command.actions.skills, onSelect: () => goToSection("skills") },
    { id: "projects", ...t.command.actions.projects, onSelect: () => goToSection("projects") },
    { id: "lab", ...t.command.actions.lab, onSelect: () => goToSection("lab") },
    { id: "journal", ...t.command.actions.journal, onSelect: () => goToSection("journal") },
    { id: "journey", ...t.command.actions.journey, onSelect: () => goToSection("journey") },
    { id: "contact", ...t.command.actions.contact, onSelect: () => goToSection("contact") },
    {
      id: "theme",
      ...(theme === "dark" ? t.command.actions.themeToLight : t.command.actions.themeToDark),
      onSelect: () => { toggleTheme(); setCommandOpen(false); },
    },
    { id: "search", ...t.command.actions.search, onSelect: focusProjectSearch },
  ];

  const navLabels = {
    about: t.nav.about,
    skills: t.nav.skills,
    projects: t.nav.projects,
    lab: t.nav.lab,
    journal: t.nav.journal,
    journey: t.nav.journey,
    contact: t.nav.contact,
  };

  const changeLanguage = (nextLanguage) => {
    setLanguage(nextLanguage);
  };

  const quickViewContent = quickViewProject ? getProjectCopy(t, quickViewProject) : null;
  const recruiterCopy = recruiterModeCopy[language];
  const featuredProjects = projects.filter((project) => project.caseStudy);
  const recruiterProjectContent = Object.fromEntries(featuredProjects.map((project) => [project.key, getProjectCopy(t, project)]));
  const openRecruiterCaseStudy = (project) => {
    setRecruiterOpen(false);
    window.setTimeout(() => setCaseStudyProject(project), 0);
  };
  const printFromRecruiter = () => {
    setRecruiterOpen(false);
    window.setTimeout(() => window.print(), 100);
  };

  return (
    <div className="site-shell" data-theme={theme} id="top">
      <InteractiveCursor />
      <div className="reading-progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${scrollProgress})` }} />
      </div>
      <a className="skip-link" href="#main">{t.skipToContent}</a>
      <header className="site-header">
        <nav className="nav container" aria-label={t.nav.mainLabel}>
          <a className="brand" href="#top" onClick={closeMenu} aria-label={t.nav.brandHomeLabel}>F<span>.</span></a>
          <div
            className={"nav-menu" + (menuOpen ? " is-open" : "")}
            id="primary-menu"
          >
            {SECTION_IDS.map((sectionId) => (
              <a
                key={sectionId}
                href={`#${sectionId}`}
                className={sectionId === "contact" ? "nav-contact" : undefined}
                aria-current={activeSection === sectionId ? "location" : undefined}
                onClick={closeMenu}
              >
                {navLabels[sectionId]}
                {sectionId === "contact" ? <span aria-hidden="true"> ↗</span> : null}
              </a>
            ))}
          </div>
          <div className="nav-tools">
            <div className="language-switch" role="group" aria-label={t.language.label}>
              <button
                className="language-option"
                type="button"
                aria-pressed={language === "en"}
                aria-label={t.language.english}
                title={t.language.english}
                lang="en"
                onClick={() => changeLanguage("en")}
              >
                EN
              </button>
              <button
                className="language-option"
                type="button"
                aria-pressed={language === "id"}
                aria-label={t.language.indonesian}
                title={t.language.indonesian}
                lang="id"
                onClick={() => changeLanguage("id")}
              >
                ID
              </button>
            </div>
            <button
              className="command-trigger"
              type="button"
              onClick={() => setCommandOpen(true)}
              aria-haspopup="dialog"
              aria-label={t.nav.openPaletteLabel}
              title={t.nav.openPaletteTitle}
            >
              <span className="command-trigger-icon" aria-hidden="true">⌘</span>
              <span className="command-trigger-label">{t.nav.quickJump}</span>
              <kbd>Ctrl/⌘ K</kbd>
            </button>
            <button
              className="recruiter-mode-trigger"
              type="button"
              onClick={() => setRecruiterOpen(true)}
              aria-haspopup="dialog"
              aria-label={recruiterCopy.button}
              title={recruiterCopy.button}
            >
              <span aria-hidden="true">R</span><span className="recruiter-mode-label">{recruiterCopy.button}</span>
            </button>
            <button
              className="theme-toggle"
              type="button"
              aria-label={theme === "dark" ? t.nav.switchToLight : t.nav.switchToDark}
              aria-pressed={theme === "light"}
              title={theme === "dark" ? t.nav.switchToLight : t.nav.switchToDark}
              onClick={toggleTheme}
            >
              {theme === "dark" ? (
                <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></svg>
              ) : (
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.9 13A8.5 8.5 0 0 1 11 3.1 8.5 8.5 0 1 0 20.9 13Z" /></svg>
              )}
            </button>
            <button
              className="menu-toggle"
              type="button"
              aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={menuOpen}
              aria-controls="primary-menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span /><span />
            </button>
          </div>
        </nav>
      </header>

      <main id="main">
        <section className="hero-section">
          <div className="hero-orb hero-orb-one" />
          <div className="hero-orb hero-orb-two" />
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="availability"><span className="availability-dot" />{t.hero.availability}</div>
              <p className="hero-intro">{t.hero.intro}</p>
              <h1>Fatawa Imam<span>{t.hero.nameSuffix}</span></h1>
              <p className="hero-role">{t.hero.roleLead} <span>·</span> {t.hero.roleSecondary}</p>
              <p className="hero-description">{t.hero.description}</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">{t.hero.exploreProjects} <span aria-hidden="true">↘</span></a>
                <a className="button button-secondary" href="#contact">{t.hero.getInTouch} <span aria-hidden="true">↗</span></a>
                <button
                  className="button button-secondary button-print-cv"
                  type="button"
                  onClick={handlePrintCv}
                  title={t.hero.printCvHint}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v7H6z" /></svg>
                  {t.hero.printCv}
                </button>
              </div>
              <div className="hero-quick-links" aria-label={t.hero.quickLinksLabel}>
                <button className="hero-quick-link" type="button" onClick={() => setCommandOpen(true)}>
                  <span className="hero-quick-link-icon" aria-hidden="true">⌘</span>
                  <span><strong>{t.hero.paletteActionTitle}</strong><small>{t.hero.paletteActionSubtitle}</small></span>
                </button>
                <a className="hero-quick-link" href="#journey">
                  <span className="hero-quick-link-icon" aria-hidden="true">↘</span>
                  <span><strong>{t.hero.journeyActionTitle}</strong><small>{t.hero.journeyActionSubtitle}</small></span>
                </a>
              </div>
              <div className="hero-stack">
                <span>Go</span><i /><span>React</span><i /><span>PostgreSQL</span><i /><span>Node.js</span>
              </div>
            </div>

            <div className="hero-portrait-wrap">
              <div className="portrait-glow" />
              <div className="portrait-card">
                <div className="portrait-topline"><span>{t.hero.portraitTopline}</span><span>01 / 01</span></div>
                <img
                  src={profileImage}
                  alt={t.hero.portraitAlt}
                  width="1090"
                  height="1443"
                  fetchPriority="high"
                  decoding="async"
                />
                <div className="portrait-caption">
                  <div><span>{t.hero.basedIn}</span><strong>{t.hero.location}</strong></div>
                  <div className="portrait-caption-mark" aria-hidden="true">✳</div>
                </div>
              </div>
              <div className="floating-label">
                <span className="floating-label-icon">{"</>"}</span>
                <div><span>{t.hero.focusedOn}</span><strong>{t.hero.focusArea}</strong></div>
              </div>
            </div>
          </div>
          <div className="hero-bottom container"><span>{t.hero.scrollToExplore}</span><span className="scroll-line" /><span>01 — 06</span></div>
        </section>

        <div className="motion-marquee" aria-label={language === "id" ? "Rasa ingin tahu, membangun, menyempurnakan, mengulang" : "Curiosity, build, refine, repeat"}>
          <div className="motion-marquee-track" aria-hidden="true">
            <span>{language === "id" ? "Rasa ingin tahu" : "Curiosity"}</span>
            <span>{language === "id" ? "Membangun dengan tujuan" : "Build with intent"}</span>
            <span>{language === "id" ? "Menyempurnakan detail" : "Refine the details"}</span>
            <span>{language === "id" ? "Terus bereksperimen" : "Keep exploring"}</span>
            <span>{language === "id" ? "Rasa ingin tahu" : "Curiosity"}</span>
            <span>{language === "id" ? "Membangun dengan tujuan" : "Build with intent"}</span>
            <span>{language === "id" ? "Menyempurnakan detail" : "Refine the details"}</span>
            <span>{language === "id" ? "Terus bereksperimen" : "Keep exploring"}</span>
          </div>
        </div>

        <section className="section container" id="about">
          <SectionHeading
            number="01"
            eyebrow={t.about.eyebrow}
            title={t.about.title}
            description={t.about.description}
          />
          <div className="about-grid">
            <div className="about-panel panel" data-reveal>
              {t.about.paragraphs.map((paragraph, index) => (
                <p className={index === 0 ? "lead-copy" : undefined} key={paragraph}>
                  {paragraph}
                </p>
              ))}
            </div>
            <aside className="approach-panel panel" data-reveal>
              <span className="panel-kicker">{t.about.approachKicker}</span>
              {t.about.approach.map((item, index) => (
                <div className="approach-item" key={item.title}>
                  <span>0{index + 1}</span>
                  <div><strong>{item.title}</strong><p>{item.description}</p></div>
                </div>
              ))}
            </aside>
          </div>
        </section>

        <section className="section section-muted" id="skills">
          <div className="container">
            <SectionHeading
              number="02"
              eyebrow={t.skills.eyebrow}
              title={t.skills.title}
              description={t.skills.description}
            />
            <div className="skill-grid">
              {skillGroups.map((group, index) => {
                const groupCopy = t.skills.groups[index];
                return (
                  <article className="skill-card panel" data-reveal key={group.key}>
                    <div className="skill-card-number">0{index + 1}</div>
                    <h3>{groupCopy.title}</h3>
                    <p>{groupCopy.description}</p>
                    <div className="tag-list">
                      {group.skills.map((skill) => (
                        <button
                          className="tag skill-tag"
                          type="button"
                          key={skill}
                          onClick={() => handleSkillSelect(skill)}
                          aria-label={t.skills.skillButtonLabel.replace("{skill}", skill)}
                          title={t.skills.skillButtonLabel.replace("{skill}", skill)}
                        >
                          {skill}
                        </button>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
            <p className="skill-hint">{t.skills.hint}</p>
            <SkillMap
              groups={skillGroups}
              groupTitles={t.skills.groups}
              projects={projects}
              copy={skillMapCopy[language]}
              onOpenProject={openQuickView}
              onExploreSkill={handleSkillSelect}
            />
            <div className="learning-panel panel" data-reveal>
              <div>
                <span className="panel-kicker">{t.skills.learningKicker}</span>
                <h3>{t.skills.learningTitle}</h3>
                <p>{t.skills.learningDescription}</p>
              </div>
              <div className="learning-list">
                {learningSkills.map((skill, index) => (
                  <div className="learning-item" key={skill}>
                    <div className="learning-item-heading"><strong>{skill}</strong><span>{t.skills.learningLevel}</span></div>
                    <p>{t.skills.learningItems[index].detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section container" id="projects">
          <SectionHeading
            number="03"
            eyebrow={t.projects.eyebrow}
            title={t.projects.title}
            description={t.projects.description}
          />
          <div className="project-tools" aria-label={t.projects.toolsLabel}>
            <div className="project-filter-list" role="group" aria-label={t.projects.filtersLabel}>
              {projectFilters.map((filter) => {
                const count = filter === "all"
                  ? projects.length
                  : projects.filter((project) => project.filterCategory === filter).length;
                return (
                  <button
                    className={"filter-chip" + (projectFilter === filter ? " is-active" : "")}
                    type="button"
                    key={filter}
                    aria-pressed={projectFilter === filter}
                    onClick={() => setProjectFilter(filter)}
                  >
                    {t.projects.filters[filter]}<span>{count}</span>
                  </button>
                );
              })}
            </div>
            <div className="project-search">
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></svg>
              <input
                ref={searchInputRef}
                type="search"
                value={projectSearch}
                onChange={(event) => setProjectSearch(event.target.value)}
                placeholder={t.projects.searchPlaceholder}
                aria-label={t.projects.searchLabel}
              />
              {projectSearch ? (
                <button type="button" className="clear-search" onClick={() => setProjectSearch("")} aria-label={t.projects.clearSearchLabel}>×</button>
              ) : null}
            </div>
          </div>
          <div className="project-results-row">
            <div className="project-results" aria-live="polite">
              {t.projects.resultsPrefix} <strong>{filteredProjects.length}</strong> {t.projects.resultsMiddle} {projects.length} {t.projects.resultsSuffix}
            </div>
            <div className="project-view-toggle" role="group" aria-label={t.projects.viewLabel}>
              <button
                className={"view-toggle-button" + (projectView === "grid" ? " is-active" : "")}
                type="button"
                aria-pressed={projectView === "grid"}
                aria-label={t.projects.gridView}
                title={t.projects.gridView}
                onClick={() => setProjectView("grid")}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7.5" height="7.5" rx="1.6" /><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.6" /><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.6" /><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.6" /></svg>
                <span>{t.projects.gridView}</span>
              </button>
              <button
                className={"view-toggle-button" + (projectView === "list" ? " is-active" : "")}
                type="button"
                aria-pressed={projectView === "list"}
                aria-label={t.projects.listView}
                title={t.projects.listView}
                onClick={() => setProjectView("list")}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13" /><circle cx="3.5" cy="6" r="1.2" /><circle cx="3.5" cy="12" r="1.2" /><circle cx="3.5" cy="18" r="1.2" /></svg>
                <span>{t.projects.listView}</span>
              </button>
            </div>
          </div>
          {filteredProjects.length > 0 ? (
            <div className={"project-grid" + (projectView === "list" ? " project-grid--list" : "")}>
              {filteredProjects.map((project) => (
                <ProjectCard
                  project={project}
                  content={getProjectCopy(t, project)}
                  t={t}
                  language={language}
                  key={project.key}
                  onQuickView={openQuickView}
                  onCaseStudy={setCaseStudyProject}
                  isFeatured={project.key === "podlab"}
                  viewMode={projectView}
                />
              ))}
            </div>
          ) : (
            <div className="project-empty panel">
              <span className="empty-mark" aria-hidden="true">⌕</span>
              <h3>{t.projects.emptyTitle}</h3>
              <p>{t.projects.emptyDescription}</p>
              <button className="button button-secondary" type="button" onClick={() => { setProjectFilter("all"); setProjectSearch(""); }}>{t.projects.showAll}</button>
            </div>
          )}
        </section>

        <section className="section section-muted developer-lab-section" id="lab">
          <div className="container">
            <SectionHeading
              number="04"
              eyebrow={t.lab.eyebrow}
              title={t.lab.title}
              description={t.lab.description}
            />
            <div className="developer-lab-stack">
              <CodeSpotlight
                copy={codeSpotlightCopy[language]}
                projects={projects}
                onOpenProject={openQuickView}
              />
              <ProjectWalkthrough
                copy={projectWalkthroughCopy[language]}
                projects={projects}
                getProjectCopy={(project) => getProjectCopy(t, project)}
                onOpenCaseStudy={setCaseStudyProject}
              />
            </div>
          </div>
        </section>

        <EngineeringJournal
          copy={engineeringJournalCopy[language]}
          projects={projects}
          onOpenProject={openQuickView}
        />

        <section className="section section-muted" id="journey">
          <div className="container">
            <SectionHeading
              number="06"
              eyebrow={t.journey.eyebrow}
              title={t.journey.title}
              description={t.journey.description}
            />
            <div className="journey-grid">
              <div className="timeline-panel panel" data-reveal>
                <div className="timeline-entry">
                  <span className="timeline-date">{t.journey.bootcamp.date}</span>
                  <div>
                    <h3>{t.journey.bootcamp.title}</h3>
                    <p className="timeline-place">Koda Tech Academy</p>
                    <p>{t.journey.bootcamp.description}</p>
                    <div className="tag-list">
                      {t.journey.bootcamp.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
                    </div>
                  </div>
                </div>
                <div className="timeline-entry">
                  <span className="timeline-date">{t.journey.degree.date}</span>
                  <div>
                    <h3>{t.journey.degree.title}</h3>
                    <p className="timeline-place">Universitas Batam</p>
                    <p>{t.journey.degree.description}</p>
                    <div className="tag-list">
                      {t.journey.degree.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
                    </div>
                  </div>
                </div>
              </div>
              <aside className="credentials-panel panel" data-reveal>
                <span className="panel-kicker">{t.journey.workKicker}</span>
                {t.journey.workItems.map((item) => (
                  <div className="credential-item" key={item.mark}>
                    <span className="credential-mark">{item.mark}</span>
                    <div><strong>{item.title}</strong><p>{item.description}</p></div>
                  </div>
                ))}
              </aside>
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="container">
            <div className="contact-panel" data-reveal>
              <div className="contact-orb" />
              <span className="panel-kicker">{t.contact.kicker}</span>
              <h2>{t.contact.titleLead} <span>{t.contact.titleAccent}</span></h2>
              <p>{t.contact.description}</p>
              <div className="contact-actions">
                <a className="button button-primary" href={`mailto:${cvProfile.email}?subject=Hello%20Fatawa`}>{t.contact.emailMe} <span aria-hidden="true">↗</span></a>
                <button className="button button-secondary copy-email-button" type="button" onClick={handleCopyEmail}>
                  {emailCopied ? t.contact.emailCopied : t.contact.copyEmail}
                </button>
                <a className="button button-secondary" href={cvProfile.github} target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
                <a className="button button-secondary" href={cvProfile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
                <button
                  className={"button button-secondary share-portfolio-button" + (shareStatus === "copied" || shareStatus === "shared" ? " is-confirmed" : "")}
                  type="button"
                  onClick={handleSharePortfolio}
                  aria-label={t.contact.sharePortfolioLabel}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.6 10.5 6.8-4m-6.8 7 6.8 4" /></svg>
                  {shareStatus === "copied" ? t.contact.shareCopied : shareStatus === "shared" ? t.contact.shareShared : t.contact.sharePortfolio}
                </button>
              </div>
              <p
                className={"share-status" + (shareStatus === "failed" ? " is-error" : "")}
                role="status"
                aria-live="polite"
              >
                {shareStatus === "copied"
                  ? t.contact.shareCopied
                  : shareStatus === "shared"
                    ? t.contact.shareShared
                    : shareStatus === "failed"
                      ? t.contact.shareFailed
                      : ""}
              </p>
            </div>
            <footer className="site-footer">
              <a className="brand brand-footer" href="#top" aria-label={t.contact.backToTop}>F<span>.</span></a>
              <p>{t.contact.footerDesigned}</p>
              <a href="#top">{t.contact.backToTop} ↑</a>
            </footer>
          </div>
        </section>
      </main>

      <CommandPalette
        isOpen={commandOpen}
        onClose={() => setCommandOpen(false)}
        actions={commandActions}
        copy={t.command}
      />

      {recruiterOpen ? (
        <RecruiterOverview
          copy={recruiterCopy}
          projects={featuredProjects}
          contentByKey={recruiterProjectContent}
          profile={cvProfile}
          onClose={() => setRecruiterOpen(false)}
          onOpenCaseStudy={openRecruiterCaseStudy}
          onPrint={printFromRecruiter}
        />
      ) : null}

      <ProjectCaseStudy
        key={caseStudyProject?.key ?? "closed"}
        project={caseStudyProject}
        content={caseStudyProject ? getProjectCopy(t, caseStudyProject) : null}
        copy={caseStudyCopy[language]}
        language={language}
        onClose={() => setCaseStudyProject(null)}
      />

      <ProjectQuickView
        project={quickViewProject}
        content={quickViewContent}
        copy={t.quickView}
        onClose={closeQuickView}
        onCopyLink={handleCopyProjectLink}
        copyStatus={quickViewCopyStatus}
      />

      <PrintResume t={t} />

      <button
        className={"back-to-top" + (showBackToTop ? " is-visible" : "")}
        type="button"
        aria-label={t.backToTop}
        title={t.backToTop}
        aria-hidden={!showBackToTop}
        tabIndex={showBackToTop ? 0 : -1}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        ↑
      </button>
    </div>
  );
}

export default App;
