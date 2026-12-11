import Image from "next/image";
import type { Project } from "@/lib/projects";
import { SystemDiagram } from "./SystemDiagram";

/**
 * A project's picture. With a screenshot: the live site in a browser frame, which scrolls through the whole page on
 * hover. Without one: a charcoal panel with the project's system diagram (and, for Game of Silks, race lanes).
 */
export function ProjectFrame({ project, priority = false, large = false }: { project: Project; priority?: boolean; large?: boolean }) {
  const shot = project.shots[0];

  if (!shot) {
    return (
      <div className={`arch${large ? " arch-large" : ""}`}>
        {project.race ? (
          <div className="track" aria-hidden>
            {[1, 2, 3, 4].map((n) => (
              <span key={n} className={`lane lane-${n}`}>
                <span className="horse">
                  <span>{n}</span>
                </span>
              </span>
            ))}
            <span className="finish" />
          </div>
        ) : null}
        <p className="arch-label">How it fits together</p>
        <SystemDiagram project={project} compact />
      </div>
    );
  }

  const tall = shot.height > shot.width;
  return (
    <figure className={`frame${large ? " frame-large" : ""}`}>
      <div className="fbar" aria-hidden>
        <i />
        <i />
        <i />
        <span className="furl">{project.site?.href.replace(/^https?:\/\//, "").replace(/\/$/, "") ?? project.name}</span>
      </div>
      <div className={`vp${tall ? " vp-tall" : " vp-still"}`}>
        <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} priority={priority} />
        {tall ? <span className="vp-hint">Hover to scroll</span> : null}
      </div>
    </figure>
  );
}
