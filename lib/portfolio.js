export const profile = {
  name: "Mayank Somani",
  email: "mayank06011999@gmail.com",
  github: "https://github.com/somanimk",
  linkedin: "https://www.linkedin.com/in/mayanksomani/",
  resume: "/Mayank_Somani_Resume.pdf",
};

export const navigation = [
  { href: "#experience", label: "Experience" },
  { href: "#work", label: "Selected work" },
  { href: "#projects", label: "Projects" },
  { href: "#expertise", label: "Expertise" },
  { href: "#about", label: "About" },
];

// Experience stays short and outcome-first. The depth (decisions and trade-offs) lives in selectedWork.
export const assignments = [
  {
    name: "Salesloft · AI Account Planning",
    context: "Salesloft x Clari · Revenue platform",
    date: "Oct 2026 – Present",
    summary: "Lead frontend delivery of AI-powered Account Planning in Salesloft, and lead the UI for Phase 2 with a team of two engineers.",
    bullets: [
      "Shipped the Account Planning MVP into a 60+ app micro-frontend monorepo, authoring 68 of 77 feature commits across ~25 MVP tickets.",
      "Made AI-generated account strategy reviewable and editable by building generation states with retry, source citations, and AI-versus-human labels.",
    ],
    tags: ["React", "TypeScript", "Micro-frontends", "AI features", "Team lead"],
  },
  {
    name: "Clari Align",
    context: "Salesloft x Clari · B2B deal collaboration",
    date: "Feb – Oct 2026",
    summary: "Improved the stability and security of Clari's shared deal-plan product across React and Kotlin.",
    bullets: [
      "Resolved 15+ production bugs and patched 5 security vulnerabilities, adding 2,000+ lines of unit tests to keep fixes from regressing.",
    ],
    tags: ["React", "TypeScript", "Kotlin", "Vitest", "Storybook"],
  },
  {
    name: "DoseSpot",
    context: "Healthcare SaaS · E-prescribing",
    date: "Jul 2025 – Jan 2026",
    summary: "Developed and stabilized RX Change and RX Refill prescription workflows.",
    bullets: [
      "Built shared Mantine components and JS/TS libraries adopted by multiple frontend teams, and led the JavaScript-to-TypeScript migration across the Nx monorepo.",
    ],
    tags: ["React", "TypeScript", "Nx", "Mantine UI", "Jest"],
  },
];

export const earlierExperience = [
  {
    company: "KollegeApply", role: "Software Engineer", date: "Jan – Jun 2025",
    description: "Built CMS modules and the public site in Next.js and TypeScript, with dynamic forms, filtering, SSR/SSG, and code splitting. Reviewed code for interns and associates alongside the Tech Lead.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
  },
  {
    company: "HyperCharge Studio", role: "Frontend Developer", date: "Dec 2022 – Jan 2025",
    description: "Built video, quiz, and progress-tracking components for an online learning platform that grew to 5,000+ users, and the React frontend and Node.js backend of DevStalk, a real-time developer collaboration app.",
    tags: ["React", "Next.js", "Redux", "Node.js", "Socket.io"],
  },
];

// Case studies: impact first, then the problem, what I built, and one key decision (the trade-off).
// Only claims supported by the master document and resume. No client screenshots or proprietary code.
export const selectedWork = [
  {
    number: "01",
    type: "AI product engineering · Salesloft x Clari",
    title: "Salesloft AI Account Planning",
    outcome: "Shipped the Account Planning MVP into Salesloft: 68 of 77 feature commits and 20+ merged pull requests, backed by 12 test suites covering optimistic UI, rollback, errors, and race conditions.",
    problem: "Bring Clari's Account Plan into Salesloft and add AI-generated strategy that sellers can trust, review, and edit, inside a 60+ app micro-frontend monorepo.",
    approach: "Built the plan list with paging and delete, the create-plan flow, plan detail, milestones, and Next Steps. Wired the AI Account Strategy to 3 REST APIs with status polling, generation states, retry, source citations, and an AI label that clears once a person edits the content.",
    decision: "Backend APIs were not ready when frontend work began, so I built against preview data behind a feature flag. The UI was ready when the APIs landed, and nothing reached users early. Deletes are optimistic, with rollback on 403/404/5xx, so the list feels instant without showing a wrong state.",
    tags: ["React", "TypeScript", "Micro-frontends", "AI UX", "Optimistic UI"],
  },
  {
    number: "02",
    type: "Enterprise collaboration · Salesloft x Clari",
    title: "Clari Align",
    outcome: "Resolved 15+ production bugs, patched 5 security vulnerabilities, and added 2,000+ lines of unit tests.",
    problem: "Keep a shared deal-plan product stable and secure across a React frontend and a Kotlin backend.",
    approach: "Traced bugs from the UI to the API, added route guards for template previews, shipped context-menu navigation and admin milestone deletion, upgraded vulnerable dependencies, and moved Storybook from 7 to 8.",
    decision: "When a wrong close date showed up, I fixed it in both the React client and the Kotlin service rather than masking it in the UI, so the data stayed correct for every consumer of the API.",
    tags: ["React", "TypeScript", "Kotlin", "Vitest", "Storybook"],
  },
  {
    number: "03",
    type: "Healthcare SaaS · Bounteous x Accolite",
    title: "DoseSpot",
    outcome: "Delivered shared components and libraries adopted by multiple frontend teams, and moved the Nx monorepo from JavaScript to TypeScript.",
    problem: "Make multi-step prescription workflows (RX Change and RX Refill) reliable, and stop teams rebuilding the same UI.",
    approach: "Stabilized RX Change and RX Refill submission flows, built shared Mantine-based warning modals and tables, applied memoization and caching to data-heavy screens, and expanded Jest coverage.",
    decision: "I migrated to TypeScript incrementally across the monorepo instead of in one big switch, so feature work could continue while type safety improved module by module.",
    tags: ["React", "TypeScript", "Nx", "Mantine UI", "Jest"],
  },
];

// Independent products. Only list features that are live in production.
export const projects = [
  {
    name: "Tripfolio",
    status: "Live",
    role: "Solo developer · Designed, built, tested and launched end to end",
    tagline: "A group trip planner that replaces scattered WhatsApp groups, Splitwise and spreadsheets: plan the trip, decide together, keep the tickets and split the money in one place.",
    problem: "Group trips get planned across a WhatsApp group, a spreadsheet, Splitwise and tickets scattered across different inboxes. Tripfolio brings the plan, the decisions, the tickets and the money into one place per trip.",
    liveNow: [
      "Email and Google sign-in (OAuth 2.0 with PKCE), email verification, password reset, and rotating refresh tokens with reuse detection.",
      "Trips anywhere in the world, expiring WhatsApp invite links with seat limits, and planner/member roles.",
      "Expense splitting in 4 modes (equal, exact, percent, shares) with multi-currency, debt simplification and UPI settle-up.",
      "A private group budget that shows only the overlap, common dates, and place voting.",
      "Ticket and travel-document locker with AES-256-GCM encryption on AWS S3, a day-wise timeline, and offline tickets (service worker + IndexedDB).",
      "SOS tab with each country's own emergency numbers (190+ countries, works offline), women's safety helplines, and audit-logged access to family contacts.",
      "Local apps (ride, food, transit) for 90+ countries, in-app and email notifications, daily reminders, real-time updates over WebSockets, and Firebase phone verification.",
    ],
    highlights: [
      "Only a SHA-256 hash of each invite token is stored, and joins run in one transaction with a row lock, so two people can never take the last seat.",
      "No passwords or ID files stored in plain text: argon2id for passwords, AES-256-GCM for documents and emergency phone numbers.",
      "Built to stay free on launch: Redis rate limits, a daily SMS cap at Firebase's free tier, and a 3-step place-search fallback (Photon → Geoapify → own data).",
      "One set of Zod schemas shared by the React app and the Express API in a pnpm monorepo, with CI on every pull request.",
    ],
    stats: [
      { value: "769", label: "automated tests" },
      { value: "81", label: "REST APIs" },
      { value: "67", label: "merged pull requests" },
      { value: "29", label: "table schema" },
    ],
    tags: ["React 19", "TypeScript", "Node.js", "Express 5", "PostgreSQL", "Drizzle", "Redis", "AWS S3", "Firebase", "WebSockets", "Tailwind CSS", "Vitest", "GitHub Actions", "OAuth 2.0"],
    links: [
      { label: "Visit tripfolio.in", href: "https://tripfolio.in", primary: true },
    ],
  },
];

export const expertise = [
  {
    title: "Web architecture",
    description: "React, TypeScript, and Next.js applications built around reusable components, shared libraries, and design-system integration, including feature work inside a 60+ app micro-frontend monorepo.",
    tags: ["React", "TypeScript", "Next.js", "Micro-frontends"],
  },
  {
    title: "State, data & integration",
    description: "State-management conventions, REST/GraphQL integration, caching, and optimistic updates with rollback for interactive, data-heavy applications.",
    tags: ["React Query", "Redux", "REST APIs", "Optimistic UI"],
  },
  {
    title: "AI product interfaces",
    description: "Frontends for AI-generated content that users can trust: generation states with retry, status polling, source citations, and clear AI-versus-human labels on content people can edit.",
    tags: ["AI UX", "Polling", "Feature flags", "Trust & editing"],
  },
  {
    title: "Performance, testing & reliability",
    description: "Rendering optimization, SSR/SSG, TypeScript migrations, and unit and integration tests for race conditions, rollback, and error paths, run in CI on every pull request.",
    tags: ["SSR / SSG", "Jest", "Vitest", "GitHub Actions"],
  },
  {
    title: "Backend & APIs",
    description: "Comfortable working across the stack when a product needs it: REST APIs with Node.js and Express, PostgreSQL schemas and migrations, Redis rate limiting, and secure auth in my own product, plus production fixes on a Kotlin backend.",
    tags: ["Node.js", "Express", "PostgreSQL", "Redis"],
  },
  {
    title: "Technical delivery",
    description: "Leading frontend delivery and a small UI team, design and code reviews, and QA collaboration. AI-assisted engineering with Claude Code, Augment, and MCP integrations.",
    tags: ["Code reviews", "Team lead", "Claude Code", "Augment"],
  },
];
