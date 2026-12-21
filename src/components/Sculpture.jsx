import {
  Component,
  Suspense,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Bounds,
  Center,
  Environment,
  Lightformer,
  useGLTF,
} from "@react-three/drei";
import * as THREE from "three";
import "../styles/sculpture.css";

const MODEL = "/models/checkmark.glb";
const SPIN = 0.22; // radians per second: one full turn about every 29 seconds
const SIZE = 1.8; // bigger number = smaller gem on screen
const GLINT = 1.9; // brightness of the flashes: higher = brighter glints
const MAX_RESTARTS = 2; // how many times to rebuild the scene if the browser drops it
// The gem model is large, so only pages that show it (home, IT, HVAC) start
// downloading it right away. Other pages fetch it after they've finished
// loading, so it's already cached if the visitor moves on to a gem page.
if (typeof window !== "undefined") {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  const showsGem = path === "/" || /^\/industries\/[^/]+$/.test(path);
  if (showsGem) {
    useGLTF.preload(MODEL);
  } else {
    const whenIdle =
      window.requestIdleCallback || ((fn) => window.setTimeout(fn, 2000));
    const fetchLater = () => whenIdle(() => useGLTF.preload(MODEL));
    if (document.readyState === "complete") fetchLater();
    else window.addEventListener("load", fetchLater, { once: true });
  }
}

// Every gem on the page reports its status here ("loading", "ready" or
// "failed"). The loading screen reads it and stays up until every gem is ready.
// Background gems (see below) don't report, so they never hold it up.
function report(id, status) {
  const all = (window.__hmSculptures ||= {});
  if (status === null) delete all[id];
  else if (all[id] === status) return;
  else all[id] = status;
  window.dispatchEvent(new Event("hm:sculpture-change"));
}

// Always start a fresh visit at the top of the page. Without this, reopening or
// reloading a tab can drop the visitor halfway down, past the hero gem.
if (typeof window !== "undefined" && "scrollRestoration" in window.history) {
  window.history.scrollRestoration = "manual";
}

function webglAvailable() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

// A black room with a few small, hard lights. As the gem turns, individual
// facets line up with them and flash, then fall back into the dark.
function GlintRoom() {
  return (
    <Environment resolution={256} frames={1} environmentIntensity={GLINT}>
      <Lightformer
        form="rect"
        intensity={8}
        position={[0, 4, 3]}
        scale={[4, 0.25, 1]}
      />
      <Lightformer
        form="circle"
        intensity={14}
        position={[-4, 1.5, 2]}
        scale={0.5}
      />
      <Lightformer
        form="rect"
        intensity={6}
        color="#ffe2d6"
        position={[4, -1, 2.5]}
        scale={[0.3, 2.5, 1]}
      />
      <Lightformer
        form="circle"
        intensity={10}
        position={[1.5, -3, -3]}
        scale={0.4}
      />
    </Environment>
  );
}

function Checkmark({ onReady, still }) {
  const { scene } = useGLTF(MODEL);
  // Clone so the hero and the footer can each show their own copy.
  const model = useMemo(() => scene.clone(true), [scene]);
  const group = useRef();

  // The gem keeps its own clock, so it picks up exactly where it left off after
  // being paused off screen instead of jumping ahead.
  const t = useRef(0);

  // Ready = the first frame with the gem has actually been drawn.
  const drawn = useRef(false);
  useFrame((_, delta) => {
    if (!drawn.current) {
      drawn.current = true;
      onReady(true);
    }
    if (!group.current || still) return;
    t.current += Math.min(delta, 0.1);
    group.current.rotation.y = t.current * SPIN;
    group.current.rotation.x = Math.sin(t.current * 0.2) * 0.06;
  });

  return (
    <group ref={group}>
      {/* Center it so it spins in place instead of orbiting */}
      <Center>
        <primitive object={model} />
      </Center>
    </group>
  );
}

// If the model ever fails to load, report it.
class SculptureBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(err) {
    console.warn("Sculpture failed to load:", err);
    this.props.onFail();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

// A "background" gem (the footer's) doesn't hold up the loading screen, and
// doesn't start building until every main gem on the page is ready, so the
// hero gem gets the phone's full attention first. On pages with no main gem,
// it starts right away.
function mainGemsReady() {
  const all = Object.values(window.__hmSculptures || {});
  return all.length === 0 || all.every((s) => s === "ready");
}

export default function Sculpture({ background = false }) {
  const id = useId();
  const [allowed, setAllowed] = useState(!background);
  const box = useRef(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [generation, setGeneration] = useState(0); // bumps to rebuild the scene
  const restarts = useRef(0);

  const [still] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  function fail() {
    setFailed(true);
  }

  // No WebGL at all (old device, blocked GPU): go straight to the PNG.
  useEffect(() => {
    if (!webglAvailable()) fail();
  }, []);

  // Keep the loading screen informed, and take this gem off the list when it
  // leaves the page.
  useEffect(() => {
    if (background) return;
    report(id, failed ? "failed" : ready ? "ready" : "loading");
  }, [id, ready, failed, background]);
  useEffect(() => {
    if (background) return;
    return () => report(id, null);
  }, [id, background]);

  // Background gem: wait for the main gems, then for the loading screen to
  // finish fading out (about 1.5 s), then for a quiet moment, and build.
  // Building it any sooner slows the fade on phones. Checked one frame after
  // mounting so the hero gem has registered first.
  useEffect(() => {
    if (allowed) return;
    let timer = null;
    let idle = null;
    const start = () => setAllowed(true);
    const check = () => {
      if (timer || !mainGemsReady()) return;
      const hadMain = Object.keys(window.__hmSculptures || {}).length > 0;
      timer = window.setTimeout(() => {
        idle = window.requestIdleCallback
          ? window.requestIdleCallback(start, { timeout: 2000 })
          : window.setTimeout(start, 0);
      }, hadMain ? 1600 : 0);
    };
    const frame = requestAnimationFrame(check);
    window.addEventListener("hm:sculpture-change", check);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hm:sculpture-change", check);
      window.clearTimeout(timer);
      if (idle && window.cancelIdleCallback) window.cancelIdleCallback(idle);
    };
  }, [allowed]);

  // Let the CSS know where things stand. The PNG stand-in only shows on
  // "failed"; while loading, the space stays dark instead of flashing the PNG.
  useEffect(() => {
    const stage = box.current?.parentElement;
    if (!stage) return;
    stage.dataset.sculpture = failed ? "failed" : ready ? "ready" : "loading";
  }, [ready, failed]);

  // Every gem is built right away, behind the loading screen, and then kept.
  // Off screen it only draws when something changes (which is never, once it's
  // built); on screen it animates. Nothing is ever torn down by scrolling.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setOnScreen(entry.isIntersecting),
      { rootMargin: "100% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // If the browser drops the 3D context (it can, for background tabs or when
  // the graphics card is busy), rebuild the scene. Reporting "loading" brings
  // the loading screen back until it's rebuilt. After MAX_RESTARTS it reports
  // "failed".
  function watchContext({ gl }) {
    gl.toneMapping = THREE.ACESFilmicToneMapping;
    gl.toneMappingExposure = 0.9;
    gl.domElement.addEventListener(
      "webglcontextlost",
      (e) => {
        e.preventDefault();
        if (restarts.current >= MAX_RESTARTS) {
          fail();
          return;
        }
        restarts.current += 1;
        setReady(false);
        setGeneration((g) => g + 1);
      },
      { once: true },
    );
  }

  return (
    <div
      ref={box}
      className={`sculpture-3d${ready && !failed ? " is-ready" : ""}`}
      aria-hidden="true"
    >
      {!failed && allowed && (
        <SculptureBoundary key={generation} onFail={fail}>
          <Canvas
            frameloop={onScreen ? "always" : "demand"}
            dpr={[1, 1.5]}
            gl={{ antialias: true, alpha: true }}
            camera={{ position: [0, 0, 6], fov: 30 }}
            onCreated={watchContext}
          >
            <GlintRoom />
            <spotLight
              position={[4, 3, 2]}
              angle={0.25}
              penumbra={0.4}
              intensity={60}
              decay={2}
              color="#f5f5f5"
            />
            <Suspense fallback={null}>
              <Bounds fit clip margin={SIZE}>
                <Checkmark onReady={setReady} still={still} />
              </Bounds>
            </Suspense>
          </Canvas>
        </SculptureBoundary>
      )}
    </div>
  );
}
