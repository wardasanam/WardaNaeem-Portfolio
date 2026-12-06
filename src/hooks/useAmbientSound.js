import { useCallback, useEffect, useRef, useState } from "react";

export default function useAmbientSound() {
  const context = useRef(null);
  const generation = useRef(0);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  const stop = useCallback(() => {
    generation.current += 1;
    const active = context.current;
    context.current = null;
    if (active && active.state !== "closed") active.close().catch(() => {});
    setPlaying(false);
  }, []);

  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) stop();
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      generation.current += 1;
      const active = context.current;
      context.current = null;
      if (active && active.state !== "closed") active.close().catch(() => {});
    };
  }, [stop]);

  async function toggle() {
    if (context.current) {
      stop();
      return;
    }
    const version = ++generation.current;
    setFailed(false);
    try {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) throw new Error("Audio unavailable");
      const active = new Audio();
      context.current = active;
      await active.resume();
      if (generation.current !== version) return;
      if (active.state !== "running") throw new Error("Audio did not start");
      const master = active.createGain();
      master.gain.setValueAtTime(0, active.currentTime);
      master.gain.linearRampToValueAtTime(0.035, active.currentTime + 1);
      master.connect(active.destination);
      [130.81, 164.81, 196].forEach((frequency) => {
        const oscillator = active.createOscillator();
        oscillator.type = "sine";
        oscillator.frequency.value = frequency;
        oscillator.connect(master);
        oscillator.start();
      });
      setPlaying(true);
    } catch {
      if (generation.current === version) {
        stop();
        setFailed(true);
      }
    }
  }
  return { playing, failed, toggle };
}
