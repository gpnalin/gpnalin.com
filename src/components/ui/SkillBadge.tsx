import { clsx } from "clsx";

export function SkillBadge({
  name,
  primary,
}: {
  name: string;
  primary: boolean;
}) {
  return (
    <span
      className={clsx(
        "inline-block rounded-md border px-3 py-1.5 font-mono text-xs transition-colors",
        primary
          ? "border-accent-cyan/30 bg-accent-cyan/10 text-accent-cyan"
          : "border-border bg-background-elevated text-foreground-muted"
      )}
    >
      {name}
    </span>
  );
}
