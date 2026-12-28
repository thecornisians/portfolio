import { useState } from "react";
import { projects } from "../lib/projects";
import ProjectCard from "./ProjectCard";

const kinds = ["All", "Full-stack", "Stores", "Sites", "Portfolios"];
const inKind = (kind) =>
  projects.filter((project) => kind === "All" || project.kind === kind);

export default function AllProjects() {
  const [selected, setSelected] = useState("All");
  return (
    <section className="wrap page">
      <h1>Work</h1>
      <p className="lede">
        Booking platforms, fashion stores, portfolios and one wedding.
      </p>
      <div className="filters" role="group" aria-label="Filter projects">
        {kinds.map((kind) => (
          <button
            type="button"
            key={kind}
            aria-pressed={selected === kind}
            onClick={() => setSelected(kind)}
          >
            {kind} <span>{inKind(kind).length}</span>
          </button>
        ))}
      </div>
      <div className="gallery">
        {inKind(selected).map((project, i) => (
          <ProjectCard
            key={project.title}
            project={project}
            priority={i < 3}
            sizes="(max-width: 740px) 92vw, 400px"
          />
        ))}
      </div>
    </section>
  );
}
