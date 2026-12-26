import { technologies } from "../constants";
import SectionWrapper from "./hoc/SectionWrapper";
import { Lazy3D, TechCanvas } from "./canvas";
import { hasWebGL } from "../utils/webgl";
import { usePrefersReducedMotion } from "../hooks/use3d";

/** Accessible, zero-WebGL fallback: the same icons as static chips. */
const TechIconGrid = ({ icons }: { icons: { name: string; icon: string }[] }) => (
  <div className="flex flex-row flex-wrap justify-center gap-6">
    {icons.map((tech) => (
      <div
        key={tech.name}
        className="flex items-center gap-2 rounded-2xl border border-white/10 bg-tertiary px-4 py-3"
      >
        <img src={tech.icon} alt="" className="h-8 w-8 object-contain" />
        <span className="text-[14px] text-white">{tech.name}</span>
      </div>
    ))}
  </div>
);

const Tech = () => {
  const reduced = usePrefersReducedMotion();
  const all = technologies.map((t) => ({ name: t.name, icon: t.icon }));
  // WebGL textures need raster files — SVG icons stay in the DOM fallback only.
  const raster = all.filter((t) => !t.icon.endsWith(".svg"));

  if (!hasWebGL || reduced) {
    return <TechIconGrid icons={all} />;
  }

  return (
    <Lazy3D fallback={<TechIconGrid icons={all} />}>
      <TechCanvas icons={raster.map((t) => t.icon)} />
    </Lazy3D>
  );
};

export default SectionWrapper(Tech, "tech");
