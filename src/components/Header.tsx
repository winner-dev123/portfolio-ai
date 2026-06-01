import { Menu, X } from "lucide-react";
import { useState } from "react";
import { SocialIcons } from "./SocialIcons";

const nav = [
  { href: "#inicio", label: "Inicio" },
  { href: "#experiencia", label: "Experiencia" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#habilidades", label: "Habilidades" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-[var(--color-border)]/60 bg-[var(--color-surface)]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a
          href="#inicio"
          className="font-[family-name:var(--font-display)] text-xl text-[var(--color-text)]"
        >
          Eduardo<span className="text-[var(--color-accent)]">.</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-[var(--color-text-muted)] transition hover:text-[var(--color-accent)]"
            >
              {item.label}
            </a>
          ))}
          <SocialIcons size={18} />
        </nav>

        <button
          type="button"
          className="rounded-lg p-2 text-[var(--color-text-muted)] md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-4">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[var(--color-text)]"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <SocialIcons size={20} className="pt-2" />
          </nav>
        </div>
      )}
    </header>
  );
}
