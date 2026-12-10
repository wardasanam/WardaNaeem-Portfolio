import {
  ArrowUpRight,
  Braces,
  Code2,
  MousePointer2,
  Sparkles,
} from "lucide-react";

export default function HeroArtwork({ t }) {
  return (
    <div className="hero-art" aria-hidden="true">
      <div className="art-orbit orbit-one" />
      <div className="art-orbit orbit-two" />
      <div className="art-tag">
        <span className="status-dot" />
        {t.madeWith}
      </div>
      <div className="interface-window">
        <div className="window-bar">
          <span />
          <span />
          <span />
          <small>warda.dev / {t.artIdeas}</small>
          <ArrowUpRight size={13} />
        </div>
        <div className="window-body">
          <div className="window-caption">{t.artCaption}</div>
          <div className="art-heading">
            {t.graphicTitle}
            <br />
            <em>{t.graphicTitle2}</em>
          </div>
          <div className="abstract-shape">
            <div />
            <div />
            <div />
            <div />
          </div>
          <div className="art-bottom">
            <span>{t.graphicNote}</span>
            <span>↗</span>
          </div>
        </div>
      </div>
      <div className="code-note">
        <div>
          <Code2 size={15} />
          <span>portfolio.jsx</span>
        </div>
        <code>
          <span>const</span> experience = {"{"}
          <br />
          &nbsp; care: <b>{JSON.stringify(t.artCare)}</b>,<br />
          &nbsp; curiosity: <b>Infinity</b>
          <br />
          {"}"}
        </code>
      </div>
      <div className="floating-badge">
        <Braces size={25} />
        <Sparkles size={12} />
      </div>
      <div className="art-cursor">
        <MousePointer2 size={22} fill="currentColor" />
        <span>Warda</span>
      </div>
    </div>
  );
}
