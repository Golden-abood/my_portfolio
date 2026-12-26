import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Preload, useGLTF } from "@react-three/drei";

import CanvasLoader from "../Loader";
import { ErrorBoundary } from "./ErrorBoundary";
import { useInView, useMediaQuery, usePrefersReducedMotion } from "../../hooks/use3d";
import { hasWebGL } from "../../utils/webgl";

useGLTF.preload("/desktop_pc/scene.glb");

const Computers = ({ isMobile }: { isMobile: boolean }) => {
  const computer = useGLTF("/desktop_pc/scene.glb");

  return (
    <mesh>
      <hemisphereLight intensity={isMobile ? 0.5 : 5.5} groundColor="black" />
      <spotLight
        position={[-20, 50, 10]}
        angle={0.12}
        penumbra={1}
        intensity={1}
        castShadow
        shadow-mapSize={1024}
      />
      <pointLight intensity={1} />
      <primitive
        object={computer.scene}
        position={isMobile ? [0, -2.5, -1] : [0, -3.25, -1.5]}
        scale={isMobile ? 0.6 : 0.75}
        rotation={[-0.01, -0.2, -0.1]}
      />
    </mesh>
  );
};

/**
 * Hero 3D canvas.
 * - Removed `preserveDrawingBuffer` (caused "GPU stall due to ReadPixels" warnings).
 * - Absolute model path + preload (was relative `./desktop_pc/...`).
 * - Skipped entirely on mobile / reduced-motion / no WebGL (was only `display:none` —
 *   the 15 MB model and the three.js bundle still loaded on phones).
 * - Frameloop gated by an IntersectionObserver so it never burns GPU offscreen.
 */
const ComputersCanvas = () => {
  const { ref, inView, mounted } = useInView<HTMLDivElement>("300px");
  const isMobile = useMediaQuery("(max-width: 500px)");
  const reduced = usePrefersReducedMotion();
  const skip = !hasWebGL || isMobile || reduced;

  return (
    <div ref={ref as React.RefObject<HTMLDivElement>} className="w-full h-full">
      {mounted &&
        !skip && (
          <ErrorBoundary fallback={null}>
            <Suspense fallback={<CanvasLoader />}>
              <Canvas
                className="w-full h-full"
                frameloop={inView ? "demand" : "never"}
                shadows
                dpr={[1, 1.5]}
                camera={{ position: [20, 3, 5], fov: 25 }}
                gl={{ antialias: true, powerPreference: "high-performance" }}
              >
                <Suspense fallback={<CanvasLoader />}>
                  <OrbitControls
                    enableZoom={false}
                    maxPolarAngle={Math.PI / 2}
                    minPolarAngle={Math.PI / 2}
                  />
                  <Computers isMobile={isMobile} />
                </Suspense>
                <Preload all />
              </Canvas>
            </Suspense>
          </ErrorBoundary>
        )}
    </div>
  );
};

export default ComputersCanvas;
