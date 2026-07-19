import type { Project } from "../types";

type Props = { project: Project };

const ProjectCard = ({ project }: Props) => {
  const Wrapper = project.url ? "a" : "div";
  const wrapperProps = project.url
    ? { href: project.url, target: "_blank", rel: "noreferrer" }
    : {};

  return (
    <Wrapper className="project-card" {...wrapperProps}>
      <div className="project-card-header">
        <h2>{project.name}</h2>
        <span className={`status-badge status-${project.status === "稼働中" ? "live" : "wip"}`}>
          {project.status}
        </span>
      </div>
      <p className="project-tagline">{project.tagline}</p>
      <p className="project-description">{project.description}</p>
      <ul className="project-stack">
        {project.stack.map((tech) => (
          <li key={tech}>{tech}</li>
        ))}
      </ul>
      {project.url && <span className="project-link">サイトを見る →</span>}
    </Wrapper>
  );
};

export default ProjectCard;
