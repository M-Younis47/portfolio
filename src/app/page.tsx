import Link from "next/link";
import Image from "next/image";
import { Closing } from "@/components/Closing";
import { Plus } from "@/components/Icons";
import { ProjectFrame } from "@/components/ProjectFrame";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import { EDUCATION, EXPERIENCE, FAQS, PRODUCTS, ROUTES, SERVICES, STACK, STEPS } from "@/lib/content";
import { featuredProjects, moreProjects, PROJECTS } from "@/lib/projects";
import { contactHref, SITE } from "@/lib/site";
import "./home.css";

/** The headline, line by line. Its words fade in one after another; the last one is set in the serif. */
const HEADLINE = [
  ["From", "the"],
  ["database", "to"],
  ["the", "button."],
];

/** Who each "What brings you here?" door is for, in the order of ROUTES. */
const AUDIENCES = ["Clients", "Teams", "Employers"];

/** The layers one request passes through in the hero, top to bottom. */
const LAYERS = [
  { name: "Screens", tech: "Next.js · React · Tailwind" },
  { name: "API", tech: "NestJS · Express" },
  { name: "Data", tech: "PostgreSQL · MongoDB" },
  { name: "Services", tech: "Stripe · OpenAI · Socket.IO" },
];

/** The stack, as two rows that scroll in opposite directions. These are picked out in orange. */
const HOT = new Set(["TypeScript", "Node.js", "Stripe", "OpenAI"]);
const STACK_ROWS = [STACK.slice(0, 9), STACK.slice(9)];

const COUNTS = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Months since January of year 0, from "YYYY-MM". */
function monthIndex(ym: string) {
  const [y, m] = ym.split("-").map(Number);
  return y * 12 + (m - 1);
}

/** The experience timeline: each job as a bar, placed by its months, from the first job to the month of the build. */
function timeline() {
  const now = new Date();
  const end = now.getFullYear() * 12 + now.getMonth() + 1;
  const start = Math.min(...EXPERIENCE.map((j) => monthIndex(j.from)));
  const span = end - start;
  const pct = (m: number) => `${(((m - start) / span) * 100).toFixed(2)}%`;
  const bars = EXPERIENCE.map((j, i) => {
    const from = monthIndex(j.from);
    const to = j.to ? monthIndex(j.to) + 1 : end;
    return { label: j.bar, left: pct(from), width: `${(((to - from) / span) * 100 - 0.4).toFixed(2)}%`, kind: ["now", "mid", "first"][i] ?? "mid" };
  });
  const years = [];
  for (let y = Math.floor(start / 12) + 1; y * 12 < end; y++) years.push({ year: y, left: pct(y * 12) });
  const startLabel = `${MONTHS[start % 12]} ${Math.floor(start / 12)}`;
  return { bars, years, startLabel };
}

export default function Home() {
  const { tapesnag, apps } = PRODUCTS;
  const { bars, years, startLabel } = timeline();
  const names = PROJECTS.map((p) => p.name);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      {/* Hero */}
      <section className="hero night" aria-labelledby="hero-title">
        <span className="glow glow-hero" aria-hidden />
        <SiteNav />
        <div className="container hero-grid">
          <div>
            <p className="eyebrow hero-eyebrow">
              <span className="dot" aria-hidden />
              {SITE.availability}
            </p>
            <h1 id="hero-title" className="hero-title">
              {HEADLINE.map((line, l) => (
                <span key={l} className="line">
                  {line.map((word, w) => {
                    const i = HEADLINE.slice(0, l).flat().length + w;
                    const last = l === HEADLINE.length - 1 && w === line.length - 1;
                    return (
                      <span key={word}>
                        {w > 0 ? " " : null}
                        <span className="word" style={{ "--i": i } as React.CSSProperties}>
                          {last ? <em className="serif">{word}</em> : word}
                        </span>
                      </span>
                    );
                  })}
                </span>
              ))}
            </h1>
            <p className="hero-text">
              <strong>Your product, built end to end.</strong> I&apos;m a full-stack developer building web apps, MVPs,
              websites and stores in TypeScript, from the API to the screen people use.
            </p>
            <div className="actions hero-actions">
              <Link className="btn btn-accent" href={contactHref}>
                Start a project <span className="arr" aria-hidden>→</span>
              </Link>
              <Link className="btn btn-ghost" href="#work">
                See the work
              </Link>
            </div>
          </div>

          <div className="slice" role="img" aria-label="One request travelling through every layer of a product, and back">
            <div className="slice-head" aria-hidden>
              <span>One developer, every layer</span>
              <span className="dir">
                <span className="dir-down">request ↓</span>
                <span className="dir-up">response ↑</span>
              </span>
            </div>
            <span className="slice-track" aria-hidden>
              <span className="packet" />
            </span>
            {LAYERS.map((l, i) => (
              <div key={l.name} className={`layer layer-${i + 1}`} aria-hidden>
                <b>{l.name}</b>
                <span>{l.tech}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="marquee" aria-label="Products I've built">
          <ul className="visually-hidden">
            {names.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
          <div className="marquee-track" aria-hidden>
            {[0, 1].map((copy) => (
              <div key={copy} className="marquee-set">
                {names.map((n, i) => (
                  <span key={n} className="marquee-item">
                    <span className={i % 2 ? "outline" : undefined}>{n}</span>
                    <i className="star" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <main id="main">
        {/* What brings you here? One door per kind of visitor */}
        <section className="day doors-band" aria-labelledby="doors-title">
          <h2 id="doors-title" className="visually-hidden">
            What brings you here?
          </h2>
          <div className="container">
            <ul className="doors">
              {ROUTES.map((r, i) => (
                <li key={r.title}>
                  <Link className="door" href={r.href}>
                    <span className="mono">
                      {String(i + 1).padStart(2, "0")} / {AUDIENCES[i]}
                    </span>
                    <span className="door-title">{r.title}</span>
                    <span className="door-text">{r.text}</span>
                    <span className="door-action">
                      {r.action} <span className="arr" aria-hidden>→</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Work */}
        <section id="work" className="day section" aria-labelledby="work-title">
          <div className="container">
            <div className="section-head">
              <div>
                <p className="kicker">Selected work</p>
                <h2 id="work-title" className="h2">
                  Products I&apos;ve <em className="serif">worked on.</em>
                </h2>
              </div>
              <p className="lead">
                {COUNTS[PROJECTS.length] ?? PROJECTS.length} products, built at a software house and as a freelancer.
              </p>
            </div>

            {featuredProjects.map((p, i) => (
              <article key={p.slug} className={`proj reveal${i % 2 ? " proj-flip" : ""}`} aria-labelledby={`proj-${p.slug}`}>
                <div className="proj-text">
                  <div className="proj-index">
                    <span className="proj-n">{String(PROJECTS.indexOf(p) + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 id={`proj-${p.slug}`} className="proj-name">
                    {p.name}
                  </h3>
                  <p className="proj-meta mono">
                    <span>{p.kind}</span>
                    <span>{p.role}</span>
                  </p>
                  <p className="proj-summary">{p.summary}</p>
                  <ul className="checks">
                    {p.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  <ul className="chips">
                    {p.stack.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                  <div className="proj-links">
                    <Link className="proj-link" href={`/work/${p.slug}/`}>
                      How I built it <span aria-hidden>→</span>
                    </Link>
                    {p.site ? (
                      <a className="proj-site" href={p.site.href} target="_blank" rel="noopener">
                        {p.site.label} <span aria-hidden>↗</span>
                      </a>
                    ) : null}
                  </div>
                </div>
                <div className="proj-panel">
                  <ProjectFrame project={p} />
                  {p.site && p.shots.length ? <p className="cap">{p.site.note}</p> : null}
                </div>
              </article>
            ))}

            <ul className="more more-home">
              {moreProjects.map((p) => (
                <li key={p.slug}>
                  <Link className="more-card reveal" href={`/work/${p.slug}/`}>
                    <span className="more-meta">{String(PROJECTS.indexOf(p) + 1).padStart(2, "0")}</span>
                    <span className="more-name">{p.name}</span>
                    <span className="more-meta">
                      {p.kind} / {p.role}
                    </span>
                    <span className="more-text">{p.short}</span>
                    <span className="more-go">How I built it →</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* What I build */}
        <section id="services" className="night section" aria-labelledby="services-title">
          <div className="container">
            <div className="section-head">
              <div>
                <p className="kicker">Services</p>
                <h2 id="services-title" className="h2">
                  What I <em className="serif">build.</em>
                </h2>
              </div>
              <p className="lead">
                One developer from the database to the button, so nothing gets lost between a backend team and a frontend
                team.
              </p>
            </div>
            <ul className="svcs">
              {SERVICES.map((s, i) => (
                <li key={s.slug}>
                  <Link className="svc" href={`/services/${s.slug}/`}>
                    <span className="svc-n">{String(i + 1).padStart(2, "0")}</span>
                    <span className="svc-title">{s.title}</span>
                    <span className="svc-text">{s.text}</span>
                    <span className="svc-go" aria-hidden>
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Products I run: my own work, live */}
        <section id="products" className="day day-tint section" aria-labelledby="products-title">
          <div className="container prod">
            <div className="reveal">
              <p className="kicker">Products I run</p>
              <h2 id="products-title" className="h2 prod-title">
                {tapesnag.name}
              </h2>
              <p className="live">
                <span className="dot" aria-hidden />
                {tapesnag.since}
              </p>
              <p className="prod-summary">{tapesnag.summary}</p>
              <ul className="checks">
                {tapesnag.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <ul className="chips" aria-label="Stack">
                {tapesnag.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <div className="actions prod-actions">
                <a className="btn btn-ink" href={tapesnag.url} target="_blank" rel="noopener">
                  Visit {tapesnag.label} <span className="arr" aria-hidden>↗</span>
                </a>
              </div>
              <p className="apps">
                <strong>
                  {apps.name}, {apps.note.charAt(0).toLowerCase() + apps.note.slice(1)}.
                </strong>{" "}
                {apps.summary}
              </p>
            </div>
            <div className="prod-panel reveal">
              <figure className="frame">
                <div className="fbar" aria-hidden>
                  <i />
                  <i />
                  <i />
                  <span className="furl">{tapesnag.label}</span>
                </div>
                <div className="vp vp-tall">
                  <Image src="/products/tapesnag.jpg" alt="The tapesnag.com home page" width={1200} height={2500} />
                  <span className="vp-hint">Hover to scroll</span>
                </div>
              </figure>
            </div>
          </div>
        </section>

        {/* Experience, short: the full story is on the About page */}
        <section id="experience" className="day section" aria-labelledby="experience-title">
          <div className="container">
            <div className="section-head">
              <div>
                <p className="kicker">Experience</p>
                <h2 id="experience-title" className="h2">
                  Three years <em className="serif">in production.</em>
                </h2>
              </div>
              <div className="exp-aside">
                <p className="lead">Building production web apps, at a software house and as a freelancer.</p>
                <Link className="btn btn-line" href="/about/">
                  About me and my skills
                </Link>
              </div>
            </div>

            <div className="yrs reveal" aria-hidden>
              <div className="yrs-axis">
                <span style={{ left: 0 }}>{startLabel}</span>
                {years.map((y) => (
                  <span key={y.year} style={{ left: y.left }}>
                    {y.year}
                  </span>
                ))}
                <span className="yrs-end">Now</span>
              </div>
              <div className="yrs-bars">
                {years.map((y) => (
                  <span key={y.year} className="yrs-tick" style={{ left: y.left }} />
                ))}
                {bars.map((b) => (
                  <span key={b.label} className={`yrs-bar yrs-${b.kind}`} style={{ left: b.left, width: b.width }}>
                    {b.label}
                  </span>
                ))}
              </div>
            </div>

            <ol className="jobs">
              {EXPERIENCE.map((job) => (
                <li key={job.role + job.when} className="job reveal">
                  <span className="mono">{job.when}</span>
                  <h3 className="job-role">{job.role}</h3>
                  <p className="job-where">{job.where}</p>
                  <p className="job-text">{job.text}</p>
                </li>
              ))}
            </ol>
            <p className="edu">
              <span>{EDUCATION.text}</span>
              <span className="mono">{EDUCATION.when}</span>
            </p>
          </div>
        </section>

        {/* Stack */}
        <section className="night stack-band" aria-labelledby="stack-title">
          <div className="container">
            <div className="section-head stack-head">
              <h2 id="stack-title" className="h2">
                The stack I <em className="serif">ship</em> with.
              </h2>
              <p className="lead">TypeScript across the whole product, so the API and the screen speak the same language.</p>
            </div>
          </div>
          <ul className="visually-hidden">
            {STACK.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <div className="stack-rows" aria-hidden>
            {STACK_ROWS.map((row, r) => (
              <div key={r} className={`stack-track${r ? " stack-rev" : ""}`}>
                {[0, 1, 2].map((copy) =>
                  row.map((s) => (
                    <span key={`${copy}-${s}`} className={`stack-chip${HOT.has(s) ? " hot" : ""}`}>
                      {s}
                    </span>
                  )),
                )}
              </div>
            ))}
          </div>
        </section>

        {/* How a project runs */}
        <section id="process" className="day section" aria-labelledby="process-title">
          <div className="container">
            <div className="section-head">
              <div>
                <p className="kicker">Process</p>
                <h2 id="process-title" className="h2">
                  How a project <em className="serif">runs.</em>
                </h2>
              </div>
              <p className="lead">Clear steps and a staging link from the first week, so you always see where it is.</p>
            </div>
            <ol className="flow reveal">
              {STEPS.map((s, i) => (
                <li key={s.title} className="flow-step">
                  <span className="flow-n">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="flow-title">{s.title}</h3>
                  <p className="flow-text">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Questions */}
        <section className="day section faq-band" aria-labelledby="faq-title">
          <div className="container faq">
            <div>
              <p className="kicker">Questions</p>
              <h2 id="faq-title" className="h2">
                Asked <em className="serif">often.</em>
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
