import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Code2,
  Github,
  GraduationCap,
  Linkedin,
  MapPin,
  Sparkles,
} from "lucide-react";
import { profile, skillGroups } from "../data/profile";
import { projects } from "../data/projects";
import HeroArtwork from "../components/HeroArtwork";
import ProjectCard from "../components/ProjectCard";
import ExternalLink from "../components/ExternalLink";
import CvLink from "../components/CvLink";

export default function RecruiterView({ lang, t, setMode }) {
  return (
    <main id="main-content" tabIndex={-1}>
      <section className="hero section-shell" aria-labelledby="hero-title">
        <div className="hero-copy">
          <div className="location">
            <MapPin size={14} aria-hidden="true" />
            {t.location}
            <span> / </span>
            {t.role}
          </div>
          <p className="eyebrow">{t.eyebrow}</p>
          <h1 id="hero-title">
            {t.hero1}
            <br />
            {t.hero2}
            <br />
            <span>{t.hero3}</span>
          </h1>
          <p className="hero-intro">{t.intro}</p>
          <div className="hero-actions">
            <a className="button primary" href="#projects">
              {t.viewWork}
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a className="text-link" href={`mailto:${profile.email}`}>
              {t.getInTouch}
              <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
          <div className="hero-socials">
            <ExternalLink href={profile.github}>
              <Github size={16} aria-hidden="true" />
              GitHub
            </ExternalLink>
            <ExternalLink href={profile.linkedin}>
              <Linkedin size={16} aria-hidden="true" />
              LinkedIn
            </ExternalLink>
            <span className="hero-name">Warda Naeem</span>
          </div>
        </div>
        <HeroArtwork t={t} />
        <a href="#projects" className="scroll-hint">
          <ArrowDown size={15} aria-hidden="true" />
          {t.scroll}
        </a>
      </section>
      <div className="toolkit section-shell">
        <span>{t.stackLabel}</span>
        <div>
          <b>React</b>
          <span>✳</span>
          <b>JavaScript</b>
          <span>✳</span>
          <b>HTML & CSS</b>
          <span>✳</span>
          <b>Git & GitHub</b>
        </div>
      </div>
      <section
        className="work-section section-shell"
        id="projects"
        aria-labelledby="work-title"
      >
        <div className="section-top">
          <div>
            <p className="section-label">{t.selected}</p>
            <h2 id="work-title">{t.workTitle}</h2>
            <p className="section-description">{t.workIntro}</p>
          </div>
          <ExternalLink className="text-link" href={profile.github}>
            {t.allRepos}
          </ExternalLink>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} {...{ project, index, lang, t }} />
          ))}
        </div>
        <p className="fine-print demo-note">{t.demoNote}</p>
      </section>
      <section
        className="about-section"
        id="about"
        aria-labelledby="about-title"
      >
        <div className="section-shell about-grid">
          <div className="about-portrait" aria-hidden="true">
            <span className="portrait-label">{t.portraitLabel}</span>
            <div className="initials">
              wn<span>✳</span>
            </div>
            <div className="portrait-bottom">
              <span>
                Warda Naeem
                <br />
                <small>{t.role}</small>
              </span>
              <ArrowUpRight size={32} />
            </div>
          </div>
          <div className="about-copy">
            <p className="section-label">{t.aboutLabel}</p>
            <h2 id="about-title">{t.aboutTitle}</h2>
            <p>{t.aboutBody}</p>
            <p>{t.aboutBody2}</p>
            <div className="skill-groups">
              {skillGroups.map((group) => (
                <div key={group.key}>
                  <h3>{t[group.key]}</h3>
                  <p>{group.skills.join(" · ")}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section
        className="experience-section section-shell"
        id="experience"
        aria-labelledby="experience-title"
      >
        <div>
          <p className="section-label">{t.experienceLabel}</p>
          <h2 id="experience-title">{t.experienceTitle}</h2>
          <CvLink {...{ lang, t }} />
        </div>
        <div className="timeline">
          {[
            {
              icon: Code2,
              title: t.frontend,
              org: t.frontendOrg,
              desc: t.frontendDesc,
            },
            {
              icon: Code2,
              title: t.university,
              org: t.universityOrg,
              desc: t.universityDesc,
            },
            {
              icon: GraduationCap,
              title: t.masters,
              org: t.universityOrg,
              desc: t.mastersDate,
            },
            {
              icon: GraduationCap,
              title: t.degree,
              org: t.subject,
              desc: t.degreeDesc,
            },
          ].map((entry) => (
            <article key={entry.title}>
              <div className="timeline-icon">
                <entry.icon size={20} aria-hidden="true" />
              </div>
              <div>
                <h3>{entry.title}</h3>
                <span>{entry.org}</span>
                <p>{entry.desc}</p>
              </div>
            </article>
          ))}
          <div className="language-info">
            <b>{t.languages}</b>
            <span lang={lang}>{t.english}</span>
            <span>{t.german}</span>
          </div>
        </div>
      </section>
      <section className="creative-invitation section-shell">
        <div>
          <p className="section-label">{t.creativeLabel}</p>
          <h2>{t.creativeTitle}</h2>
          <p>{t.creativeBody}</p>
          <button
            className="button primary"
            onClick={() => setMode("creative")}
          >
            {t.creativeCta}
            <Sparkles size={17} aria-hidden="true" />
          </button>
        </div>
        <div className="creative-decoration" aria-hidden="true">
          <span>✳</span>
          <div>
            {t.artCreative}
            <br />
            <i>{t.artNature}</i>
            <ArrowUpRight size={35} />
          </div>
          <span className="decoration-label">{t.creativeTag}</span>
        </div>
      </section>
      <section
        className="contact-section"
        id="contact"
        aria-labelledby="contact-title"
      >
        <div className="section-shell">
          <p className="section-label">{t.contactLabel}</p>
          <h2 id="contact-title">{t.contactTitle}</h2>
          <p>{t.contactBody}</p>
          <a className="contact-email" href={`mailto:${profile.email}`}>
            {profile.email}
            <ArrowUpRight aria-hidden="true" />
          </a>
          <p className="fine-print">{t.emailNote}</p>
          <div className="contact-socials">
            <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>
            <ExternalLink href={profile.github}>GitHub</ExternalLink>
          </div>
        </div>
      </section>
      <footer className="site-footer section-shell">
        <span>
          © {new Date().getFullYear()} {t.footer}
        </span>
        <a href="#top">
          {t.backTop}
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </footer>
    </main>
  );
}
