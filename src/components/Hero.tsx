import { ArrowDown, Sparkles } from "lucide-react";
import { profile } from "../data/portfolio";
import { SocialIcons } from "./SocialIcons";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% -20%, color-mix(in srgb, var(--color-accent) 25%, transparent), transparent)",
        }}
      />
      <div className="relative mx-auto max-w-6xl px-5">
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-[var(--color-accent)]">
          <Sparkles size={14} aria-hidden />
          AppSheet · Google Sheets · IA
        </p>

        <h1 className="max-w-4xl font-[family-name:var(--font-display)] text-4xl leading-tight text-[var(--color-text)] md:text-6xl md:leading-[1.1]">
          {profile.name}
        </h1>

        <p className="mt-4 text-xl text-[var(--color-accent)] md:text-2xl">
          {profile.role}
        </p>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--color-text-muted)]">
          {profile.tagline}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#proyectos"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--color-accent)] px-6 py-3 text-sm font-semibold text-[var(--color-surface)] transition hover:bg-[var(--color-accent-muted)]"
          >
            Ver proyectos
            <ArrowDown size={16} className="rotate-[-90deg]" aria-hidden />
          </a>
          <a
            href="#experiencia"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] px-6 py-3 text-sm font-medium text-[var(--color-text)] transition hover:border-[var(--color-accent)]"
          >
            Alineación con su proyecto
          </a>
          <SocialIcons />
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-6 border-t border-[var(--color-border)] pt-10 sm:grid-cols-4">
          <div>
            <dt className="text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
              Experiencia
            </dt>
            <dd className="mt-1 font-[family-name:var(--font-display)] text-3xl text-[var(--color-text)]">
              {profile.yearsExperience}+ años
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
              Enfoque
            </dt>
            <dd className="mt-1 text-lg font-medium text-[var(--color-text)]">
              Llave en mano
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
              Idioma
            </dt>
            <dd className="mt-1 text-lg font-medium text-[var(--color-text)]">
              Español fluido
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
              Módulos JD
            </dt>
            <dd className="mt-1 text-lg font-medium text-[var(--color-text)]">
              6 cubiertos
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
