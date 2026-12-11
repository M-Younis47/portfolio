import type { Metadata } from "next";
import Link from "next/link";
import { Closing } from "@/components/Closing";
import { PageHero } from "@/components/PageHero";
import { SiteFooter } from "@/components/SiteFooter";
import { ABOUT, EDUCATION, EXPERIENCE, HOW_I_WORK, PRODUCTS, SKILLS } from "@/lib/content";
import { getProject } from "@/lib/projects";
import { hireHref, profileLinks, SITE } from "@/lib/site";
import "./about.css";

export const metadata: Metadata = {
  title: "About me",
  description: `${SITE.fullName}, full-stack developer in Pakistan, working remotely. Experience, skills and education. ${SITE.availability}`,
  alternates: { canonical: "/about/" },
};

/** For employers as much as clients: who I am, how I work, where I've worked, and what I work with. No CV download. */
export default function AboutPage() {
  const { tapesnag } = PRODUCTS;
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <PageHero id="about-title" title={SITE.fullName} tag={SITE.role} summary={SITE.availability}>
        <div className="actions about-actions">
          <Link className="btn btn-accent" href={hireHref}>
            Hire me
          </Link>
          {profileLinks.map((p) => (
            <a key={p.label} className="btn btn-ghost" href={p.href} target="_blank" rel="noopener">
              {p.label}
            </a>
          ))}
        </div>
      </PageHero>

      <main id="main">
        {/* Who I am and how I work */}
        <section className="day section" aria-labelledby="intro-title">
          <div className="container about-intro">
            <div className="about-story">
              <h2 id="intro-title" className="h2">
                About
              </h2>
              {ABOUT.map((p) => (
                <p key={p.slice(0, 24)} className="about-text">
                  {p}
                </p>
              ))}
            </div>
            <ul className="about-how" aria-label="How I work">
              {HOW_I_WORK.map((h) => (
                <li key={h.title}>
                  <h3 className="about-how-title">{h.title}</h3>
                  <p className="about-how-text">{h.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Experience, newest first */}
        <section id="experience" className="day day-tint section" aria-labelledby="experience-title">
          <div className="container">
            <h2 id="experience-title" className="h2">
              Experience
            </h2>
            <ol className="timeline">
              <li className="tl">
                <span className="tl-when">September 2026 to now</span>
                <div className="tl-body">
                  <h3 className="tl-role">My own products</h3>
                  <p className="tl-where">{tapesnag.name}</p>
                  <p className="tl-text">{tapesnag.summary}</p>
                  <ul className="tl-links" aria-label="Links">
                    <li>
                      <a href={tapesnag.url} target="_blank" rel="noopener">
                        {tapesnag.label}
                      </a>
                    </li>
                    <li>
                      <Link href="/#products">Products I run</Link>
                    </li>
                  </ul>
                </div>
              </li>
              {EXPERIENCE.map((job) => (
                <li key={job.role + job.when} className="tl">
                  <span className="tl-when">{job.when}</span>
                  <div className="tl-body">
                    <h3 className="tl-role">{job.role}</h3>
                    <p className="tl-where">{job.where}</p>
                    <p className="tl-text">{job.text}</p>
                    {job.projects.length ? (
                      <ul className="tl-links" aria-label="Projects">
                        {job.projects.map((slug) => (
                          <li key={slug}>
                            <Link href={`/work/${slug}/`}>{getProject(slug)!.name}</Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </li>
              ))}
              <li className="tl">
                <span className="tl-when">{EDUCATION.when}</span>
                <div className="tl-body">
                  <h3 className="tl-role">Education</h3>
                  <p className="tl-text">{EDUCATION.text}</p>
                </div>
              </li>
            </ol>
          </div>
        </section>

        {/* Skills, grouped */}
        <section className="day section" aria-labelledby="skills-title">
          <div className="container">
            <h2 id="skills-title" className="h2">
              Skills
            </h2>
            <p className="lead">What I build with, all of it used in the projects and products on this site.</p>
            <div className="skills">
              {SKILLS.map((g) => (
                <div key={g.group} className="skill-group">
                  <h3 className="skill-title">{g.group}</h3>
                  <ul className="chips">
                    {g.items.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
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
