import { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Decal, Float, OrthographicCamera, Preload, useTexture } from "@react-three/drei";
import type * as THREE from "three";
import CanvasLoader from "../Loader";
import { ErrorBoundary } from "./ErrorBoundary";
import { useInView } from "../../hooks/use3d";

/** 152px cell = 112px icon box + 40px gap, mapped to 4.4 world units. */
const CELL_PX = 152;
const SPACING = 4.4;
const PX_PER_UNIT = CELL_PX / SPACING;

interface BallMeshProps {
  decal: THREE.Texture;
  position: [number, number, number];
}

function BallMesh({ decal, position }: BallMeshProps) {
  return (
    <Float speed={1.75} rotationIntensity={1} floatIntensity={1.5}>
      <mesh scale={1.9} position={position}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color="#fff8eb"
          polygonOffset
          polygonOffsetFactor={-5}
          flatShading
        />
        <Decal
          position={[0, 0, 1]}
          rotation={[2 * Math.PI, 0, 6.25]}
          scale={0.9}
          map={decal}
        />
      </mesh>
    </Float>
  );
}

interface TechBallsSceneProps {
  icons: string[];
  cols: number;
  width: number;
  height: number;
}

function TechBallsScene({ icons, cols, width, height }: TechBallsSceneProps) {
  const textures = useTexture(icons);
  const decals = (Array.isArray(textures) ? textures : [textures]) as THREE.Texture[];

  const rows = Math.ceil(icons.length / cols);
  const x0 = -((Math.min(cols, icons.length) - 1) * SPACING) / 2;
  const y0 = ((rows - 1) * SPACING) / 2;

  return (
    <>
      <OrthographicCamera
        makeDefault
        position={[0, 0, 100]}
        zoom={1}
        near={-200}
        far={400}
        left={-width / 2 / PX_PER_UNIT}
        right={width / 2 / PX_PER_UNIT}
        top={height / 2 / PX_PER_UNIT}
        bottom={-height / 2 / PX_PER_UNIT}
      />
      <ambientLight intensity={0.7} />
      <directionalLight position={[5, 5, 8]} intensity={1.2} />
      {icons.map((icon, i) => {
        const col = i % cols;
        const row = Math.floor(i / cols);
        return (
          <BallMesh
            key={icon}
            decal={decals[i]}
            position={[x0 + col * SPACING, y0 - row * SPACING, 0]}
          />
        );
      })}
    </>
  );
}

interface TechCanvasProps {
  icons: string[];
}

/**
 * ONE shared WebGL canvas for every technology ball.
 * The old implementation created one <Canvas> (one WebGL context) per icon —
 * 13+ contexts is at the browser limit and triggers context loss.
 *
 * Orthographic camera maps the world-unit grid exactly onto the CSS grid
 * (4.4 units = 152px), so the layout matches the original design.
 */
export default function TechCanvas({ icons }: TechCanvasProps) {
  const { ref, inView, mounted } = useInView<HTMLDivElement>("300px");
  const [cols, setCols] = useState(4);
  const [size, setSize] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(([entry]) => {
      const r = entry.contentRect;
      setSize({ w: r.width, h: r.height });
      setCols(Math.max(2, Math.min(6, Math.floor(r.width / CELL_PX))));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);

  const rows = Math.ceil(icons.length / Math.max(cols, 1));

  return (
    <div
      ref={ref}
      className="w-full mx-auto max-w-5xl"
      style={{ height: rows * CELL_PX }}
    >
      {mounted &&
        size.w > 0 &&
        size.h > 0 && (
          <ErrorBoundary fallback={null}>
            <Suspense fallback={<CanvasLoader />}>
              <Canvas
                orthographic
                frameloop={inView ? "always" : "never"}
                dpr={[1, 1.5]}
                gl={{ antialias: true, powerPreference: "high-performance" }}
              >
                <Suspense fallback={null}>
                  <TechBallsScene icons={icons} cols={cols} width={size.w} height={size.h} />
                </Suspense>
                <Preload all />
              </Canvas>
            </Suspense>
          </ErrorBoundary>
        )}
    </div>
  );
}
