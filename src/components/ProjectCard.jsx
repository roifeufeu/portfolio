import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa6";

function ProjectCard({ project }) {
  console.log("PROJET COMPLET :", project);
  return (
    <article className="group relative rounded-xl border border-white/20 bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 hover:shadow-lg hover:shadow-primary/10">
      <a
        href={project.demo}
        target="_blank"
        rel="noopener noreferrer"
        className="block h-full cursor-pointer overflow-hidden rounded-xl focus-visible:outline-2 focus-visible:outline-primary"
      >
        {/* Image */}
        <div className="aspect-[16/7] overflow-hidden rounded-t-xl">
          <img
            src={project.image}
            alt={`Capture de ${project.title}`}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        {/* Contenu */}
        <div className="p-6 pb-20">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold">{project.title}</h3>

            <ArrowUpRight
              size={20}
              className="text-primary opacity-0 transition-opacity group-hover:opacity-100"
            />
          </div>

          <p className="mt-3 text-sm text-white/70">{project.description}</p>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-full border border-white/20 px-3 py-1 text-xs"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>
      </a>

      {/* Lien GitHub indépendant */}
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Code source de ${project.title}`}
          className="absolute bottom-5 left-6 rounded-lg p-2 text-white/70 transition-colors hover:bg-white/10 hover:text-primary"
        >
          <FaGithub size={20} />
        </a>
      )}
    </article>
  );
}

export default ProjectCard;
