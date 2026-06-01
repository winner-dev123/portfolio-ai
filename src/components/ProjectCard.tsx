import { ArrowUpRight } from "lucide-react";
import type { Project } from "../data/portfolio";
import { categoryLabels } from "../data/portfolio";

type Props = {
  project: Project;
};

export function ProjectCard({ project }: Props) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-card)] transition hover:border-[var(--color-accent)]/50 hover:shadow-lg hover:shadow-[var(--color-accent)]/5">
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className="relative block aspect-[16/10] overflow-hidden"
      >
        <img
          src={project.image}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-[var(--color-surface)]/90 px-3 py-1 text-xs font-medium text-[var(--color-accent)] backdrop-blur-sm">
          {categoryLabels[project.category]}
        </span>
      </a>

      <div className="flex flex-1 flex-col p-5 md:p-6">
        <h3 className="text-lg font-semibold leading-snug text-[var(--color-text)]">
          {project.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--color-text-muted)]">
          {project.summary}
        </p>

        <ul className="mt-4 space-y-1.5">
          {project.highlights.slice(0, 3).map((item) => (
            <li
              key={item}
              className="text-xs text-[var(--color-text-muted)] before:mr-2 before:text-[var(--color-accent)] before:content-['•']"
            >
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-[var(--color-surface)] px-2 py-0.5 text-xs text-[var(--color-text-muted)]"
            >
              {tag}
            </span>
          ))}
        </div>

        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-[var(--color-accent)] transition hover:gap-2"
        >
          Ver proyecto
          <ArrowUpRight size={16} aria-hidden />
        </a>

        <p className="mt-3 text-[10px] text-[var(--color-text-muted)]/70">
          Imagen: {project.imageCredit}
        </p>
      </div>
    </article>
  );
}
