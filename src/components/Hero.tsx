import { lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { styles } from "../styles";
import { useMediaQuery, usePrefersReducedMotion } from "../hooks/use3d";
import { hasWebGL } from "../utils/webgl";

const ComputersCanvas = lazy(
  () => import("./canvas/Computers").then((m) => ({ default: m.default }))
);

const Hero = () => {
  const isMobile = useMediaQuery("(max-width: 500px)");
  const skip3D = !hasWebGL || isMobile || usePrefersReducedMotion();
  return (
    <section className="relative w-full h-screen mx-auto">
      <div
        className={`${styles.paddingX} absolute inset-0 top-[100px] flex max-w-7xl mx-auto flex-row items-center sm:items-start gap-5`}
      >
        <div className="flex flex-col items-center justify-center mt-5">
          <div className="w-5 h-5 rounded-full bg-p2" />
          <div className="w-1 h-40 !sm:h-80 violet-gradient" />
        </div>
        <div>
          <h1 className={`${styles.heroHeadText} text-white`}>
            Hi, I'm <span className="text-p2"> Abdullah</span>
          </h1>
          <p className={`${styles.heroSubText} mt-2  text-white-100`}>
            Building ERP &amp; Business Systems
            <br className="hidden sm:block" /> with Interfaces That Feel Alive.
          </p>
        </div>
      </div>

      {!skip3D && (
        <div className="relative w-full h-full hidden sm:block">
          <Suspense fallback={null}>
            <ComputersCanvas />
          </Suspense>
        </div>
      )}

      <div className="absolute flex items-center justify-center w-full xs:bottom-10 bottom-32">
        <a href="#about">
          <div className="w-[35px] h-[64px] rounded-3xl border-4 border-secondary flex justify-center items-start p-2">
            <motion.div
              animate={{
                y: [0, 24, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className="w-3 h-3 mb-1 rounded-full bg-secondary"
            />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
