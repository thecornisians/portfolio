import Link from "next/link";
import { projects } from "../lib/projects";
import ProjectCard, { Shot } from "./ProjectCard";

export default function Portfolio() {
  const [gaderin, ...rest] = projects;
  return (
    <section id="portfolio" className="wrap section">
      <div className="section-title">
        <h2>Selected work</h2>
        <Link href="/portfolio">
          <a className="link">All {projects.length} projects</a>
        </Link>
      </div>
      <a
        className="project feature"
        href={gaderin.live}
        target="_blank"
        rel="noreferrer"
      >
        <Shot project={gaderin} sizes="(max-width: 740px) 92vw, 800px" />
        <div>
          <h3>Gaderin</h3>
          <p>
            The company I co-founded. People use it to find a weekend activity;
            hosts use it to run bookings and payments.
          </p>
          <dl>
            <div>
              <dt>Bookings</dt>
              <dd>9,000+</dd>
            </div>
            <div>
              <dt>Hosts</dt>
              <dd>250+</dd>
            </div>
          </dl>
        </div>
      </a>
      <div className="gallery two">
        {rest.slice(0, 4).map((project) => (
          <ProjectCard
            key={project.title}
            project={{ ...project, stack: null }}
            sizes="(max-width: 740px) 92vw, 600px"
          />
        ))}
      </div>
    </section>
  );
}
