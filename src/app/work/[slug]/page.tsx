import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Beams } from "@/components/Beams";
import { Closing } from "@/components/Closing";
import { Check } from "@/components/Icons";
import { ShotFrame } from "@/components/ShotFrame";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import { getProject, PROJECTS } from "@/lib/projects";
import "./work.css";

// Every project page is written out at build time; any other /work/ path is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.name,
    description: `${project.summary} ${project.role}, ${project.time}.`,
    alternates: { canonical: `/work/${project.slug}/` },
  };
}

/** A project page: what it is, what the client needed, what I built, the stack, then the next project. */
export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = PROJECTS.indexOf(project);
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <section className="work-hero night" aria-labelledby="work-title">
        <Beams variant="end" />
        <SiteNav />
        <div className="container work-hero-body">
          <Link className="back" href="/#work">
            All work
          </Link>
          <span className="tag tag-night">{project.kind}</span>
          <h1 id="work-title" className="work-title">
            {project.name}
          </h1>
          <p className="work-summary">{project.summary}</p>
          <dl className="facts">
            <div>
              <dt>Role</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>Time</dt>
              <dd>{project.time}</dd>
            </div>
            <div>
              <dt>Where</dt>
              <dd>{project.where}</dd>
            </div>
          </dl>
        </div>
      </section>

      <main id="main">
        <section className="day work-shot" aria-label={`${project.name} screenshot`}>
          <div className="container">
            <ShotFrame project={project} priority />
          </div>
        </section>

        <section className="day section work-body" aria-labelledby="brief-title">
          <div className="container work-cols">
            <div className="work-main">
              <h2 id="brief-title" className="work-h2">
                The brief
              </h2>
              <p className="work-brief">{project.brief}</p>

              <h2 className="work-h2 work-h2-gap">What I built</h2>
              <ul className="checks work-built">
                {project.built.map((b) => (
                  <li key={b}>
                    <Check />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
            <aside className="work-side" aria-labelledby="stack-title">
              <h2 id="stack-title" className="work-side-title">
                Stack
              </h2>
              <ul className="chips">
                {project.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </aside>
          </div>

          {project.shots.length > 1 ? (
            <div className="container work-more-shots">
              {project.shots.slice(1).map((_, i) => (
                <ShotFrame key={i} project={project} index={i + 1} />
              ))}
            </div>
          ) : null}
        </section>

        <section className="day day-tint next" aria-label="Next project">
          <div className="container">
            <Link className="next-card" href={`/work/${next.slug}/`}>
              <span className="next-label">Next project</span>
              <span className="next-name">{next.name}</span>
              <span className="next-text">{next.short}</span>
            </Link>
          </div>
        </section>

        <Closing />
      </main>

      <SiteFooter />
    </>
  );
}
