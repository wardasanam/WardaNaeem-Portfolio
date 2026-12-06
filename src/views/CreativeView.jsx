import { useState } from "react";
import {
  Braces,
  Facebook,
  Github,
  Instagram,
  Linkedin,
  MapPin,
  Music2,
} from "lucide-react";
import CreativePost from "../components/CreativePost";
import CreativeTools from "../components/CreativeTools";
import ProjectHub from "../components/ProjectHub";
import ExternalLink from "../components/ExternalLink";
import { projects } from "../data/projects";
import { profile } from "../data/profile";
import "../styles/creative.css";

const themes = [
  { id: "tiktok", label: "TikTok", icon: Music2 },
  { id: "instagram", label: "Instagram", icon: Instagram },
  { id: "facebook", label: "Facebook", icon: Facebook },
  { id: "twitter", label: "X / Twitter" },
];

export default function CreativeView({ lang, t, onReady }) {
  const [theme, setTheme] = useState("tiktok");
  const [tab, setTab] = useState("feed");
  const [following, setFollowing] = useState(false);
  return (
    <div ref={onReady} className={`creative-world theme-${theme}`}>
      <main id="main-content" tabIndex={-1}>
        <div className="creative-top">
          <div>
            <p className="creative-eyebrow">WARDA / THE OTHER SIDE</p>
            <h1>{t.playground}</h1>
          </div>
          <div className="theme-switch" role="group" aria-label={t.themeLabel}>
            {themes.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setTheme(id)}
                aria-pressed={theme === id}
              >
                {Icon ? (
                  <Icon size={16} aria-hidden="true" />
                ) : (
                  <span aria-hidden="true">𝕏</span>
                )}
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>
        <p className="demo-banner">{t.demoBanner}</p>
        <div className="creative-layout">
          <aside className="creative-profile">
            <div className="profile-cover" aria-hidden="true">
              ✳
            </div>
            <div className="creative-avatar" aria-hidden="true">
              wn.
            </div>
            <h2>Warda Naeem</h2>
            <span className="creative-handle">@warda.dev</span>
            <p>{t.creativeBio}</p>
            <span className="creative-location">
              <MapPin size={13} aria-hidden="true" />
              {t.location}
            </span>
            <button
              className="creative-follow"
              onClick={() => setFollowing((value) => !value)}
              aria-pressed={following}
            >
              {following ? t.following : t.follow}
            </button>
            <div className="creative-socials">
              <ExternalLink href={profile.github}>
                <Github size={16} aria-hidden="true" />
                GitHub
              </ExternalLink>
              <ExternalLink href={profile.linkedin}>
                <Linkedin size={16} aria-hidden="true" />
                LinkedIn
              </ExternalLink>
              <a href={`mailto:${profile.email}`}>{t.email}</a>
            </div>
          </aside>
          <div className="creative-center">
            <div
              className="creative-tabs"
              role="group"
              aria-label={t.portfolio}
            >
              {[
                { id: "feed", name: t.feed },
                { id: "hub", name: t.hub },
                { id: "developer", name: t.developer },
              ].map((item) => (
                <button
                  key={item.id}
                  aria-pressed={tab === item.id}
                  onClick={() => setTab(item.id)}
                >
                  {item.id === "developer" && (
                    <Braces size={15} aria-hidden="true" />
                  )}
                  {item.name}
                </button>
              ))}
            </div>
            {tab === "feed" && (
              <div className="creative-feed" key={theme}>
                {projects.map((project) => (
                  <CreativePost
                    key={project.id}
                    {...{ project, lang, t, theme }}
                  />
                ))}
              </div>
            )}
            {tab === "hub" && <ProjectHub t={t} />}
            {tab === "developer" && (
              <section className="developer-view">
                <h2>{t.developer}</h2>
                <p>{t.developerIntro}</p>
                <pre tabIndex={0} aria-label={t.projects}>
                  {JSON.stringify(
                    projects.map(({ id, title, stack, source }) => ({
                      id,
                      title,
                      stack,
                      source,
                    })),
                    null,
                    2,
                  )}
                </pre>
              </section>
            )}
          </div>
          <CreativeTools t={t} />
        </div>
        <footer className="creative-footer">
          Warda Naeem · React / JavaScript / {t.location}
        </footer>
      </main>
    </div>
  );
}
