import { ExternalLink, Github, Linkedin } from "lucide-react";
import { socialLinks } from "../data/portfolio";

type Props = {
  size?: number;
  className?: string;
};

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  portfolio: ExternalLink,
} as const;

export function SocialIcons({ size = 20, className = "" }: Props) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {socialLinks.map((link) => {
        const Icon = iconMap[link.id];
        return (
          <a
            key={link.id}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.label}
            title={link.label}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-text-muted)] transition hover:border-[var(--color-accent)] hover:bg-[var(--color-accent)]/10 hover:text-[var(--color-accent)]"
          >
            <Icon size={size} aria-hidden />
          </a>
        );
      })}
    </div>
  );
}
