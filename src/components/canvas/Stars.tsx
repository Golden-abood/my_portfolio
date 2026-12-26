import { Suspense, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial, Preload } from "@react-three/drei";
import * as random from "maath/random/dist/maath-random.esm";
import type * as THREE from "three";
import { ErrorBoundary } from "./ErrorBoundary";
import { useInView } from "../../hooks/use3d";

const Stars = ({ active }: { active: boolean }) => {
  const ref = useRef<THREE.Points | null>(null);
  const [sphere] = useState(() =>
    random.inSphere(new Float32Array(5000), { radius: 1.2 })
  );

  useFrame((_, delta) => {
    if (!active || !ref.current) return;
    ref.current.rotation.x -= delta / 10;
    ref.current.rotation.y -= delta / 15;
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled>
        <PointMaterial
          transparent
          color="#f272c8"
          size={0.002}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
};

/**
 * Decorative star field behind the contact section.
 * - Was rendering at 60fps forever, even offscreen — now frameloop-gated by visibility.
 * - `pointer-events-none` so it can never intercept clicks on the contact form.
 */
const StarsCanvas = () => {
  const { ref, inView, mounted } = useInView<HTMLDivElement>("300px");

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 z-[-1] h-full w-full">
      {mounted && (
        <ErrorBoundary fallback={null}>
          <Suspense fallback={null}>
            <Canvas
              frameloop={inView ? "always" : "never"}
              dpr={[1, 1.5]}
              camera={{ position: [0, 0, 1] }}
              gl={{ antialias: false, powerPreference: "high-performance" }}
            >
              <Suspense fallback={null}>
                <Stars active={inView} />
                <Preload all />
              </Suspense>
            </Canvas>
          </Suspense>
        </ErrorBoundary>
      )}
    </div>
  );
};

export default StarsCanvas;
