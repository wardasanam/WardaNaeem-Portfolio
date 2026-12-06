import { ArrowUpRight, Sparkles } from "lucide-react";

export default function Header({ lang, setLanguage, t, mode, setMode }) {
  return (
    <header className="site-header" id="top">
      <a
        className="wordmark"
        href="#top"
        aria-label={`wn. — Warda Naeem — ${t.home}`}
      >
        wn<span>.</span>
      </a>
      {mode === "recruiter" && (
        <nav
          className="primary-nav"
          aria-label={lang === "de" ? "Hauptnavigation" : "Main navigation"}
        >
          <a href="#projects">{t.projects}</a>
          <a href="#about">{t.about}</a>
          <a href="#experience">{t.experience}</a>
          <a href="#contact">
            {t.contact}
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </nav>
      )}
      <div className="header-tools">
        <div
          className="language-switch"
          role="group"
          aria-label={lang === "de" ? "Sprache" : "Language"}
        >
          {["en", "de"].map((language) => (
            <button
              key={language}
              lang={language}
              aria-label={language === "en" ? "EN — English" : "DE — Deutsch"}
              aria-pressed={lang === language}
              onClick={() => setLanguage(language)}
            >
              {language.toUpperCase()}
            </button>
          ))}
        </div>
        <button
          className="mode-button"
          onClick={() =>
            setMode(mode === "recruiter" ? "creative" : "recruiter")
          }
        >
          <Sparkles size={15} aria-hidden="true" />
          {mode === "recruiter" ? t.creative : t.recruiter}
        </button>
      </div>
    </header>
  );
}
