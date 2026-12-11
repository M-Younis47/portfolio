import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Closing } from "@/components/Closing";
import { PageHero } from "@/components/PageHero";
import { ProjectFrame } from "@/components/ProjectFrame";
import { SiteFooter } from "@/components/SiteFooter";
import { SystemDiagram } from "@/components/SystemDiagram";
import { getProject, PROJECTS } from "@/lib/projects";
import { SYSTEMS } from "@/lib/systems";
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
    description: `${project.summary} ${project.role}, ${project.where.toLowerCase()}.`,
    alternates: { canonical: `/work/${project.slug}/` },
  };
}

const pad = (n: number) => String(n).padStart(2, "0");

/** A project page: what it is, the live site or its system, the brief, what I built, the stack, then the next one. */
export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = PROJECTS.indexOf(project);
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  const hasShot = project.shots.length > 0;

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <PageHero
        id="work-title"
        className="work-hero"
        title={project.name}
        summary={project.summary}
        tag={`${pad(index + 1)} of ${pad(PROJECTS.length)}`}
        back={{ href: "/#work", label: "Work" }}
      >
        <dl className="facts">
          <div>
            <dt>Role</dt>
            <dd>{project.role}</dd>
          </div>
          <div>
            <dt>Where</dt>
            <dd>{project.where}</dd>
          </div>
          <div>
            <dt>Industry</dt>
            <dd>{project.kind}</dd>
          </div>
        </dl>
        <div className="actions work-actions">
          {project.site ? (
            <a className="btn btn-accent" href={project.site.href} target="_blank" rel="noopener">
              Visit {project.site.label} <span aria-hidden>↗</span>
            </a>
          ) : null}
          <Link className="btn btn-ghost" href="/#work">
            All projects
          </Link>
        </div>
      </PageHero>

      <main id="main">
        <div className="day work-shot">
          <div className="container">
            <ProjectFrame project={project} priority large />
            {project.site && hasShot ? <p className="work-cap">{project.site.note}</p> : null}
          </div>
        </div>

        <section className="day section work-brief-band" aria-labelledby="brief-title">
          <div className="container work-two reveal">
            <h2 id="brief-title" className="kicker">
              The brief
            </h2>
            <p className="work-brief">{project.brief}</p>
          </div>
        </section>

        <section className="day section work-built-band" aria-labelledby="built-title">
          <div className="container work-two">
            <h2 id="built-title" className="kicker">
              What I built
            </h2>
            <ol className="built reveal">
              {project.built.map((b, i) => (
                <li key={b}>
                  <span className="built-n">{pad(i + 1)}</span>
                  <span>{b}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Without a screenshot, the diagram is already the frame above; some projects have no diagram at all. */}
        {hasShot && SYSTEMS[project.slug] ? (
          <section className="night section" aria-labelledby="sys-title">
            <div className="container">
              <p className="kicker">Under the hood</p>
              <h2 id="sys-title" className="h2">
                How it fits <em className="serif">together.</em>
              </h2>
              <div className="work-sys reveal">
                <SystemDiagram project={project} />
              </div>
            </div>
          </section>
        ) : null}

        <section className="day section" aria-labelledby="stack-title">
          <div className="container work-two reveal">
            <h2 id="stack-title" className="kicker">
              Stack
            </h2>
            <ul className="chips work-chips">
              {project.stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="night next-band" aria-label="Next project">
          <div className="container">
            <Link className="next" href={`/work/${next.slug}/`}>
              <span>
                <span className="next-label">
                  Next project, {pad(PROJECTS.indexOf(next) + 1)} of {pad(PROJECTS.length)}
                </span>
                <span className="next-name">{next.name}</span>
              </span>
              <span className="next-go" aria-hidden>
                →
              </span>
            </Link>
          </div>
        </section>

        <Closing />
      </main>

      <SiteFooter />
    </>
  );
}
