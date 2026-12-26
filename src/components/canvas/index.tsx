import { lazy, Suspense, type ComponentType, type ReactNode } from "react";
import { ErrorBoundary } from "./ErrorBoundary";

/**
 * Lazily-loaded 3D canvases.
 * three.js + drei + the GLTF assets no longer ship in the main bundle —
 * each canvas is a separate chunk fetched only when its section mounts.
 */
export const ComputersCanvas = lazy(
  () => import("./Computers").then((m) => ({ default: m.default }))
);
export const EarthCanvas = lazy(
  () => import("./Earth").then((m) => ({ default: m.default }))
);
export const StarsCanvas = lazy(
  () => import("./Stars").then((m) => ({ default: m.default }))
);
export const TechCanvas = lazy(
  () => import("./TechBalls").then((m) => ({ default: m.default }))
);

interface Lazy3DProps {
  children: ReactNode;
  /** Shown if the chunk fails to load or WebGL throws. */
  fallback?: ReactNode;
}

/** Suspense + error boundary wrapper shared by every canvas. */
export function Lazy3D({ children, fallback = null }: Lazy3DProps) {
  return (
    <ErrorBoundary fallback={fallback}>
      <Suspense fallback={null}>{children}</Suspense>
    </ErrorBoundary>
  );
}

export type { ComponentType };
