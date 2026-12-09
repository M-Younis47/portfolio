import Link from "next/link";
import { hireHref, SITE } from "@/lib/site";
import { LogoMark } from "./Logo";

const MENU = [
  // With the leading slash, so they reach the home page's sections from a project page too.
  { label: "Services", href: "/#services" },
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
];

/**
 * The floating menu bar from direction I: the logo on the left, the sections and one button on the right.
 * "Hire me" fits both audiences, clients and employers.
 */
export function SiteNav() {
  return (
    <header className="container nav-wrap">
      <div className="nav">
        <Link className="wordmark" href="/" aria-label={`${SITE.name}, home`}>
          <LogoMark />
          <span aria-hidden>{SITE.name}</span>
        </Link>
        <nav className="menu" aria-label="Main">
          {MENU.map((item) => (
            <Link key={item.href} href={item.href} className="menu-link">
              {item.label}
            </Link>
          ))}
          <a className="btn btn-light btn-sm" href={hireHref}>
            Hire me
          </a>
        </nav>
      </div>
    </header>
  );
}
