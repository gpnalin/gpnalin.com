import { SOCIAL_LINKS } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background-surface">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 px-6 py-8 text-sm text-foreground-subtle sm:flex-row sm:justify-between">
        <p>&copy; {new Date().getFullYear()} Nalin Perera. All rights reserved.</p>
        <div className="flex gap-6">
          <a
            href={`mailto:${SOCIAL_LINKS.email}`}
            className="transition-colors hover:text-accent-cyan"
          >
            Email
          </a>
          <a
            href={SOCIAL_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-accent-cyan"
          >
            LinkedIn
          </a>
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-accent-cyan"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
