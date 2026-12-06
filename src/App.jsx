import { Component, lazy, Suspense, useEffect, useRef, useState } from "react";
import Header from "./layouts/Header";
import RecruiterView from "./views/RecruiterView";
import { translations } from "./data/translations";
import { readLanguage, saveLanguage } from "./utils/browser";
import "./styles/professional.css";

const CreativeView = lazy(() => import("./views/CreativeView"));
const currentMode = () =>
  new URLSearchParams(window.location.search).get("mode") === "creative"
    ? "creative"
    : "recruiter";

class ViewBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (this.state.failed)
      return (
        <main id="main-content" className="load-state">
          <h1>{this.props.t.loadError}</h1>
          <button
            className="button primary"
            onClick={() => window.location.reload()}
          >
            {this.props.t.reload}
          </button>
        </main>
      );
    return this.props.children;
  }
}

export default function App() {
  const [lang, setLang] = useState(readLanguage);
  const [mode, setModeState] = useState(currentMode);
  const focusOnLoad = useRef(false);
  const t = translations[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = `Warda Naeem — ${t.role} | ${t.location}`;
    document.querySelector('meta[name="description"]').content = t.intro;
    saveLanguage(lang);
  }, [lang, t]);

  useEffect(() => {
    const handleBack = () => {
      const next = currentMode();
      if (next !== mode) {
        focusOnLoad.current = true;
        setModeState(next);
      }
    };
    window.addEventListener("popstate", handleBack);
    return () => window.removeEventListener("popstate", handleBack);
  }, [mode]);

  function setMode(next) {
    const url = new URL(window.location.href);
    if (next === "creative") url.searchParams.set("mode", "creative");
    else url.searchParams.delete("mode");
    url.hash = "";
    window.history.pushState({}, "", url);
    focusOnLoad.current = true;
    setModeState(next);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  // Runs after the lazy view mounts as well as after synchronous mode changes.
  function focusMain(element) {
    if (element && focusOnLoad.current) {
      element.querySelector("main")?.focus({ preventScroll: true });
      focusOnLoad.current = false;
    }
  }

  return (
    <>
      <a href="#main-content" className="skip-link">
        {t.skip}
      </a>
      <Header {...{ lang, t, mode, setMode }} setLanguage={setLang} />
      <ViewBoundary key={mode} t={t}>
        <Suspense
          fallback={
            <main
              className="load-state"
              id="main-content"
              tabIndex={-1}
              role="status"
            >
              {t.loading}
            </main>
          }
        >
          {mode === "creative" ? (
            <CreativeView {...{ lang, t }} onReady={focusMain} />
          ) : (
            <div ref={focusMain}>
              <RecruiterView {...{ lang, t, setMode }} />
            </div>
          )}
        </Suspense>
      </ViewBoundary>
    </>
  );
}
