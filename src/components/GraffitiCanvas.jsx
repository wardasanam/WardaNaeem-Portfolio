import { useEffect, useRef, useState } from "react";
import { Check, X } from "lucide-react";

export default function GraffitiCanvas({ t, onClose }) {
  const dialog = useRef(null);
  const canvas = useRef(null);
  const drawing = useRef(false);
  const [erasing, setErasing] = useState(false);
  const [stars, setStars] = useState(0);

  useEffect(() => {
    const opener = document.activeElement;
    const element = dialog.current;
    element.showModal();
    return () => {
      element.close();
      if (opener instanceof HTMLElement) opener.focus();
    };
  }, []);

  function wrapFocus(event) {
    if (event.key !== "Tab") return;
    const buttons = event.currentTarget.querySelectorAll("button:not(:disabled)");
    const first = buttons[0];
    const last = buttons[buttons.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function point(event) {
    const bounds = canvas.current.getBoundingClientRect();
    return {
      x: ((event.clientX - bounds.left) * 1000) / bounds.width,
      y: ((event.clientY - bounds.top) * 500) / bounds.height,
    };
  }
  function start(event) {
    const context = canvas.current.getContext("2d");
    const { x, y } = point(event);
    context.beginPath();
    context.moveTo(x, y);
    drawing.current = true;
    canvas.current.setPointerCapture(event.pointerId);
  }
  function draw(event) {
    if (!drawing.current) return;
    const context = canvas.current.getContext("2d");
    const { x, y } = point(event);
    context.strokeStyle = "#bda2ee";
    context.globalCompositeOperation = erasing
      ? "destination-out"
      : "source-over";
    context.lineWidth = erasing ? 35 : 8;
    context.lineCap = "round";
    context.lineTo(x, y);
    context.stroke();
  }
  function stamp() {
    const context = canvas.current.getContext("2d");
    context.globalCompositeOperation = "source-over";
    context.font = "80px sans-serif";
    context.fillStyle = "#f0d195";
    context.fillText(
      "✳",
      50 + (stars % 8) * 110,
      110 + (Math.floor(stars / 8) % 3) * 140,
    );
    setStars((value) => value + 1);
  }
  function clear() {
    canvas.current.getContext("2d").clearRect(0, 0, 1000, 500);
    setStars(0);
  }
  return (
    <dialog
      ref={dialog}
      className="graffiti-dialog"
      aria-labelledby="graffiti-title"
      aria-describedby="graffiti-hint"
      onKeyDown={wrapFocus}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <div className="dialog-heading">
        <h2 id="graffiti-title">{t.graffiti}</h2>
        <button
          className="creative-button"
          onClick={onClose}
          aria-label={t.close}
        >
          <X size={20} aria-hidden="true" />
        </button>
      </div>
      <p id="graffiti-hint">{t.graffitiHint}</p>
      <canvas
        ref={canvas}
        width="1000"
        height="500"
        aria-label={t.graffiti}
        onPointerDown={start}
        onPointerMove={draw}
        onPointerUp={() => {
          drawing.current = false;
        }}
        onPointerCancel={() => {
          drawing.current = false;
        }}
      />
      <div className="canvas-tools">
        <button className="creative-button" onClick={stamp}>
          {t.stamp}
        </button>
        <button className="creative-button" onClick={clear}>
          {t.clear}
        </button>
        <button
          className="creative-button"
          aria-pressed={erasing}
          onClick={() => setErasing((value) => !value)}
        >
          {erasing && <Check size={15} aria-hidden="true" />}
          {t.eraser}
        </button>
        <span aria-live="polite">{t.stampStatus(stars)}</span>
      </div>
    </dialog>
  );
}
