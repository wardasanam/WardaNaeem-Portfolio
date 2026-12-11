import { useState } from "react";
import { ArrowUpRight, Braces, RotateCw } from "lucide-react";
import { projects } from "../data/projects";

export default function ProjectHub({ t }) {
  const [rotation, setRotation] = useState(0);
  return (
    <section className="project-hub" aria-labelledby="hub-title">
      <h2 id="hub-title">{t.hub}</h2>
      <p>{t.hubIntro}</p>
      <div className="orbit-stage">
        <div className="hub-ring" aria-hidden="true" />
        <div className="hub-ring ring-b" aria-hidden="true" />
        <div className="hub-core" aria-hidden="true">
          <Braces size={40} />
          <span>wn.</span>
        </div>
        {projects.map((project, index) => {
          const angle = ((index * 90 + rotation) * Math.PI) / 180;
          return (
            <a
              key={project.id}
              href={project.source}
              target="_blank"
              rel="noopener noreferrer"
              className={`orbit-project ${project.color}`}
              style={{
                "--x": `${Math.cos(angle) * 112}px`,
                "--y": `${Math.sin(angle) * 112}px`,
                "--depth": `${Math.sin(angle) * 35}px`,
              }}
            >
              <span>0{index + 1}</span>
              <b>{project.title}</b>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          );
        })}
      </div>
      <button
        className="creative-button"
        onClick={() => setRotation((previous) => previous + 45)}
      >
        <RotateCw size={15} aria-hidden="true" />
        {t.rotate}
      </button>
    </section>
  );
}
