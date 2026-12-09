/**
 * One page per service, at /services/<slug>/. The slugs and short titles are in SERVICES (content.ts). Proof links
 * only to real projects and products; nothing here is a metric or a client quote.
 */
import { SERVICES } from "./content";

export type ServicePage = {
  slug: string;
  /** The page's h1: who it's for and what they get. */
  headline: string;
  /** One or two sentences under the headline. */
  intro: string;
  /** For search engines: the role people search for. */
  seoTitle: string;
  builds: { title: string; text: string }[];
  approach: { title: string; text: string }[];
  /** Project slugs from projects.ts, best first. */
  proof: string[];
  /** Optional line under the proof, for my own sites and products. */
  proofNote?: string;
  faqs: { q: string; a: string }[];
};

export const SERVICE_PAGES: ServicePage[] = [
  {
    slug: "web-apps-and-saas",
    seoTitle: "Web app and SaaS developer",
    headline: "Web apps and SaaS products, built end to end",
    intro: "Sign-up, dashboards, roles, billing and the API behind them, by one developer from the database to the button.",
    builds: [
      { title: "Accounts and onboarding", text: "Sign-up, sign-in, account recovery and a first-run flow that gets people started." },
      { title: "Roles and permissions", text: "Admins, staff and customers, each seeing only what they should." },
      { title: "Subscription billing", text: "Plans, trials and one-time payments with Stripe or PayPal." },
      { title: "Dashboards and admin panels", text: "The screens your team uses every day to run the product." },
      { title: "Real-time features", text: "Live chat, notifications and updates with Socket.IO." },
      { title: "AI features", text: "OpenAI or Gemini replies and assistants, grounded in your product's data." },
    ],
    approach: [
      { title: "Data model first", text: "Accounts, roles and billing are decided before the first screen, so nothing is rewritten later." },
      { title: "A thin slice early", text: "One flow working end to end in the first weeks, on a staging link you can click through." },
      { title: "Built to hand over", text: "Conventional Next.js and Node.js code, documented, so another developer can take it on." },
    ],
    proof: ["geniuschatbot", "game-of-silks", "edu-plus-lms"],
    faqs: [
      { q: "Which stack do you use?", a: "Usually Next.js and React on the front, Node.js with NestJS or Express behind it, and PostgreSQL, MongoDB or Supabase. If you already have a stack, I work in yours." },
      { q: "Can you add billing to a product we already run?", a: "Yes. I added PayPal subscriptions and one-time payments to GeniusChatbot while it was live." },
      { q: "Who owns the code?", a: "You do. It lives in your repository from the first day." },
    ],
  },
  {
    slug: "mvp-development",
    seoTitle: "MVP developer for startups",
    headline: "An MVP you can put in front of users, fast",
    intro: "The smallest version of your product that works for real, built so it can grow into the full one.",
    builds: [
      { title: "The core flow", text: "The one thing your users come to do, working from start to finish." },
      { title: "Sign-up and accounts", text: "Simple, secure sign-in, so you know who your first users are." },
      { title: "Payments, if you charge", text: "Stripe or PayPal from day one, when the MVP needs to earn." },
      { title: "An admin view", text: "A plain screen to see users and data, without touching the database." },
      { title: "A landing page", text: "A page that explains the product and collects sign-ups." },
      { title: "Launch on a real server", text: "Your domain, HTTPS and deploys on every push." },
    ],
    approach: [
      { title: "Cut the scope together", text: "We agree on what the first version must do, and write down what waits." },
      { title: "Working software weekly", text: "Each week ends with something you can click, not a status report." },
      { title: "Ready for version two", text: "A clean base, so the next features build on it instead of starting over." },
    ],
    proof: ["svgcreators", "metanoia-fit", "game-of-silks"],
    proofNote: "SVGCreators was built solo in a month, and Metanoia.fit's backend in two.",
    faqs: [
      { q: "How fast can an MVP be ready?", a: "It depends on the scope. After our call you get a written plan with a date for each milestone." },
      { q: "Can it grow into the full product?", a: "Yes. The MVP uses the same stack and structure a full product would, so it isn't thrown away." },
      { q: "Can you help decide what goes in?", a: "Yes. Cutting the scope to what users need first is part of the work." },
    ],
  },
  {
    slug: "business-websites",
    seoTitle: "Business website and landing page developer",
    headline: "Business websites that load fast and get found",
    intro: "Websites and landing pages built in Next.js: quick on any phone, ready for search engines, and easy to keep up to date.",
    builds: [
      { title: "Company websites", text: "Home, services, about and contact, written around what your customers ask." },
      { title: "Landing pages", text: "One page for one offer, built to turn visits into enquiries or sign-ups." },
      { title: "Search-ready pages", text: "Clean structure, page titles, descriptions, a sitemap and fast loading." },
      { title: "Contact and booking forms", text: "Forms that reach your inbox or your CRM." },
      { title: "Hosting and domain setup", text: "HTTPS, your domain and automatic deploys, on a server or a host you choose." },
      { title: "Moving an old site", text: "Rebuilding a slow or outdated site while keeping its pages and links." },
    ],
    approach: [
      { title: "Content first", text: "The page is planned around your words and your offer, then designed." },
      { title: "Fast by default", text: "Static pages wherever possible, so they load in a blink and cost little to host." },
      { title: "Yours to run", text: "You get the code, the hosting details and a short guide to updating it." },
    ],
    proof: ["lukaki", "easi-power-box"],
    proofNote: "This portfolio and tapesnag.com are mine, built and deployed the same way.",
    faqs: [
      { q: "Do you use WordPress or a site builder?", a: "I build in Next.js, which is faster and safer than most themes. If you need to edit pages yourself, we can add a simple editor." },
      { q: "Can you host it?", a: "Yes. I can set it up on a host you choose, or on a server with HTTPS and automatic deploys." },
      { q: "Will it work on phones?", a: "Yes. Every page is built for phones first, then wider screens." },
    ],
  },
  {
    slug: "online-stores",
    seoTitle: "E-commerce developer for online stores",
    headline: "Online stores, from the product page to the order",
    intro: "Catalog, search, cart, checkout and order management, built around how your customers shop.",
    builds: [
      { title: "Catalog and product pages", text: "Products, variants, images and prices, quick to browse." },
      { title: "Search", text: "Instant product search, with Algolia when the catalog is large." },
      { title: "Cart and checkout", text: "Stripe or PayPal payments that confirm orders safely." },
      { title: "Customer accounts", text: "Sign-in, saved details and order history." },
      { title: "Order management", text: "An admin view for orders, stock and refunds." },
      { title: "Subscriptions and memberships", text: "Recurring plans and member-only sections." },
    ],
    approach: [
      { title: "Checkout first", text: "Payments and order records are built and tested before anything decorative." },
      { title: "Fast pages sell", text: "Product pages load quickly on phones, where most shopping happens." },
      { title: "Your data, your store", text: "Customers and orders live in your database, not locked in a platform." },
    ],
    proof: ["lukaki", "edu-plus-lms", "geniuschatbot"],
    faqs: [
      { q: "Do you build on Shopify?", a: "I build custom stores in Next.js and Node.js, for when a hosted platform doesn't fit. For a standard shop, I'll tell you if Shopify is the better choice." },
      { q: "Which payment providers?", a: "Stripe and PayPal, which I've built with in live products." },
      { q: "Can customers subscribe?", a: "Yes. Recurring plans and member sections are part of the work I've done on Lukaki and Edu+." },
    ],
  },
  {
    slug: "apis-and-integrations",
    seoTitle: "Node.js backend and API developer",
    headline: "APIs and backends that other things can rely on",
    intro: "Node.js backends, REST APIs and integrations with payments, maps, AI and other services.",
    builds: [
      { title: "REST APIs", text: "Versioned, validated and documented, for your web app, mobile app or partners." },
      { title: "Payments", text: "Stripe and PayPal subscriptions, one-time payments and their webhooks." },
      { title: "AI integrations", text: "OpenAI and Gemini features wired into your product's data." },
      { title: "Third-party services", text: "Maps, search, sign-in providers, location checks and CRMs." },
      { title: "Real-time", text: "Chat and live updates with Socket.IO." },
      { title: "Data jobs", text: "Imports, exports and scheduled scripts, such as CSV and ZIP processing." },
    ],
    approach: [
      { title: "Contract first", text: "The endpoints and their data are agreed before they're built, so the frontend can start too." },
      { title: "Errors that make sense", text: "Every failure returns a clear code and message, and is logged." },
      { title: "Safe with money and data", text: "Payments are confirmed on the server, and secrets never reach the browser." },
    ],
    proof: ["edu-plus-lms", "game-of-silks", "metanoia-fit", "geniuschatbot"],
    proofNote: "Tapesnag's API, which I run, serves an Android app with signed over-the-air updates.",
    faqs: [
      { q: "NestJS or Express?", a: "Both. NestJS suits larger APIs with many modules; Express suits smaller services. I use whichever your project already has." },
      { q: "Can you work with our frontend team?", a: "Yes. The API contract is shared early, so both sides build at the same time." },
      { q: "Which databases?", a: "PostgreSQL, MongoDB, MySQL and SQLite, plus Supabase, Firebase and Redis where they fit." },
    ],
  },
  {
    slug: "fixes-and-upkeep",
    seoTitle: "Developer for bug fixes, new features and app maintenance",
    headline: "Fixes, new features and upkeep for the app you already have",
    intro: "Taking over an existing codebase to fix what's broken, add what's missing and keep it running.",
    builds: [
      { title: "Bug fixes", text: "Critical bugs first, found from the code and the logs, then the rest." },
      { title: "New features", text: "Added in the style of the existing code, not bolted on." },
      { title: "Takeovers", text: "Picking up a project from another developer or agency." },
      { title: "Upgrades and moves", text: "Framework upgrades, and moves such as React to Next.js." },
      { title: "Speed and stability", text: "Slow pages, failing jobs and crashes, found and fixed." },
      { title: "Ongoing upkeep", text: "Updates, small changes and someone to call when something breaks." },
    ],
    approach: [
      { title: "Read before changing", text: "I learn how the code works before touching it, and tell you what I find." },
      { title: "Urgent first", text: "What's hurting users is fixed first; the rest is planned with you." },
      { title: "Nothing breaks on the way", text: "Changes are tested against the features people use today." },
    ],
    proof: ["easi-power-box", "geniuschatbot", "game-of-silks"],
    proofNote: "EASI Power Box moved from React to Next.js without losing a feature.",
    faqs: [
      { q: "Can you work on code someone else wrote?", a: "Yes. Most of my projects started with code already in place." },
      { q: "Do you offer monthly upkeep?", a: "Yes, hourly or monthly, depending on how much needs doing." },
      { q: "What if the code is in bad shape?", a: "I'll say so plainly, and suggest what to fix now and what can wait." },
    ],
  },
];

export function getServicePage(slug: string) {
  const page = SERVICE_PAGES.find((s) => s.slug === slug);
  const service = SERVICES.find((s) => s.slug === slug);
  return page && service ? { ...page, ...service } : undefined;
}
