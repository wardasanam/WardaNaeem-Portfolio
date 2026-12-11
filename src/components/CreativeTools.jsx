import { useLayoutEffect, useRef, useState } from "react";
import { Headphones, Pause, Pencil, Play, Smile, Sparkles } from "lucide-react";
import useAmbientSound from "../hooks/useAmbientSound";
import GraffitiCanvas from "./GraffitiCanvas";

export default function CreativeTools({ t }) {
  const { playing, failed, toggle } = useAmbientSound();
  const [graffiti, setGraffiti] = useState(false);
  const [petFed, setPetFed] = useState(false);
  const stickerButton = useRef(null);
  const restoreStickerFocus = useRef(false);
  const [stickers, setStickers] = useState(0);
  useLayoutEffect(() => {
    if (stickers === 0 && restoreStickerFocus.current) {
      restoreStickerFocus.current = false;
      stickerButton.current.focus();
    }
  }, [stickers]);
  return (
    <aside className="creative-tools" aria-label={t.explore}>
      <div className="tools-heading">
        <Sparkles size={16} aria-hidden="true" />
        <h2>{t.explore}</h2>
      </div>
      <div className="audio-controls">
        <Headphones size={22} aria-hidden="true" />
        <button
          className="creative-button"
          onClick={toggle}
          aria-pressed={playing}
        >
          {playing ? (
            <Pause size={15} aria-hidden="true" />
          ) : (
            <Play size={15} aria-hidden="true" />
          )}
          {playing ? t.stopAudio : t.audio}
        </button>
        <p>{t.audioNote}</p>
        {failed && <p role="status">{t.audioError}</p>}
      </div>
      <button className="creative-button" onClick={() => setGraffiti(true)}>
        <Pencil size={15} aria-hidden="true" />
        {t.graffiti}
      </button>
      <button
        className="creative-button"
        ref={stickerButton}
        onClick={() => setStickers((value) => Math.min(value + 1, 6))}
        aria-disabled={stickers === 6}
      >
        <Sparkles size={15} aria-hidden="true" />
        {t.stickers}
      </button>
      <p className="sr-only" role="status">
        {t.stickerStatus(stickers)}
      </p>
      {stickers > 0 && (
        <>
          <div className="sticker-board" aria-hidden="true">
            {Array.from({ length: stickers }, (_, index) => (
              <span
                key={index}
                style={{ rotate: `${index * 25 - 20}deg` }}
                aria-hidden="true"
              >
                {["✳", "{ }", "⚡"][index % 3]}
              </span>
            ))}
          </div>
          <button
            className="creative-button"
            onClick={() => {
              restoreStickerFocus.current = true;
              setStickers(0);
            }}
          >
            {t.removeStickers}
          </button>
        </>
      )}
      <button
        className={`pet-button ${petFed ? "pet-fed" : ""}`}
        onClick={() => setPetFed((value) => !value)}
        aria-pressed={petFed}
      >
        <Smile size={35} aria-hidden="true" />
        <span>{petFed ? t.petHappy : t.pet}</span>
      </button>
      {graffiti && <GraffitiCanvas t={t} onClose={() => setGraffiti(false)} />}
    </aside>
  );
}
