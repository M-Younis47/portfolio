import Link from "next/link";
import { featuredProjects } from "@/lib/projects";
import { emailHref, profileLinks, SITE } from "@/lib/site";

const SERVICE_LINKS = ["Web apps and SaaS", "MVPs", "Websites", "Online stores"];

/** The footer from direction A: who, then work, services and contact in columns. */
export function SiteFooter() {
  return (
    <footer className="foot">
      <div className="container foot-grid">
        <div className="foot-about">
          <span className="foot-name">{SITE.name}</span>
          <p>Full-stack developer in Pakistan, working remotely. {SITE.availability}</p>
        </div>
        <nav className="foot-col" aria-label="Work">
          <span className="foot-head">Work</span>
          {featuredProjects.map((p) => (
            <Link key={p.slug} href={`/work/${p.slug}/`}>
              {p.name}
            </Link>
          ))}
        </nav>
        <nav className="foot-col" aria-label="Services">
          <span className="foot-head">Services</span>
          {SERVICE_LINKS.map((label) => (
            <Link key={label} href="/#services">
              {label}
            </Link>
          ))}
        </nav>
        <nav className="foot-col" aria-label="Contact">
          <span className="foot-head">Contact</span>
          <a href={emailHref}>Email</a>
          {profileLinks.map((p) => (
            <a key={p.label} href={p.href} target="_blank" rel="noopener">
              {p.label}
            </a>
          ))}
          <a href={SITE.appsSite} target="_blank" rel="noopener">
            My Android apps
          </a>
        </nav>
      </div>
      <div className="container foot-legal">
        <span>© 2026 {SITE.fullName}</span>
        <span>portfolio.thedevdesk.si</span>
      </div>
    </footer>
  );
}
