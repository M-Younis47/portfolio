import Link from "next/link";
import { Beams } from "@/components/Beams";
import { Closing } from "@/components/Closing";
import { Check, Plus, ServiceIcon } from "@/components/Icons";
import { ShotFrame } from "@/components/ShotFrame";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import { EXPERIENCE, FAQS, PRODUCTS, ROUTES, SERVICES, STACK, STEPS } from "@/lib/content";
import { featuredProjects, getProject, moreProjects, PROJECTS, projectTag } from "@/lib/projects";
import { contactHref, SITE } from "@/lib/site";
import "./home.css";

export default function Home() {
  const { tapesnag, apps } = PRODUCTS;
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      {/* Hero */}
      <section className="hero night" aria-labelledby="hero-title">
        <Beams variant="hero" />
        <SiteNav />
        <div className="container hero-body">
          <h1 id="hero-title" className="hero-title">
            Your product, built end to end.
          </h1>
          <p className="hero-text">Full-stack developer. Web apps, MVPs, websites and stores, from API to UI.</p>
          <div className="actions actions-center hero-actions">
            <Link className="btn btn-light" href={contactHref}>
              Start a project
            </Link>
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
        {/* What brings you here? */}
        <section className="day routes-band" aria-labelledby="routes-title">
          <div className="container">
            <h2 id="routes-title" className="routes-title">
              What brings you here?
            </h2>
            <ul className="routes">
              {ROUTES.map((r) => (
                <li key={r.title}>
                  <Link className="route" href={r.href}>
                    <span className="route-title">{r.title}</span>
                    <span className="route-text">{r.text}</span>
                    <span className="route-action">{r.action}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* What I build */}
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
              <Link className="btn btn-line" href={contactHref}>
                Talk about your project
              </Link>
            </div>
            <ul className="services">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link className="svc" href={`/services/${s.slug}/`}>
                    <span className="svc-icon">
                      <ServiceIcon name={s.icon} />
                    </span>
                    <h3 className="svc-title">{s.title}</h3>
                    <p className="svc-text">{s.text}</p>
                    <span className="svc-more">More about this</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Recent work */}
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

        {/* Products I run: my own work, live */}
        <section id="products" className="day day-tint section" aria-labelledby="products-title">
          <div className="container">
            <h2 id="products-title" className="h2">
              Products I run
            </h2>
            <p className="lead">My own products, built and kept running by me, on my own server.</p>
            <div className="products">
              <article className="product" aria-labelledby="product-tapesnag">
                <div className="product-top">
                  <h3 id="product-tapesnag" className="product-name">
                    {tapesnag.name}
                  </h3>
                  <span className="product-live">{tapesnag.since}</span>
                </div>
                <p className="product-summary">{tapesnag.summary}</p>
                <ul className="checks">
                  {tapesnag.points.map((point) => (
                    <li key={point}>
                      <Check />
                      {point}
                    </li>
                  ))}
                </ul>
                <ul className="product-stack" aria-label="Stack">
                  {tapesnag.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                <div className="actions">
                  <a className="btn btn-light" href={tapesnag.url} target="_blank" rel="noopener">
                    Visit {tapesnag.label}
                  </a>
                </div>
              </article>
              <aside className="product-side" aria-labelledby="product-apps">
                <h3 id="product-apps" className="product-side-name">
                  {apps.name}
                </h3>
                <p>{apps.summary}</p>
                <span className="more-meta">{apps.note}</span>
              </aside>
            </div>
          </div>
        </section>

        {/* Experience, short: the full story is on the About page */}
        <section id="experience" className="day section" aria-labelledby="experience-title">
          <div className="container">
            <div className="section-head">
              <div>
                <h2 id="experience-title" className="h2">
                  Experience
                </h2>
                <p className="lead">Three years building production web apps, at a software house and as a freelancer.</p>
              </div>
              <Link className="btn btn-line" href="/about/">
                About me and my skills
              </Link>
            </div>
            <ol className="jobs">
              {EXPERIENCE.map((job) => (
                <li key={job.role + job.when} className="job">
                  <span className="job-when">{job.when}</span>
                  <div>
                    <h3 className="job-role">{job.role}</h3>
                    <p className="job-where">{job.where}</p>
                  </div>
                  {job.projects.length ? (
                    <ul className="job-projects" aria-label="Projects">
                      {job.projects.map((slug) => (
                        <li key={slug}>
                          <Link href={`/work/${slug}/`}>{getProject(slug)!.name}</Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Stack */}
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

        {/* Process */}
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

        {/* Questions */}
        <section className="day section" aria-labelledby="faq-title">
          <div className="container faq">
            <div className="faq-head">
              <h2 id="faq-title" className="h2">
                Questions
              </h2>
              <p className="faq-ask">
                Something else? <Link href={contactHref}>Ask me directly</Link>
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
