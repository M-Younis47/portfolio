import Link from "next/link";
import { SERVICES } from "@/lib/content";
import { featuredProjects } from "@/lib/projects";
import { contactHref, emailHref, profileLinks, SITE } from "@/lib/site";

/** The footer: who, then work, services and contact in columns. */
export function SiteFooter() {
  return (
    <footer className="foot">
      <div className="container foot-grid">
        <div className="foot-about">
          <span className="foot-name">{SITE.name}</span>
          <p>Full-stack developer in Pakistan, working remotely. {SITE.availability}</p>
          <Link className="foot-more" href="/about/">
            About me
          </Link>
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
          {SERVICES.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}/`}>
              {s.short}
            </Link>
          ))}
        </nav>
        <nav className="foot-col" aria-label="Contact">
          <span className="foot-head">Contact</span>
          <Link href={contactHref}>Start a project</Link>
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
