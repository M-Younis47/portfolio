/**
 * The site's words that aren't projects. Services are what a client can hire me for, which is wider than the past
 * projects, so they're written in a client's terms, not derived from the projects. Each service has its own page,
 * written in src/lib/services.ts.
 */

export type ServiceIcon = "app" | "rocket" | "globe" | "bag" | "link" | "wrench";

/** `short` is the label in the footer and other tight lists. */
export const SERVICES: { slug: string; title: string; short: string; text: string; icon: ServiceIcon }[] = [
  { slug: "web-apps-and-saas", title: "Web apps and SaaS products", short: "Web apps and SaaS", text: "From idea to launch: sign-up, dashboards, admin panels and billing.", icon: "app" },
  { slug: "mvp-development", title: "MVPs for startups", short: "MVPs", text: "A working first version, fast, built so it can grow.", icon: "rocket" },
  { slug: "business-websites", title: "Business websites and landing pages", short: "Websites", text: "Fast, mobile-friendly and ready for search engines.", icon: "globe" },
  { slug: "online-stores", title: "Online stores", short: "Online stores", text: "Catalog, cart, checkout and order management.", icon: "bag" },
  { slug: "apis-and-integrations", title: "APIs, backends and integrations", short: "APIs and backends", text: "Connecting your product to payments, maps, AI, CRMs or any third-party service.", icon: "link" },
  { slug: "fixes-and-upkeep", title: "Fixes, features and upkeep", short: "Fixes and upkeep", text: "Taking over an existing app to fix bugs, add features and keep it running.", icon: "wrench" },
];

/** "What brings you here?": the first choice under the hero, one door per kind of visitor. */
export const ROUTES = [
  { title: "I have something to build", text: "A web app, an MVP, a website or a store.", href: "/#services", action: "See what I build" },
  { title: "My app needs work", text: "Bugs to fix, features to add, or a codebase to take over.", href: "/services/fixes-and-upkeep/", action: "Fixes and upkeep" },
  { title: "I'm hiring a developer", text: "Full-time remote or contract roles.", href: "/about/", action: "About me" },
];

export const STACK = [
  "Next.js", "React", "TypeScript", "Tailwind", "Node.js", "NestJS", "Express", "PostgreSQL",
  "MongoDB", "Supabase", "Redis", "Socket.IO", "Firebase", "Stripe", "PayPal", "OpenAI", "Gemini",
];

/**
 * The About page's skills, grouped. Everything here is used in the projects' code (their package.json files) or in
 * my own products, except Supabase, which comes from work outside these projects.
 */
export const SKILLS = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "SQL"] },
  {
    group: "Frontend",
    items: ["Next.js", "React", "Redux Toolkit", "Zustand", "TanStack Query", "React Hook Form", "Tailwind CSS", "Shadcn", "Chakra UI"],
  },
  { group: "Backend", items: ["Node.js", "NestJS", "Express", "REST APIs", "Socket.IO", "Bull job queues"] },
  { group: "Validation and auth", items: ["Zod", "class-validator", "JWT", "Passport", "NextAuth", "Auth0"] },
  {
    group: "Databases",
    items: ["PostgreSQL", "MongoDB", "MySQL", "SQLite", "Supabase", "Firebase", "Redis", "Sequelize", "Mongoose"],
  },
  {
    group: "Payments and services",
    items: ["Stripe", "PayPal", "Algolia", "Google Maps", "Radar", "SendGrid", "Twilio", "Nodemailer", "Cloudinary"],
  },
  { group: "AI", items: ["OpenAI", "Gemini"] },
  { group: "Monitoring", items: ["Sentry"] },
  { group: "Servers and deploys", items: ["Linux VPS", "Caddy", "pm2", "GitHub Actions"] },
  { group: "Also", items: ["Expo (React Native)"] },
];

export const STEPS = [
  { title: "Talk", text: "A short call about the product, the users and the deadline. You get a clear scope." },
  { title: "Plan", text: "Data and API design first, so the build doesn't get rewritten halfway." },
  { title: "Build", text: "Features land end to end on a staging link you can click through." },
  { title: "Launch and support", text: "Go live, then fixes and new features as the product grows." },
];

/**
 * For employers as well as clients. `from` and `to` are the first and last month (YYYY-MM; no `to` means it's still
 * going), and `bar` is the job's label on the home page's timeline.
 */
export const EXPERIENCE: {
  when: string;
  role: string;
  where: string;
  text: string;
  projects: string[];
  from: string;
  to?: string;
  bar: string;
}[] = [
  {
    when: "June 2025 to now",
    role: "Freelance full-stack developer",
    where: "Remote",
    text: "Long-running product work for clients, owning features end to end across the backend and the frontend.",
    projects: ["game-of-silks", "geniuschatbot", "walks-of-dubai"],
    from: "2025-06",
    bar: "Freelance",
  },
  {
    when: "September 2023 to May 2025",
    role: "Full-stack developer",
    where: "Dixeam, a software house",
    text: "Client projects in backend, frontend and full-stack roles.",
    projects: ["lukaki", "easi-power-box", "edu-plus-lms", "metanoia-fit", "svgcreators"],
    from: "2023-09",
    to: "2025-05",
    bar: "Dixeam, full stack",
  },
  {
    when: "March 2023 to August 2023",
    role: "Node.js developer intern",
    where: "Dixeam, a software house",
    text: "Backend APIs in Node.js and Express under senior developers: CRUD and validation with MongoDB, JWT sign-in and third-party integrations.",
    projects: [],
    from: "2023-03",
    to: "2023-08",
    bar: "Intern",
  },
];

export const EDUCATION = { when: "2015 to 2019", text: "BS Computer Science, University of Sargodha" };

/** The About page's opening. Facts only: the jobs, the products and how I work. */
export const ABOUT = [
  "I'm a full-stack developer in Pakistan, working remotely. For three years I've built production web apps in TypeScript, from the database and the API to the screens people use.",
  "I started at Dixeam, a software house, as a Node.js intern in 2023, then worked on client projects in backend, frontend and full-stack roles. Since June 2025 I've freelanced on long-running products, owning features end to end. I also build and run products of my own, on my own server.",
];

export const HOW_I_WORK = [
  { title: "One language, end to end", text: "TypeScript from the database to the button, so the API and the screen agree." },
  { title: "Read first, then change", text: "On an existing product I learn the code before I touch it, and fix what's urgent first." },
  { title: "Something to click every week", text: "Work lands on a staging link, so you see progress instead of hearing about it." },
  { title: "Plain code", text: "Conventional, documented code that the next developer can pick up." },
];

/** "Products I run": my own, live work. Tapesnag is the one live today. */
export const PRODUCTS = {
  tapesnag: {
    name: "Tapesnag",
    url: "https://tapesnag.com",
    label: "tapesnag.com",
    since: "Live since October 2026",
    summary:
      "An Android app that saves videos and their sound from YouTube, TikTok and other sites. I built and run all of it: the app, its website and the API behind them.",
    points: [
      "A NestJS API that serves the app, with signed over-the-air updates",
      "An admin dashboard with two-factor sign-in, usage counts and failure reports",
      "Resumable app downloads from the website, built in Next.js",
      "My own Linux server with Caddy and pm2, deployed from GitHub",
    ],
    stack: ["Next.js", "NestJS", "SQLite", "Expo", "Caddy", "GitHub Actions"],
  },
  apps: {
    name: "Android apps",
    summary: "routineQ, an interval timer. SoftCopy, true-size copies of ID documents. RizzJar, budgets and savings jars.",
    note: "Coming soon on thedevdesk.si",
  },
};

/** How pricing works, shown on every service page. No figures: every project is quoted on its scope. */
export const PRICING = [
  { title: "A fixed price for a clear scope", text: "After our call you get a written scope and one price, split into milestones you pay as they're delivered." },
  { title: "Hourly or monthly for open-ended work", text: "Upkeep, new features as they come up, or joining your team for a while." },
  { title: "No surprises", text: "Anything outside the scope is quoted before I start on it." },
];

export const FAQS = [
  {
    q: "Are you open to full-time roles?",
    a: "Yes. I'm open to full-time remote roles as well as freelance and contract work. Write to me and tell me about the team.",
  },
  {
    q: "Can you work on our existing codebase?",
    a: "Yes. A lot of my work has been joining products already in progress. I read the code first, fix what's urgent, then build on it.",
  },
  {
    q: "Can you do only the backend, or only the frontend?",
    a: "Yes. I've done backend-only projects (Edu+ LMS, Metanoia.fit), a frontend-only one (EASI Power Box) and full-stack ones.",
  },
  {
    q: "Can you add payments or AI to an app we already have?",
    a: "Yes. I've added Stripe and PayPal billing and OpenAI features to products that were already live, such as GeniusChatbot.",
  },
  {
    q: "Which time zone do you work in?",
    a: "I'm in Pakistan (UTC+5) and work remotely. We agree on overlap hours for calls that suit you.",
  },
  {
    q: "How do we get started?",
    a: "Send a short note about what you're building and when you need it. I reply with questions or a rough plan, then we set up a short call.",
  },
];
