import type { Project } from "@/lib/projects";
import { SYSTEMS } from "@/lib/systems";

const DEFAULT_LABELS: [string, string, string] = ["Screens", "Server", "Data and services"];

/**
 * A project's system as three columns joined by wires: what users see, what runs on the server, and the data and
 * services behind it (src/lib/systems.ts). A dot runs along each wire. Plain HTML, so it reflows: side by side on wide
 * screens, stacked on phones. Drawn for a charcoal background.
 */
export function SystemDiagram({ project, compact = false }: { project: Project; compact?: boolean }) {
  const system = SYSTEMS[project.slug];
  if (!system) return null;
  const labels = system.labels ?? DEFAULT_LABELS;
  const columns = [system.screens, system.server, system.services];

  return (
    <figure className={`sys${compact ? " sys-compact" : ""}`} aria-label={`How ${project.name} fits together`}>
      <div className="sys-cols">
        {columns.map((nodes, i) => (
          <div key={labels[i]} className="sys-col-wrap">
            {i > 0 ? <span className={`sys-wire sys-wire-${i}`} aria-hidden /> : null}
            <div className="sys-col">
              <span className="sys-label">{labels[i]}</span>
              <ul className="sys-nodes">
                {nodes.map((n, j) => (
                  <li key={n.name} className={`sys-node${i === 1 && j === 0 ? " sys-node-hot" : ""}`}>
                    <span className="sys-name">{n.name}</span>
                    <span className="sys-tech">{n.tech}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </figure>
  );
}
