import { SocialIcons } from "./SocialIcons";

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 md:flex-row">
        <p className="text-center text-sm text-[var(--color-text-muted)] md:text-left">
          © {new Date().getFullYear()} Eduardo Damas Dos Santos Monteiro ·
          Desarrollador AppSheet & Full-Stack
        </p>
        <SocialIcons />
      </div>
      <p className="mx-auto mt-6 max-w-6xl px-5 text-center text-xs text-[var(--color-text-muted)]/60">
        Fotografías de portada vía{" "}
        <a
          href="https://unsplash.com"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-[var(--color-accent)]"
        >
          Unsplash
        </a>{" "}
        y{" "}
        <a
          href="https://www.pexels.com"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-[var(--color-accent)]"
        >
          Pexels
        </a>
        .
      </p>
    </footer>
  );
}
