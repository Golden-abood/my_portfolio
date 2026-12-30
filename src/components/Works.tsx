import { Tilt } from "react-tilt";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { github } from "../assets";
import { projects } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";
import SectionWrapper from "./hoc/SectionWrapper";

interface ProjectTag {
  name: string;
  color: string;
}

interface Project {
  name: string;
  description: string;
  tags: ProjectTag[];
  image: string;
  source_code_link?: string;
  project_link?: string;
  status?: string;
}

const ProjectCard = ({
  index,
  name,
  description,
  tags,
  image,
  project_link,
  source_code_link,
  status,
}: Project & { index: number }) => {
  return (
    <motion.div
      variants={fadeIn("up", "spring", index * 0.25, 0.75)}
      initial="hidden"
      animate="show"
    >
      <Tilt
        options={{
          max: 45,
          scale: 1,
          speed: 450,
        }}
        className="bg-tertiary p-5 rounded-2xl sm:w-[360px] w-full"
      >
        <a
          href={project_link || source_code_link || "#"}
          target="_blank"
          rel="noreferrer"
          aria-label={`${name} — open project`}
          className="block relative w-full h-[230px] cursor-pointer"
        >
          <img
            src={image}
            alt={`${name} preview`}
            loading="lazy"
            decoding="async"
            className="object-cover w-full h-full rounded-2xl"
          />

          {status && (
            <span className="absolute top-3 left-3 px-3 py-1 text-[12px] font-semibold text-white bg-black/70 border border-white/20 rounded-full backdrop-blur-sm">
              {status}
            </span>
          )}

          {source_code_link && (
            <span
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                window.open(source_code_link, "_blank", "noreferrer");
              }}
              title="Source code"
              className="absolute inset-0 m-3 h-10 w-10 flex items-center justify-center rounded-full black-gradient card-img_hover cursor-pointer"
              style={{ left: "auto", right: 0 }}
            >
              <img
                src={github}
                alt=""
                className="object-contain w-1/2 h-1/2 pointer-events-none"
              />
            </span>
          )}
        </a>

        <div className="mt-5">
          <h3 className="text-white font-bold text-[24px]">{name}</h3>
          <p className="mt-2 text-secondary text-[14px] line-clamp-6">
            {description}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mt-4">
          {tags.map((tag) => (
            <p
              key={`${name}-${tag.name}`}
              className={`text-[14px] ${tag.color}`}
            >
              #{tag.name}
            </p>
          ))}
        </div>

        <div className="flex gap-3 mt-4">
          {project_link && (
            <a
              href={project_link}
              target="_blank"
              rel="noreferrer"
              className="text-[13px] font-semibold text-white bg-p2 px-4 py-2 rounded-lg"
            >
              Live ↗
            </a>
          )}
          {source_code_link && (
            <a
              href={source_code_link}
              target="_blank"
              rel="noreferrer"
              className="text-[13px] font-semibold text-white border border-white/20 px-4 py-2 rounded-lg"
            >
              Code
            </a>
          )}
        </div>
      </Tilt>
    </motion.div>
  );
};

const Works = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText} `}>My work</p>
        <h2 className={`${styles.sectionHeadText} `}>Projects.</h2>
      </motion.div>

      <div className="flex w-full">
        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          initial="hidden"
          animate="show"
          className="mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]"
        >
          Following projects showcase my skills and experience through
          real-world examples of my work. Each project is briefly described with
          links to code repositories and live demos in it. It reflects my
          ability to solve complex problems, work with different technologies,
          and manage projects effectively.
        </motion.p>
      </div>

      <div className="flex flex-wrap mt-20 gap-7">
        {projects.map((project, index) => (
          <ProjectCard key={`project-${index}`} index={index} {...project} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Works, "work");
