/// <reference types="vite/client" />

declare module "maath/random/dist/maath-random.esm" {
  export function inSphere(
    array: Float32Array,
    opts?: { radius?: number }
  ): Float32Array;
}
