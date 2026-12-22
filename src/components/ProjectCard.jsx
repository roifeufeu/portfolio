import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa6";

function ProjectCard({ project }) {
  return (
    <article className="overflow-hidden rounded-xl border border-white/20 bg-surface">
      <div className="aspect-[16/7] bg-white/5">
        <img
          src={project.image}
          alt={`Capture d'écran de ${project.title}`}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="p-6">
        <h3 className="text-xl font-semibold">{project.title}</h3>

        <p className="mt-3 text-sm leading-relaxed text-white/70">
          {project.description}
        </p>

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

        <div className="mt-6 flex gap-4">
          {project.github && (
            <a
              href={project.github}
              className="flex items-center gap-2 text-sm text-primary hover:underline"
            >
              <FaGithub size={18} />
              Code source
            </a>
          )}

          {project.demo && (
            <a
              href={project.demo}
              className="flex items-center gap-2 text-sm text-primary hover:underline"
            >
              <ExternalLink size={18} />
              Voir le site
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
