/** Who the site is for and how to reach the owner. Change contact details here only: every page reads them. */
export const SITE = {
  name: "Muhammad Younis",
  fullName: "Muhammad Younis Nazeer",
  role: "Full-stack developer",
  url: "https://portfolio.thedevdesk.si",
  description:
    "Full-stack developer building web apps, MVPs, websites and online stores end to end, in Next.js and Node.js. Open to freelance projects and full-time remote roles.",
  /** Who the site speaks to: clients and employers (the owner's call, 2026-12-09). */
  availability: "Open to freelance projects and full-time remote roles.",
  /** OWNER TO-DO: create this inbox, or change it to the address clients should write to. */
  email: "hello@thedevdesk.si",
  /** Pakistan, remote. Shown in the footer and the FAQ. */
  location: "Pakistan, working remotely",
  /** The owner's Android apps, on the sister site. */
  appsSite: "https://thedevdesk.si",
  /** Links with an empty href are not shown. */
  profiles: [
    { label: "GitHub", href: "https://github.com/M-Younis47" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/muhammad-younis-nazeer/" },
  ],
} as const;

/** A prefilled email to start a project. */
export const startProjectHref = `mailto:${SITE.email}?subject=${encodeURIComponent("A new project")}&body=${encodeURIComponent(
  "Hi Younis,\n\nWhat I'm building:\n\nWhen I need it:\n\nAnything else:\n",
)}`;

export const emailHref = `mailto:${SITE.email}`;

/** A plain hello, for employers and anyone not starting a project. */
export const hireHref = `mailto:${SITE.email}?subject=${encodeURIComponent("Hello Younis")}`;

const profiles: readonly { label: string; href: string }[] = SITE.profiles;

export const profileLinks = profiles.filter((p) => p.href !== "");

export const linkedInHref = profiles.find((p) => p.label === "LinkedIn")?.href ?? "";
