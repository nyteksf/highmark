import { useEffect, useRef, useState } from "react";
import { useProgress } from "@react-three/drei";
import LogoMark from "./LogoMark.jsx";
import "../styles/loading-screen.css";

// Covers the home page whenever any 3D gem on it isn't ready: on first load,
// on returning to the page, and if the browser ever drops a gem and it has to
// rebuild. While it's up, the page behind it can't be clicked, scrolled, tabbed
// into or read by screen readers. Each gem reports its status in
// window.__hmSculptures (see Sculpture.jsx).
const GEM_FADE_MS = 800; // matches the gem's fade-in in hero-sequence.css
const MIN_SHOW_MS = 700; // avoids a split-second flash when the gem is cached
const EXIT_MS = 600; // the loader's own fade-out

function readStatus() {
  const all = Object.values(window.__hmSculptures || {});
  return {
    ready: all.length > 0 && all.every((s) => s === "ready"),
    failed: all.some((s) => s === "failed"),
  };
}

export default function LoadingScreen({ pageRef }) {
  const [phase, setPhase] = useState("loading"); // loading | leaving | done
  const [status, setStatus] = useState({ ready: false, failed: false });
  const { progress } = useProgress();
  const shownAt = useRef(Date.now());
  const firstLock = useRef(true);

  // Follow every gem's status.
  useEffect(() => {
    const update = () => setStatus(readStatus());
    update();
    window.addEventListener("hm:sculpture-change", update);
    return () => window.removeEventListener("hm:sculpture-change", update);
  }, []);

  // A gem stopped being ready after the page opened: bring the loader back.
  useEffect(() => {
    if (!status.ready && phase !== "loading") {
      shownAt.current = Date.now();
      setPhase("loading");
    }
  }, [status.ready, phase]);

  // Lock the page behind the loader. It unlocks as soon as the fade-out starts.
  // Only the first lock jumps to the top; if the loader comes back later, the
  // visitor stays where they were.
  const locked = phase === "loading";
  useEffect(() => {
    if (!locked) return;
    const page = pageRef?.current;
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    page?.setAttribute("inert", "");
    page?.setAttribute("aria-hidden", "true");
    if (firstLock.current) {
      window.scrollTo(0, 0);
      firstLock.current = false;
    }
    return () => {
      html.style.overflow = prevOverflow;
      page?.removeAttribute("inert");
      page?.removeAttribute("aria-hidden");
    };
  }, [locked, pageRef]);

  // Once every gem is ready, wait for it to fade in and for the minimum
  // on-screen time, then fade the loader out. There is no time limit: the page
  // is not shown until the gems are.
  useEffect(() => {
    if (phase !== "loading" || !status.ready) return;
    const elapsed = Date.now() - shownAt.current;
    const wait = Math.max(GEM_FADE_MS, MIN_SHOW_MS - elapsed);
    const id = setTimeout(() => setPhase("leaving"), wait);
    return () => clearTimeout(id);
  }, [phase, status.ready]);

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
      aria-label={status.failed ? "This page could not load" : `Loading, ${pct} percent`}
    >
      <div className="hm-loader-inner">
        <div className="hm-loader-mark" aria-hidden="true">
          <LogoMark className="hm-loader-logo" />
          <span className="hm-loader-word">HIGHMARK</span>
        </div>
        <div className="hm-loader-bar" aria-hidden="true">
          <span style={{ transform: `scaleX(${Math.max(pct, 4) / 100})` }} />
        </div>
        <div className="hm-loader-meta" aria-hidden="true">
          <span>Government Services</span>
          <span>{status.failed ? "" : `${pct}%`}</span>
        </div>
        {status.failed && (
          <button
            type="button"
            className="hm-loader-retry"
            onClick={() => window.location.reload()}
          >
            This page didn't load. Tap to try again.
          </button>
        )}
      </div>
    </div>
  );
}
