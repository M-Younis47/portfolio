import { emailHref, linkedInHref, startProjectHref } from "@/lib/site";
import { Beams } from "./Beams";

/**
 * The ending: the beams come back, smaller, behind one call. It speaks to both audiences, clients with a project and
 * employers with a role.
 */
export function Closing() {
  return (
    <section id="contact" className="closing" aria-labelledby="closing-title">
      <Beams variant="end" />
      <div className="container closing-inner">
        <h2 id="closing-title" className="closing-title">
          Let&apos;s work together.
        </h2>
        <p className="closing-text">A project to build, or a role to fill? Tell me about it and I&apos;ll reply with honest advice.</p>
        <div className="actions actions-center">
          <a className="btn btn-light" href={startProjectHref}>
            Start a project
          </a>
          <a className="btn btn-ghost" href={emailHref}>
            Email me
          </a>
          {linkedInHref ? (
            <a className="btn btn-ghost" href={linkedInHref} target="_blank" rel="noopener">
              LinkedIn
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
