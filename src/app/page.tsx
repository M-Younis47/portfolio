import Link from "next/link";
import { Beams } from "@/components/Beams";
import { Closing } from "@/components/Closing";
import { Check, Plus, ServiceIcon } from "@/components/Icons";
import { ShotFrame } from "@/components/ShotFrame";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import { EDUCATION, EXPERIENCE, FAQS, SERVICES, STACK, STEPS } from "@/lib/content";
import { featuredProjects, getProject, moreProjects, PROJECTS, projectTag } from "@/lib/projects";
import { hireHref, linkedInHref, SITE, startProjectHref } from "@/lib/site";
import "./home.css";

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      {/* Hero, from direction I */}
      <section className="hero night" aria-labelledby="hero-title">
        <Beams variant="hero" />
        <SiteNav />
        <div className="container hero-body">
          <h1 id="hero-title" className="hero-title">
            Your product, built end to end.
          </h1>
          <p className="hero-text">Full-stack developer. Web apps, MVPs, websites and stores, from API to UI.</p>
          <div className="actions actions-center hero-actions">
            <a className="btn btn-light" href={startProjectHref}>
              Start a project
            </a>
            <Link className="btn btn-ghost" href="#work">
              See the work
            </Link>
          </div>
          <p className="hero-open">{SITE.availability}</p>
        </div>
        <div className="container names">
          <p className="names-label">Products I&apos;ve built</p>
          <ul className="names-list">
            {PROJECTS.map((p) => (
              <li key={p.slug}>{p.name}</li>
            ))}
          </ul>
        </div>
      </section>

      <main id="main">
        {/* What I build, from direction A */}
        <section id="services" className="day day-tint section" aria-labelledby="services-title">
          <div className="container">
            <div className="section-head">
              <div>
                <h2 id="services-title" className="h2">
                  What I build
                </h2>
                <p className="lead">
                  One developer from the database to the button, so nothing gets lost between a backend team and a frontend
                  team.
                </p>
              </div>
              <a className="btn btn-line" href={startProjectHref}>
                Talk about your project
              </a>
            </div>
            <ul className="services">
              {SERVICES.map((s) => (
                <li key={s.title} className="svc">
                  <span className="svc-icon">
                    <ServiceIcon name={s.icon} />
                  </span>
                  <h3 className="svc-title">{s.title}</h3>
                  <p className="svc-text">{s.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Recent work, from direction B */}
        <section id="work" className="day section" aria-labelledby="work-title">
          <div className="container">
            <div className="section-head">
              <h2 id="work-title" className="h2">
                Recent work
              </h2>
              <p className="section-aside">Products I built at a software house and as a freelancer.</p>
            </div>
            <div className="rows">
              {featuredProjects.map((p, i) => (
                <article key={p.slug} className={`row${i % 2 ? " row-flip" : ""}`} aria-labelledby={`row-${p.slug}`}>
                  <div className="row-panel">
                    <ShotFrame project={p} />
                  </div>
                  <div className="row-text">
                    <span className="tag">{projectTag(p)}</span>
                    <h3 id={`row-${p.slug}`} className="row-title">
                      {p.name}
                    </h3>
                    <p className="row-summary">{p.summary}</p>
                    <ul className="checks">
                      {p.highlights.map((h) => (
                        <li key={h}>
                          <Check />
                          {h}
                        </li>
                      ))}
                    </ul>
                    <Link className="row-link" href={`/work/${p.slug}/`}>
                      How I built {p.name}
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <h3 className="more-title">More projects</h3>
            <ul className="more">
              {moreProjects.map((p) => (
                <li key={p.slug}>
                  <Link className="more-card" href={`/work/${p.slug}/`}>
                    <span className="more-meta">{projectTag(p)}</span>
                    <span className="more-name">{p.name}</span>
                    <span className="more-text">{p.short}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Experience, for employers as well as clients (2026-12-09) */}
        <section id="experience" className="day day-tint section" aria-labelledby="experience-title">
          <div className="container">
            <div className="section-head">
              <div>
                <h2 id="experience-title" className="h2">
                  Experience
                </h2>
                <p className="lead">Three years building production web apps, at a software house and as a freelancer.</p>
              </div>
              <div className="actions">
                {linkedInHref ? (
                  <a className="btn btn-line" href={linkedInHref} target="_blank" rel="noopener">
                    LinkedIn
                  </a>
                ) : null}
                <a className="btn btn-line" href={hireHref}>
                  Hire me full time
                </a>
              </div>
            </div>
            <ol className="jobs">
              {EXPERIENCE.map((job) => (
                <li key={job.role + job.when} className="job">
                  <span className="job-when">{job.when}</span>
                  <div className="job-body">
                    <h3 className="job-role">{job.role}</h3>
                    <p className="job-where">{job.where}</p>
                    <p className="job-text">{job.text}</p>
                  </div>
                  <ul className="job-projects" aria-label="Projects">
                    {job.projects.map((slug) => {
                      const p = getProject(slug)!;
                      return (
                        <li key={slug}>
                          <Link href={`/work/${slug}/`}>{p.name}</Link>
                        </li>
                      );
                    })}
                  </ul>
                </li>
              ))}
              <li className="job">
                <span className="job-when">{EDUCATION.when}</span>
                <div className="job-body">
                  <h3 className="job-role">Education</h3>
                  <p className="job-text">{EDUCATION.text}</p>
                </div>
              </li>
            </ol>
          </div>
        </section>

        {/* Stack, from direction A */}
        <section className="night section" aria-labelledby="stack-title">
          <div className="container">
            <h2 id="stack-title" className="h2">
              The stack I ship with
            </h2>
            <p className="lead">TypeScript across the whole product, so the API and the screen speak the same language.</p>
            <ul className="stack">
              {STACK.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Process, from direction A */}
        <section id="process" className="day day-tint section" aria-labelledby="process-title">
          <div className="container">
            <h2 id="process-title" className="h2">
              How a project runs
            </h2>
            <p className="lead">Clear steps and a staging link from the first week, so you always see where it is.</p>
            <ol className="steps">
              {STEPS.map((s, i) => (
                <li key={s.title} className="step">
                  <span className="step-n">Step {i + 1}</span>
                  <h3 className="step-title">{s.title}</h3>
                  <p className="step-text">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Questions, from direction A, with answers */}
        <section className="day section" aria-labelledby="faq-title">
          <div className="container faq">
            <div className="faq-head">
              <h2 id="faq-title" className="h2">
                Questions
              </h2>
              <p className="faq-ask">
                Something else? <a href={startProjectHref}>Ask me directly</a>
              </p>
            </div>
            <div className="faq-list">
              {FAQS.map((f) => (
                <details key={f.q} className="qa">
                  <summary className="qa-q">
                    {f.q}
                    <span className="qa-plus">
                      <Plus />
                    </span>
                  </summary>
                  <p className="qa-a">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <Closing />
      </main>

      <SiteFooter />
    </>
  );
}
