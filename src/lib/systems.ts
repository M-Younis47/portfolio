/**
 * Each project's system, drawn as a diagram: in place of a screenshot when the project has none, and on the project
 * page under "How it fits together". Read from each project's real code (dependencies and structure). Only the parts
 * I worked on and what they talk to; never a part that isn't in the code.
 */

export type SystemNode = { name: string; tech: string };
export type System = {
  /** Column titles, when the defaults (Screens, Server, Data and services) don't fit. */
  labels?: [string, string, string];
  screens: SystemNode[];
  server: SystemNode[];
  services: SystemNode[];
};

export const SYSTEMS: Record<string, System> = {
  "game-of-silks": {
    screens: [
      { name: "Player app", tech: "Next.js 14, Chakra UI" },
      { name: "Admin dashboard", tech: "Next.js 14" },
    ],
    server: [
      { name: "Contest API", tech: "NestJS, TypeScript" },
      { name: "Results and payouts", tech: "Scheduled scripts" },
    ],
    services: [
      { name: "Database", tech: "MongoDB" },
      { name: "Cloud functions", tech: "Firebase" },
      { name: "Location checks", tech: "Radar" },
    ],
  },
  geniuschatbot: {
    screens: [{ name: "Support dashboard", tech: "React, TypeScript" }],
    server: [
      { name: "API", tech: "Express, Node.js" },
      { name: "Live inbox", tech: "Socket.IO" },
    ],
    services: [
      { name: "WhatsApp", tech: "Baileys" },
      { name: "AI replies", tech: "OpenAI" },
      { name: "Billing", tech: "PayPal" },
      { name: "Database", tech: "PostgreSQL" },
    ],
  },
  lukaki: {
    screens: [
      { name: "Storefront", tech: "Next.js, Redux, Tailwind" },
      { name: "Admin dashboard", tech: "Next.js" },
    ],
    server: [
      { name: "Customer API", tech: "Express, Node.js" },
      { name: "Live updates", tech: "Socket.IO" },
    ],
    services: [
      { name: "Database", tech: "MongoDB" },
      { name: "Payments", tech: "Stripe" },
      { name: "Search", tech: "Algolia" },
    ],
  },
  "easi-power-box": {
    labels: ["Screens", "Inside the app", "Services"],
    screens: [{ name: "Load planner", tech: "Next.js, Redux Toolkit" }],
    server: [
      { name: "Sign-in", tech: "Auth0" },
      { name: "State", tech: "Redux Persist" },
    ],
    services: [
      { name: "Maps", tech: "Google Maps" },
      { name: "Load charts", tech: "amCharts" },
    ],
  },
  "edu-plus-lms": {
    screens: [{ name: "Learning app", tech: "Courses and enrollments" }],
    server: [
      { name: "REST API", tech: "Express, versioned" },
      { name: "Import and export", tech: "CSV and ZIP" },
    ],
    services: [
      { name: "Database", tech: "MongoDB" },
      { name: "Payments", tech: "Stripe" },
      { name: "Study chatbots", tech: "OpenAI" },
    ],
  },
  "metanoia-fit": {
    screens: [{ name: "Client, trainer and admin apps", tech: "Three roles" }],
    server: [
      { name: "API", tech: "Express, Node.js" },
      { name: "Chat", tech: "Socket.IO" },
    ],
    services: [
      { name: "Database", tech: "PostgreSQL" },
      { name: "Payments", tech: "Stripe" },
      { name: "Trainer search", tech: "Zip codes" },
    ],
  },
  svgcreators: {
    labels: ["Screens", "Server", "Processing"],
    screens: [{ name: "Converter", tech: "React: upload, preview, download" }],
    server: [{ name: "Conversion server", tech: "Express, Node.js" }],
    services: [
      { name: "Prepare the image", tech: "Sharp" },
      { name: "Trace the shapes", tech: "Potrace" },
      { name: "Shrink the SVG", tech: "SVGO" },
    ],
  },
};
