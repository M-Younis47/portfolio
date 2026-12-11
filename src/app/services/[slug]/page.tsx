import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Closing } from "@/components/Closing";
import { Plus, ServiceIcon } from "@/components/Icons";
import { PageHero } from "@/components/PageHero";
import { SiteFooter } from "@/components/SiteFooter";
import { PRICING, SERVICES } from "@/lib/content";
import { getProject, projectTag } from "@/lib/projects";
import { getServicePage, SERVICE_PAGES } from "@/lib/services";
import { contactHref } from "@/lib/site";
import "./services.css";

// Every service page is written out at build time; any other /services/ path is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_PAGES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const page = getServicePage(slug);
  if (!page) return {};
  return {
    title: page.seoTitle,
    description: `${page.headline}. ${page.intro}`,
    alternates: { canonical: `/services/${page.slug}/` },
  };
}

/** A service page: what I build for it, how I go about it, the proof, how pricing works, questions, then the call. */
export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const page = getServicePage(slug);
  if (!page) notFound();

  const proof = page.proof.map((s) => getProject(s)!);
  const others = SERVICES.filter((s) => s.slug !== page.slug);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <PageHero id="service-title" title={page.headline} summary={page.intro} tag={page.title} back={{ href: "/#services", label: "All services" }}>
        <div className="actions svc-hero-actions">
          <Link className="btn btn-accent" href={`${contactHref}?for=${page.slug}`}>
            Tell me about your project
          </Link>
        </div>
      </PageHero>

      <main id="main">
        {/* What I build */}
        <section className="day section" aria-labelledby="builds-title">
          <div className="container">
            <div className="svc-head">
              <span className="svc-head-icon">
                <ServiceIcon name={page.icon} />
              </span>
              <h2 id="builds-title" className="h2">
                What I build
              </h2>
            </div>
            <ul className="builds">
              {page.builds.map((b) => (
                <li key={b.title} className="build">
                  <h3 className="build-title">{b.title}</h3>
                  <p className="build-text">{b.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* How I go about it */}
        <section className="day day-tint section" aria-labelledby="approach-title">
          <div className="container">
            <h2 id="approach-title" className="h2">
              How I go about it
            </h2>
            <ol className="steps">
              {page.approach.map((a, i) => (
                <li key={a.title} className="step">
                  <span className="step-n">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="step-title">{a.title}</h3>
                  <p className="step-text">{a.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Proof: real projects only */}
        <section className="day section" aria-labelledby="proof-title">
          <div className="container">
            <h2 id="proof-title" className="h2">
              Work like this
            </h2>
            {page.proofNote ? <p className="lead">{page.proofNote}</p> : null}
            <ul className="more proof">
              {proof.map((p) => (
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

        {/* How pricing works */}
        <section className="day day-tint section" aria-labelledby="pricing-title">
          <div className="container">
            <h2 id="pricing-title" className="h2">
              How pricing works
            </h2>
            <p className="lead">Every project is quoted on its scope, after a short call.</p>
            <ul className="steps">
              {PRICING.map((p) => (
                <li key={p.title} className="step">
                  <h3 className="step-title">{p.title}</h3>
                  <p className="step-text">{p.text}</p>
                </li>
              ))}
            </ul>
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
              {page.faqs.map((f) => (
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

        {/* The other services */}
        <section className="day day-tint others-band" aria-labelledby="others-title">
          <div className="container">
            <h2 id="others-title" className="others-title">
              Other things I build
            </h2>
            <ul className="others">
              {others.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}/`}>{s.short}</Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Closing />
      </main>

      <SiteFooter />
    </>
  );
}
