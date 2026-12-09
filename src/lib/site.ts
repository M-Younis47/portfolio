/** Who the site is for and how to reach me. Change contact details here only: every page reads them. */
export const SITE = {
  name: "Muhammad Younis",
  fullName: "Muhammad Younis Nazeer",
  role: "Full-stack developer",
  url: "https://portfolio.thedevdesk.si",
  description:
    "Full-stack developer building web apps, MVPs, websites and online stores end to end, in Next.js and Node.js. Open to freelance projects and full-time remote roles.",
  /** Who the site speaks to: clients and employers. */
  availability: "Open to freelance projects and full-time remote roles.",
  email: "hello@thedevdesk.si",
  /** Pakistan, remote. Shown in the footer and the FAQ. */
  location: "Pakistan, working remotely",
  /** My Android apps, on the sister site. */
  appsSite: "https://thedevdesk.si",
  /** Links with an empty href are not shown. */
  profiles: [
    { label: "GitHub", href: "https://github.com/M-Younis47" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/muhammad-younis-nazeer/" },
  ],
} as const;

/** The contact form. Every "Start a project" button leads here. */
export const contactHref = "/contact/";

/** The contact form with "A full-time or contract role" already picked, for employers. */
export const hireHref = "/contact/?for=role";

export const emailHref = `mailto:${SITE.email}`;

const profiles: readonly { label: string; href: string }[] = SITE.profiles;

export const profileLinks = profiles.filter((p) => p.href !== "");

export const linkedInHref = profiles.find((p) => p.label === "LinkedIn")?.href ?? "";
