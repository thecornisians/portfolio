import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export function Shot({ project, sizes, priority }) {
  return (
    <div className="shot">
      <Image
        src={project.image}
        alt=""
        layout="fill"
        objectFit="cover"
        objectPosition="top"
        sizes={sizes}
        priority={priority}
      />
      {(project.live || project.source) && (
        <span className="go" aria-hidden="true">
          <ArrowUpRight size={22} />
        </span>
      )}
    </div>
  );
}

export default function ProjectCard({ project, sizes, priority }) {
  const { title, what, live, source, stack } = project;
  const href = live || source;
  const Tag = href ? "a" : "div";
  return (
    <Tag
      className="project"
      {...(href && { href, target: "_blank", rel: "noreferrer" })}
    >
      <Shot project={project} sizes={sizes} priority={priority} />
      <h3>{title}</h3>
      <p>{what}</p>
      {stack && <small>{stack.join(", ")}</small>}
      {!live && (
        <small>{source ? "Source code on GitHub" : "No longer online"}</small>
      )}
    </Tag>
  );
}
