import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Preload, useGLTF } from "@react-three/drei";

import CanvasLoader from "../Loader";
import { ErrorBoundary } from "./ErrorBoundary";
import { useInView } from "../../hooks/use3d";

useGLTF.preload("/planet/scene.glb");

const Earth = () => {
  const earth = useGLTF("/planet/scene.glb");
  return <primitive object={earth.scene} scale={2.5} position-y={0} rotation-y={0} />;
};

/**
 * Contact-side Earth canvas.
 * - `frameloop` is now gated by visibility (autoRotate used to keep rendering 60fps offscreen).
 * - `preserveDrawingBuffer` removed, dpr capped at 1.5.
 */
const EarthCanvas = () => {
  const { ref, inView, mounted } = useInView<HTMLDivElement>("300px");

  return (
    <div ref={ref} className="w-full h-full">
      {mounted && (
        <ErrorBoundary fallback={null}>
          <Suspense fallback={<CanvasLoader />}>
            <Canvas
              shadows
              frameloop={inView ? "always" : "never"}
              dpr={[1, 1.5]}
              gl={{ antialias: true, powerPreference: "high-performance" }}
              camera={{ fov: 45, near: 0.1, far: 200, position: [-4, 3, 6] }}
            >
              <Suspense fallback={<CanvasLoader />}>
                <OrbitControls
                  autoRotate
                  enableZoom={false}
                  maxPolarAngle={Math.PI / 2}
                  minPolarAngle={Math.PI / 2}
                />
                <Earth />
                <Preload all />
              </Suspense>
            </Canvas>
          </Suspense>
        </ErrorBoundary>
      )}
    </div>
  );
};

export default EarthCanvas;
