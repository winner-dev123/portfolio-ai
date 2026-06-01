import { CheckCircle2 } from "lucide-react";
import { jdModules, profile } from "../data/portfolio";

export function Experience() {
  return (
    <section id="experiencia" className="border-t border-[var(--color-border)] py-20">
      <div className="mx-auto max-w-6xl px-5">
        <p className="text-sm font-medium uppercase tracking-wider text-[var(--color-accent)]">
          Experiencia
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl text-[var(--color-text)] md:text-4xl">
          Alineado a su descripción de proyecto
        </h2>

        <div className="mt-12 grid gap-12 lg:grid-cols-2">
          <div className="space-y-4 text-[var(--color-text-muted)] leading-relaxed">
            {profile.about.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
            <ul className="mt-6 space-y-2">
              {profile.focusAreas.map((area) => (
                <li
                  key={area}
                  className="flex items-start gap-2 text-[var(--color-text)]"
                >
                  <CheckCircle2
                    size={18}
                    className="mt-0.5 shrink-0 text-[var(--color-accent)]"
                    aria-hidden
                  />
                  {area}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-card)] p-6 md:p-8">
            <h3 className="text-lg font-semibold text-[var(--color-text)]">
              Módulos solicitados en el proyecto
            </h3>
            <ul className="mt-6 space-y-4">
              {jdModules.map((mod, index) => (
                <li
                  key={mod.title}
                  className="flex gap-4 border-b border-[var(--color-border)] pb-4 last:border-0 last:pb-0"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--color-accent)]/15 text-sm font-bold text-[var(--color-accent)]">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-medium text-[var(--color-text)]">
                      {mod.title}
                    </p>
                    <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                      {mod.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
