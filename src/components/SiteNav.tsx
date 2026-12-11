import Link from "next/link";
import { contactHref, SITE } from "@/lib/site";
import { LogoMark } from "./Logo";

const MENU = [
  // With the leading slash, so they reach the home page's sections from any other page too.
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "Experience", href: "/#experience" },
  { label: "About", href: "/about/" },
];

/**
 * The floating menu bar, fixed to the top of the window: the logo on the left, the sections and one button on the
 * right. "Hire me" fits both audiences, clients and employers.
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
          <Link className="btn btn-accent btn-sm" href={contactHref}>
            Hire me
          </Link>
        </nav>
      </div>
    </header>
  );
}
