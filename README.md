# Abdullah Al Zahabi — Portfolio

Full-Stack Developer portfolio built with **React 18 + TypeScript + Vite**, Three.js / React Three Fiber for 3D, Framer Motion for UI motion, and Tailwind CSS.

🔗 Live: https://abdullah-za.vercel.app

## What's inside

- **3D hero** (desktop PC model), spinning Earth behind the contact form, decorative star field, and a shared 3D tech-sphere grid — all lazily loaded, frameloop-gated by IntersectionObserver, and wrapped in error boundaries with DOM fallbacks.
- **25+ real projects** with verified descriptions and links — including enterprise work (SandLogix customer-support platform + ERP accounting module, Molham Slick ERP / Slick Surveys / SYC / Reporting Dashboard), solo products (Quran Legends), performance engineering (perf-journeys toolkit), and freelance deployments (Masarifi).
- Experience timeline: SandLogix (Apr 2026 – Present), Molham Team (May 2025 – Mar 2026), Ejad Solutions (Mar 2023 – Jan 2024).

## Performance & engineering notes

- one shared WebGL canvas for all technology spheres (was one canvas per icon — 13+ WebGL contexts, at the browser limit);
- all 3D canvases are `React.lazy` chunks — three.js is not part of the main bundle;
- 3D models optimized with gltf-transform (meshopt + 1024px textures): desktop PC 15.8 → 6.2 MB, planet 3.0 → 2.1 MB (originals kept in `originals/`);
- `preserveDrawingBuffer` removed, dpr capped at 1.5, reduced-motion + no-WebGL fallbacks;
- project screenshots converted to WebP; proper SEO meta in `index.html`.

## Run locally

```bash
npm ci
npm run dev      # http://localhost:5173
npm run build    # tsc -b && vite build -> dist/
npm run preview
```
