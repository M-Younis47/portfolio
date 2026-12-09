import type { Project } from "@/lib/projects";
import { SYSTEMS } from "@/lib/systems";

const DEFAULT_LABELS: [string, string, string] = ["Screens", "Server", "Data and services"];

/**
 * A project's system as three columns joined by arrows: what users see, what runs on the server, and the data and
 * services behind it. Shown on the project's tinted panel in place of a screenshot (src/lib/systems.ts). Plain HTML,
 * so it reflows: side by side on wide screens, stacked with down arrows on phones.
 */
export function SystemDiagram({ project }: { project: Project }) {
  const system = SYSTEMS[project.slug];
  if (!system) return null;
  const labels = system.labels ?? DEFAULT_LABELS;
  const columns = [system.screens, system.server, system.services];

  return (
    <figure className="sys" aria-label={`How ${project.name} fits together`}>
      <div className="sys-cols">
        {columns.map((nodes, i) => (
          <div key={labels[i]} className="sys-col-wrap">
            {i > 0 ? (
              <span className="sys-arrow" aria-hidden>
                <svg viewBox="0 0 24 24" width="20" height="20" focusable="false">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            ) : null}
            <div className="sys-col">
              <span className="sys-label">{labels[i]}</span>
              <ul className="sys-nodes">
                {nodes.map((n) => (
                  <li key={n.name} className={`sys-node${i === 0 ? " sys-node-lead" : ""}`}>
                    <span className="sys-name">{n.name}</span>
                    <span className="sys-tech">{n.tech}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
      <figcaption className="sys-caption">How it fits together, drawn from the project&apos;s code</figcaption>
    </figure>
  );
}
