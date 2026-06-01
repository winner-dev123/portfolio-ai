import { useMemo, useState } from "react";
import {
  categoryLabels,
  projects,
  type ProjectCategory,
} from "../data/portfolio";
import { ProjectCard } from "./ProjectCard";

const filters: Array<ProjectCategory | "all"> = [
  "all",
  "appsheet",
  "automation",
  "ai",
  "fullstack",
];

export function Projects() {
  const [filter, setFilter] = useState<ProjectCategory | "all">("all");

  const filtered = useMemo(() => {
    if (filter === "all") return projects;
    return projects.filter((p) => p.category === filter);
  }, [filter]);

  const appsheetCount = projects.filter(
    (p) => p.category === "appsheet" || p.category === "automation" || p.category === "ai",
  ).length;

  return (
    <section id="proyectos" className="border-t border-[var(--color-border)] py-20">
      <div className="mx-auto max-w-6xl px-5">
        <p className="text-sm font-medium uppercase tracking-wider text-[var(--color-accent)]">
          Portafolio
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl text-[var(--color-text)] md:text-4xl">
          Proyectos destacados
        </h2>
        <p className="mt-4 max-w-2xl text-[var(--color-text-muted)]">
          {appsheetCount} proyectos alineados con AppSheet, automatización e IA, más
          experiencia full-stack en otros sectores. Cada tarjeta incluye enlace al
          repositorio o demo.
        </p>

        <div
          className="mt-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filtrar proyectos"
        >
          {filters.map((key) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={filter === key}
              onClick={() => setFilter(key)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                filter === key
                  ? "bg-[var(--color-accent)] text-[var(--color-surface)]"
                  : "border border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-accent)] hover:text-[var(--color-text)]"
              }`}
            >
              {key === "all" ? "Todos" : categoryLabels[key]}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
