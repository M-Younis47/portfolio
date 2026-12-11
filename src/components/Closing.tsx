import Link from "next/link";
import { contactHref, emailHref, linkedInHref, SITE } from "@/lib/site";

/**
 * The ending: one call for both audiences, clients with a project and employers with a role, with the email address
 * written out large.
 */
export function Closing() {
  return (
    <section id="contact" className="closing" aria-labelledby="closing-title">
      <span className="glow glow-end" aria-hidden />
      <div className="container closing-inner">
        <p className="eyebrow">
          <span className="dot" aria-hidden />
          {SITE.availability}
        </p>
        <h2 id="closing-title" className="closing-title">
          Let&apos;s work <em className="serif">together.</em>
        </h2>
        <p className="closing-text">A project to build, or a role to fill? Tell me about it and I&apos;ll reply with honest advice.</p>
        <div className="closing-row">
          <a className="closing-mail" href={emailHref}>
            {SITE.email}
          </a>
          <div className="actions">
            <Link className="btn btn-accent" href={contactHref}>
              Start a project <span className="arr" aria-hidden>→</span>
            </Link>
            {linkedInHref ? (
              <a className="btn btn-ghost" href={linkedInHref} target="_blank" rel="noopener">
                LinkedIn
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
