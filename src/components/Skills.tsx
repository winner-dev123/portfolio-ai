import { skillGroups } from "../data/portfolio";

export function Skills() {
  return (
    <section id="habilidades" className="border-t border-[var(--color-border)] py-20">
      <div className="mx-auto max-w-6xl px-5">
        <p className="text-sm font-medium uppercase tracking-wider text-[var(--color-accent)]">
          Habilidades
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl text-[var(--color-text)] md:text-4xl">
          Stack y competencias
        </h2>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-6"
            >
              <h3 className="font-semibold text-[var(--color-text)]">
                {group.title}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-card)] px-3 py-1.5 text-sm text-[var(--color-text-muted)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
