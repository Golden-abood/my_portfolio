import {
  mobile,
  backend,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  docker,
  vuejs,
  nuxtjs,
  pinia,
  gsapIcon,
  framermotion,
  nextjs,
  expressjs,
  nestjs,
  graphql,
  figma,
  ejad,
  calibro,
  maqam,
  cyborg,
  liberty,
  wareed,
  ycdirectory,
  anime,
  rouvana,
  xora,
  golden,
  aora,
  linkedin,
  zentry,
  ecommerce,
  molham,
  sandlogix,
  erp,
  school,
  slickSurveys,
  csPlatform,
  erpAccounting,
  perfJourneys,
  syc,
  reportingDashboard,
  kmlToolkit,
  masarifiApp,
  quranLegends,
  goldenEarth,
} from "../assets/index";

const navLinks = [
  { id: "about", title: "About" },
  { id: "tech", title: "Tech" },
  { id: "work", title: "Work" },
  { id: "contact", title: "Contact" },
];

const services = [
  { title: "Full-Stack & ERP", icon: backend },
  { title: "Frontend Engineering", icon: web },
  { title: "React Native Developer", icon: mobile },
  { title: "Performance & Motion", icon: framermotion },
];

const technologies = [
  { name: "HTML 5", icon: html },
  { name: "CSS 3", icon: css },
  { name: "JavaScript", icon: javascript },
  { name: "TypeScript", icon: typescript },
  { name: "React JS", icon: reactjs },
  { name: "Next JS", icon: nextjs },
  { name: "Vue JS", icon: vuejs },
  { name: "Nuxt JS", icon: nuxtjs },
  { name: "Node JS", icon: nodejs },
  { name: "Express", icon: expressjs },
  { name: "NestJS", icon: nestjs },
  { name: "GraphQL", icon: graphql },
  { name: "MongoDB", icon: mongodb },
  { name: "Tailwind CSS", icon: tailwind },
  { name: "Redux Toolkit", icon: redux },
  { name: "Pinia", icon: pinia },
  { name: "Framer Motion", icon: framermotion },
  { name: "GSAP", icon: gsapIcon },
  { name: "Figma", icon: figma },
  { name: "Git", icon: git },
  { name: "Docker", icon: docker },
];

const experiences = [
  {
    title: "Front-End Developer",
    company_name: "SandLogix",
    icon: sandlogix,
    iconBg: "#0b1019",
    date: "April 2026 - Present",
    points: [
      "Building the front end of the SandLogix ERP Accounting module — journal entries, cost centers, control accounts and cash flow — plus approval-workflow features: request types, requests & work items, rejection reasons and ownerships.",
      "On the multi-product Customer Support Platform, built the ShamCash admin suite — verification workflow & report, personal/commercial/organization/government account management, sub-accounts, account history logs, requests report — and the Pending Logs sync/retry + multi-stage manual approval flow.",
      "Improved application performance with Next.js PPR / Cache Components, server-side caching with revalidation, lazy-loaded dialogs and Suspense boundaries; built a Playwright performance framework (18 journeys, 12 benchmarks, 29 measured metrics).",
    ],
  },
  {
    title: "Full-Stack Developer",
    company_name: "Molham Team",
    icon: molham,
    iconBg: "#052844",
    date: "May 2025 - Mar 2026",
    points: [
      "Contributed as a Full-Stack Developer across web, API, shared libraries and mobile to Slick ERP — an existing Nx-monorepo enterprise platform (React, Node.js, tRPC, Drizzle/Kysely, PostgreSQL) for field surveys and beneficiary management.",
      "Delivered data workflows (Excel import/export with scoring, submissions report history, Arabic consent forms with autocomplete, archived surveys, program sections, donors), permission-aware invitations and notifications, AG Grid filter persistence and server-side beneficiary pagination.",
      "Worked on Slick Surveys (React Native + Expo, tRPC, expo-sqlite + Drizzle): refactored survey field UIs, built a file viewer and empty states, fixed RTL/localization and added iOS HEIC→JPEG conversion.",
      "Built the Molham Reporting Dashboard (Next.js, MapLibre + Google Maps, next-intl) and contributed to SYC (TanStack Start, Express + tRPC, Better-Auth, BullMQ).",
    ],
  },
  {
    title: "Front-End Developer (Vue.js)",
    company_name: "Ejad Solutions",
    icon: ejad,
    iconBg: "#383E56",
    date: "March 2023 - Jan 2024",
    points: [
      "Built responsive and dynamic user interfaces using Vue 3, Nuxt 3, and TailwindCSS.",
      "Built the Calibro AI landing page and contributed to the Wareed landing page.",
      "Upgraded the UI for two Laravel-backed web applications (Maqam Writing & Go360) and delivered three responsive WordPress sites.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "Abdullah delivered our landing page fast, with animations that felt premium and a codebase the team could actually maintain.",
    name: "Client",
    designation: "Product Owner",
    company: "Ejad Solutions",
    image:
      "https://randomuser.me/api/portraits/men/32.jpg",
  },
];

interface ProjectTag {
  name: string;
  color: string;
}

interface Project {
  name: string;
  description: string;
  tags: ProjectTag[];
  image: string;
  source_code_link?: string;
  project_link?: string;
  status?: string;
}

const projectsData: Project[] = [
  {
    name: "Performance Study & perf-journeys",
    description:
      "A standalone, MIT-licensed Playwright performance framework measuring real authenticated user journeys: 18 user journeys, 12 conversation micro-benchmarks and 29 unique metrics across five measurement layers (PerformanceObserver, Chrome DevTools Protocol, Timing APIs, React Fiber/Query/Redux instrumentation, app-side hooks). Includes baseline-vs-candidate comparison, a coverage matrix that validates each claimed optimization against measured deltas, an executive report and a CI regression-gate recipe.",
    tags: [
      { name: "Playwright", color: "blue-text-gradient" },
      { name: "CDP", color: "white-text-gradient" },
      { name: "Core Web Vitals", color: "green-text-gradient" },
      { name: "React 19", color: "blue-text-gradient" },
    ],
    image: perfJourneys,
    source_code_link: "https://gitlab.com/abdullah_zahabi/customer-support-compare",
  },
  {
    name: "Customer Support Platform — ShamCash Admin",
    description:
      "Multi-product customer-support platform (SandLogix) shipped with product modules per deployment (ShamCash, Namaa) on Next.js 16, React 19 and TypeScript. Built the ShamCash admin suite: verification workflow & report, personal/commercial/organization/government account management, sub-accounts, account history logs, requests report, and Pending Logs — a sync-day/retry pipeline plus a multi-stage manual approval flow (assignments, file responses, owner review, manager approval, batches). Also delivered core modules: centers, teams, users, shifts, holidays, employee transfers and account-edit requests. Performance work spans PPR / Cache Components, server-side caching with revalidateTag, lazy-loaded dialogs and Suspense boundaries.",
    tags: [
      { name: "Next.js 16", color: "white-text-gradient" },
      { name: "React 19", color: "blue-text-gradient" },
      { name: "TanStack Query", color: "green-text-gradient" },
      { name: "Enterprise", color: "pink-text-gradient" },
    ],
    image: csPlatform,
  },
  {
    name: "ERP — Accounting Module",
    description:
      "Built the front end of the SandLogix ERP Accounting module: journal entries with double-entry lines (local debit/credit), posting and closing with validation, reversal prevention and attachments; cost centers, control accounts and cash flow with dynamic tree-based selections and classification constraints. Also built the approval-workflow module: request types, requests & work items, rejection reasons and ownerships with role-filtered navigation and backend API integration.",
    tags: [
      { name: "Next.js", color: "white-text-gradient" },
      { name: "TypeScript", color: "blue-text-gradient" },
      { name: "TanStack Table", color: "green-text-gradient" },
      { name: "ERP", color: "pink-text-gradient" },
    ],
    image: erpAccounting,
  },
  {
    name: "Slick ERP",
    description:
      "Contributing Full-Stack Developer on an existing enterprise ERP (Molham Team), built as an Nx monorepo with React, Node.js, tRPC, PostgreSQL and a Drizzle + Kysely data layer. Worked across web, API, shared libraries and mobile: survey data workflows (Excel import/export with scoring, submissions report history, Arabic consent forms with autocomplete), archived surveys, program sections, donors, media assistants, permission-aware invitations and notifications, AG Grid filter persistence and server-side beneficiary pagination.",
    tags: [
      { name: "tRPC", color: "blue-text-gradient" },
      { name: "Drizzle + Kysely", color: "green-text-gradient" },
      { name: "PostgreSQL", color: "white-text-gradient" },
      { name: "Nx monorepo", color: "pink-text-gradient" },
    ],
    image: erp,
    project_link: "https://app.erpslick.com",
  },
  {
    name: "Quran Legends",
    description:
      "Solo full-stack product: a planning & tracking layer over the Arkan (Tareeby) REST API for Quran memorisation circles. Monthly → weekly → daily plan hierarchy, server-side permission checks, role-aware dashboards for student, teacher and manager, gamification (XP, streaks, achievements), 8 Drizzle migrations, seed scripts, a Vitest suite and complete business/technical/testing documentation.",
    tags: [
      { name: "Next.js", color: "white-text-gradient" },
      { name: "Supabase", color: "green-text-gradient" },
      { name: "Drizzle ORM", color: "blue-text-gradient" },
      { name: "Zod", color: "pink-text-gradient" },
    ],
    image: quranLegends,
    source_code_link: "https://gitlab.com/abdullah_zahabi/quran-legends",
  },
  {
    name: "Zentry-Inspired Motion Study",
    description:
      "A motion-engineering study recreating the Zentry-style experience with Nuxt 3 and GSAP ScrollTrigger: scroll-scrubbed clip-path storytelling, animated typography, bento interactions and a full-screen video hero. Found and fixed a real production bug — a loading screen that deadlocked users when videos failed — and cut the media payload by more than half.",
    tags: [
      { name: "Nuxt 3", color: "green-text-gradient" },
      { name: "GSAP", color: "blue-text-gradient" },
      { name: "ScrollTrigger", color: "white-text-gradient" },
    ],
    image: zentry,
    source_code_link: "https://gitlab.com/abdullah_zahabi/zentry-clone",
    project_link: "https://zentry-clone-umber.vercel.app",
  },
  {
    name: "Slick Surveys",
    description:
      "React Native (Expo) mobile client for Slick ERP surveys: sending and reviewing forms and templates. Refactored the UI of survey field types (checkbox, select/multi-select, image/files/signature, phone), built a file viewer and reusable empty states, fixed RTL/localization and layout issues, and added iOS HEIC→JPEG conversion. Published on Google Play.",
    tags: [
      { name: "React Native", color: "blue-text-gradient" },
      { name: "Expo", color: "green-text-gradient" },
      { name: "tRPC", color: "white-text-gradient" },
      { name: "expo-sqlite", color: "pink-text-gradient" },
    ],
    image: slickSurveys,
    project_link:
      "https://play.google.com/store/apps/details?id=com.erpslick.surveys",
  },
  {
    name: "Masarifi — Personal Finance App",
    status: "In progress",
    description:
      "Bilingual (Arabic/English, RTL) personal-finance app for the Gulf region: accounts, multi-currency transactions, transfers, savings wallets with goals, budgets, commitments, debts & payments, reports/statistics and a 42-endpoint REST API. Built with Expo / React Native + Expo Router on an Express 5 + Drizzle ORM + PostgreSQL backend, deployed on a Linux VPS (Nginx, PM2, TLS, GitHub Actions CI/CD, backups & rollback). In progress: self-hosted PostgreSQL on the VPS and backend-owned authentication with Better Auth, removing third-party auth.",
    tags: [
      { name: "React Native", color: "blue-text-gradient" },
      { name: "Express", color: "white-text-gradient" },
      { name: "PostgreSQL", color: "green-text-gradient" },
      { name: "DevOps", color: "pink-text-gradient" },
    ],
    image: masarifiApp,
    source_code_link: "https://github.com/Golden-abood/masarifi",
    project_link: "https://masarifiapp.com",
  },
  {
    name: "Rouvana Tours",
    status: "Under development",
    description:
      "Tourism platform under development: a Nuxt 3 front-end (activities, packages, cities, hotels, flights, blog) with Pinia, TanStack Vue Query/Form and ar/en i18n with RTL, plus initial NestJS REST endpoints exposing cities, activities and packages from seeded data and wired into the existing pages. The hosted site remains the static UI; the API layer is being built out locally.",
    tags: [
      { name: "Nuxt 3", color: "green-text-gradient" },
      { name: "NestJS", color: "white-text-gradient" },
      { name: "i18n + RTL", color: "blue-text-gradient" },
      { name: "PostgreSQL", color: "pink-text-gradient" },
    ],
    image: rouvana,
    project_link: "https://rouvana-tours.vercel.app",
  },
  {
    name: "Cyborg — Game Discovery",
    status: "In progress",
    description:
      "Full-stack conversion of a static Nuxt 3 gaming UI into a real product: tRPC v11 + TanStack Vue Query on the client, Drizzle + Kysely over PostgreSQL, Zod validation, and services/repositories for auth, games, library, favorites, streamers/follows, profiles and an activity timeline.",
    tags: [
      { name: "Nuxt 3", color: "green-text-gradient" },
      { name: "tRPC", color: "blue-text-gradient" },
      { name: "Drizzle", color: "white-text-gradient" },
      { name: "PostgreSQL", color: "pink-text-gradient" },
    ],
    image: cyborg,
    source_code_link: "https://github.com/Golden-abood/Cyborg-app",
    project_link: "https://cyborg-app.vercel.app",
  },
  {
    name: "SYC — Startup Applications",
    description:
      "Startup-application platform (Molham Team) built with TanStack Start, Express + tRPC, Drizzle/Kysely, Better-Auth and BullMQ queues. Contributed to the founder-side flow: founder dashboard, application form, application detail & edit pages, and contact-info components.",
    tags: [
      { name: "TanStack Start", color: "blue-text-gradient" },
      { name: "tRPC", color: "white-text-gradient" },
      { name: "Better-Auth", color: "green-text-gradient" },
      { name: "BullMQ", color: "pink-text-gradient" },
    ],
    image: syc,
  },
  {
    name: "Molham Reporting Dashboard",
    description:
      "Interactive reporting dashboard (Molham Team) for school-projects impact data: Next.js with MapLibre + Google Maps, next-intl (ar/en) and TanStack Query. Built the map layer with location points, filtering by item type and status, and replaced the mock server with an internal impact-records API route.",
    tags: [
      { name: "Next.js", color: "white-text-gradient" },
      { name: "MapLibre", color: "blue-text-gradient" },
      { name: "next-intl", color: "green-text-gradient" },
    ],
    image: reportingDashboard,
  },
  {
    name: "School Projects Map",
    description:
      "Interactive map visualising school renovation projects across Syria: Next.js + MapLibre with an RTL text plugin, governorate/status/name filters reflected live on the map, Appwrite-backed data and authorization, and statistical insight cards.",
    tags: [
      { name: "Next.js", color: "white-text-gradient" },
      { name: "MapLibre", color: "blue-text-gradient" },
      { name: "Appwrite", color: "green-text-gradient" },
    ],
    image: school,
    project_link: "https://school-projects-map.vercel.app",
  },
  {
    name: "Liberty Market",
    description:
      "E-commerce marketplace UI built with Nuxt 3 and Tailwind CSS: dynamic product listing with filters, item detail pages and a responsive storefront backed by a Nitro API.",
    tags: [
      { name: "Nuxt 3", color: "green-text-gradient" },
      { name: "Tailwind", color: "blue-text-gradient" },
      { name: "Nitro API", color: "white-text-gradient" },
    ],
    image: liberty,
    source_code_link: "https://github.com/Golden-abood/library-market",
    project_link: "https://libirty-market.vercel.app",
  },
  {
    name: "KML Toolkit",
    description:
      "Browser-based KML file toolkit built with React 19, Vite and Pyodide (Python in WebAssembly): edit polygon descriptions and images in KML files entirely client-side, with gradient file inputs and an in-browser processing pipeline.",
    tags: [
      { name: "React 19", color: "blue-text-gradient" },
      { name: "Pyodide", color: "green-text-gradient" },
      { name: "WebAssembly", color: "white-text-gradient" },
    ],
    image: kmlToolkit,
    source_code_link: "https://gitlab.com/abdullah_zahabi/kml-editor",
  },
  {
    name: "GoldenEarth — Ashrafiyat 361",
    description:
      "Investor presentation site for a 140,664 m² real-estate development: Next.js + Supabase + Zod with an inquiry API, referral-code tracking, visits export and a private dashboard.",
    tags: [
      { name: "Next.js", color: "white-text-gradient" },
      { name: "Supabase", color: "green-text-gradient" },
      { name: "Zod", color: "blue-text-gradient" },
    ],
    image: goldenEarth,
  },
  {
    name: "Aora",
    description:
      "React Native (Expo) video-sharing app backed by Appwrite: onboarding, authentication, home/search with infinite scroll, bookmarking, profile and video upload — built, styled and shipped to EAS builds.",
    tags: [
      { name: "React Native", color: "blue-text-gradient" },
      { name: "Expo", color: "green-text-gradient" },
      { name: "Appwrite", color: "white-text-gradient" },
    ],
    image: aora,
    source_code_link: "https://gitlab.com/abdullah_zahabi/aora",
  },
  {
    name: "Calibro AI",
    description:
      "Client landing page for an AI-powered calibration platform, built with Nuxt 3 (SSR), Tailwind CSS and custom motion components — animated hero, support cards and optimized performance for SEO.",
    tags: [
      { name: "Nuxt 3", color: "green-text-gradient" },
      { name: "Tailwind", color: "blue-text-gradient" },
      { name: "Motion", color: "white-text-gradient" },
    ],
    image: calibro,
    source_code_link: "https://github.com/Golden-abood/calibro-landing",
    project_link: "https://calibro-omega.vercel.app",
  },
  {
    name: "LinkedIn Clone",
    description:
      "MERN stack application replicating key LinkedIn features: JWT authentication, profiles, posts with image uploads, connection requests, likes/comments and a personalized news feed. React + TailwindCSS/ShadCN front-end over an Express + MongoDB API with data protection and welcome emails.",
    tags: [
      { name: "React", color: "blue-text-gradient" },
      { name: "Node.js", color: "green-text-gradient" },
      { name: "MongoDB", color: "white-text-gradient" },
      { name: "JWT", color: "pink-text-gradient" },
    ],
    image: linkedin,
    source_code_link: "https://gitlab.com/abdullah_zahabi/web_app",
    project_link: "https://linkedin-clone-ten-brown.vercel.app",
  },
  {
    name: "Ecommerce App",
    description:
      "Full-stack e-commerce platform (Next.js, Node.js, Express, MongoDB, Redis): JWT auth, product & cart management, Stripe payments, coupon codes, an admin dashboard with sales analytics and Redis caching.",
    tags: [
      { name: "Next.js", color: "white-text-gradient" },
      { name: "Stripe", color: "blue-text-gradient" },
      { name: "Redis", color: "green-text-gradient" },
      { name: "MongoDB", color: "pink-text-gradient" },
    ],
    image: ecommerce,
    source_code_link: "https://gitlab.com/abdullah_zahabi/ecommerce",
    project_link: "https://ecommerce-lovat-delta.vercel.app",
  },
  {
    name: "Wareed Landing",
    description:
      "Responsive landing page for the Wareed application, built with Nuxt 3 (SSR) and Tailwind CSS for fast loads, SEO and an engaging, accessible user experience.",
    tags: [
      { name: "Nuxt 3", color: "green-text-gradient" },
      { name: "SSR", color: "white-text-gradient" },
      { name: "Tailwind", color: "blue-text-gradient" },
    ],
    image: wareed,
    project_link: "https://wareed-landing-page.vercel.app",
  },
  {
    name: "Maqam Writing",
    description:
      "UI upgrade for the Maqam Writing platform (Laravel-backed): modernized layouts, responsiveness and consistency across the Arabic-first experience.",
    tags: [
      { name: "Vue", color: "green-text-gradient" },
      { name: "Laravel", color: "white-text-gradient" },
      { name: "UI/UX", color: "blue-text-gradient" },
    ],
    image: maqam,
    project_link: "https://maqamwriting.com/ar",
  },
  {
    name: "Xora — SaaS Landing",
    description:
      "Modern SaaS landing page built with Next.js and Tailwind CSS: clean responsive layouts, smooth transitions and intuitive navigation across features, pricing and support sections.",
    tags: [
      { name: "Next.js", color: "white-text-gradient" },
      { name: "Tailwind", color: "blue-text-gradient" },
      { name: "SaaS", color: "green-text-gradient" },
    ],
    image: xora,
    source_code_link: "https://gitlab.com/abdullah_zahabi/xora",
    project_link: "https://xora-henna.vercel.app",
  },
  {
    name: "YcDirectory",
    description:
      "Y Combinator startup directory built with Next.js 15: server rendering with PPR, GitHub authentication via NextAuth and Sanity CMS for content, styled with Tailwind CSS.",
    tags: [
      { name: "Next.js 15", color: "white-text-gradient" },
      { name: "Sanity", color: "green-text-gradient" },
      { name: "NextAuth", color: "blue-text-gradient" },
    ],
    image: ycdirectory,
    source_code_link: "https://gitlab.com/abdullah_zahabi/ycdirectory",
    project_link: "https://yc-directory-five-omega.vercel.app",
  },
  {
    name: "Anime Vault",
    description:
      "Next.js 14 server-side app with Server Actions, infinite scroll and Framer Motion animations for discovering anime.",
    tags: [
      { name: "Next.js 14", color: "white-text-gradient" },
      { name: "Server Actions", color: "blue-text-gradient" },
      { name: "Framer Motion", color: "pink-text-gradient" },
    ],
    image: anime,
    source_code_link: "https://github.com/Golden-abood/anime_vault",
    project_link: "https://anime-vault-app-omega.vercel.app",
  },
  {
    name: "Golden Landing Page",
    description:
      "Landing page built with Next.js and Tailwind CSS with GSAP-powered sections and a modern responsive layout.",
    tags: [
      { name: "Next.js", color: "white-text-gradient" },
      { name: "GSAP", color: "blue-text-gradient" },
      { name: "Tailwind", color: "green-text-gradient" },
    ],
    image: golden,
    source_code_link: "https://github.com/Golden-abood/landing_page",
    project_link: "https://landing-page-react-tawny.vercel.app",
  },
];

const featuredOrder = [
  "ERP — Accounting Module",
  "Slick ERP",
  "Customer Support Platform — ShamCash Admin",
  "Performance Study & perf-journeys",
  "Masarifi — Personal Finance App",
  "Rouvana Tours",
  "Cyborg — Game Discovery",
  "Quran Legends",
  "Zentry-Inspired Motion Study",
  "Slick Surveys",
];

const projects: Project[] = [...projectsData].sort((a, b) => {
  const ai = featuredOrder.indexOf(a.name);
  const bi = featuredOrder.indexOf(b.name);
  return (ai === -1 ? Number.MAX_SAFE_INTEGER : ai) - (bi === -1 ? Number.MAX_SAFE_INTEGER : bi);
});

export {
  navLinks,
  services,
  technologies,
  experiences,
  testimonials,
  projects,
};

