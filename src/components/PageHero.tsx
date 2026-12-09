import Link from "next/link";
import { Beams } from "./Beams";
import { SiteNav } from "./SiteNav";

type Props = {
  id: string;
  title: string;
  summary: string;
  tag?: string;
  back?: { href: string; label: string };
  children?: React.ReactNode;
};

/** The night band that opens every page except the home page: the menu bar, then a back link, a tag, the title and one line. */
export function PageHero({ id, title, summary, tag, back, children }: Props) {
  return (
    <section className="page-hero night" aria-labelledby={id}>
      <Beams variant="end" />
      <SiteNav />
      <div className="container page-hero-body">
        {back ? (
          <Link className="back" href={back.href}>
            {back.label}
          </Link>
        ) : null}
        {tag ? <span className="tag tag-night">{tag}</span> : null}
        <h1 id={id} className="page-title">
          {title}
        </h1>
        <p className="page-summary">{summary}</p>
        {children}
      </div>
    </section>
  );
}
