# Fatawa Imam Al Muftin — Developer Portfolio

A personal portfolio website presenting selected full-stack, backend, academic, and bootcamp projects.

**Live website:** https://www.portofolio-fatawaimamalmuftin.my.id/

## Overview

This portfolio introduces my development background, highlights selected projects, and makes it easy to explore source code and available previews.

The content focuses on my interest in backend development and full-stack web applications, especially API development, database integration, authentication, and React-based interfaces.

## Featured work

| Project | Focus | Source / Preview |
| --- | --- | --- |
| PodLab | React + TypeScript, Go/Gin, PostgreSQL; hosted proof of concept | [GitHub](https://github.com/fatawaimamalmuftin/podlab-platform) · [Preview](https://podlab-platform.vercel.app) |
| EventHub | React/Redux frontend, Go/Gin backend, PostgreSQL, Redis | [Combined repository](https://github.com/fatawaimamalmuftin/EventhHub-Apps) · [Frontend preview](https://eventhub-vert-beta.vercel.app) |
| E-Wallet | Koda Academy team learning project | [Frontend](https://github.com/fatawaimamalmuftin/e-wallet_frontend) · [Backend](https://github.com/fatawaimamalmuftin/e-wallet_backend) |
| ShortLink API | Go/Gin backend for authenticated short-link management with PostgreSQL and Redis | [GitHub](https://github.com/fatawaimamalmuftin/be-short-link) |
| AI News Summarizer | PHP 8.2, IBM Granite, Replicate API | [GitHub](https://github.com/fatawaimamalmuftin/ai-news-summarizer) |
| MovieCatalog | HTML, JavaScript, Tailwind CSS, Axios, TMDB API; archived project | No active public demo or source link |
| LKSA Information System | PHP, CodeIgniter 3, MySQL; academic project | Project preview is included on the website |

### Project scope notes

- **PodLab** is a portfolio and learning proof of concept. Its payment and AI providers are deterministic mocks, and container lifecycle operations use FakeRuntime. It does not process real money, call a real external AI provider, or execute user workloads in Docker.
- **EventHub** has a hosted frontend preview. Its backend source is linked separately; the portfolio does not claim that the backend is publicly deployed.
- **E-Wallet** was completed as a Koda Academy team project. The linked repositories are forks of the upstream project.
- **ShortLink API** currently focuses on authenticated link management (create, list, and delete). The repository does not currently expose a public redirect endpoint or live demo.
- **MovieCatalog** is shown as an archived project because its previous demo currently returns 404. Its source repository is not linked while credential hygiene is being reviewed.

## Technology

- **Frontend:** React, JavaScript, Redux Toolkit, Tailwind CSS, HTML, CSS
- **Backend:** Go, Gin, Node.js, Express, PHP, CodeIgniter 3
- **Data:** PostgreSQL, MySQL, Redis
- **API and security:** REST, JWT, Argon2id, Swagger / OpenAPI
- **Tools and practices:** Git, GitHub, Docker, Linux, API testing, unit testing fundamentals

TypeScript and Python are listed on the website as self-directed learning areas, not as professional work experience.

## Built with

- React 19
- Vite 8
- Tailwind CSS 4
- Custom CSS for the portfolio layout and visual system

No runtime backend is required for the portfolio website.

## Run locally

Requirements: Node.js and npm.

~~~bash
git clone https://github.com/fatawaimamalmuftin/myportofolio.git
cd myportofolio
npm install
npm run dev
~~~

## Available scripts

~~~bash
npm run dev       # Start the local development server
npm run lint      # Run ESLint
npm run build     # Create a production build in dist/
npm run preview   # Preview the production build locally
~~~

## Deployment

The site is hosted on Vercel and uses the custom domain listed above.

- Build command: npm run build
- Output directory: dist

Changes on the production deployment should only be published after reviewing the branch, checking the build, and confirming the intended deployment.

## Contact

- GitHub: https://github.com/fatawaimamalmuftin
- LinkedIn: https://www.linkedin.com/in/fatawaimamalmuftin/
- Email: fatawaimamalmuftin17@gmail.com
