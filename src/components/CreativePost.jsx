import { useState } from "react";
import { Bookmark, Heart, MessageCircle } from "lucide-react";
import ExternalLink from "./ExternalLink";
import { assetUrl } from "../utils/browser";

export default function CreativePost({
  project,
  lang,
  t,
  theme,
  activity,
  updateActivity,
}) {
  const { liked = false, saved = false, comments = [] } = activity ?? {};
  const [comment, setComment] = useState("");
  const [showComments, setShowComments] = useState(false);
  function addComment(event) {
    event.preventDefault();
    if (!comment.trim()) return;
    updateActivity({ comments: [...comments, comment.trim()].slice(-10) });
    setComment("");
  }
  return (
    <article className="creative-post">
      <div className="post-author">
        <span className="mini-avatar" aria-hidden="true">
          wn.
        </span>
        <div>
          <b>Warda Naeem</b>
          <span>@warda.dev · {t.personal}</span>
        </div>
        <span className="post-theme-mark" aria-hidden="true">
          {theme === "twitter" ? "𝕏" : "✳"}
        </span>
      </div>
      <div className="post-visual">
        <img
          src={assetUrl(project.image)}
          alt={`${project.title} — ${project[lang].summary}`}
          width="1200"
          height="800"
          loading="lazy"
        />
        <div className="post-visual-label">
          <span>{project.category[lang]}</span>
          <h2>{project.title}</h2>
        </div>
      </div>
      <div className="post-body">
        <p>{project[lang].summary}</p>
        <p className="post-stack">{project.stack.join(" / ")}</p>
        <div className="post-actions">
          <button
            onClick={() => updateActivity({ liked: !liked })}
            aria-label={`${liked ? t.unlike : t.like}: ${project.title} · ${liked ? 1 : 0}`}
            aria-pressed={liked}
          >
            <Heart
              size={21}
              fill={liked ? "currentColor" : "none"}
              aria-hidden="true"
            />
            <span>{liked ? "1" : "0"}</span>
          </button>
          <button
            onClick={() => setShowComments((value) => !value)}
            aria-label={`${t.commentLabel}: ${project.title}`}
            aria-expanded={showComments}
            aria-controls={showComments ? `comments-${project.id}` : undefined}
          >
            <MessageCircle size={21} aria-hidden="true" />
          </button>
          <button
            onClick={() => updateActivity({ saved: !saved })}
            aria-label={`${saved ? t.unsave : t.save}: ${project.title}`}
            aria-pressed={saved}
          >
            <Bookmark
              size={21}
              fill={saved ? "currentColor" : "none"}
              aria-hidden="true"
            />
          </button>
          <ExternalLink href={project.source}>{t.source}</ExternalLink>
        </div>
        <div className="post-status" aria-live="polite">
          {liked && <span>{t.localReaction}</span>}
          {saved && <span>{t.localSave}</span>}
        </div>
        {showComments && (
          <div id={`comments-${project.id}`} className="demo-comments">
            <p>{t.commentsNote}</p>
            <ul>
              {comments.map((text, index) => (
                <li key={index}>{text}</li>
              ))}
            </ul>
            <form onSubmit={addComment}>
              <label htmlFor={`comment-${project.id}`}>{t.commentLabel}</label>
              <input
                id={`comment-${project.id}`}
                value={comment}
                onChange={(event) => setComment(event.target.value)}
                maxLength={280}
                required
              />
              <button className="creative-button" type="submit">
                {t.addComment}
              </button>
            </form>
          </div>
        )}
      </div>
    </article>
  );
}
