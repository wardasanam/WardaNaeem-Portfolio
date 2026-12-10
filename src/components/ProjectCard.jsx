import ExternalLink from "./ExternalLink";
import { assetUrl } from "../utils/browser";

export default function ProjectCard({ project, index, lang, t }) {
  const copy = project[lang];
  return (
    <article className="project-card">
      <div className={`project-image ${project.color}`}>
        <img
          src={assetUrl(project.image)}
          alt={`${project.title} — ${copy.summary}`}
          width="1200"
          height="800"
          loading="lazy"
          decoding="async"
        />
        <span className="project-number">0{index + 1}</span>
      </div>
      <div className="project-meta">
        <span>{project.category[lang]}</span>
        <span>{t.personal}</span>
      </div>
      <h3>{project.title}</h3>
      <p className="project-summary">{copy.summary}</p>
      <div className="project-stack">
        {project.stack.map((tech) => (
          <span key={tech}>{tech}</span>
        ))}
      </div>
      <div className="project-links">
        <ExternalLink href={project.source}>{t.source}</ExternalLink>
        {project.demo && (
          <ExternalLink href={project.demo}>{t.demo}</ExternalLink>
        )}
      </div>
      <details className="project-details">
        <summary>{t.details}</summary>
        <dl>
          {["problem", "solution", "challenge", "evidence"].map((key) => (
            <div key={key}>
              <dt>{t[key]}</dt>
              <dd>{copy[key]}</dd>
            </div>
          ))}
        </dl>
      </details>
    </article>
  );
}
