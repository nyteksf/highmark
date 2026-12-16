import {
  Component,
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Bounds,
  Center,
  Environment,
  Lightformer,
  useGLTF,
} from "@react-three/drei";
import * as THREE from "three";

const MODEL = "/models/checkmark.glb";
const SPIN = 0.22; // radians per second: one full turn about every 29 seconds
const SIZE = 1.8; // bigger number = smaller gem on screen
const GLINT = 1.9; // brightness of the flashes: higher = brighter glints
useGLTF.preload(MODEL);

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

  // Ready = the first frame with the gem has actually been drawn.
  const drawn = useRef(false);
  useFrame((state) => {
    if (!drawn.current) {
      drawn.current = true;
      onReady(true);
    }
    if (!group.current || still) return;
    const t = state.clock.elapsedTime;
    group.current.rotation.y = t * SPIN;
    group.current.rotation.x = Math.sin(t * 0.2) * 0.06;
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

// If the model ever fails to load, show nothing and leave the fallback PNG visible.
class SculptureBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(err) {
    console.warn("Sculpture failed to load:", err);
    // Let the loading screen know it can stop waiting.
    window.__hmSculpture = "failed";
    window.dispatchEvent(new Event("hm:sculpture-failed"));
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function Sculpture() {
  const [ready, setReady] = useState(false);

  // Tell the loading screen once the gem is on screen.
  useEffect(() => {
    if (!ready || window.__hmSculpture === "ready") return;
    window.__hmSculpture = "ready";
    window.dispatchEvent(new Event("hm:sculpture-ready"));
  }, [ready]);
  const [still] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  // Only run the 3D scene while it's on (or near) the screen. The hero and the
  // footer are never visible together, so only one copy of the gem is ever
  // loaded on the graphics card.
  const box = useRef(null);
  const [onScreen, setOnScreen] = useState(false);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setOnScreen(entry.isIntersecting);
        if (!entry.isIntersecting) setReady(false);
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={box}
      className={`sculpture-3d${ready ? " is-ready" : ""}`}
      aria-hidden="true"
    >
      {onScreen && (
        <SculptureBoundary>
          <Canvas
            dpr={[1, 1.5]}
            gl={{ antialias: true, alpha: true }}
            camera={{ position: [0, 0, 6], fov: 30 }}
            onCreated={({ gl }) => {
              gl.toneMapping = THREE.ACESFilmicToneMapping;
              gl.toneMappingExposure = 0.9;
            }}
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
