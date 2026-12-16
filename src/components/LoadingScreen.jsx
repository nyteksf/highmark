import { useEffect, useRef, useState } from "react";
import { useProgress } from "@react-three/drei";
import "../styles/loading-screen.css";

// Covers the home page until the 3D gem has drawn its first frame and the flat
// PNG has faded out underneath it. While it's up, the page behind it can't be
// clicked, scrolled, tabbed into or read by screen readers.
const PNG_FADE_MS = 800; // matches the PNG's fade in hero-sequence.css
const MIN_SHOW_MS = 700; // avoids a split-second flash when the gem is cached
const EXIT_MS = 600; // the loader's own fade-out
const GIVE_UP_MS = 15000; // never lock the site: if the gem stalls, open anyway

export default function LoadingScreen({ pageRef }) {
  const [phase, setPhase] = useState(() =>
    typeof window !== "undefined" && window.__hmSculpture ? "done" : "loading",
  );
  const { progress } = useProgress();
  const shownAt = useRef(Date.now());

  // Lock the page behind the loader. It unlocks as soon as the fade-out starts.
  const locked = phase === "loading";
  useEffect(() => {
    if (!locked) return;
    const page = pageRef?.current;
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    page?.setAttribute("inert", "");
    page?.setAttribute("aria-hidden", "true");
    window.scrollTo(0, 0);
    return () => {
      html.style.overflow = prevOverflow;
      page?.removeAttribute("inert");
      page?.removeAttribute("aria-hidden");
    };
  }, [locked, pageRef]);

  // Wait for the gem, the PNG fade, and a minimum on-screen time, then fade out.
  useEffect(() => {
    if (phase !== "loading") return;
    const timers = [];
    let finished = false;
    function finish(waitForFade) {
      if (finished) return;
      finished = true;
      const elapsed = Date.now() - shownAt.current;
      const wait = Math.max(waitForFade ? PNG_FADE_MS : 0, MIN_SHOW_MS - elapsed);
      timers.push(setTimeout(() => setPhase("leaving"), wait));
    }
    const onReady = () => finish(true);
    const onFail = () => finish(false);
    if (window.__hmSculpture === "ready") onReady();
    if (window.__hmSculpture === "failed") onFail();
    window.addEventListener("hm:sculpture-ready", onReady);
    window.addEventListener("hm:sculpture-failed", onFail);
    timers.push(setTimeout(onFail, GIVE_UP_MS));
    return () => {
      window.removeEventListener("hm:sculpture-ready", onReady);
      window.removeEventListener("hm:sculpture-failed", onFail);
      timers.forEach(clearTimeout);
    };
  }, [phase]);

  // Remove the loader once its fade-out has finished.
  useEffect(() => {
    if (phase !== "leaving") return;
    const id = setTimeout(() => setPhase("done"), EXIT_MS);
    return () => clearTimeout(id);
  }, [phase]);

  if (phase === "done") return null;

  const pct = Math.round(progress);
  return (
    <div
      className={`hm-loader${phase === "leaving" ? " is-leaving" : ""}`}
      role="status"
      aria-live="polite"
      aria-label={`Loading, ${pct} percent`}
    >
      <div className="hm-loader-inner">
        <div className="hm-loader-mark" aria-hidden="true">
          <span className="hm-loader-slashes">
            <i />
            <i />
          </span>
          <span className="hm-loader-word">HIGHMARK</span>
        </div>
        <div className="hm-loader-bar" aria-hidden="true">
          <span style={{ transform: `scaleX(${Math.max(pct, 4) / 100})` }} />
        </div>
        <div className="hm-loader-meta" aria-hidden="true">
          <span>Government Services</span>
          <span>{pct}%</span>
        </div>
      </div>
    </div>
  );
}
