import aiImage from "./assets/chatbot.webp";
import movieImage from "./assets/movie.webp";
import lksaImage from "./assets/lksa.webp";
import eventhubImage from "./assets/eventhub-demo.webp";
import walletImage from "./assets/wallet-demo.webp";
import podlabImage from "./assets/podlab-dashboard.webp";

export const cvProfile = {
  email: "fatawaimamalmuftin17@gmail.com",
  github: "https://github.com/fatawaimamalmuftin",
  linkedin: "https://www.linkedin.com/in/fatawaimamalmuftin/",
  website: "https://www.portofolio-fatawaimamalmuftin.my.id/",
};

export const projects = [
  {
    number: "01",
    key: "podlab",
    caseStudy: true,
    title: "PodLab",
    filterCategory: "full-stack",
    technologies: ["React", "TypeScript", "Go", "Gin", "PostgreSQL", "JWT", "Argon2id", "OpenAPI"],
    stackMap: {
      interface: ["React", "TypeScript"],
      api: ["Go", "Gin", "REST API"],
      data: ["PostgreSQL"],
      security: ["JWT", "Argon2id"],
      runtime: ["FakeRuntime", "Mock payment & AI providers"],
    },
    image: podlabImage,
    imageDimensions: { width: 640, height: 353 },
    links: [
      { labelKey: "source", href: "https://github.com/fatawaimamalmuftin/podlab-platform" },
      { labelKey: "hostedPreview", href: "https://podlab-platform.vercel.app" },
    ],
  },
  {
    number: "02",
    key: "eventhub",
    caseStudy: true,
    title: "EventHub",
    filterCategory: "full-stack",
    technologies: ["React 19", "Redux Toolkit", "Tailwind CSS", "Go", "Gin", "PostgreSQL", "Redis", "Swagger"],
    stackMap: {
      interface: ["React 19", "Redux Toolkit", "Tailwind CSS"],
      api: ["Go", "Gin", "REST API"],
      data: ["PostgreSQL", "Redis"],
      contract: ["Swagger"],
    },
    image: eventhubImage,
    links: [
      { labelKey: "combinedRepo", href: "https://github.com/fatawaimamalmuftin/EventhHub-Apps" },
      { labelKey: "frontend", href: "https://github.com/fatawaimamalmuftin/eventhub" },
      { labelKey: "backend", href: "https://github.com/fatawaimamalmuftin/eventhub-be" },
      { labelKey: "frontendPreview", href: "https://eventhub-vert-beta.vercel.app" },
    ],
  },
  {
    number: "03",
    key: "wallet",
    caseStudy: true,
    title: "E-Wallet",
    filterCategory: "full-stack",
    technologies: ["React", "Vite", "Go", "Gin", "PostgreSQL", "Redis", "JWT", "Xendit"],
    stackMap: {
      interface: ["React", "Vite", "Redux Toolkit"],
      api: ["Go", "Gin", "REST API"],
      data: ["PostgreSQL", "Redis"],
      payments: ["Xendit"],
    },
    image: walletImage,
    links: [
      { labelKey: "frontendRepo", href: "https://github.com/fatawaimamalmuftin/e-wallet_frontend" },
      { labelKey: "backendRepo", href: "https://github.com/fatawaimamalmuftin/e-wallet_backend" },
      { labelKey: "frontendPreview", href: "https://ewallet-koda.vercel.app/home" },
    ],
  },
  {
    number: "04",
    key: "shortlink",
    title: "ShortLink API",
    filterCategory: "backend",
    technologies: ["Go", "Gin", "PostgreSQL", "Redis", "JWT", "Argon2id", "Docker Compose"],
    stackMap: {
      api: ["Go", "Gin", "REST API"],
      data: ["PostgreSQL"],
      security: ["JWT", "Argon2id"],
      session: ["Redis token blacklist"],
    },
    visual: "shortlink",
    links: [
      { labelKey: "source", href: "https://github.com/fatawaimamalmuftin/be-short-link" },
    ],
  },
  {
    number: "05",
    key: "aiNews",
    title: "AI News Summarizer",
    filterCategory: "ai",
    technologies: ["PHP 8.2", "IBM Granite", "Replicate API", "HTML", "JavaScript"],
    stackMap: {
      interface: ["HTML", "JavaScript"],
      app: ["PHP 8.2"],
      ai: ["IBM Granite 3.3 8B"],
      integration: ["Replicate API"],
    },
    image: aiImage,
    links: [
      { labelKey: "source", href: "https://github.com/fatawaimamalmuftin/ai-news-summarizer" },
    ],
  },
  {
    number: "06",
    key: "movieCatalog",
    title: "MovieCatalog",
    filterCategory: "frontend",
    technologies: ["HTML", "JavaScript", "Tailwind CSS", "Axios", "TMDB API"],
    stackMap: {
      interface: ["HTML", "JavaScript", "Tailwind CSS"],
      http: ["Axios"],
      data: ["TMDB API"],
    },
    image: movieImage,
    links: [],
  },
  {
    number: "07",
    key: "lksa",
    title: "LKSA Information System",
    filterCategory: "academic",
    technologies: ["PHP", "CodeIgniter 3", "MySQL", "Bootstrap"],
    stackMap: {
      interface: ["Bootstrap"],
      app: ["PHP", "CodeIgniter 3"],
      data: ["MySQL"],
    },
    image: lksaImage,
    links: [],
  },
];

export const projectFilters = ["all", "full-stack", "backend", "ai", "frontend", "academic"];

export const skillGroups = [
  {
    key: "frontend",
    skills: ["JavaScript", "React", "Redux Toolkit", "React Router", "Tailwind CSS", "HTML", "CSS"],
  },
  {
    key: "backend",
    skills: ["Go", "Gin", "Node.js", "Express", "PHP", "CodeIgniter 3", "REST APIs", "JWT"],
  },
  {
    key: "data",
    skills: ["PostgreSQL", "MySQL", "Redis", "Docker", "Linux", "Git", "GitHub", "Swagger / OpenAPI"],
  },
  {
    key: "quality",
    skills: ["API Testing", "Jest Fundamentals", "Unit Testing", "CI/CD Fundamentals", "Argon2id"],
  },
];

export const learningSkills = ["TypeScript", "Python"];

export function getProjectCopy(t, project) {
  const data = t.projectData[project.key];
  return {
    ...data,
    links: project.links.map((link) => ({ ...link, label: data.links[link.labelKey] })),
  };
}
