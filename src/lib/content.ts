/**
 * The home page's words that aren't projects. Services are what a client can hire the owner for, which is wider than
 * the past projects (the owner's rule, 2026-12-08): never derive them from the projects.
 */

export type ServiceIcon = "app" | "rocket" | "globe" | "bag" | "link" | "wrench";

export const SERVICES: { title: string; text: string; icon: ServiceIcon }[] = [
  { title: "Web apps and SaaS products", text: "From idea to launch: sign-up, dashboards, admin panels and billing.", icon: "app" },
  { title: "MVPs for startups", text: "A working first version, fast, built so it can grow.", icon: "rocket" },
  { title: "Business websites and landing pages", text: "Fast, mobile-friendly and ready for search engines.", icon: "globe" },
  { title: "Online stores", text: "Catalog, cart, checkout and order management.", icon: "bag" },
  { title: "APIs, backends and integrations", text: "Connecting your product to payments, maps, AI, CRMs or any third-party service.", icon: "link" },
  { title: "Fixes, features and upkeep", text: "Taking over an existing app to fix bugs, add features and keep it running.", icon: "wrench" },
];

export const STACK = [
  "Next.js", "React", "TypeScript", "Tailwind", "Node.js", "NestJS", "Express", "MongoDB",
  "PostgreSQL", "Socket.IO", "Firebase", "Stripe", "PayPal", "OpenAI", "Gemini",
];

export const STEPS = [
  { title: "Talk", text: "A short call about the product, the users and the deadline. You get a clear scope." },
  { title: "Plan", text: "Data and API design first, so the build doesn't get rewritten halfway." },
  { title: "Build", text: "Features land end to end on a staging link you can click through." },
  { title: "Launch and support", text: "Go live, then fixes and new features as the product grows." },
];

/** For employers as well as clients (the owner wants both, 2026-12-09). From the CV. */
export const EXPERIENCE = [
  {
    when: "March 2025 to now",
    role: "Freelance full-stack developer",
    where: "Remote",
    text: "Long-running product work for clients, owning features end to end across the backend and the frontend.",
    projects: ["game-of-silks", "geniuschatbot"],
  },
  {
    when: "October 2023 to February 2025",
    role: "Full-stack developer",
    where: "Dixeam, a software house",
    text: "Client projects in backend, frontend and full-stack roles.",
    projects: ["lukaki", "easi-power-box", "edu-plus-lms", "metanoia-fit", "svgcreators"],
  },
];

export const EDUCATION = { when: "2015 to 2019", text: "BS Computer Science, University of Sargodha" };

export const FAQS = [
  {
    q: "Are you open to full-time roles?",
    a: "Yes. I'm open to full-time remote roles as well as freelance and contract work. Email me and tell me about the team.",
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
