import { useEffect, useRef, useState } from "react";
import profileImage from "./assets/profile.webp";
import lksaImage from "./assets/lksa.webp";
import movieImage from "./assets/movie.webp";
import aiImage from "./assets/chatbot.webp";
import CommandPalette from "./components/CommandPalette";
import ProjectQuickView from "./components/ProjectQuickView";

const projects = [
  {
    number: "01",
    title: "PodLab",
    filterCategory: "full-stack",
    category: "Full-stack SaaS proof of concept",
    status: "Hosted proof of concept",
    description:
      "A multi-module platform prototype that brings authentication, a wallet ledger, payment intents, container templates, and an AI service marketplace into one workspace.",
    highlights: [
      "Go and Gin REST API with PostgreSQL-backed workflows",
      "React and TypeScript dashboard with authenticated modules",
      "JWT sessions, Argon2id password hashing, OpenAPI contract, and idempotent operations",
    ],
    technologies: ["React", "TypeScript", "Go", "Gin", "PostgreSQL", "JWT", "Argon2id", "OpenAPI"],
    visual: "podlab",
    note:
      "Scope note: payment and AI providers are deterministic mocks. Container actions use FakeRuntime; the project does not process real money, call an external AI provider, or execute user workloads in Docker.",
    links: [
      { label: "Source code", href: "https://github.com/fatawaimamalmuftin/podlab-platform" },
      { label: "Hosted preview", href: "https://podlab-platform.vercel.app" },
    ],
  },
  {
    number: "02",
    title: "EventHub",
    filterCategory: "full-stack",
    category: "Community and event platform",
    status: "Frontend preview",
    description:
      "A full-stack application for discovering events, joining or creating activities, exploring communities, and managing user profiles.",
    highlights: [
      "React 19 frontend with Redux Toolkit, Redux Persist, and React Router",
      "Go and Gin backend connected to PostgreSQL and Redis",
      "Authentication, event participation, community pages, and an admin dashboard",
    ],
    technologies: ["React 19", "Redux Toolkit", "Tailwind CSS", "Go", "Gin", "PostgreSQL", "Redis", "Swagger"],
    visual: "eventhub",
    note:
      "The hosted link is a frontend preview. The backend source is available separately on GitHub.",
    links: [
      { label: "Combined repository", href: "https://github.com/fatawaimamalmuftin/EventhHub-Apps" },
      { label: "Frontend", href: "https://github.com/fatawaimamalmuftin/eventhub" },
      { label: "Backend", href: "https://github.com/fatawaimamalmuftin/eventhub-be" },
      { label: "Frontend preview", href: "https://eventhub-vert-beta.vercel.app" },
    ],
  },
  {
    number: "03",
    title: "E-Wallet",
    filterCategory: "full-stack",
    category: "Koda Academy team project",
    status: "Bootcamp project",
    description:
      "A digital wallet application developed as a team learning project, covering account access, wallet operations, transaction history, and payment top-ups.",
    highlights: [
      "React and Vite frontend with Redux Toolkit and form handling",
      "Go and Gin REST API with PostgreSQL and Redis",
      "Authentication, transaction PIN, peer-to-peer transfers, and Xendit top-up flows",
    ],
    technologies: ["React", "Vite", "Go", "Gin", "PostgreSQL", "Redis", "JWT", "Xendit"],
    visual: "wallet",
    note:
      "Completed as part of the Koda Academy team project (Regu Mawar). The linked repositories are forks of the upstream project.",
    links: [
      { label: "Frontend repository", href: "https://github.com/fatawaimamalmuftin/e-wallet_frontend" },
      { label: "Backend repository", href: "https://github.com/fatawaimamalmuftin/e-wallet_backend" },
    ],
  },
  {
    number: "04",
    title: "ShortLink API",
    filterCategory: "backend",
    category: "Go backend API project",
    status: "GitHub repository",
    description:
      "A backend API for authenticated, user-owned short-link management. Users can create links with custom slugs, list their saved links, and delete links they own.",
    highlights: [
      "Go and Gin REST API with PostgreSQL through pgx connection pooling",
      "JWT authentication, Argon2id password hashing, and Redis-backed token blacklist for logout",
      "User-scoped link creation, listing, and deletion with custom slug validation",
    ],
    technologies: ["Go", "Gin", "PostgreSQL", "Redis", "JWT", "Argon2id", "Docker Compose"],
    visual: "shortlink",
    note:
      "The current repository focuses on authenticated link management. A public redirect endpoint and live demo are not included.",
    links: [
      { label: "Source code", href: "https://github.com/fatawaimamalmuftin/be-short-link" },
    ],
  },
  {
    number: "05",
    title: "AI News Summarizer",
    filterCategory: "ai",
    category: "AI-assisted web application",
    status: "Personal project",
    description:
      "A small web application that turns long news text into easier-to-read summaries with selectable output formats.",
    highlights: [
      "Built with native PHP 8.2",
      "Connects to IBM Granite 3.3 8B Instruct through the Replicate API",
      "Supports concise, detailed, and bullet-point summaries",
    ],
    technologies: ["PHP 8.2", "IBM Granite", "Replicate API", "HTML", "JavaScript"],
    image: aiImage,
    imageAlt: "AI News Summarizer project preview",
    note: "",
    links: [
      { label: "Source code", href: "https://github.com/fatawaimamalmuftin/ai-news-summarizer" },
    ],
  },
  {
    number: "06",
    title: "MovieCatalog",
    filterCategory: "frontend",
    category: "Movie discovery interface",
    status: "Archived project",
    description:
      "A movie catalogue interface for browsing popular films and viewing movie information through data from The Movie Database API.",
    highlights: [
      "HTML and JavaScript interface styled with Tailwind CSS via CDN",
      "Axios for HTTP requests and TMDB API integration",
      "A simple multi-page movie browsing experience",
    ],
    technologies: ["HTML", "JavaScript", "Tailwind CSS", "Axios", "TMDB API"],
    image: movieImage,
    imageAlt: "MovieCatalog project preview",
    note:
      "The previous live demo is currently unavailable. The public source repository is being reviewed for credential hygiene, so this entry is presented as an archived project without a source or demo link.",
    links: [],
  },
  {
    number: "07",
    title: "LKSA Information System",
    filterCategory: "academic",
    category: "Academic thesis project",
    status: "Academic project",
    description:
      "A web-based information system created for an academic project to support data and activity management for a social welfare foundation.",
    highlights: [
      "PHP application built with CodeIgniter 3",
      "MySQL database integration",
      "Responsive interface using Bootstrap",
    ],
    technologies: ["PHP", "CodeIgniter 3", "MySQL", "Bootstrap"],
    image: lksaImage,
    imageAlt: "LKSA Information System project preview",
    note: "Final academic project (2024). A public repository link is not currently available.",
    links: [],
  },
];

const projectFilters = [
  { label: "All projects", value: "all" },
  { label: "Full Stack", value: "full-stack" },
  { label: "Backend", value: "backend" },
  { label: "AI", value: "ai" },
  { label: "Frontend", value: "frontend" },
  { label: "Academic", value: "academic" },
];

const skillGroups = [
  {
    title: "Frontend",
    description: "Building responsive interfaces and application flows.",
    skills: ["JavaScript", "React", "Redux Toolkit", "React Router", "Tailwind CSS", "HTML", "CSS"],
  },
  {
    title: "Backend",
    description: "Designing APIs and implementing application logic.",
    skills: ["Go", "Gin", "Node.js", "Express", "PHP", "CodeIgniter 3", "REST APIs", "JWT"],
  },
  {
    title: "Data and tooling",
    description: "Working with persistence, development tools, and API contracts.",
    skills: ["PostgreSQL", "MySQL", "Redis", "Docker", "Linux", "Git", "GitHub", "Swagger / OpenAPI"],
  },
  {
    title: "Quality practices",
    description: "Testing and maintaining predictable application behavior.",
    skills: ["API Testing", "Jest Fundamentals", "Unit Testing", "CI/CD Fundamentals", "Argon2id"],
  },
];

const learningSkills = [
  {
    name: "TypeScript",
    level: "Self-directed learning",
    detail: "Building familiarity with typed JavaScript and applying it in project work.",
  },
  {
    name: "Python",
    level: "Self-directed learning",
    detail: "Studying the language fundamentals and practicing through small exercises.",
  },
];

function ProjectVisual({ variant }) {
  const labels = {
    podlab: { title: "PodLab workspace", subtitle: "Platform overview", metric: "Services", values: ["Wallet", "Containers", "AI catalog"] },
    eventhub: { title: "EventHub", subtitle: "Explore communities", metric: "Discover", values: ["Events", "Communities", "My activity"] },
    wallet: { title: "E-Wallet", subtitle: "Account overview", metric: "Wallet", values: ["Balance", "Transfers", "History"] },
    shortlink: { title: "ShortLink API", subtitle: "Link management", metric: "My links", values: ["Create", "My links", "Access"] },
  };
  const item = labels[variant];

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
              <span className="visual-mini-button">Overview</span>
            </div>
            <div className="visual-metrics">
              {item.values.map((value, index) => (
                <div className="visual-metric" key={value}>
                  <span>{value}</span>
                  <b>{index === 0 ? "Active" : index === 1 ? "Ready" : "View"}</b>
                </div>
              ))}
            </div>
            <div className="visual-chart">
              <span /><span /><span /><span /><span /><span /><span />
            </div>
          </div>
        </div>
      </div>
      <span className="visual-caption">Interface concept</span>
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

function ProjectCard({ project, onQuickView }) {
  const titleId = `project-title-${project.number}`;

  return (
    <article className="project-card" data-reveal aria-labelledby={titleId}>
      <div className="project-media">
        {project.image ? (
          <img
            src={project.image}
            alt={project.imageAlt}
            width="1536"
            height="1024"
            loading="lazy"
            decoding="async"
          />
        ) : (
          <ProjectVisual variant={project.visual} />
        )}
        <span className="project-status">{project.status}</span>
      </div>

      <div className="project-body">
        <div className="project-meta">
          <span>{project.number}</span><span>{project.category}</span>
        </div>
        <h3 id={titleId}>{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <button
          className="project-quickview-button"
          type="button"
          onClick={() => onQuickView(project)}
          aria-haspopup="dialog"
        >
          Quick view <span aria-hidden="true">↗</span>
        </button>
        <ul className="project-highlights">
          {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
        </ul>
        <div className="tag-list" aria-label="Technologies used">
          {project.technologies.map((technology) => <span className="tag" key={technology}>{technology}</span>)}
        </div>
        {project.note ? <p className="project-note">{project.note}</p> : null}
        <ExternalLinks links={project.links} />
      </div>
    </article>
  );
}

function SectionHeading({ number, eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <div className="section-eyebrow"><span>{number}</span>{eyebrow}</div>
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState("all");
  const [projectSearch, setProjectSearch] = useState("");
  const [emailCopied, setEmailCopied] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [quickViewProject, setQuickViewProject] = useState(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const searchInputRef = useRef(null);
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
      return;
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

  const filteredProjects = projects.filter((project) => {
    const matchesFilter = projectFilter === "all" || project.filterCategory === projectFilter;
    const searchText = [project.title, project.category, project.description, ...project.technologies]
      .join(" ")
      .toLowerCase();
    return matchesFilter && searchText.includes(projectSearch.trim().toLowerCase());
  });

  const handleCopyEmail = async () => {
    const email = "fatawaimamalmuftin17@gmail.com";

    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard API unavailable");
      await navigator.clipboard.writeText(email);
      setEmailCopied(true);
      return;
    } catch {
      // Fall back for browsers that block clipboard access.
    }

    const emailInput = document.createElement("textarea");
    emailInput.value = email;
    emailInput.setAttribute("readonly", "");
    emailInput.style.position = "fixed";
    emailInput.style.opacity = "0";
    document.body.appendChild(emailInput);
    emailInput.select();

    const copied = document.execCommand("copy");
    emailInput.remove();

    if (copied) {
      setEmailCopied(true);
    } else {
      window.location.href = `mailto:${email}`;
    }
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
    { id: "about", label: "About", description: "Background, approach, and learning", onSelect: () => goToSection("about") },
    { id: "skills", label: "Skills", description: "Tools, stack, and learning areas", onSelect: () => goToSection("skills") },
    { id: "projects", label: "Projects", description: "Browse selected project work", onSelect: () => goToSection("projects") },
    { id: "journey", label: "Journey", description: "Training and education timeline", onSelect: () => goToSection("journey") },
    { id: "contact", label: "Contact", description: "Email, GitHub, and LinkedIn", onSelect: () => goToSection("contact") },
    { id: "theme", label: theme === "dark" ? "Switch to light mode" : "Switch to dark mode", description: "Toggle the portfolio theme", onSelect: () => { toggleTheme(); setCommandOpen(false); } },
    { id: "search", label: "Focus project search", description: "Jump to project filtering and search", onSelect: focusProjectSearch },
  ];

  return (
    <div className="site-shell" data-theme={theme} id="top">
      <div className="reading-progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${scrollProgress})` }} />
      </div>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <nav className="nav container" aria-label="Main navigation">
          <a className="brand" href="#top" onClick={closeMenu} aria-label="Fatawa Imam Al Muftin home">F<span>.</span></a>
          <div className={"nav-menu" + (menuOpen ? " is-open" : "")} id="primary-menu">
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#skills" onClick={closeMenu}>Skills</a>
            <a href="#projects" onClick={closeMenu}>Projects</a>
            <a href="#journey" onClick={closeMenu}>Journey</a>
            <a className="nav-contact" href="#contact" onClick={closeMenu}>Contact <span aria-hidden="true">↗</span></a>
          </div>
          <div className="nav-tools">
            <button
              className="command-trigger"
              type="button"
              onClick={() => setCommandOpen(true)}
              aria-haspopup="dialog"
              aria-label="Open command palette"
              title="Open command palette (Ctrl/Cmd+K)"
            >
              <span className="command-trigger-icon" aria-hidden="true">⌘</span>
              <span className="command-trigger-label">Quick jump</span>
              <kbd>Ctrl/⌘ K</kbd>
            </button>
            <button
              className="theme-toggle"
              type="button"
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              aria-pressed={theme === "light"}
              title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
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
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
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
              <div className="availability"><span className="availability-dot" />Open to junior developer opportunities</div>
              <p className="hero-intro">Hello, I'm</p>
              <h1>Fatawa Imam<span>Al Muftin.</span></h1>
              <p className="hero-role">Full Stack Developer <span>·</span> Backend Focus</p>
              <p className="hero-description">
                I build web applications with a focus on practical backend systems,
                clear API design, and interfaces that are easy to use.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">Explore projects <span aria-hidden="true">↘</span></a>
                <a className="button button-secondary" href="#contact">Get in touch <span aria-hidden="true">↗</span></a>
              </div>
              <div className="hero-quick-links" aria-label="Quick portfolio shortcuts">
                <button className="hero-quick-link" type="button" onClick={() => setCommandOpen(true)}>
                  <span className="hero-quick-link-icon" aria-hidden="true">⌘</span>
                  <span><strong>Open command palette</strong><small>Jump to any section or toggle theme</small></span>
                </button>
                <a className="hero-quick-link" href="#journey">
                  <span className="hero-quick-link-icon" aria-hidden="true">↘</span>
                  <span><strong>Training &amp; education</strong><small>Bootcamp and degree timeline</small></span>
                </a>
              </div>
              <div className="hero-stack">
                <span>Go</span><i /><span>React</span><i /><span>PostgreSQL</span><i /><span>Node.js</span>
              </div>
            </div>

            <div className="hero-portrait-wrap">
              <div className="portrait-glow" />
              <div className="portrait-card">
                <div className="portrait-topline"><span>DEVELOPER PROFILE</span><span>01 / 01</span></div>
                <img
                  src={profileImage}
                  alt="Portrait of Fatawa Imam Al Muftin"
                  width="1090"
                  height="1443"
                  fetchPriority="high"
                  decoding="async"
                />
                <div className="portrait-caption">
                  <div><span>Based in</span><strong>Jabodetabek, Indonesia</strong></div>
                  <div className="portrait-caption-mark" aria-hidden="true">✳</div>
                </div>
              </div>
              <div className="floating-label">
                <span className="floating-label-icon">{"</>"}</span>
                <div><span>Currently focused on</span><strong>Backend engineering</strong></div>
              </div>
            </div>
          </div>
          <div className="hero-bottom container"><span>Scroll to explore</span><span className="scroll-line" /><span>01 — 05</span></div>
        </section>

        <section className="section container" id="about">
          <SectionHeading
            number="01"
            eyebrow="A little about me"
            title="Building with purpose."
            description="A developer who enjoys understanding how things work behind the interface."
          />
          <div className="about-grid">
            <div className="about-panel panel" data-reveal>
              <p className="lead-copy">
                I'm an Information Systems graduate who enjoys turning ideas into
                useful web applications. My strongest interest is backend development:
                building APIs, connecting databases, and implementing reliable application logic.
              </p>
              <p>
                I work across Go, Node.js, and React, and enjoy bringing frontend and
                backend pieces together. I learn by building projects, reviewing how
                systems behave, and improving them one step at a time.
              </p>
              <p>
                Alongside my hands-on stack, I'm independently studying TypeScript
                and Python to keep expanding the tools I can use.
              </p>
            </div>
            <aside className="approach-panel panel" data-reveal>
              <span className="panel-kicker">HOW I APPROACH WORK</span>
              <div className="approach-item"><span>01</span><div><strong>Understand the problem</strong><p>Clarify the user flow and expected behavior before building.</p></div></div>
              <div className="approach-item"><span>02</span><div><strong>Build reliable foundations</strong><p>Pay attention to API contracts, data, validation, and access control.</p></div></div>
              <div className="approach-item"><span>03</span><div><strong>Keep improving</strong><p>Test, learn from feedback, and make focused improvements.</p></div></div>
            </aside>
          </div>
        </section>

        <section className="section section-muted" id="skills">
          <div className="container">
            <SectionHeading
              number="02"
              eyebrow="Tools of the trade"
              title="Skills & technologies."
              description="Technologies I've used in projects, training, and ongoing practice."
            />
            <div className="skill-grid">
              {skillGroups.map((group, index) => (
                <article className="skill-card panel" data-reveal key={group.title}>
                  <div className="skill-card-number">0{index + 1}</div>
                  <h3>{group.title}</h3>
                  <p>{group.description}</p>
                  <div className="tag-list">{group.skills.map((skill) => <span className="tag" key={skill}>{skill}</span>)}</div>
                </article>
              ))}
            </div>
            <div className="learning-panel panel" data-reveal>
              <div>
                <span className="panel-kicker">SELF-DIRECTED LEARNING</span>
                <h3>Currently expanding my toolkit.</h3>
                <p>These are active learning areas, separate from my established project stack.</p>
              </div>
              <div className="learning-list">
                {learningSkills.map((skill) => (
                  <div className="learning-item" key={skill.name}>
                    <div className="learning-item-heading"><strong>{skill.name}</strong><span>{skill.level}</span></div>
                    <p>{skill.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section container" id="projects">
          <SectionHeading
            number="03"
            eyebrow="Selected work"
            title="Projects I've worked on."
            description="Explore projects by area or search for a technology to see where I've applied it."
          />
          <div className="project-tools" aria-label="Project filters and search">
            <div className="project-filter-list" role="group" aria-label="Filter projects by category">
              {projectFilters.map((filter) => {
                const count = filter.value === "all"
                  ? projects.length
                  : projects.filter((project) => project.filterCategory === filter.value).length;
                return (
                  <button
                    className={"filter-chip" + (projectFilter === filter.value ? " is-active" : "")}
                    type="button"
                    key={filter.value}
                    aria-pressed={projectFilter === filter.value}
                    onClick={() => setProjectFilter(filter.value)}
                  >
                    {filter.label}<span>{count}</span>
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
                placeholder="Search projects or tech..."
                aria-label="Search projects by name, description, or technology"
              />
              {projectSearch ? (
                <button type="button" className="clear-search" onClick={() => setProjectSearch("")} aria-label="Clear project search">×</button>
              ) : null}
            </div>
          </div>
          <div className="project-results" aria-live="polite">
            Showing <strong>{filteredProjects.length}</strong> of {projects.length} projects
          </div>
          {filteredProjects.length > 0 ? (
            <div className="project-grid">
              {filteredProjects.map((project) => (
                <ProjectCard project={project} key={project.title} onQuickView={setQuickViewProject} />
              ))}
            </div>
          ) : (
            <div className="project-empty panel">
              <span className="empty-mark" aria-hidden="true">⌕</span>
              <h3>No matching projects</h3>
              <p>Try another keyword or clear the selected filters.</p>
              <button className="button button-secondary" type="button" onClick={() => { setProjectFilter("all"); setProjectSearch(""); }}>Show all projects</button>
            </div>
          )}
        </section>

        <section className="section section-muted" id="journey">
          <div className="container">
            <SectionHeading
              number="04"
              eyebrow="Learning journey"
              title="Training & education."
              description="The learning experiences that shaped my development foundation."
            />
            <div className="journey-grid">
              <div className="timeline-panel panel" data-reveal>
                <div className="timeline-entry">
                  <span className="timeline-date">10 May – 2 November</span>
                  <div>
                    <h3>Full Stack Development Bootcamp</h3>
                    <p className="timeline-place">Koda Tech Academy</p>
                    <p>
                      Practical training across React, Redux Toolkit, Tailwind CSS,
                      Go/Gin, PostgreSQL, Node.js/Express, REST API development,
                      Docker, Linux/WSL, and SSH. I also used AI coding agents as development support while reviewing and validating the implementation.
                    </p>
                    <div className="tag-list"><span className="tag">Bootcamp</span><span className="tag">Project-based learning</span></div>
                  </div>
                </div>
                <div className="timeline-entry">
                  <span className="timeline-date">Graduated 2025</span>
                  <div>
                    <h3>Bachelor's Degree in Information Systems</h3>
                    <p className="timeline-place">Universitas Batam</p>
                    <p>Graduated in 2025 with a GPA of 3.46 / 4.00 and completed the program on time.</p>
                    <div className="tag-list"><span className="tag">GPA 3.46 / 4.00</span><span className="tag">Graduated on time</span></div>
                  </div>
                </div>
              </div>
              <aside className="credentials-panel panel" data-reveal>
                <span className="panel-kicker">HOW I WORK</span>
                <div className="credential-item"><span className="credential-mark">PS</span><div><strong>Problem solving</strong><p>Break requirements into smaller steps and investigate issues systematically.</p></div></div>
                <div className="credential-item"><span className="credential-mark">AD</span><div><strong>Adaptability</strong><p>Learn and apply new tools as project needs evolve.</p></div></div>
                <div className="credential-item"><span className="credential-mark">TM</span><div><strong>Team collaboration</strong><p>Contribute to shared project work and coordinate implementation.</p></div></div>
              </aside>
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="container">
            <div className="contact-panel" data-reveal>
              <div className="contact-orb" />
              <span className="panel-kicker">05 / CONTACT</span>
              <h2>Let's build something <span>meaningful.</span></h2>
              <p>
                I'm open to junior backend and full-stack opportunities, collaboration,
                and conversations about building useful products.
              </p>
              <div className="contact-actions">
                <a className="button button-primary" href="mailto:fatawaimamalmuftin17@gmail.com?subject=Hello%20Fatawa">Email me <span aria-hidden="true">↗</span></a>
                <button className="button button-secondary copy-email-button" type="button" onClick={handleCopyEmail}>
                  {emailCopied ? "Email copied! ✓" : "Copy email address"}
                </button>
                <a className="button button-secondary" href="https://github.com/fatawaimamalmuftin" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
                <a className="button button-secondary" href="https://www.linkedin.com/in/fatawaimamalmuftin/" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
              </div>
            </div>
            <footer className="site-footer">
              <a className="brand brand-footer" href="#top" aria-label="Back to top">F<span>.</span></a>
              <p>Designed and built by Fatawa Imam Al Muftin.</p>
              <a href="#top">Back to top ↑</a>
            </footer>
          </div>
        </section>
      </main>

      <CommandPalette
        isOpen={commandOpen}
        onClose={() => setCommandOpen(false)}
        actions={commandActions}
      />

      <ProjectQuickView
        project={quickViewProject}
        onClose={() => setQuickViewProject(null)}
      />

      <button
        className={"back-to-top" + (showBackToTop ? " is-visible" : "")}
        type="button"
        aria-label="Back to top"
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
