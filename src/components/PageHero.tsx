import Link from "next/link";
import { SiteNav } from "./SiteNav";

type Props = {
  id: string;
  title: string;
  summary: string;
  tag?: string;
  back?: { href: string; label: string };
  /** Extra classes on the band, such as room at the bottom for a frame that overlaps it. */
  className?: string;
  children?: React.ReactNode;
};

/**
 * The charcoal band that opens every page except the home page: the menu bar, then a back link and a tag, the title,
 * one line, and whatever the page adds below.
 */
export function PageHero({ id, title, summary, tag, back, className, children }: Props) {
  return (
    <section className={`page-hero night${className ? ` ${className}` : ""}`} aria-labelledby={id}>
      <span className="glow glow-hero" aria-hidden />
      <SiteNav />
      <div className="container page-hero-body">
        {back || tag ? (
          <p className="crumb">
            {back ? (
              <Link className="back" href={back.href}>
                {back.label}
              </Link>
            ) : null}
            {back && tag ? <span aria-hidden>/</span> : null}
            {tag ? <span className="crumb-tag">{tag}</span> : null}
          </p>
        ) : null}
        <h1 id={id} className="page-title">
          {title}
        </h1>
        <p className="page-summary">{summary}</p>
        {children}
      </div>
    </section>
  );
}
