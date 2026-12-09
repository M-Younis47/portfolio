/**
 * The client projects shown on the site. Every fact comes from the work itself: no invented metrics, quotes or results.
 */

export type Tint = "blue" | "green" | "orange" | "yellow" | "violet" | "teal" | "rose";

export type Project = {
  slug: string;
  /** The display name. */
  name: string;
  /** The client's industry. */
  kind: string;
  role: "Full stack" | "Backend" | "Frontend" | "Full stack, solo";
  time: string;
  where: "Freelance" | "At Dixeam";
  /** One line, for cards and lists. */
  short: string;
  /** One or two sentences: what the product is. */
  summary: string;
  /** Three points for the home page row. */
  highlights: [string, string, string];
  /** The project page: what the client needed. */
  brief: string;
  /** The project page: everything I built. */
  built: string[];
  stack: string[];
  tint: Tint;
  /** Screenshots under public/work/<slug>/. Empty until they're captured; a framed stand-in shows meanwhile. */
  shots: { src: string; alt: string }[];
};

export const PROJECTS: Project[] = [
  {
    slug: "game-of-silks",
    name: "Game of Silks",
    kind: "Fantasy sports",
    role: "Full stack",
    time: "10 months",
    where: "Freelance",
    short: "Fantasy horse-racing contests, payouts and location checks.",
    summary: "A fantasy horse-racing platform with a player app, an admin dashboard and a NestJS backend.",
    highlights: [
      "Five contest types, on the player and admin sides",
      "Results, payouts and contest cancellation",
      "Radar geolocation with VPN detection",
    ],
    brief:
      "Game of Silks (StableStakes) runs fantasy contests on real thoroughbred races. It needed new contest types on both the player and admin sides, money that settles correctly after every race, and play limited to the places where it's allowed.",
    built: [
      "PvP and Pick'em contest lineups, plus the admin scripts that generate matchups",
      "Predictions and Survivor contests with lineups, on the player and admin sides",
      "Free-to-play contests end to end: admin contest management, all player logic and a separate signup and login flow",
      "Results, payouts and contest cancellation, and scratch (SCR) processing scripts",
      "Python data scripts rewritten in Node.js and TypeScript inside the backend",
      "Radar geolocation for play eligibility, with VPN and proxy detection and location logs that can be audited",
    ],
    stack: ["Next.js 14", "TypeScript", "NestJS", "MongoDB", "Firebase Cloud Functions", "Radar"],
    tint: "blue",
    shots: [],
  },
  {
    slug: "geniuschatbot",
    name: "GeniusChatbot",
    kind: "AI customer support",
    role: "Full stack",
    time: "4 months",
    where: "Freelance",
    short: "GPT first replies and PayPal billing on WhatsApp support.",
    summary: "A WhatsApp customer-support SaaS, extended with AI and billing.",
    highlights: [
      "GPT replies as the first answer to customers",
      "PayPal subscriptions and one-time payments",
      "Account recovery and a reworked onboarding",
    ],
    brief:
      "GeniusChatbot is a customer-support platform that runs on WhatsApp. The product was already live; it needed AI to answer customers first, billing that runs itself, and a steadier signup.",
    built: [
      "GPT-powered automated replies as the first response to incoming messages",
      "PayPal subscriptions and one-time payments, with plan management and billing flows",
      "User profiles, account settings, account recovery and subscription controls",
      "A reworked signup and onboarding, and fixes for critical frontend and backend bugs",
    ],
    stack: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Sequelize", "Socket.IO", "OpenAI", "PayPal"],
    tint: "green",
    shots: [],
  },
  {
    slug: "lukaki",
    name: "Lukaki",
    kind: "E-commerce",
    role: "Full stack",
    time: "6 months",
    where: "At Dixeam",
    short: "A storefront and admin dashboard, with Stripe checkout and Algolia search.",
    summary: "An online store, from the product page to the order history, and the admin dashboard that runs it.",
    highlights: ["Catalog, cart and Stripe checkout", "An admin dashboard for products, orders and users", "Live updates and Algolia search"],
    brief:
      "Lukaki is an online store. I built everything a shopper sees, the admin dashboard the team runs it from, and the APIs behind them.",
    built: [
      "The storefront: catalog, product pages, cart, checkout and order history, with Stripe payments",
      "The admin dashboard for product management, order tracking and user management",
      "Customer accounts and sign-in, the Lukaki Prime section and the upcoming-release pages",
      "Real-time updates with Socket.IO and instant product search with Algolia InstantSearch",
      "The APIs for accounts, orders and payments, in Node.js, Express and MongoDB",
    ],
    stack: ["Next.js", "React", "TypeScript", "Redux Toolkit", "Tailwind CSS", "Shadcn", "Express", "MongoDB", "Stripe", "Socket.IO", "Algolia"],
    tint: "orange",
    shots: [],
  },
  {
    slug: "easi-power-box",
    name: "EASI Power Box",
    kind: "Energy",
    role: "Frontend",
    time: "3 months",
    where: "At Dixeam",
    short: "Electrical load planning, moved from React to Next.js.",
    summary: "An electrical load-planning app, moved from React to Next.js without losing a feature.",
    highlights: [
      "Routing, layouts and pages rebuilt in Next.js",
      "State moved to Redux Toolkit, with persistence",
      "Auth0, Google Maps and amCharts kept working",
    ],
    brief:
      "EASI Power Box helps plan electrical loads. The app was written in plain React and had to move to Next.js while everything users relied on kept working.",
    built: [
      "Moved the React app to Next.js, restructuring its routing, layouts and pages",
      "Moved state to Redux Toolkit with persistence",
      "Rebuilt the interface components with Tailwind CSS and Shadcn",
      "Kept Auth0 sign-in, the Google Maps views and the amCharts load charts working through the move",
    ],
    stack: ["Next.js", "React", "Redux Toolkit", "Tailwind CSS", "Shadcn", "Google Maps API", "amCharts", "Auth0"],
    tint: "yellow",
    shots: [],
  },
  {
    slug: "edu-plus-lms",
    name: "Edu+ LMS",
    kind: "Ed-tech",
    role: "Backend",
    time: "7 months",
    where: "At Dixeam",
    short: "A learning backend with Stripe and three OpenAI study chatbots.",
    summary: "The whole backend of a learning platform: courses, users, enrollments and payments.",
    highlights: ["Three OpenAI study chatbots", "Stripe subscriptions and course purchases", "Versioned APIs with CSV and ZIP import"],
    brief: "Edu+ is a learning management system enhanced with AI. I built and maintained its entire backend.",
    built: [
      "The whole backend: courses, users, enrollments and transactions",
      "Stripe subscriptions and course purchases, with secure transaction handling",
      "Three OpenAI chatbots: study help, student interaction and content guidance",
      "Versioned REST APIs with request validation, plus bulk CSV and ZIP import and export",
    ],
    stack: ["Node.js", "Express", "MongoDB", "Mongoose", "Stripe", "OpenAI"],
    tint: "violet",
    shots: [],
  },
  {
    slug: "metanoia-fit",
    name: "Metanoia.fit",
    kind: "Fitness",
    role: "Backend",
    time: "2 months",
    where: "At Dixeam",
    short: "Trainers and clients, with live chat and Stripe.",
    summary: "A platform that connects clients with personal trainers.",
    highlights: ["Admin, trainer and client roles", "Live chat between trainers and clients", "Stripe payments and zip-code search"],
    brief: "Metanoia.fit connects clients with personal trainers. I built its backend.",
    built: [
      "The backend, with separate admin, trainer and client roles",
      "Real-time chat between trainers and clients, with Socket.IO",
      "Stripe payments and trainer search by zip code",
      "The PostgreSQL schema, with Sequelize migrations and seeders",
    ],
    stack: ["Node.js", "Express", "PostgreSQL", "Sequelize", "Socket.IO", "Stripe"],
    tint: "teal",
    shots: [],
  },
  {
    slug: "svgcreators",
    name: "SVGCreators",
    kind: "Design tools",
    role: "Full stack, solo",
    time: "1 month",
    where: "At Dixeam",
    short: "Image to SVG converter, built solo.",
    summary: "A two-page web app that turns raster images into SVG files.",
    highlights: ["Upload, preview and download in React", "Conversion running in Express", "Built on an open-source converter"],
    brief:
      "SVGCreators turns PNG and JPG images into SVG files. It was built on an open-source image-to-SVG project, adapted to the client's needs.",
    built: [
      "Adapted and customised the open-source converter to the client's requirements",
      "The React interface for upload, preview and download",
      "The Express backend that runs the conversion",
      "All of it on my own, end to end",
    ],
    stack: ["React", "Node.js", "Express", "Sharp", "Potrace", "SVGO"],
    tint: "rose",
    shots: [],
  },
];

/** The four shown as wide rows on the home page, in this order. */
export const FEATURED = ["game-of-silks", "geniuschatbot", "lukaki", "easi-power-box"];

export const featuredProjects = FEATURED.map((slug) => PROJECTS.find((p) => p.slug === slug)!);
export const moreProjects = PROJECTS.filter((p) => !FEATURED.includes(p.slug));

export function getProject(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}

export function projectTag(p: Project) {
  return `${p.kind}, ${p.role.toLowerCase()}, ${p.time}`;
}
